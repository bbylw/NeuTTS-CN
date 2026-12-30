## 什么是音色克隆

NeuTTS Mini 1 可以在设备本地，用几秒钟的录音复制一个声音。整个流程都在你自己的设备上完成，不需要上传音频；制作音色只需做一次，之后保存为 `.mtv` 文件重复使用。

开始前需要准备：

- 一段几秒钟的**高质量录音**（5 到 8 秒效果最好，详见「音色与语言」中的录制要点）；
- 录音中说的**每一个词**（原文必须与录音一致）。

## Python

```python
from neutts import NeuTTSMini
import soundfile as sf

tts = NeuTTSMini()
tts.add_voice("me", "me.wav", "Every word I say in the recording.", save_as="me.mtv")
sf.write("cloned.wav", tts.infer("This is my own voice.", speaker="me"), tts.sample_rate)
```

`add_voice(name, audio, transcript, language=None, save_as=None)` 的行为：

- 第一次克隆会下载约 50 MB 的音色编码器（`neutts-voice-encoder-q8_0.gguf`）。
- `audio` 可以是音频文件路径，也可以是 `(samples, sample_rate)`，或者之前保存的 `.mtv` 文件。
- `save_as` 以 `.mtv` 结尾时，会把音色保存成文件；下次直接加载即可，**无需编码器**：

```python
tts.add_voice("me", "me.mtv", "Every word I say in the recording.")
```

- 录音语言与模型默认语言（英语）不同时，用 `language="de"` 指定；该音色在录音语言中效果最好，也可以说其他语言。
- `tts.remove_voice("me")` 释放不再需要的音色。
- `save_as` 只能用于录音；加载已有 `.mtv` 时不能再指定。
- 内置音色名（如 `arthur`）不能用作新音色的名字。

NeuTTS 会自动裁剪录音并均衡音量。若这份录音本可以做出更好的音色，会以 `warnings.warn` 给出一条带原因的警告，例如语音过短、过长、边缘有噪声、可能不匹配等。

## 命令行

先下载音色编码器，再执行克隆：

```sh
scripts/get_models.sh --cloning models
```

```sh
build/neutts --backbone models/neutts-backbone-q8_0.gguf --decoder models/neutts-decoder-q8_0.gguf \
    --encoder models/neutts-voice-encoder-q8_0.gguf --clone me.wav --voice me.mtv \
    --voice-text "Every word I say in the recording." \
    --data build/neutts-data --text "This is my own voice." --out cloned.wav
```

- `--clone` 接受 16、24 或 32 位 WAV 录音。
- `--voice me.mtv` 是输出的音色文件；`--voice-text` 是录音的原文。
- 使用 `--voice-lang` 指定录音语言（默认 `en`）。
- 如果只制作音色、不合成，去掉 `--text` 与 `--out` 即可；工具会报告音色制作耗时。
- 生成的 `me.mtv` 之后可像内置音色一样使用：`--voice me.mtv --voice-text "..."`。

## C 接口（以及 Swift、Android）

```c
// samples: float，单声道，-1 到 1。写出 me.mtv，neutts_voice_open 可像任何其他音色一样打开它。
neutts_voice_create(model, "models/neutts-voice-encoder-q8_0.gguf", samples, count, sample_rate,
                    "Every word I say in the recording.", "en", "me.mtv");
```

- `neutts_voice_create_ex` 额外通过 `out_warnings` 返回 `NEUTTS_VOICE_WARN_*` 位，说明录音可能存在的问题（过短、过长、边缘噪声、时间不准、原文不符、持续噪声、电话音质、回声）。无论是否有警告，音色都会生成。
- 在 Swift 中，先调用 `models.downloadVoiceEncoder()`（约 50 MB），再调用 `neutts_voice_create` 写出文件；完整示例见「iPhone 与 Mac 应用」。
- 在 Android 中通过同一 C 接口调用，录音采样数据可来自 JNI。

只有制作音色的应用或电脑需要编码器。你也可以在电脑上生成 `me.mtv`，再随应用一起分发；使用该音色不需要编码器。

## 使用克隆音色

打开音色时需要提供**与制作时相同的原文和语言**：

```c
neutts_voice_open(model, "me.mtv", "Every word I say in the recording.", "en", &voice);
```

- Python 中 `tts.add_voice("me", "me.mtv", "Every word I say in the recording.")` 已完成这一步。
- 若原文词数与制作时不一致，`neutts_voice_open_ex` 会返回 `NEUTTS_VOICE_WARN_TRANSCRIPT`。

## 制作要点

- 录音为一个说话人、噪声小，采样率在 8,000 到 192,000 Hz 之间，至多 20 秒语音。
- 5 到 8 秒的录音最像本人；约 3 秒的短片段首次出声最快。
- 若录音中有持续数秒的停顿，请先剪掉。
- 录音中的每个词都必须准确写入原文。

> 只允许克隆你有权使用的声音，并且应事先获得说话人的许可。