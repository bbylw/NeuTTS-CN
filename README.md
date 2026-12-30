# NeuTTS

**在你自己的设备上运行的文字转语音。** NeuTTS 是来自 [Neuphonic](https://neuphonic.com) 的一个小型语音模型家族，并附带在 Python、Swift、Android 与 C 中运行它们的代码。

**隆重介绍 NeuTTS Mini 1**，我们最新的模型：快速、多语言，运行在你的设备上。它从 80 MB 的下载量出发即可说九种语言，不需要 GPU，可运行在手机、笔记本和服务器上。它支持流式输出，能从几秒钟音频克隆音色，并为每个词给出时间戳。

**NeuTTS Mini 1：** **[在浏览器里试听](https://huggingface.co/spaces/neuphonic/neutts-mini-1)** · [模型](https://huggingface.co/neuphonic/neutts-mini-1) · [PyPI](https://pypi.org/project/neutts/) · [官网](https://neuphonic.com/models/neutts-mini-1)

https://github.com/user-attachments/assets/4b2a3c81-0ff2-48af-8876-05110f379c64

**[Open TTS Leaderboard](https://huggingface.co/spaces/hf-audio/open_tts_leaderboard?model=neuphonic/neutts-mini-1) 第一**（2026 年 12 月 23 日），覆盖其九种语言：使用内置音色时平均错误率 2.36%，使用音色克隆时 1.94%，并且英语内置音色排名第一（1.07%）。

[试一试](#试一试) · [你得到什么](#你得到什么) · [性能](#性能) · [选择运行时](#选择运行时) · [模型](#模型) · [音色](#音色) · [快速开始](#快速开始) · [常见问题](#常见问题) · [指南](#指南)

## 试一试

```sh
pip install neutts
```

```python
from neutts import NeuTTSMini
import soundfile as sf

tts = NeuTTSMini()
sf.write("hello.wav", tts.infer("Hello from my own computer."), tts.sample_rate)
```

这是精简安装，适用于 Python 3.10 或更新版本。它需要三个库（`numpy`、`soundfile` 与 `huggingface_hub`），在 Linux 上约占 130 MB，不需要 PyTorch 或 GPU 即可运行 NeuTTS Mini 1。

首次运行会要求你的 Hugging Face token 并下载模型：参见[获取模型](#获取模型)。

## 你得到什么

- **小：** NeuTTS Mini 1 的下载量为 80 MB。
- **快速开口：** 句子的其余部分还在生成时，音频就已经流出。
- **九种语言：** NeuTTS Mini 1 会说英语、法语、德语、西班牙语、葡萄牙语、意大利语、韩语、中文与日语。
- **纯文本输入：** 数字、日期、时间和价格在全部九种语言中都会按各自语言的说法完整读出。
- **词级时间戳：** 知道每个词何时被说出，并且使用你书写的词形，可用于字幕或高亮。
- **音色克隆：** NeuTTS Mini 1 能在设备上从几秒钟音频复制一个声音。

## 性能

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/neuphonic/neutts/main/assets/leaderboard-built-in-dark.svg">
  <img alt="九种语言内置音色平均错误率与模型大小的散点图。NeuTTS Mini 1 错误率最低（2.36%），参数量在 12 个模型中最少；第二名是 pokka，为 2.85%。" src="https://raw.githubusercontent.com/neuphonic/neutts/main/assets/leaderboard-built-in-light.svg" width="410">
</picture>
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/neuphonic/neutts/main/assets/leaderboard-cloning-dark.svg">
  <img alt="九种语言音色克隆平均错误率与模型大小的散点图。NeuTTS Mini 1 错误率最低（1.94%），参数量在 11 个模型中最少；第二名是 OmniVoice，为 1.99%。" src="https://raw.githubusercontent.com/neuphonic/neutts/main/assets/leaderboard-cloning-light.svg" width="410">
</picture>

错误率指语音识别器听错的词所占比例；对中文、日语和韩语则按字符计算。

**首次听到语音的时间**是从发出请求到听众听到语音的时间，测量所用的应用会从第一个分块开始播放每个采样。**实时因子**是生成语音所需的时间除以语音的时长：0.05 表示比实时快 20 倍。**峰值内存**是应用同时使用的最大内存量。

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/neuphonic/neutts/main/assets/phone-benchmark-android-dark.svg">
  <img alt="柱状图，43 台 Android 手机的中位数：首次听到语音的时间：NeuTTS Mini 1 47 ms，Phonon 40M 209 ms，Kokoro-82M 2,752 ms；实时因子：NeuTTS Mini 1 0.095，Phonon 40M 0.193，Kokoro-82M 1.081" src="https://raw.githubusercontent.com/neuphonic/neutts/main/assets/phone-benchmark-android-light.svg" width="600">
</picture>

| | NeuTTS Mini 1 | Phonon 40M | Kokoro-82M |
|---|---:|---:|---:|
| 首次听到语音的时间 | 47 ms | 209 ms | 2,752 ms |
| 实时因子 | 0.095 | 0.193 | 1.081 |
| 峰值内存 | 206 MB | 262 MB | 673 MB |

2026 年 12 月在 43 台 Android 手机上测得的中位数：NeuTTS Mini 1 使用默认线程数，Phonon 40M 使用两个线程（与 Gradium 的 Android 指南一致），Kokoro-82M 使用两个线程。每台手机测试 5 个短英语句子。NeuTTS 与 Phonon 以 8 位模型运行。Kokoro 以完整精度运行，并且把每个句子或从句完整合成，因此它的首次语音要等一句完成后才出现。

使用更早的 16M 音频解码器测得；已发布的 10.7M 解码器更小，实测同样快或更快。

## 选择运行时

| 你想做的事 | 使用 | 模型 | 运行于 |
|---|---|---|---|
| [为 Python 脚本或服务加入语音](#python) | Python，`NeuTTSMini` | NeuTTS Mini 1 | Apple 芯片上的 macOS 13+、Linux x86-64 与 ARM64（glibc 2.28+）、64 位 Windows |
| [在终端生成语音文件](#命令行) | 从源码构建的 `neutts` 工具 | NeuTTS Mini 1 | macOS、Linux、Windows |
| [为 iPhone 或 Mac 应用加入语音](#iphone-与-mac-应用) | 从源码构建的 Swift 包 | NeuTTS Mini 1 | iOS 16+、Apple 芯片上的 macOS 13+ |
| [为 Android 应用加入语音](#android) | 从源码构建的 Android 库（AAR） | NeuTTS Mini 1 | Android 7+，64 位 ARM |
| [从 C、C++ 或其他语言调用](#c-与-c) | 从源码构建的 C 库 | NeuTTS Mini 1 | 上述全部平台 |
| [在设备上克隆音色](#克隆音色) | 以上任意一种 | NeuTTS Mini 1 | 上述全部平台 |
| [带情感地说话](#情感) | PyTorch 或 llama.cpp，`NeuTTS2E` | NeuTTS-2E | macOS、Linux、Windows |

NeuTTS Mini 1 在 Intel 与 AMD 处理器上需要支持 AVX2（Intel 自 2013 年、AMD 自 2015 年起）。在 ARM Linux 上使用 Python 时，需要支持点积与半精度指令的 Armv8.2，例如 Raspberry Pi 5 或 AWS Graviton2。

## 模型

| | NeuTTS Mini 1 | NeuTTS-2E |
|---|---|---|
| **最适合** | 手机与电脑，克隆音色 | 情感表达 |
| **语言** | 9 种：英语、法语、德语、西班牙语、葡萄牙语、意大利语、韩语、中文与日语 | 英语 |
| **音色** | 20 个内置音色，或从录音克隆 | 4 个说话人、6 种情绪与中性 |
| **参数量** | 约 37M | 约 236M |
| **流式** | 支持 | 借助 GGUF 支持 |
| **许可** | NeuTTS Open License 1.1 | Apache 2.0 |

参数量指语音模型本身，不含把其输出转成声音的部分。

| 模型 | Hugging Face |
|---|---|
| NeuTTS Mini 1 | [模型](https://huggingface.co/neuphonic/neutts-mini-1) |
| NeuTTS-2E | [模型](https://huggingface.co/neuphonic/neutts-2e) · [Q8 GGUF](https://huggingface.co/neuphonic/neutts-2e-q8-gguf) · [Q4 GGUF](https://huggingface.co/neuphonic/neutts-2e-q4-gguf) · [在线演示](https://huggingface.co/spaces/neuphonic/neutts-2e) |

更早的模型 NeuTTS-Air 与 NeuTTS-Nano 仍然可用：它们从 2.0.0 起需要 `pip install "neutts[torch]"`，为 1.4.1 编写的代码无需改动即可运行。参阅[示例](https://github.com/neuphonic/neutts/blob/main/examples/README.md)。

### 获取模型

每个 NeuTTS 模型都从受权限保护的 Hugging Face 模型空间下载，使用你自己的账号。每台电脑只需做一次：

1. 在模型页面接受条款：[NeuTTS Mini 1](https://huggingface.co/neuphonic/neutts-mini-1)；对于 NeuTTS-Air、NeuTTS-Nano 与 NeuTTS-2E，则前往它们各自的页面以及 [NeuCodec 的页面](https://huggingface.co/neuphonic/neucodec)。
2. 用 `hf auth login` 登录，或者把 `HF_TOKEN` 设为一个具有读取权限的 [token](https://huggingface.co/settings/tokens)。在终端中，如果你跳过这一步，Python 会向你询问。

对于应用和命令行，可以把文件下载到一个文件夹中：

```sh
runtime/scripts/get_models.sh runtime/models    # --cpu-only 会略去神经网络引擎所需的文件
```

如果你想制作新音色，加上 `--cloning`；如果需要日语，加上 `--japanese`。

Python 也可以使用这个文件夹：`NeuTTSMini("runtime/models")`。永远不要把 token 放进应用里。

## 音色

**NeuTTS Mini 1** 自带 20 个音色（[完整列表](https://github.com/neuphonic/neutts/blob/main/neutts/voices/VOICES.md)）：

| 语言 | 音色 |
| --- | --- |
| 英语 | `arthur`（男，英式）、`nora`（女，美式） |
| 德语 | `jonas`（男）、`lena`（女） |
| 西班牙语 | `javier`（男）、`valeria`（女） |
| 法语 | `camille`（女）、`louis`（男）、`elise`（女） |
| 意大利语 | `giulia`（女）、`luca`（男） |
| 日语 | `haruka`（女）、`ren`（男） |
| 韩语 | `minji`（女）、`junho`（男） |
| 葡萄牙语 | `rafael`（男）、`sofia`（女） |
| 中文 | `wei`（男）、`lin`（女）、`jun`（男） |

音色在与其录音相同的语言中效果最好；不指定 `speaker` 时，每种语言使用为其列出的第一个音色。请使用与你文本语言一致的音色，内置的或克隆的都可以；音色也能说其他语言，但可靠性较低。日语还需要一部词典（107 MB）。在 Python 中，除非你提供了文件夹，否则首次使用日语时会自动下载它；`get_models.sh --japanese` 会把它放进文件夹。要使用你自己的音色，请参阅[克隆音色](#克隆音色)。2.0 版本中的其他音色仍然可用，但会给出警告并指明其替代者。

<details>
<summary>如何录制一段适合克隆的音色</summary>

1. 单声道，16 到 44 kHz，保存为 `.wav` 文件。
2. 最长 20 秒语音。对 NeuTTS Mini 1 来说，5 到 8 秒效果最好。
3. 干净，背景噪声很少或没有。
4. 自然、连贯的语音，停顿少，像日常对话那样。

只有获得说话人的许可，才能克隆声音。

</details>

**NeuTTS-2E** 有四个说话人：`emily`、`paul`、`sophie` 和 `steven`。

## 快速开始

### Python

<details open>
<summary>在 Python 中使用 NeuTTS Mini 1</summary>

```sh
pip install neutts
```

```python
from neutts import NeuTTSMini
import soundfile as sf

tts = NeuTTSMini()    # 打开一次并一直保留

# 整句合成
wav = tts.infer("It costs $5 on 3 May.", speaker="arthur")
sf.write("speech.wav", wav, tts.sample_rate)

# 分块返回，用于在其余部分仍在生成时播放
for chunk in tts.infer_stream("You can hear this before it is finished."):
    ...    # 一个 float32、单声道、24 kHz 采样的 NumPy 数组

# 带每个词的时间（秒）
# 每个词以你书写的原样返回，例如 "$5"；as_written=False 会给出模型朗读的形式
wav, words = tts.infer_with_words("Follow along with me.")
for word in words:
    print(word.text, word.start, word.end)

# 两者兼得：每段音频配上自上一段以来时间已确定的词
for chunk, words in tts.infer_stream_with_words("Follow along with me."):
    ...

# 另一种语言
wav = tts.infer("Das kostet 5 Euro.", language="de")
```

语言：`en`、`fr`、`de`、`es`、`pt`、`it`、`ko`、`zh`、`ja`。

打开模型时的选项，例如 `NeuTTSMini(seed=0)`：

| 选项 | 作用 |
|---|---|
| `language="en-GB"` | 用英式读法读出数字、日期和时间。音色的口音保持不变。单次调用也可以传入 `language`，如上面的最后一个示例。 |
| `seed=0` | 每次调用都使用同一个随机种子。 |
| `n_threads=4` | 设置线程数。默认情况下会为本机挑选一个合适的数量。 |
| `neural_engine="off"` | 在 Mac 上只使用处理器，并跳过额外的下载。 |

在 M2 或更新芯片的 Mac 上，模型的一部分会运行在神经网络引擎上（macOS 14 起部分使用，macOS 15 起全部使用）。它会在处理器朗读的同时在后台加载。当你确定语音即将到来时，调用 `tts.prepare()`：在安静一段时间之后，它会唤醒神经网络引擎。

长文本在 `infer_stream` 或 `infer_stream_with_words` 中传入 `sentences=True` 时会更早开始：它会被逐句合成。

</details>

### 命令行

<details>
<summary>在终端生成语音文件</summary>

该工具从源码构建。你需要 `curl`、CMake 3.20 或更新版本，以及 C++20 编译器（Linux 上为 GCC 11 或更新版本，或 clang 16 或更新版本）。从克隆的项目源码开始（`git clone --recurse-submodules`）：

```sh
cd runtime
cmake -S . -B build -DCMAKE_BUILD_TYPE=Release
cmake --build build -j --config Release
scripts/get_models.sh models
```

```sh
build/neutts --backbone models/neutts-backbone-q8_0.gguf --decoder models/neutts-decoder-q8_0.gguf \
    --voice ../neutts/voices/arthur.mtv --voice-text "People look, but no one ever finds it." \
    --data build/neutts-data --text "Hello from my own computer." --out hello.wav
```

`--voice-text` 是该音色录音中所说的内容：[`voices.json`](https://github.com/neuphonic/neutts/blob/main/neutts/voices/voices.json) 中列出了每个音色对应的文本。加上 `--lang de` 可切换到其他语言，或加上 `--stream` 查看首个音频用了多久。`build/neutts --help` 会列出其余选项。

在 Windows 上，在第一条 `cmake` 命令中加上 `-T ClangCL`；程序随后位于 `build\Release\neutts.exe`。[构建指南](https://github.com/neuphonic/neutts/blob/main/runtime/README.md#build)

</details>

### iPhone 与 Mac 应用

<details>
<summary>为 Swift 应用加入语音</summary>

1. 在装有 Xcode 的 Mac 上构建库并下载模型。从克隆的项目源码开始（`git clone --recurse-submodules`）：

   ```sh
   cd runtime
   scripts/build_apple.sh
   scripts/get_models.sh /path/to/MyApp/Models
   cp ../neutts/voices/arthur.mtv /path/to/MyApp/Models
   ```

2. 在 Xcode 中，选择 **File > Add Package Dependencies > Add Local**，然后选中 `runtime` 文件夹。把其中的 `NeuTTS` 库添加到你的应用。
3. 把 `Models` 作为文件夹（而不是 group）添加到应用目标。它约 200 MB；如果使用 `get_models.sh --cpu-only`，则约 80 MB。请在应用中注明 `arthur.mtv` 的录音来源：参见 [VOICES.md](https://github.com/neuphonic/neutts/blob/main/neutts/voices/VOICES.md)。
4. 添加以下文件：

```swift
import AVFoundation
import NeuTTS

// 在应用运行期间一直保留一个 Speaker。在非主线程中创建它并调用 speak()。
final class Speaker {
    private var model: OpaquePointer?
    private var voice: OpaquePointer?
    private let engine = AVAudioEngine()
    private let player = AVAudioPlayerNode()
    private let format = AVAudioFormat(standardFormatWithSampleRate: Double(NEUTTS_SAMPLE_RATE), channels: 1)!

    init(models: URL) throws {
        let data = Bundle(identifier: "com.neuphonic.NeuTTS")!.path(forResource: "neutts-data", ofType: nil)!
        let path = { models.appendingPathComponent($0).path }
        var options = neutts_options_default()
        let opened = data.withCString { data in
            options.data_dir = data
            return neutts_model_open(path("neutts-backbone-q8_0.gguf"), path("neutts-decoder-q8_0.gguf"), &options, &model)
        }
        guard opened == NEUTTS_OK,
              neutts_voice_open(model, path("arthur.mtv"), "People look, but no one ever finds it.", "en", &voice) == NEUTTS_OK
        else { fatalError(String(cString: neutts_last_error())) }

        engine.attach(player)
        engine.connect(player, to: engine.mainMixerNode, format: format)
        try engine.start()
        player.play()
    }

    // 每个音频片段生成后立即播放。
    func speak(_ text: String) {
        _ = neutts_synthesize_stream(model, voice, text, "en", 0, { samples, count, user in
            Unmanaged<Speaker>.fromOpaque(user!).takeUnretainedValue().play(samples!, count)
            return 1   // 返回 0 可提前停止
        }, Unmanaged.passUnretained(self).toOpaque(), nil)
    }

    private func play(_ samples: UnsafePointer<Float>, _ count: Int) {
        let buffer = AVAudioPCMBuffer(pcmFormat: format, frameCapacity: AVAudioFrameCount(count))!
        buffer.frameLength = AVAudioFrameCount(count)
        buffer.floatChannelData![0].update(from: samples, count: count)
        player.scheduleBuffer(buffer)
    }
}
```

然后：

```swift
let models = Bundle.main.url(forResource: "Models", withExtension: nil)!
let speaker = try Speaker(models: models)
speaker.speak("Hello from my iPhone.")
```

神经网络引擎用于 2021 年起的 iPhone 和 2022 年起的 Mac，需要 iOS 17 或 macOS 14（全部启用需 iOS 18 或 macOS 15）。应用首次运行时，设备会在处理器朗读的同时在后台准备神经网络引擎所需的文件。

应用也可以在首次运行时下载模型，而不是随应用携带它。[Swift 指南](https://github.com/neuphonic/neutts/blob/main/runtime/swift/README.md)

</details>

### Android

<details>
<summary>为 Android 应用加入语音</summary>

该库提供 C 接口，下面的两个文件把它连接到 Kotlin。

1. 构建库并下载模型。构建需要 Android NDK（r28 或更新版本）、带平台的 Android SDK、JDK、CMake 3.20 或更新版本、GCC 或 clang、`make`、`curl`、`zip`、`unzip` 与 `python3`。从克隆的项目源码开始（`git clone --recurse-submodules`）：

   ```sh
   cd runtime
   export ANDROID_NDK=/path/to/ndk
   export ANDROID_HOME=/path/to/sdk
   scripts/build_android.sh
   scripts/get_models.sh --cpu-only models
   ```

2. 把 `dist/android/neutts.aar` 复制到 `app/libs`。把 `models` 里的两个 `.gguf` 文件以及 `../neutts/voices/arthur.mtv` 复制到 `app/src/main/assets`。请在应用中注明 `arthur.mtv` 的录音来源：参见 [VOICES.md](https://github.com/neuphonic/neutts/blob/main/neutts/voices/VOICES.md)。
3. 在 `app/build.gradle.kts` 中：

   ```kotlin
   android {
       defaultConfig { ndk { abiFilters += "arm64-v8a" } }
       buildFeatures { prefab = true }
       externalNativeBuild { cmake { path = file("src/main/cpp/CMakeLists.txt") } }
   }
   dependencies { implementation(files("libs/neutts.aar")) }
   ```

4. 在 `app/src/main/cpp/CMakeLists.txt` 中：

   ```cmake
   cmake_minimum_required(VERSION 3.22)
   project(speaker CXX)
   find_package(neutts REQUIRED CONFIG)
   add_library(speaker SHARED speaker.cpp)
   target_link_libraries(speaker neutts::neutts)
   ```

5. 添加下面两个文件。如果你的包名不是 `com.example.app`，请在两个文件中一并修改：

`app/src/main/cpp/speaker.cpp`

```cpp
#include <jni.h>
#include <neutts.h>
#include <string>

static neutts_model * model = nullptr;
static neutts_voice * voice = nullptr;

// folder：应用的文件目录，其中包含两个 .gguf 文件、arthur.mtv 与 neutts-data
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

`Speaker.kt`

```kotlin
package com.example.app

import android.content.Context
import android.media.AudioFormat
import android.media.AudioTrack
import java.io.File

// 在应用运行期间一直保留一个 Speaker。在非主线程中创建它并调用 say()。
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

    // 库读取的是文件，而 assets 不是文件：复制一次即可。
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

然后，在后台线程中：

```kotlin
val speaker = Speaker(context)
speaker.say("Hello from my Android phone.")
```

要在音频仍在生成时播放，请改用 `neutts_synthesize_stream`，写法见 [C 示例](#c-与-c)。[Android 指南](https://github.com/neuphonic/neutts/blob/main/runtime/README.md#phones)

</details>

### C 与 C++

<details>
<summary>使用 C 库</summary>

C 接口只有一个头文件 [`neutts.h`](https://github.com/neuphonic/neutts/blob/main/runtime/include/neutts.h)。任何能调用 C 的语言都可以使用它。从克隆的项目源码开始（`git clone --recurse-submodules`）：

```sh
cd runtime
cmake -S . -B build -DCMAKE_BUILD_TYPE=Release -DNEUTTS_SHARED=ON
cmake --build build -j --config Release
scripts/get_models.sh models
```

`runtime` 文件夹中的 `hello.c`：

```c
#include <stdio.h>
#include "neutts.h"

static int on_audio(const float *samples, size_t count, void *file) {
    fwrite(samples, sizeof(float), count, file);   // 或者直接播放：单声道、24 kHz、-1 到 1
    return 1;                                      // 返回 0 可提前停止
}

int main(void) {
    neutts_options options = neutts_options_default();
    options.data_dir = "build/neutts-data";

    neutts_model *model = NULL;
    neutts_voice *voice = NULL;
    if (neutts_model_open("models/neutts-backbone-q8_0.gguf", "models/neutts-decoder-q8_0.gguf", &options, &model) != NEUTTS_OK ||
        neutts_voice_open(model, "../neutts/voices/arthur.mtv", "People look, but no one ever finds it.", "en", &voice) != NEUTTS_OK) {
        fprintf(stderr, "%s\n", neutts_last_error());
        return 1;
    }

    FILE *file = fopen("hello.f32", "wb");
    neutts_synthesize_stream(model, voice, "Hello from my own computer.", "en", 0, on_audio, file, NULL);
    fclose(file);

    neutts_voice_close(voice);
    neutts_model_close(model);
    return 0;
}
```

在 macOS 或 Linux 上：

```sh
cc hello.c -Iinclude -Lbuild -lneutts -Wl,-rpath,build -o hello
./hello    # 写出 hello.f32：原始浮点采样，单声道，24 kHz
```

打开一次模型并重复使用。`neutts_synthesize` 一次性返回整句，并附带词级时间戳。[运行时指南](https://github.com/neuphonic/neutts/blob/main/runtime/README.md)

</details>

### 克隆音色

<details>
<summary>用 NeuTTS Mini 1 克隆音色</summary>

你需要一段几秒钟的[好录音](#音色)（5 到 8 秒效果最好），以及其中说出的每一个词。一切都在你自己的设备上运行。制作音色只需做一次。

在 Python 中：

```python
from neutts import NeuTTSMini
import soundfile as sf

tts = NeuTTSMini()
tts.add_voice("me", "me.wav", "Every word I say in the recording.", save_as="me.mtv")
sf.write("cloned.wav", tts.infer("This is my own voice.", speaker="me"), tts.sample_rate)
```

第一次使用录音会下载音色编码器（50 MB）。下次改为添加已保存的音色文件即可，它不再需要编码器：`tts.add_voice("me", "me.mtv", "Every word I say in the recording.")`。如果录音是另一种语言，加上 `language="de"`。这个音色也能说其他语言。`tts.remove_voice("me")` 会释放你不再需要的音色。

NeuTTS 会裁剪录音并均衡其音量。请先剪掉任何持续数秒的停顿。如果这份录音本可以做出更好的音色，警告会说明原因。

在[命令行](#命令行)中，先执行 `scripts/get_models.sh --cloning models`，然后：

```sh
build/neutts --backbone models/neutts-backbone-q8_0.gguf --decoder models/neutts-decoder-q8_0.gguf \
    --encoder models/neutts-voice-encoder-q8_0.gguf --clone me.wav --voice me.mtv \
    --voice-text "Every word I say in the recording." \
    --data build/neutts-data --text "This is my own voice." --out cloned.wav
```

在应用中，或在 C 中：

```c
// samples：float，单声道，-1 到 1。写出 me.mtv，neutts_voice_open 可以像任何其他音色一样打开它。
neutts_voice_create(model, "models/neutts-voice-encoder-q8_0.gguf", samples, count, sample_rate,
                    "Every word I say in the recording.", "en", "me.mtv");
```

只有制作该音色的应用或电脑需要编码器。你也可以在电脑上制作 `me.mtv`，然后随应用一起分发。

只有获得说话人的许可，才能克隆声音。

</details>

### 情感

<details>
<summary>用 NeuTTS-2E 带情感地说话</summary>

NeuTTS-2E 是一个单独的模型，使用英语。

```sh
pip install "neutts[torch]"
```

```python
from neutts import NeuTTS2E
import soundfile as sf

tts = NeuTTS2E()
wav = tts.infer("I can't believe it's finally here!", speaker="emily", emotion="happy")
sf.write("speech.wav", wav, 24000)
```

情绪包括 `angry`、`disgusted`、`fearful`、`happy`、`neutral`、`sad` 与 `surprised`。

或者，从克隆的项目源码运行：

```sh
python -m examples.basic_example_emotions \
    --input_text "I can't believe it's finally here!" --speaker emily --emotion happy
```

要流式输出，请执行 `pip install "neutts[all]"`（它会加入 llama.cpp 与 ONNX Runtime），然后配合 GGUF 文件运行 `examples.basic_streaming_example_emotions`。[示例指南](https://github.com/neuphonic/neutts/blob/main/examples/README.md#gguf-backbones) 给出了为你的电脑安装 llama.cpp 的最快方式。

[观看 NeuTTS-2E 演示](https://github.com/user-attachments/assets/07bf3eaf-2ade-47c4-9d8e-82b583bfbd88)

</details>

## 常见问题

**我需要 GPU 吗？** 不需要。NeuTTS Mini 1 是为普通手机或电脑的处理器设计的，在 Apple 设备上还会使用神经网络引擎。

**可以离线工作吗？** 可以，只要模型已经在设备上。你的文本与音频都留在设备上。

**NeuTTS Mini 1 会发送什么吗？** 匿名使用计数可以通过 `NEUTTS_TELEMETRY=0` 关闭，需在第一次打开模型之前设置。参见我们的[隐私政策](https://neuphonic.com/legal/privacy-policy)。

**数字和日期怎么读？** NeuTTS Mini 1 会按你选择的语言把它们完整写出来。

**每次会得到相同的音频吗？** 每次调用都会打印所使用的随机种子。在 NeuTTS Mini 1 上，相同的文本、音色与 `seed`，在相同的新打开模型和相同的电脑上会产生相同音频。

**文本可以多长？** NeuTTS Mini 1 单次最多朗读 30 秒：明显更长的文本会被拒绝，到达上限的音频会在该处停止并给出警告。请按句子或段落拆分长文本，或用 `sentences=True` 流式合成。NeuTTS-2E 一次大约处理 30 秒音频。

**可以在多个进程中使用同一个模型吗？** 请在每个进程中各自打开模型。使用 `multiprocessing` 时，采用 `spawn` 启动方式，或在 worker 内部打开模型。

## 从源码构建

`pip install .` 会构建 NeuTTS Mini 1 的引擎，因此它需要 git 与 C++20 编译器（Linux 上为 GCC 11 或更新版本，或 clang 16 或更新版本）。pip 会自行获取 CMake。

| 系统 | 需要先安装 |
|---|---|
| macOS | `xcode-select --install` |
| Ubuntu 或 Debian | `sudo apt install build-essential git` |
| Windows | [Git](https://git-scm.com/downloads/win)，以及带 **Desktop development with C++** 和 **C++ Clang tools for Windows** 的 Visual Studio 2022。Visual Studio 2026 目前尚不可用。 |

| 如果提示 | 处理方式 |
|---|---|
| `CMAKE_CXX_COMPILER not set` | 安装上面的编译器，然后重试。 |
| `Visual Studio's C++ Clang tools are not installed` | 在 Visual Studio Installer 中安装它们。缺少它们时，NeuTTS 会安装但不含 Mini 1 的引擎。 |

构建还会下载源代码，因此需要网络连接。

## 指南

- [运行时](https://github.com/neuphonic/neutts/blob/main/runtime/README.md)：构建选项、手机与神经网络引擎
- [Swift](https://github.com/neuphonic/neutts/blob/main/runtime/swift/README.md)：iPhone 与 Mac 应用，以及如何在应用内下载模型
- [示例](https://github.com/neuphonic/neutts/blob/main/examples/README.md)：各模型的脚本，以及一个 [notebook](https://github.com/neuphonic/neutts/blob/main/examples/interactive_example.ipynb)

遇到问题？请[提交 issue](https://github.com/neuphonic/neutts/issues)，并附上你的版本、设备与一段简短的示例。

## 参与 NeuTTS 开发

PyAudio 需要先安装 PortAudio：macOS 上执行 `brew install portaudio`，Ubuntu 或 Debian 上执行 `sudo apt install portaudio19-dev`。

```sh
pip install -r requirements-dev.txt
pip install -e ".[all]"
pre-commit install
pytest tests/
```

`RUN_SLOW=true pytest tests/` 还会加载每一个官方模型与编解码器。

## 许可

Copyright 2025-2026 Neuphonic Limited。

代码、NeuTTS Mini 1 与 NeuTTS-Nano 采用 [NeuTTS Open License 1.1](https://github.com/neuphonic/neutts/blob/main/LICENSE)。NeuTTS-Air 与 NeuTTS-2E 采用 Apache 2.0。NeuTTS Mini 1 的模型文件包含 [Qwen3-TTS](https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-Base) 的部分内容（Apache 2.0），其内置音色由开放许可的录音制作：参见 [THIRD_PARTY_NOTICES.md](https://github.com/neuphonic/neutts/blob/main/THIRD_PARTY_NOTICES.md) 与 [VOICES.md](https://github.com/neuphonic/neutts/blob/main/neutts/voices/VOICES.md)。运行时的第三方代码列于其[声明](https://github.com/neuphonic/neutts/blob/main/runtime/THIRD_PARTY_NOTICES.md)，Python 包的第三方代码列于 [THIRD_PARTY_NOTICES.md](https://github.com/neuphonic/neutts/blob/main/THIRD_PARTY_NOTICES.md)。

请不要用这些模型欺骗或伤害他人。我们唯一的网站是 [neuphonic.com](https://neuphonic.com)：诸如 neutts.com 之类的站点并非我们所有。