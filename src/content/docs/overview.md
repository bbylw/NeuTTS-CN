## 什么是 NeuTTS

**NeuTTS 是一组运行在你自己设备上的小型语音模型**，由 [Neuphonic](https://neuphonic.com) 推出，并附带 Python、Swift、Android 与 C 四种语言的运行代码。

最新成员 **NeuTTS Mini 1** 面向手机、笔记本和服务器：从 80 MB 的下载量出发，无需 GPU，即可朗读九种语言；支持流式输出，能从几秒钟的录音克隆音色，并为每个词给出时间戳。

## 核心特性

- **小**：NeuTTS Mini 1 的模型下载量为 80 MB。
- **开口快**：句子的其余部分还在生成时，音频就已经开始流出。
- **九种语言**：英语、法语、德语、西班牙语、葡萄牙语、意大利语、韩语、中文与日语。
- **纯文本输入**：数字、日期、时间和价格在全部九种语言中都会按各自语言的读法完整读出。
- **词级时间戳**：知道每个词在何时被说出，并且以你书写的词形返回，可用于字幕或高亮。
- **音色克隆**：NeuTTS Mini 1 能在设备本地从几秒钟音频复制一个声音。

## 成绩

NeuTTS Mini 1 在 [Open TTS Leaderboard](https://huggingface.co/spaces/hf-audio/open_tts_leaderboard?model=neuphonic/neutts-mini-1) 上（2026 年 12 月 23 日）九种语言综合排名第一：

| 评测项 | 平均错误率 |
| --- | ---: |
| 内置音色 | 2.36% |
| 音色克隆 | 1.94% |
| 英语内置音色 | 1.07% |

错误率指语音识别器听错的词所占比例；对中文、日语和韩语则按字符计算。

在 43 台 Android 手机上的中位数基准：

| | NeuTTS Mini 1 | Phonon 40M | Kokoro-82M |
|---|---:|---:|---:|
| 首次听到语音的时间 | 47 ms | 209 ms | 2,752 ms |
| 实时因子（RTF） | 0.095 | 0.193 | 1.081 |
| 峰值内存 | 206 MB | 262 MB | 673 MB |

## 模型家族

| | NeuTTS Mini 1 | NeuTTS-2E |
|---|---|---|
| **最适合** | 手机与电脑，克隆音色 | 情感表达 |
| **语言** | 9 种：英语、法语、德语、西班牙语、葡萄牙语、意大利语、韩语、中文、日语 | 英语 |
| **音色** | 20 个内置音色，或从录音克隆 | 4 个说话人、6 种情绪与中性 |
| **参数量** | 约 37M | 约 236M |
| **流式** | 支持 | 借助 GGUF 支持 |
| **许可** | NeuTTS Open License 1.1 | Apache 2.0 |

参数量仅指语音模型本身，不含把模型输出转成声音的部分。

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

## 平台要求

- 在 Intel 与 AMD 处理器上需要 AVX2（Intel 自 2013 年、AMD 自 2015 年起）。
- 在 ARM Linux 上使用 Python 时，需要支持点积与半精度指令的 Armv8.2，例如 Raspberry Pi 5 或 AWS Graviton2。
- 在 Apple 设备上，采用 int8 矩阵指令的芯片（2021 年起的 iPhone、2022 年起的 Mac）可以把部分模型交给神经网络引擎（Neural Engine）执行，从而把首次出声时间缩短约一半或更多。

## 获取模型

每个 NeuTTS 模型都从受权限保护的 Hugging Face 模型页下载，并使用你自己的账号：

1. 在模型页面接受条款：[NeuTTS Mini 1](https://huggingface.co/neuphonic/neutts-mini-1)；NeuTTS-Air、NeuTTS-Nano 与 NeuTTS-2E 各有自己的页面，另外还需要接受 [NeuCodec](https://huggingface.co/neuphonic/neucodec) 的条款。
2. 用 `hf auth login` 登录，或把 `HF_TOKEN` 设为一个具有读取权限的 [token](https://huggingface.co/settings/tokens)。在终端里跳过这一步时，Python 会主动询问。

## 许可与使用边界

- 代码、NeuTTS Mini 1 与 NeuTTS-Nano 采用 [NeuTTS Open License 1.1](https://github.com/neuphonic/neutts/blob/main/LICENSE)：允许免费研究与有限的商业使用，年收入达到 100 万美元及以上的商业部署需要付费许可。
- NeuTTS-Air 与 NeuTTS-2E 采用 Apache 2.0。
- NeuTTS Mini 1 的模型文件包含 [Qwen3-TTS](https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-Base) 的部分内容（Apache 2.0），内置音色由开放许可的录音制作。

请不要用这些模型欺骗或伤害他人。Neuphonic 唯一的官方网站是 [neuphonic.com](https://neuphonic.com)。

## 从哪里继续

- 想立刻跑通第一段语音：阅读「快速开始」。
- 想了解两种模型的差异与各运行时：阅读「模型与运行时」。
- 想挑选音色、克隆声音或调整语言：阅读「能力」分类下的「音色与语言」「克隆音色」「情感语音」「语言与文本」。