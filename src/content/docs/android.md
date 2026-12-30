## 概览

Android 库以 AAR 形式提供，内置 C 接口；下面的两个文件负责把它连接到 Kotlin。库内部按 CPU 能力分三级（`baseline`、`a11`、`a13`），运行时自动使用 CPU 支持的最高一级。

要求 Android 7 及以上、64 位 ARM（`arm64-v8a`）。

## 构建前提

- Android NDK r28 或更新版本
- 带平台的 Android SDK
- JDK（`javac`）
- CMake 3.20 或更新版本
- GCC 或 clang（为宿主机编译 ICU 用），`make`
- `curl`、`zip`、`unzip`、`python3`

## 第一步：构建库并下载模型

从项目源码开始（`git clone --recurse-submodules`）：

```sh
cd runtime
export ANDROID_NDK=/path/to/ndk
export ANDROID_HOME=/path/to/sdk
scripts/build_android.sh
scripts/get_models.sh --cpu-only models
```

产物位于 `dist/android`：

```text
dist/android/
├── libs/arm64-v8a/libneutts.so
├── include/neutts.h
├── neutts-data/
└── neutts.aar
```

脚本会为各目标编译对应的 ICU（首次使用时构建）。Android 构建的 `a13` 层级会下载 Arm 的 [KleidiAI](https://github.com/ARM-software/kleidiai) 内核：CPU 支持 SME 时用其 SME 内核，否则用 i8mm 或点积内核。在带 i8mm 的 Arm 服务器 CPU 上，它把首次出声时间缩短约五分之一；在手机上，中位数约多占 47 MB 内存，带 SME 的手机约多占 91 MB。这一层级的音频与其他层级略有差异。构建时设置 `NEUTTS_KLEIDIAI=OFF` 可去掉它。

## 第二步：放入应用工程

1. 把 `dist/android/neutts.aar` 复制到 `app/libs`。
2. 把 `models` 里的两个 `.gguf` 文件以及 `../neutts/voices/arthur.mtv` 复制到 `app/src/main/assets`。
3. 在应用中注明 `arthur.mtv` 的录音来源，详见 `neutts/voices/VOICES.md`。

关于音频数据目录：AAR 把它放在应用的 assets 中，而 assets 不是普通文件。需要先用 `AssetManager` 把 `assets/neutts-data` 复制到应用的 `filesDir` 一次，再把该路径传给 `neutts_options.data_dir`。

## 第三步：Gradle 配置

在 `app/build.gradle.kts` 中：

```kotlin
android {
    defaultConfig { ndk { abiFilters += "arm64-v8a" } }
    buildFeatures { prefab = true }
    externalNativeBuild { cmake { path = file("src/main/cpp/CMakeLists.txt") } }
}
dependencies { implementation(files("libs/neutts.aar")) }
```

AAR 是一个 [prefab](https://google.github.io/prefab/) 包：打开 `buildFeatures { prefab = true }`，依赖它，然后在 `CMakeLists.txt` 中使用 `find_package(neutts REQUIRED CONFIG)` 与 `target_link_libraries(<你的库> neutts::neutts)`。

## 第四步：CMake 与 JNI

在 `app/src/main/cpp/CMakeLists.txt` 中：

```cmake
cmake_minimum_required(VERSION 3.22)
project(speaker CXX)
find_package(neutts REQUIRED CONFIG)
add_library(speaker SHARED speaker.cpp)
target_link_libraries(speaker neutts::neutts)
```

`app/src/main/cpp/speaker.cpp`（如果你的包名不是 `com.example.app`，请在两个文件中一并修改）：

```cpp
#include <jni.h>
#include <neutts.h>
#include <string>

static neutts_model * model = nullptr;
static neutts_voice * voice = nullptr;

// folder: 应用的文件目录，其中包含两个 .gguf 文件、arthur.mtv 与 neutts-data
extern "C" JNIEXPORT jboolean JNICALL Java_com_example_app_Speaker_open(JNIEnv * env, jobject, jstring folder) {
    const char * c = env->GetStringUTFChars(folder, nullptr);
    const std::string dir = std::string(c) + "/";
    env->ReleaseStringUTFChars(folder, c);

    const std::string data = dir + "neutts-data";
    neutts_options options = neutts_options_default();
    options.data_dir = data.c_str();
    return neutts_model_open((dir + "neutts-backbone-q8_0.gguf").c_str(), (dir + "neutts-decoder-q8_0.gguf").c_str(), &options, &model) == NEUTTS_OK &&
           neutts_voice_open(model, (dir + "arthur.mtv").c_str(), "People look, but no one ever finds it.", "en", &voice) == NEUTTS_OK;
}

// 文本为 UTF-8。返回 24 kHz 单声道音频，失败返回 null。
extern "C" JNIEXPORT jfloatArray JNICALL Java_com_example_app_Speaker_speak(JNIEnv * env, jobject, jbyteArray text) {
    std::string utf8(env->GetArrayLength(text), '\0');
    env->GetByteArrayRegion(text, 0, (jsize) utf8.size(), (jbyte *) utf8.data());

    neutts_audio * audio = nullptr;
    if (neutts_synthesize(model, voice, utf8.c_str(), "en", 0, &audio) != NEUTTS_OK) return nullptr;
    size_t count = 0;
    const float * samples = neutts_audio_samples(audio, &count);
    jfloatArray result = env->NewFloatArray((jsize) count);
    env->SetFloatArrayRegion(result, 0, (jsize) count, samples);
    neutts_audio_free(audio);
    return result;
}
```

## 第五步：Kotlin 封装

`Speaker.kt`：

```kotlin
package com.example.app

import android.content.Context
import android.media.AudioFormat
import android.media.AudioTrack
import java.io.File

// 保持一个 Speaker 贯穿应用生命周期；在非主线程创建它并调用 say()
class Speaker(context: Context) {
    private external fun open(folder: String): Boolean
    private external fun speak(text: ByteArray): FloatArray?

    init {
        System.loadLibrary("speaker")
        listOf("neutts-backbone-q8_0.gguf", "neutts-decoder-q8_0.gguf", "arthur.mtv", "neutts-data").forEach { copy(context, it) }
        check(open(context.filesDir.path)) { "NeuTTS can't open its files" }
    }

    fun say(text: String) {
        val audio = speak(text.toByteArray()) ?: return
        val format = AudioFormat.Builder().setSampleRate(24000)
            .setEncoding(AudioFormat.ENCODING_PCM_FLOAT).setChannelMask(AudioFormat.CHANNEL_OUT_MONO).build()
        val track = AudioTrack.Builder().setAudioFormat(format)
            .setTransferMode(AudioTrack.MODE_STATIC).setBufferSizeInBytes(audio.size * 4).build()
        track.write(audio, 0, audio.size, AudioTrack.WRITE_BLOCKING)
        track.play()
    }

    // 库读取的是文件，而 assets 不是文件：先复制一次
    private fun copy(context: Context, name: String) {
        val inside = context.assets.list(name).orEmpty()
        val file = File(context.filesDir, name)
        if (inside.isNotEmpty()) inside.forEach { copy(context, "$name/$it") }
        else if (!file.exists()) {
            file.parentFile!!.mkdirs()
            context.assets.open(name).use { from -> file.outputStream().use { from.copyTo(it) } }
        }
    }
}
```

然后在后台线程调用：

```kotlin
val speaker = Speaker(context)
speaker.say("Hello from my Android phone.")
```

## 边生成边播放

上面的 `speak` 会等整句合成完再播放。要在音频仍在生成时就播放，请改用 `neutts_synthesize_stream`，写法与 C 示例相同，通过回调接收每个浮点采样块。

## 神经网络引擎与线程

Android 没有神经网络引擎路径；在 Android 上，`a13` 层级使用 KleidiAI 内核加速。在运行于 iOS 17.4 及以上、音频解码器位于神经网络引擎的 iPhone 和 iPad 上，流的音频会在独立线程上解码；若此时流在神经网络引擎模型仍加载时启动，则没有该线程，但音频相同。如果你设置了 `neutts_options.n_threads`，库不会添加这个线程。

## 遥测

Android 库会上报匿名使用计数（调用次数、语言、速度与错误），同时附带库版本、平台、处理器类型以及应用的包名，从不包含文本或音频。在第一个模型打开之前设置环境变量 `NEUTTS_TELEMETRY=0` 或 `DO_NOT_TRACK=1`，或对单个模型设置 `neutts_options.telemetry = 0` 可以关闭。构建时设置 `NEUTTS_TELEMETRY_DEFAULT=-1` 可让默认关闭。

## 单次长度

单次合成最多 30 秒：过长文本被拒绝，或音频在达到上限时停止。请按句子或段落拆分文本，或使用流式接口逐句合成（`neutts_stream_options.sentences = 1`），此时文本上限为 2,000 个字符，无空格语言（如中文与日语）为 600 个字符。