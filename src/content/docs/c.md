## 概览

C 接口只有一个头文件 [`neutts.h`](https://github.com/neuphonic/neutts/blob/main/runtime/include/neutts.h)，任何能调用 C 的语言都可以使用它。文本以纯 UTF-8 传入，数字、日期、符号与缩写由前端按语言写出。可能失败的函数返回 `neutts_status`，`neutts_last_error()` 解释调用线程上最近一次失败。

## 构建库

从项目源码开始（`git clone --recurse-submodules`）：

```sh
cd runtime
cmake -S . -B build -DCMAKE_BUILD_TYPE=Release -DNEUTTS_SHARED=ON
cmake --build build -j --config Release
scripts/get_models.sh models
```

`-DNEUTTS_SHARED=ON` 构建动态库 `libneutts`，只导出 `neutts_*` 接口。

## 完整示例

`runtime` 文件夹下的 `hello.c`：

```c
#include <stdio.h>
#include "neutts.h"

static int on_audio(const float *samples, size_t count, void *file) {
    fwrite(samples, sizeof(float), count, file);   // 或直接播放：单声道、24 kHz、-1 到 1
    return 1;                                      // 返回 0 提前停止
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

打开一次模型并重复使用。`neutts_synthesize` 一次性返回整句，并附带词级时间戳。

## 接口地图

### 模型与选项

| 函数 | 说明 |
|---|---|
| `neutts_options_default()` | 返回带默认值的选项结构，自定义前请始终从它开始 |
| `neutts_model_open(backbone_path, decoder_path, options, out_model)` | 打开模型 |
| `neutts_model_close(model)` | 关闭模型 |
| `neutts_model_compute(model)` | 下一次合成将运行在 CPU、CPU（神经网络引擎加载中）还是神经网络引擎 |
| `neutts_model_prepare(model)` | 预计马上要合成时调用，立即返回，在后台唤醒神经网络引擎与 CPU，不改变音频 |
| `neutts_supports_language(model, language)` | 当前构建是否支持该语言 |
| `neutts_version()`、`neutts_last_error()` | 版本与最近一次错误信息 |

`neutts_options` 字段：

| 字段 | 说明 |
|---|---|
| `n_threads` | `<= 0` 表示使用本机默认值 |
| `data_dir` | 文本前端数据目录；`NULL` 表示使用主干模型所在文件夹 |
| `neural_engine` | `NEUTTS_NEURAL_ENGINE_BACKGROUND`（默认，后台加载）、`AT_OPEN`（打开时加载）或 `OFF`（仅 CPU） |
| `telemetry` | `1` 统计使用情况，`0` 不统计 |

### 音色

| 函数 | 说明 |
|---|---|
| `neutts_voice_open(model, voice_path, transcript, language, out_voice)` | 打开 `.mtv` 音色及其录音原文 |
| `neutts_voice_open_ex(...)` | 同上，额外返回 `NEUTTS_VOICE_WARN_TRANSCRIPT`（原文词数与制作音色时不一致） |
| `neutts_voice_close(voice)` | 关闭音色；请在关闭模型之前关闭它的音色 |
| `neutts_voice_create(model, encoder_path, samples, n_samples, sample_rate, transcript, language, out_path)` | 从录音制作 `.mtv` 音色 |
| `neutts_voice_create_ex(...)` | 同上，并通过 `out_warnings` 返回可能的问题位 |

### 合成

| 函数 | 说明 |
|---|---|
| `neutts_synthesize(model, voice, text, language, seed, out_audio)` | 整句合成，返回带词级时间戳的音频 |
| `neutts_synthesize_stream(..., on_audio, user, out_audio)` | 边生成边回调，返回 0 可提前停止 |
| `neutts_synthesize_stream_words(..., on_audio, on_word, user, out_audio)` | 流式并在每个词的时间确定时回调 |
| `neutts_synthesize_stream_sources(..., on_audio, on_sources, on_word, user, out_audio)` | 额外回调每个词在原文中的字节区间 |
| `neutts_synthesize_stream_ex(..., options, on_audio, on_sources, on_word, user, out_audio)` | 完整版本，支持 `sentences` 逐句合成 |

### 音频结果

| 函数 | 说明 |
|---|---|
| `neutts_audio_samples(audio, out_n_samples)` | 取得采样指针：24 kHz 单声道，范围 -1 到 1 |
| `neutts_audio_word_count(audio)` | 词数 |
| `neutts_audio_word(audio, index, out_text, out_start_s, out_end_s)` | 某个词的文本与起止秒数 |
| `neutts_audio_word_source(model, audio, index, out_begin, out_end)` | 某个词在原文中的字节区间 |
| `neutts_audio_cut_short(audio)` | 音频是否在 30 秒上限处被截断 |
| `neutts_audio_compute(audio)` | 本次音频由 CPU 还是神经网络引擎产生 |
| `neutts_audio_free(audio)` | 释放音频 |
| `neutts_normalise(model, text, language, out_text)` | 查看归一化后送给模型的文本；用 `neutts_string_free` 释放 |

## 逐句流式合成

长文本逐句合成时音频更早开始，句子之间的停顿通常也更短：

```c
neutts_stream_options stream = neutts_stream_options_default();
stream.sentences = 1;
neutts_synthesize_stream_ex(model, voice, text, "en", 0, &stream, on_audio, NULL, NULL, user, NULL);
```

`sentences = 1` 时：

- 每个句子的音频与用相同种子单独调用时一致；中文句子超过约 19 秒、日语句子超过约 26 秒时不会拆分。
- 30 秒上限按句计算；文本最多 2,000 个字符，或无可断句空格时 600 个字符。
- 句号、感叹号、问号（含全角形式）结束一个句子；姓名首字母（如 `J. Smith`）和某些缩写的点也会结束一句，省略号不会。

## 语言与限制

- 语言为 ISO 639-1 代码：`en`、`fr`、`de`、`es`、`pt`、`it`、`ko`、`zh`、`ja`。
- `en-GB` 用英式读法读数字、日期与时间，`en` 用美式；音色口音不变。
- 日语需要词典文件夹 `japanese`，放在模型文件旁边或 `data_dir` 中。
- 单次调用最多 30 秒：明显更长的文本返回 `NEUTTS_ERR_INVALID_ARG`，达到上限的音频停止并可由 `neutts_audio_cut_short` 检测。
- 同一模型上的调用依次执行，请先关闭音色再关闭模型。

## 从录音制作音色

```c
// samples: float，单声道，-1 到 1。写出 me.mtv，neutts_voice_open 可像其他音色一样打开它。
neutts_voice_create(model, "models/neutts-voice-encoder-q8_0.gguf", samples, count, sample_rate,
                    "Every word I say in the recording.", "en", "me.mtv");
```

- `encoder_path` 指向 `neutts-voice-encoder-q8_0.gguf`，仅本次调用读取。
- `samples` 为单人语音，8,000 到 192,000 Hz 之间的采样率，至多 20 秒；5 到 8 秒最像本人，约 3 秒时首次出声最快。
- `transcript` 必须是录音中说的每一个词。
- 只有制作音色的设备需要编码器；也可以在电脑上做好 `me.mtv` 后随应用分发。

`neutts_voice_create_ex` 返回的警告位：

| 位 | 含义 |
|---|---|
| `NEUTTS_VOICE_WARN_SHORT` | 语音不足 3 秒，音色不太像本人 |
| `NEUTTS_VOICE_WARN_LONG` | 语音超过 15 秒，每次请求都会更慢 |
| `NEUTTS_VOICE_WARN_EDGE_NOISE` | 第一个词之前或最后一个词之后可能有杂音 |
| `NEUTTS_VOICE_WARN_TIMING` | 部分词的时间可能不准 |
| `NEUTTS_VOICE_WARN_TRANSCRIPT` | 原文看起来不是录音所说的内容 |
| `NEUTTS_VOICE_WARN_NOISY` | 有持续噪声，音色也会带有 |
| `NEUTTS_VOICE_WARN_PHONE` | 音质像电话通话，音色也会带有 |
| `NEUTTS_VOICE_WARN_ECHO` | 回声较多，音色也会带有 |

只允许克隆你有权使用的声音。