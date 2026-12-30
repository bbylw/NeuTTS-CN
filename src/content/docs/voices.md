## 内置音色

NeuTTS Mini 1 自带 20 个音色。每个 `.mtv` 文件都是模型对一段短录音的编码，[`voices.json`](https://github.com/neuphonic/neutts/blob/main/neutts/voices/voices.json) 记录了它对应的语言与录音原文；完整录音出处见 [`VOICES.md`](https://github.com/neuphonic/neutts/blob/main/neutts/voices/VOICES.md)。

| 语言 | 音色 |
| --- | --- |
| 英语（en） | `arthur`（男，英式）、`nora`（女，美式） |
| 德语（de） | `jonas`（男）、`lena`（女） |
| 西班牙语（es） | `javier`（男）、`valeria`（女） |
| 法语（fr） | `camille`（女）、`louis`（男）、`elise`（女） |
| 意大利语（it） | `giulia`（女）、`luca`（男） |
| 日语（ja） | `haruka`（女）、`ren`（男） |
| 韩语（ko） | `minji`（女）、`junho`（男） |
| 葡萄牙语（pt） | `rafael`（男）、`sofia`（女） |
| 中文（zh） | `wei`（男）、`lin`（女）、`jun`（男） |

### 音色明细

| 音色 | 语言 | 性别 | 录音时长（秒） | 录音出处（数据集、划分、编号） |
| --- | --- | --- | ---: | --- |
| `arthur` | 英语 | 男 | 2.24 | VCTK 0.92，speaker p232，sentence 010，microphone 1 |
| `nora` | 英语 | 女 | 3.44 | FLEURS `en_us`，train，录音 16941394748691877131 |
| `jonas` | 德语 | 男 | 3.20 | FLEURS `de_de`，dev，录音 10620521323866707798 |
| `lena` | 德语 | 女 | 3.52 | FLEURS `de_de`，train，录音 16645553644417742468 |
| `javier` | 西班牙语 | 男 | 3.20 | FLEURS `es_419`，test，录音 11013431883875309605 |
| `valeria` | 西班牙语 | 女 | 3.52 | FLEURS `es_419`，train，录音 16195754677395936429 |
| `camille` | 法语 | 女 | 3.12 | FLEURS `fr_fr`，train，录音 12745701077789158996 |
| `louis` | 法语 | 男 | 3.12 | FLEURS `fr_fr`，train，录音 10564849115787213674 |
| `elise` | 法语 | 女 | 3.36 | FLEURS `fr_fr`，test，录音 16238108457719488387 |
| `giulia` | 意大利语 | 女 | 3.68 | FLEURS `it_it`，test，录音 13824589797439107267 |
| `luca` | 意大利语 | 男 | 3.92 | FLEURS `it_it`，dev，录音 10020283897811844164 |
| `haruka` | 日语 | 女 | 3.76 | FLEURS `ja_jp`，train，录音 895146027735504638 |
| `ren` | 日语 | 男 | 3.44 | FLEURS `ja_jp`，test，录音 4037193161456241846 |
| `minji` | 韩语 | 女 | 3.52 | FLEURS `ko_kr`，train，录音 386772794443253810 |
| `junho` | 韩语 | 男 | 3.60 | FLEURS `ko_kr`，test，录音 16212391279578882998 |
| `rafael` | 葡萄牙语 | 男 | 3.12 | FLEURS `pt_br`，test，录音 16998522646680071214 |
| `sofia` | 葡萄牙语 | 女 | 3.20 | FLEURS `pt_br`，train，录音 8500588523962531896 |
| `wei` | 中文 | 男 | 3.44 | FLEURS `cmn_hans_cn`，train，录音 12644417971489582797 |
| `lin` | 中文 | 女 | 3.76 | FLEURS `cmn_hans_cn`，dev，录音 17026845897337153619 |
| `jun` | 中文 | 男 | 3.28 | FLEURS `cmn_hans_cn`，test，录音 3985004303504002085 |

每个音色约 2 到 4 秒的单一录音，由模型编码而成。部分录音先经过 [NVIDIA NemotronLabs RE-USE](https://huggingface.co/nvidia/NVIDIA-NemotronLabs-RE-USE) 语音增强模型处理（即“清洗”）。

## 语言默认值

- 音色在与其录音相同的语言中效果最好，建议使用与文本语言一致的音色（内置或克隆均可）；音色也能说其他语言，但可靠性较低。
- 不指定 `speaker`（命令行不传 `--voice` 时除外）时，每种语言使用该语言列表中排在第一位的音色，例如英语为 `arthur`、德语为 `jonas`、中文为 `wei`。
- Python 中 `infer(text)` 会自动选用与文本语言匹配的默认音色。

## 日语词典

日语（`ja`）需要一部把文字转成读音的词典：

- 词典文件夹名为 `japanese`，体积 107 MB。
- 在 Python 中，从模型页面下载时首次使用日语会自动下载；使用本地文件夹时，词典需位于其中的 `japanese` 子文件夹。
- 其他运行时用 `scripts/get_models.sh --japanese` 把词典放在模型文件旁边。
- 从源码构建时可用 `-DNEUTTS_JAPANESE=OFF` 去掉日语支持。

## 早期版本的音色

以下 2.0 版本的音色仍可使用，但会给出警告并指明替代者，并将在后续版本中移除：

| 音色 | 语言 | 性别 | 时长（秒） | 录音出处 | 建议改用 |
| --- | --- | --- | ---: | --- | --- |
| `amelia` | 英语 | 女 | 3.44 | Common Voice English，train，clip 20026430 | `nora` |
| `oscar` | 英语 | 男 | 3.60 | Common Voice English，validated，clip 18187914 | `arthur` |
| `lucia` | 西班牙语 | 女 | 3.36 | FLEURS `es_419`，test，录音 3098223863013106026 | `valeria` |
| `felix` | 德语 | 男 | 3.84 | FLEURS `de_de`，test，录音 6774134272436393651 | `jonas` |
| `carmen` | 西班牙语 | 女 | 3.44 | FLEURS `es_419`，train，录音 3353234358838035223 | `valeria` |
| `diego` | 西班牙语 | 男 | 3.84 | FLEURS `es_419`，train，录音 6908508761478927925 | `javier` |
| `chloe` | 法语 | 女 | 3.92 | FLEURS `fr_fr`，train，录音 12745701077789158996 | `elise` |
| `marco` | 意大利语 | 男 | 3.12 | FLEURS `it_it`，train，录音 14046749918513250556 | `luca` |
| `kenji` | 日语 | 男 | 3.36 | FLEURS `ja_jp`，test，录音 5184793863531216318 | `ren` |
| `beatriz` | 葡萄牙语 | 女 | 3.76 | FLEURS `pt_br`，train，录音 15778619102129095205 | `sofia` |
| `mei` | 中文 | 女 | 3.60 | FLEURS `cmn_hans_cn`，train，录音 16716578332575493870 | `lin` |
| `hao` | 中文 | 男 | 3.84 | FLEURS `cmn_hans_cn`，train，录音 8527210763050898399 | `jun` |

## 录制高质量克隆素材

1. 单声道，16 到 44 kHz，保存为 `.wav` 文件。
2. 最长 20 秒语音；对 NeuTTS Mini 1 来说，5 到 8 秒效果最好。
3. 干净，背景噪声很少或没有。
4. 自然、连贯的语音，停顿少，像日常对话那样。

> 只允许在获得说话人许可的情况下克隆其声音。

NeuTTS 会自动裁剪录音并均衡音量。若录音中有持续数秒的停顿，请先剪掉。如果这份录音本可以做出更好的音色，系统会给出警告并说明原因。

## 音色数据的许可

- **FLEURS**（Conneau 等，2022，Google）：[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)。编号是数据集中的录音文件名去掉 `.wav`；数据集把 dev 划分称为 validation。FLEURS 给出的原文来自 [FLoRes](https://github.com/facebookresearch/flores) 中的句子，按 [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) 许可。
- **VCTK Corpus 0.92**（Yamagishi、Veaux 与 MacDonald，2019，爱丁堡大学）：[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)。`arthur` 对应语料库中的 `p232_010_mic1.flac`，说话人来自英格兰南部。
- **Mozilla Common Voice** 录音：CC0 1.0。`amelia` 与 `oscar` 对应录音 `common_voice_en_<id>.wav`，划分取自 Common Voice 17.0。

## NeuTTS-2E 的说话人

NeuTTS-2E 有四个固定说话人：`emily`、`paul`、`sophie` 和 `steven`。详见「情感语音」。