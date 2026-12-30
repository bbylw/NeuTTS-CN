## 运行环境

**需要 GPU 吗？**
不需要。NeuTTS Mini 1 面向普通手机或电脑的处理器设计，在 Apple 设备上还会使用神经网络引擎。带情感表达的 NeuTTS-2E 使用 PyTorch 运行；若在 llama.cpp 下使用 GPU，相关选项见 llama-cpp-python 指南。

**可以离线工作吗？**
可以，只要模型已经在设备上。你的文本与音频都留在设备本地。

**哪些平台受支持？**
Python 运行于 Apple 芯片上的 macOS 13+、Linux x86-64 与 ARM64（glibc 2.28+）、64 位 Windows；命令行工具支持 macOS、Linux、Windows；Swift 包支持 iOS 16+ 与 Apple 芯片上的 macOS 13+；Android 库支持 Android 7+ 的 64 位 ARM。Intel 与 AMD 处理器需要 AVX2（Intel 自 2013 年、AMD 自 2015 年起）；ARM Linux 的 Python 需要 Armv8.2 的点积与半精度指令，例如 Raspberry Pi 5 或 AWS Graviton2。

## 隐私与数据

**NeuTTS Mini 1 会发送什么吗？**
Python 包与 iPhone、Mac、Android 库会上报匿名使用计数（调用次数、语言、速度与错误），用于指导开发，**从不包含文本或音频**。每份报告还包含库版本、平台与处理器类型，来自应用时还包括 bundle ID 或包名。可在第一次打开模型之前设置 `NEUTTS_TELEMETRY=0`（或 `DO_NOT_TRACK=1`）关闭，Python 中也可以传 `telemetry=False`。详见 [隐私政策](https://neuphonic.com/legal/privacy-policy)。

**离线时文本和音频会被上传吗？**
不会。音色克隆、合成、词级时间戳全部在设备本地完成；只有首次下载模型需要联网并验证 Hugging Face token。

**能把 token 放进应用里吗？**
不能。模型页面要求接受条款，所以下载需要 token，但拿到应用的人都能读到它。请在 `get_models.sh` 或你自己电脑上的工具里使用 token；对于需要用户自有账号的应用（如开发者工具），让用户输入并保存在钥匙串中，且只发送给 huggingface.co。

## 文本与音频

**数字和日期怎么读？**
NeuTTS Mini 1 会按你选择的语言把它们完整写出来。`language="en-GB"` 使用英式读法，`"en"` 使用美式读法；音色口音不变。

**每次会得到相同的音频吗？**
每次调用都会打印所使用的随机种子。在 NeuTTS Mini 1 上，相同的文本、音色与 `seed`，在相同的新打开模型、相同计算设备与相同电脑上会产生相同音频。

**文本可以多长？**
NeuTTS Mini 1 单次最多朗读 30 秒：明显更长的文本会被拒绝，到达上限的音频会在该处停止并给出警告。请按句子或段落拆分长文本，或用 `sentences=True` 流式逐句合成（此时每个句子单独受 30 秒限制，文本最多 2,000 个字符，或无可断句空格时 600 个字符）。NeuTTS-2E 一次大约处理 30 秒音频。

**日语为什么不能直接用？**
日语需要 107 MB 的词典（`japanese` 文件夹）。Python 从模型页面下载时会自动获取；本地文件夹需用 `scripts/get_models.sh --japanese` 添加；否则库会提示缺失。

## 构建与部署

**能在多个进程中使用同一个模型吗？**
请在每个进程中各自打开模型。使用 `multiprocessing` 时采用 `spawn` 启动方式，或在 worker 内部打开模型。不要在被 fork 的进程里使用已打开的模型。

**从源码安装需要什么？**
`pip install .` 会构建 NeuTTS Mini 1 的引擎，需要 git 与 C++20 编译器（Linux 上 GCC 11+ 或 clang 16+）；pip 会自行获取 CMake。

| 系统 | 需要先安装 |
|---|---|
| macOS | `xcode-select --install` |
| Ubuntu 或 Debian | `sudo apt install build-essential git` |
| Windows | [Git](https://git-scm.com/downloads/win)，以及带 **Desktop development with C++** 和 **C++ Clang tools for Windows** 的 Visual Studio 2022；Visual Studio 2026 目前尚不可用 |

**构建报错怎么办？**

| 报错信息 | 处理方式 |
|---|---|
| `CMAKE_CXX_COMPILER not set` | 安装上面的编译器后重试。 |
| `Visual Studio's C++ Clang tools are not installed` | 在 Visual Studio Installer 中添加；缺少它们时 NeuTTS 会安装但不含 Mini 1 引擎。 |

构建还会下载源代码，因此需要网络连接。

**NeuTTS-2E 流式安装失败？**
流式示例需要 `pip install "neutts[all]"`（包含 `llama-cpp-python` 与 ONNX Runtime）以及 PortAudio（macOS 上 `brew install portaudio`，Ubuntu/Debian 上 `sudo apt install portaudio19-dev`，Windows 上有预编译 wheel 可直接 `pip install pyaudio`）。llama-cpp-python 的加速构建见示例指南。

## 许可与使用

**模型可以商用吗？**
NeuTTS Mini 1 与 NeuTTS-Nano 采用 NeuTTS Open License 1.1：允许免费研究与有限的商业使用，年收入达到 100 万美元及以上（Threshold）的商业部署不在许可范围内，需要另行获得付费许可；符合条件的非营利组织用于非商业或研究目的不受该门槛限制。NeuTTS-Air 与 NeuTTS-2E 采用 Apache 2.0。

**克隆声音有哪些限制？**
只在获得说话人许可的情况下克隆其声音，不要用这些模型欺骗或伤害他人。

## 遇到问题

请在你的版本、设备与一段简短示例的基础上[提交 issue](https://github.com/neuphonic/neutts/issues)。更多指南参见运行时文档、Swift 文档与示例文档。