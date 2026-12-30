## 适用场景

命令行工具 `neutts` 从源码构建，用于在终端里把文本合成为 WAV 文件，也支持从录音制作音色文件（`.mtv`）。

## 构建前提

需要：

- `curl`
- CMake 3.20 或更新版本
- C++20 编译器：Linux 上为 GCC 11 或更新版本，或 clang 16 或更新版本；Apple 平台为 Apple clang；Windows 上为 clang-cl

## 构建

从项目源码开始（`git clone --recurse-submodules`）：

```sh
cd runtime
cmake -S . -B build -DCMAKE_BUILD_TYPE=Release
cmake --build build -j --config Release
scripts/get_models.sh models
```

构建过程会下载 ICU 78.3 的源码（用于文本前端），校验固定哈希后只编译前端用到的数据：0.8 MB 而非 33 MB，并直接编入库中，因此无需随程序分发数据文件。ggml 是固定提交的子模块；若子模块缺失，构建会下载同一提交并校验其哈希。

### Windows

在第一条 `cmake` 命令中加上 `-T ClangCL`，可执行文件位于 `build\Release\neutts.exe`。

### ARM Linux

对同时支持点积与半精度指令的处理器（如 Raspberry Pi 5、AWS Graviton2 及更新型号），加上 `-DGGML_CPU_ARM_ARCH=armv8.2-a+dotprod+fp16`，引擎会快很多。

### 其他构建选项

| 选项 | 作用 |
|---|---|
| `-DNEUTTS_SHARED=ON` | 构建 `libneutts` 动态库，仅导出 `neutts_*` 接口 |
| `-DNEUTTS_ICU=OFF` | 使用系统的 ICU 78（macOS 上还需 `-DICU_ROOT=$(brew --prefix icu4c@78)`） |
| `-DNEUTTS_JAPANESE=OFF` | 不编译日语支持 |
| `-DNEUTTS_TELEMETRY_DEFAULT=-1` | 构建时默认关闭遥测 |

## 下载模型

模型文件位于 [Hugging Face](https://huggingface.co/neuphonic/neutts-mini-1)，需要先在页面接受条款，然后执行：

```sh
scripts/get_models.sh models        # --cpu-only 会略去神经网络引擎的模型
```

可选参数：

| 参数 | 作用 |
|---|---|
| `--cpu-only` | 不下载神经网络引擎使用的 Core ML 模型 |
| `--cloning` | 额外下载 50 MB 的音色编码器 |
| `--japanese` | 额外下载 107 MB 的日语词典 |
| `--repo`、`--revision` | 指定其他模型名或版本 |

脚本需要 `curl`，使用你的 Hugging Face token（`HF_TOKEN`，或 `hf auth login` 保存的），或直接询问你，并校验每个文件。

## 合成语音

```sh
build/neutts --backbone models/neutts-backbone-q8_0.gguf --decoder models/neutts-decoder-q8_0.gguf \
    --voice ../neutts/voices/arthur.mtv --voice-text "People look, but no one ever finds it." \
    --data build/neutts-data --text "Hello from my own computer." --out hello.wav
```

- `--voice-text` 是该音色录音中所说的内容；[`voices.json`](https://github.com/neuphonic/neutts/blob/main/neutts/voices/voices.json) 列出了每个内置音色对应的文本。
- 加上 `--lang de` 可切换到其他语言；加上 `--stream` 会显示首个音频片段用了多久。
- 程序会在标准错误输出音频时长、耗时、实时因子（RTF）、首个音频延迟以及运行在 CPU 还是神经网络引擎上。
- `build/neutts --help` 列出全部选项。

### 选项一览

| 选项 | 说明 |
|---|---|
| `--backbone FILE` | 主干模型文件 |
| `--decoder FILE` | 音频解码器文件 |
| `--voice FILE` | 音色文件（`.mtv`） |
| `--voice-text TEXT` | 音色录音的原文 |
| `--voice-lang LANG` | 音色录音的语言，默认 `en` |
| `--text TEXT` | 要合成的文本；`@file` 表示从文件读取 |
| `--lang LANG` | 文本语言，默认 `en` |
| `--out FILE.wav` | 输出 WAV 文件 |
| `--seed N` | 随机种子 |
| `--threads N` | 线程数 |
| `--data DIR` | 文本前端数据目录（构建生成的 `neutts-data`） |
| `--stream` | 流式合成并报告首个音频时间 |
| `--show-text` | 打印归一化后送给模型的文本 |
| `--neural-engine wait\|background\|off` | 神经网络引擎加载策略 |
| `--show-telemetry` | 统计本次运行并打印将要上报的使用报告；工具本身不上报 |
| `--version` | 显示版本 |
| `--help` | 显示用法 |

## 从录音制作音色

先用 `scripts/get_models.sh --cloning models` 下载音色编码器，然后：

```sh
build/neutts --backbone models/neutts-backbone-q8_0.gguf --decoder models/neutts-decoder-q8_0.gguf \
    --encoder models/neutts-voice-encoder-q8_0.gguf --clone me.wav --voice me.mtv \
    --voice-text "Every word I say in the recording." \
    --data build/neutts-data --text "This is my own voice." --out cloned.wav
```

`--clone` 接受 16、24 或 32 位的 WAV 文件；录音建议为一个人的语音、5 到 8 秒、至多 20 秒，`--voice-text` 必须是录音中说的每一个词。生成 `me.mtv` 后，可以像任何内置音色一样用 `--voice me.mtv` 调用它。只允许克隆你有权使用的声音。

## 日语与限制

- 日语（`ja`）需要词典文件夹 `japanese`（107 MB），由 `scripts/get_models.sh --japanese` 放在模型文件旁边；缺失时会给出提示。
- 单次调用最多朗读 30 秒：更长的文本被拒绝，或音频在到达上限时停止。请按句子或段落拆分，或通过 C 接口逐句流式合成。
- 音色在与其录音相同的语言中效果最好；内置音色或克隆音色也可以说其他语言，但可靠性较低。
- 语言代码：`en`（或 `en-GB` 使用英式数字、日期、时间读法）、`fr`、`de`、`es`、`pt`、`it`、`ko`、`zh`、`ja`。

## 遥测

命令行工具自身不上报使用统计；`--show-telemetry` 只是统计本次运行并打印将要上报的报告内容。iPhone、Mac 与 Android 库以及 Python 包会上报匿名使用计数（调用次数、语言、速度与错误），从不包含文本或音频。设置 `NEUTTS_TELEMETRY=0` 或 `DO_NOT_TRACK=1` 可关闭。