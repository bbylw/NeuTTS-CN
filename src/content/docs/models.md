## 两个模型

| | NeuTTS Mini 1 | NeuTTS-2E |
|---|---|---|
| **最适合** | 手机与电脑，克隆音色 | 情感表达 |
| **语言** | 9 种：英语、法语、德语、西班牙语、葡萄牙语、意大利语、韩语、中文、日语 | 英语 |
| **音色** | 20 个内置音色，或从录音克隆 | 4 个说话人、6 种情绪与中性 |
| **参数量** | 约 37M | 约 236M |
| **流式** | 支持 | 借助 GGUF 支持 |
| **许可** | NeuTTS Open License 1.1 | Apache 2.0 |

参数量指语音模型本身，不含把其输出转成声音的解码器部分。

### NeuTTS Mini 1

- 80 MB 下载量，九种语言，无需 GPU。
- 支持流式合成、几秒钟录音的音色克隆、逐词时间戳。
- 在 Apple 芯片上可使用神经网络引擎；在 Android 上针对 arm64 提供分级 CPU 内核。
- 20 个内置音色覆盖全部九种语言，每个语言列表的第一个音色即该语言默认音色。

### NeuTTS-2E

- 单独的英语情感模型，参数量约 236M。
- 4 个固定说话人：`emily`、`paul`、`sophie`、`steven`；7 种情绪标签：`angry`、`disgusted`、`fearful`、`happy`、`neutral`、`sad`、`surprised`。
- 需要 `pip install "neutts[torch]"`；流式需要 `pip install "neutts[all]"` 与 GGUF 权重。
- 单次大约处理 30 秒音频。

## 模型文件与下载地址

| 模型 | Hugging Face |
|---|---|
| NeuTTS Mini 1 | [模型](https://huggingface.co/neuphonic/neutts-mini-1) |
| NeuTTS-2E | [模型](https://huggingface.co/neuphonic/neutts-2e) · [Q8 GGUF](https://huggingface.co/neuphonic/neutts-2e-q8-gguf) · [Q4 GGUF](https://huggingface.co/neuphonic/neutts-2e-q4-gguf) · [在线演示](https://huggingface.co/spaces/neuphonic/neutts-2e) |

更早的 NeuTTS-Air 与 NeuTTS-Nano 仍然可用：从 2.0.0 起需要 `pip install "neutts[torch]"`，为 1.4.1 编写的代码无需改动即可运行。

## 七种使用方式

| 你想做的事 | 使用方式 | 模型 | 平台 |
|---|---|---|---|
| 在 Python 脚本或服务里加入语音 | Python，`NeuTTSMini` | NeuTTS Mini 1 | Apple 芯片上的 macOS 13+、Linux x86-64 与 ARM64（glibc 2.28+）、64 位 Windows |
| 在终端生成语音文件 | 从源码构建的 `neutts` 工具 | NeuTTS Mini 1 | macOS、Linux、Windows |
| 在 iPhone 或 Mac 应用里加入语音 | 从源码构建的 Swift 包 | NeuTTS Mini 1 | iOS 16+、Apple 芯片上的 macOS 13+ |
| 在 Android 应用里加入语音 | 从源码构建的 Android 库（AAR） | NeuTTS Mini 1 | Android 7+，64 位 ARM |
| 从 C、C++ 或其他语言调用 | 从源码构建的 C 库 | NeuTTS Mini 1 | 上述全部平台 |
| 在设备上克隆音色 | 以上任意一种 | NeuTTS Mini 1 | 上述全部平台 |
| 带情感地说话 | PyTorch 或 llama.cpp，`NeuTTS2E` | NeuTTS-2E | macOS、Linux、Windows |

## 硬件要求

- **Intel 与 AMD**：需要 AVX2（Intel 自 2013 年、AMD 自 2015 年起的处理器）。
- **ARM Linux**：Python 运行时需要 Armv8.2 的点积与半精度指令，例如 Raspberry Pi 5 或 AWS Graviton2；从源码构建时可用 `-DGGML_CPU_ARM_ARCH=armv8.2-a+dotprod+fp16` 启用。
- **Apple 设备**：采用 int8 矩阵指令的芯片（2021 年起的 iPhone、2022 年起的 Mac）可在神经网络引擎上运行提示处理与音频解码器，需要 iOS 17 / macOS 14（全部启用需要 iOS 18 / macOS 15）。

## 获取模型

每个 NeuTTS 模型都从受权限保护的 Hugging Face 模型页下载，使用你自己的账号。每台电脑只需做一次：

1. 在模型页面接受条款：[NeuTTS Mini 1](https://huggingface.co/neuphonic/neutts-mini-1)；NeuTTS-Air、NeuTTS-Nano 与 NeuTTS-2E 各有自己的页面，此外还需要接受 [NeuCodec](https://huggingface.co/neuphonic/neucodec) 的条款。
2. 用 `hf auth login` 登录，或把 `HF_TOKEN` 设为一个具有读取权限的 [token](https://huggingface.co/settings/tokens)。在终端里跳过这一步时，Python 会主动询问。

### 为应用与命令行准备文件夹

```sh
runtime/scripts/get_models.sh runtime/models    # --cpu-only 会略去神经网络引擎所需文件
```

- `--cloning`：额外下载音色编码器（50 MB），用于制作新音色。
- `--japanese`：额外下载日语词典（107 MB），仅日语文本需要。
- `--cpu-only`：不下载神经网络引擎的 Core ML 模型；完整下载约 200 MB，仅 CPU 约 80 MB。
- `--repo` 与 `--revision`：指定其他模型或版本。

脚本需要 `curl`，使用你的 Hugging Face token（`HF_TOKEN`，或 `hf auth login` 保存的 token），或直接询问你，并校验每个文件。

Python 也可以直接使用这个文件夹：`NeuTTSMini("runtime/models")`。**永远不要把 token 放进应用里。**

### 模型文件夹包含什么

| 文件 | 作用 | 大小 |
|---|---|---|
| `neutts-backbone-q8_0.gguf` | 主干模型 | 随下载提供 |
| `neutts-decoder-q8_0.gguf` | 音频解码器（已发布版本为 10.7M 参数） | 随下载提供 |
| `neutts-backbone-q8_0.prefill.mlmodelc/` | 神经网络引擎用的提示处理模型（iOS 18 / macOS 15） | 58 MB |
| `neutts-decoder-q8_0.seanet*.mlmodelc/`、`.seanetp*.mlmodelc/` | 神经网络引擎用的解码器模型（iOS 17 / macOS 14） | 64 MB |
| `neutts-voice-encoder-q8_0.gguf` | 音色编码器，仅制作新音色时需要 | 50 MB |
| `japanese/` | 日语词典（Open JTalk 1.11） | 107 MB |

在支持 int8 矩阵指令的 Apple 芯片上，首次加载还会在旁边写一份为 CPU 重排的权重副本（约 50 MB，支持 SME 的芯片约 90 MB）；若模型文件所在位置只读，则写入系统缓存目录。删除后库会自动重新生成。