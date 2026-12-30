## Open TTS Leaderboard 成绩

NeuTTS Mini 1 在 [Open TTS Leaderboard](https://huggingface.co/spaces/hf-audio/open_tts_leaderboard?model=neuphonic/neutts-mini-1) 上（2026 年 12 月 23 日）九种语言综合排名第一：

| 评测项 | NeuTTS Mini 1 | 对比 |
| --- | ---: | --- |
| 内置音色平均错误率 | 2.36% | 12 个模型中错误最低、参数量最少；第二名 pokka 为 2.85% |
| 音色克隆平均错误率 | 1.94% | 11 个模型中错误最低、参数量最少；第二名 OmniVoice 为 1.99% |
| 英语内置音色错误率 | 1.07% | 排名第一 |

错误率指语音识别器听错的词所占比例；对中文、日语和韩语按字符计算。

![九种语言内置音色平均错误率与模型大小的散点图：NeuTTS Mini 1 错误率最低（2.36%），参数量在 12 个模型中最少](https://raw.githubusercontent.com/neuphonic/neutts/main/assets/leaderboard-built-in-light.svg)

## 指标定义

- **首次听到语音的时间（Time to first speech heard）**：从发出请求到听众听到语音的时间；测量用的应用会从第一个分块开始播放每个采样。
- **实时因子（Real-time factor，RTF）**：生成语音所需时间除以语音时长；0.05 表示比实时快 20 倍。
- **峰值内存（Peak memory）**：应用同时使用的最大内存。

## 43 台 Android 手机的中位数基准

| | NeuTTS Mini 1 | Phonon 40M | Kokoro-82M |
|---|---:|---:|---:|
| 首次听到语音的时间 | 47 ms | 209 ms | 2,752 ms |
| 实时因子 | 0.095 | 0.193 | 1.081 |
| 峰值内存 | 206 MB | 262 MB | 673 MB |

测量条件（2026 年 12 月）：

- 43 台 Android 手机的中位数；每台手机测试 5 个短英语句子。
- NeuTTS Mini 1 使用默认线程数，Phonon 40M 按 Gradium 的 Android 指南使用两个线程，Kokoro-82M 使用两个线程。
- NeuTTS 与 Phonon 以 8 位模型运行；Kokoro 以完整精度运行，并且按整句或整从句合成，因此它的首次语音要等一句完成才出现。
- 该数据使用更早的 16M 音频解码器测得；已发布的 10.7M 解码器更小，实测速度相同或更快。

## 设备端的加速

### 神经网络引擎（Apple）

在采用 int8 矩阵指令的 Apple 芯片上，当编译好的 Core ML 模型位于模型文件旁边时，提示处理与音频解码器会运行在神经网络引擎上：

- 相比纯 CPU，首次出声时间缩短约一半或更多。
- iPhone 自 2021 年、Mac 自 2022 年起的设备具备该能力；解码器需要 iOS 17 / macOS 14，提示处理需要 iOS 18 / macOS 15。
- 模型首次加载会在设备上编译，耗时数秒；之后加载只需不到一秒。
- 默认在后台加载：CPU 立即开始朗读，所有 Core ML 模型就绪后，从下一次合成起投入使用。
- 约 3 秒的短音色片段可获得最快的首次出声。

### KleidiAI（Android arm64）

`a13` 层级在 Android 上使用 Arm 的 KleidiAI 内核（CPU 支持 SME 时用 SME 内核，否则用 i8mm 或点积内核）：

- 在带 i8mm 的 Arm 服务器 CPU 上，首次出声时间缩短约五分之一。
- 在手机上中位数约多占 47 MB 内存，带 SME 的手机约多占 91 MB。
- 该层级的音频与其他层级略有差异；可用 `NEUTTS_KLEIDIAI=OFF` 去掉。

### 线程与逐句合成

- `n_threads` 默认由库为本机自动选择；在 Python 中可用 `NeuTTSMini(n_threads=...)` 覆盖。
- 长文本使用逐句流式合成（`sentences=True`）可让音频更早开始，并往往缩短句间停顿。
- 在 M2 及以上芯片的 Mac 上，预计马上要合成时调用 `prepare()` 可唤醒神经网络引擎，减少空闲后的首次出声延迟。

## 如何复现

- 基准脚本与数据格式由 Open TTS Leaderboard 提供，评分入口见 [排行榜页面](https://huggingface.co/spaces/hf-audio/open_tts_leaderboard?model=neuphonic/neutts-mini-1)。
- 在不同设备上自行测量时，可以使用命令行工具的 `--stream`（报告首个音频时间）以及输出中的 RTF 与耗时，或使用各运行时返回的词时间戳与音频采样。