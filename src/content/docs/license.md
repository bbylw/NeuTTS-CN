## 总体情况

Copyright 2025-2026 Neuphonic Limited。

| 对象 | 许可 |
| --- | --- |
| 代码、NeuTTS Mini 1、NeuTTS-Nano | [NeuTTS Open License 1.1](https://github.com/neuphonic/neutts/blob/main/LICENSE)，最后更新于 2026 年 12 月 22 日 |
| NeuTTS-Air、NeuTTS-2E | Apache 2.0 |
| NeuTTS Mini 1 模型文件中的部分内容 | 来自 [Qwen3-TTS](https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-Base)，Apache 2.0 |
| 内置音色 | 由开放许可的录音制作，详见下方与 [THIRD_PARTY_NOTICES.md](https://github.com/neuphonic/neutts/blob/main/THIRD_PARTY_NOTICES.md)、[VOICES.md](https://github.com/neuphonic/neutts/blob/main/neutts/voices/VOICES.md) |

## NeuTTS Open License 1.1 要点

许可目的：允许免费的研究使用与有限的商业使用，同时对大收入规模的商业部署要求付费许可。

### 定义

- **Commercial Use（商业使用）**：以直接或间接商业利益或金钱报酬为目的使用作品。
- **Threshold（门槛）**：年收入 100 万美元（$1,000,000）或以上。
- **Qualified Non-Profit Organization**：专为宗教、慈善、科学、公共安全测试、文学或教育目的组织与运营的非营利法人，包括美国税法 501(c)(3) 下的免税组织，以及英国注册慈善机构、欧盟公益组织等外国司法辖区的同等组织。
- **Output（输出）**：由作品生成的数据、文本、音频或其他内容。
- **Non-Commercial or Research Purposes（非商业或研究目的）**：不涉及任何商业使用的目的。

### 授予的权利

- **著作权许可**：在遵守许可条款（包括第 5 条商业使用限制）的前提下，每位贡献者授予你永久的、全球的、非排他的、免费的、免版税的、不可撤销的著作权许可，可复制、制作衍生作品、公开展示、公开表演、再许可与分发作品及其衍生作品（源码或目标代码形式）。
- **专利许可**：同样授予永久的、全球的、非排他的、免费的、免版税的专利许可（除该条规定的情形外不可撤销）；如果你对任何主体提起专利诉讼，主张作品侵犯专利，则授予你的专利许可自起诉之日起终止。

### 再分发条件

在任意媒介中以源码或目标代码形式复制、分发作品或衍生作品时，需要满足：

1. 向接收者提供本许可的副本；
2. 修改过的文件带有醒目的修改声明；
3. 在衍生作品的源码中保留作品原有的著作权、专利、商标与署名声明（与衍生作品无关的除外）；
4. 若作品分发时包含 `NOTICE` 文件，衍生作品需在显著位置包含其中可读的署名内容。

你可以为自己的修改添加自己的著作权声明，也可以为修改或整体衍生作品提供额外的许可条款，前提是作品的使用、复制与分发仍符合本许可。

### 商业使用限制

- 商业使用（包括衍生作品与输出）的前提是你或你的法人实体不超过年收入 100 万美元的门槛。
- 超过门槛的法人实体对作品或衍生作品的任何商业使用，均不在本许可范围内。
- 该门槛不适用于合格非营利组织将作品用于非商业或研究目的。

### 其他条款

- **贡献**：除明确声明外，有意提交给许可方纳入作品的贡献均按本许可条款提交。
- **商标**：本许可不授予使用许可方商号、商标、服务商标或产品名称的许可，但在描述作品来源与复制 `NOTICE` 的合理惯常用途除外。
- **免责声明**：作品按“按现状”提供，不附带任何明示或默示担保，包括标题、非侵权、适销性与特定用途适用性的担保。
- **责任限制**：在法律允许的最大范围内，贡献者不对任何直接、间接、特殊、附带或后果性损害承担责任。
- **终止**：若你未能遵守任何条款，本许可自动且立即终止；终止后你必须停止使用作品与衍生作品，并删除所有副本。

## NeuTTS Mini 1 模型文件中的第三方内容

依据 [THIRD_PARTY_NOTICES.md](https://github.com/neuphonic/neutts/blob/main/THIRD_PARTY_NOTICES.md)：

| 组件 | 位置 | 许可 |
| --- | --- | --- |
| [Qwen3-TTS](https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-Base) 的部分内容，Copyright 2026 Alibaba Cloud | 音色编码器 `neutts-voice-encoder-q8_0.gguf` 是 Qwen3-TTS-Tokenizer-12Hz 编码器转换并量化为 8 位后的整体，该文件整体适用 Apache 2.0；解码器 `neutts-decoder-q8_0.gguf` 包含 Qwen3-TTS 12 Hz 语音分词器的两个量化器输出投影（未改动）及由它们计算出的逆变换；主干 `neutts-backbone-q8_0.gguf` 包含 Qwen3-TTS 的文本分词器（词表与合并表），仅用于统计 token 数以计算长度上限。后两个文件中只有上述部分属于该许可 | Apache 2.0 |
| 在 Apache 2.0 时期（2025 年 10 月 2 日至 2026 年 1 月 14 日）由 Neuphonic 之外贡献的代码 | `neutts/neutts.py`、`neutts/phonemizers.py`、`neuttsair/` 与 `examples/` 的部分；git 历史记录了每位作者 | Apache 2.0 |

### 音色录音与文本

| 组件 | 说明 | 许可 |
| --- | --- | --- |
| 来自 FLEURS 的语音录音 | `neutts/voices` 中除 `arthur`、`amelia`、`oscar` 外的全部音色都来自这些录音；每个音色是一段录音的短摘录并由模型编码，部分录音先用 [NVIDIA NemotronLabs RE-USE](https://huggingface.co/nvidia/NVIDIA-NemotronLabs-RE-USE)（OpenMDW 1.1）清洗。`VOICES.md` 列出了每条录音与改动 | CC BY 4.0：Google 的 [FLEURS](https://huggingface.co/datasets/google/fleurs) |
| FLEURS 音色的文本 | `voices.json` 中这些音色的 `transcript` 来自 [FLoRes](https://github.com/facebookresearch/flores)（按 FLEURS 所给），保留其自身许可，不适用 NeuTTS Open License | CC BY-SA 4.0：Meta 的 FLoRes |
| VCTK Corpus 0.92 的语音录音 | `arthur`：一条录音，经 RE-USE 清洗并由模型编码；其 `transcript` 为语料库自带文本 | CC BY 4.0：爱丁堡大学 Junichi Yamagishi、Christophe Veaux 与 Kirsten MacDonald 的 [VCTK Corpus](https://doi.org/10.7488/ds/2645) |
| Mozilla Common Voice 的语音录音 | `amelia` 与 `oscar`：各一条录音，由模型编码 | CC0 1.0：[Common Voice](https://commonvoice.mozilla.org) |

## 运行时与 Python 包的第三方组件

### 运行时（`runtime/THIRD_PARTY_NOTICES.md`）

| 组件 | 位置 | 许可 |
| --- | --- | --- |
| ggml | 子模块 `third_party/ggml`（未改动）以及在 `src/runtime/ggml` 中的修改与补充；编译进二进制 | MIT |
| 来自 llamafile 的矩阵乘法（Copyright 2024 Mozilla Foundation） | ggml 中的 `third_party/ggml/src/ggml-cpu/llamafile`；编译进二进制 | MIT |
| YaRN 旋转嵌入代码（Copyright 2023 Jeffrey Quesnelle 与 Bowen Peng） | `third_party/ggml/src/ggml-cpu/ops.cpp`；编译进二进制 | MIT |
| KleidiAI 1.32.0（Copyright 2024-2026 Arm Limited 及其关联公司，以及 2026 Fujitsu Limited） | 由 `scripts/build_android.sh` 下载，不在源码中；仅编译进 arm64 Android 库 | Apache 2.0 |
| 来自 llama.cpp 的 Unicode 表与预分词器 | `src/runtime/vendor/unicode`；编译进二进制 | MIT |
| 改编自 llama.cpp 的 BPE 分词器 | `src/runtime/src/bpe_tokenizer.cpp` 与 `src/runtime/include/neurun/bpe_tokenizer.h`；编译进二进制 | MIT |
| 改编自 SentencePiece 的 Unigram 分词器（Copyright 2016 Google Inc.） | `src/runtime/src/unigram_tokenizer.cpp` 与 `src/runtime/include/neurun/unigram_tokenizer.h`；编译进二进制 | Apache 2.0 |
| 来自 Arm Optimized Routines 的 exp 与 sin | `src/runtime/models/minitts/vmath.h`；编译进二进制 | MIT（同时以带 LLVM 例外的 Apache 2.0 提供） |
| ICU 78.3（裁剪构建） | 由 `src/runtime/text/icu/build_icu.sh` 下载，不在源码中；编译进二进制 | Unicode License v3 及同文件中的第三方条款 |
| 移植为 C++ 的 jieba 分词及其数据 | `src/runtime/text/src/frontend/zh_g2p.cpp`；数据在 `zh_g2p.bin` | MIT |
| 移植为 C++ 的 pypinyin 拼音转换及其词典数据 | `src/runtime/text/src/frontend/zh_g2p.cpp`；数据在 `zh_g2p.bin` | MIT |
| pypinyin-dict（large_pinyin）数据 | `zh_g2p.bin` | MIT |
| Open JTalk 1.11 | 由 `cmake/openjtalk.cmake` 下载，不在源码中；编译进二进制 | BSD 3-Clause |
| Open JTalk 中的 MeCab | 同上 | BSD 3-Clause |
| Open JTalk 词典 1.11（NAIST 日语词典与 UniDic），未改动 | 模型文件旁的 `japanese` 文件夹 | BSD 3-Clause |

### Python 包（`THIRD_PARTY_NOTICES.md`）

除上表中的音色录音与 Qwen3-TTS 内容外：

- `neutts[torch]`（用于 NeuTTS-Air、Nano 与 2E，读取音素）会通过 [neutts-espeak-ng](https://pypi.org/project/neutts-espeak-ng/) 包安装 eSpeak NG 1.52.0.1（提交 [69bfd1ef](https://github.com/espeak-ng/espeak-ng/tree/69bfd1efde0236654ccc117a28d04aef27673a30)）及其源码。它不属于 `neutts` 包本身，NeuTTS Mini 1 也不使用它。eSpeak NG 采用 GPL 3.0 或更新版本。

完整的许可文本位于运行时的 `licenses/` 目录与项目的 `LICENSE`、`runtime/LICENSE` 文件中。

## 使用边界

请勿使用这些模型欺骗或伤害他人。克隆音色前应获得说话人的许可。

Neuphonic 唯一的官方网站是 [neuphonic.com](https://neuphonic.com)；诸如 neutts.com 之类的站点并不属于 Neuphonic。