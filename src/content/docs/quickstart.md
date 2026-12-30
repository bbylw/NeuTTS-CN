## 安装

```sh
pip install neutts
```

这是精简安装，面向 Python 3.10 或更新版本。它只依赖三个库（`numpy`、`soundfile` 与 `huggingface_hub`），在 Linux 上约占 130 MB，无需 PyTorch 或 GPU 即可运行 NeuTTS Mini 1。

## 第一段语音

```python
from neutts import NeuTTSMini
import soundfile as sf

tts = NeuTTSMini()    # 打开一次并一直保留
wav = tts.infer("Hello from my own computer.")
sf.write("hello.wav", wav, tts.sample_rate)
```

`tts.sample_rate` 为 24,000 Hz，输出是单声道、float32 的 NumPy 数组。

## 首次运行与模型下载

第一次运行会向你索取 Hugging Face token 并下载模型。请先在 [NeuTTS Mini 1 模型页](https://huggingface.co/neuphonic/neutts-mini-1) 接受条款，然后用以下任一方式提供 token：

- 终端里执行 `hf auth login`；
- 把 `HF_TOKEN` 设为具有读取权限的 [token](https://huggingface.co/settings/tokens)。

如果没做这一步，在终端中运行时会提示你输入。也可以提前把模型放进一个文件夹，再让 Python 直接使用：

```sh
runtime/scripts/get_models.sh runtime/models    # --cpu-only 会略去神经网络引擎所需文件
```

```python
tts = NeuTTSMini("runtime/models")
```

**永远不要把 token 放进应用里**，拿到应用的人都能读到它。

## 合成整句并指定音色

```python
# 整句合成，指定内置音色 arthur
wav = tts.infer("It costs $5 on 3 May.", speaker="arthur")
```

`speaker` 不填时，使用该语言列表中的第一个内置音色。数字、日期、时间与价格会自动按语言读法展开成完整文字。

## 流式输出

句子的其余部分还在生成时就能播出一部分：

```python
for chunk in tts.infer_stream("You can hear this before it is finished."):
    ...    # 每个分块都是 float32、单声道、24 kHz 的 NumPy 数组
```

对长文本，在 `infer_stream` 或 `infer_stream_with_words` 中传入 `sentences=True` 会逐句合成，让语音更早开始：

```python
for chunk in tts.infer_stream(long_text, sentences=True):
    ...    # 每个分块边生成边返回
```

## 逐词时间戳

```python
# 每个词以下标（秒）返回，形式与你写的文本一致，例如 "$5"
wav, words = tts.infer_with_words("Follow along with me.")
for word in words:
    print(word.text, word.start, word.end)

# 流式与词级时间戳同时使用：每段音频配上自上一段以来确定时间的词
for chunk, words in tts.infer_stream_with_words("Follow along with me."):
    ...
```

`as_written=False` 会返回模型实际朗读的词形（例如 `"$5"` 变成 `"five"` 与 `"dollars"`，中文返回带声调数字的拼音，日语返回假名）。

## 换一种语言

```python
wav = tts.infer("Das kostet 5 Euro.", language="de")
```

支持的语言代码：`en`、`fr`、`de`、`es`、`pt`、`it`、`ko`、`zh`、`ja`。也可以在打开模型时设定默认语言：

```python
tts = NeuTTSMini(language="de")
```

## 打开模型时的选项

| 选项 | 作用 |
|---|---|
| `language="en-GB"` | 用英式读法读出数字、日期和时间，音色口音保持不变。单次调用也可以传 `language`。 |
| `seed=0` | 每次调用都使用同一个随机种子，输出可复现。 |
| `n_threads=4` | 设置线程数；默认根据本机自动选择合适数量。 |
| `neural_engine="off"` | 在 Mac 上只使用处理器，并且不下载额外文件。 |
| `watermark=False` | 默认关闭；开启后会使用 Resemble AI 的 Perth 水印（需 `pip install "neutts[watermark]"`）。 |
| `telemetry=False` | 关闭匿名使用统计；也可以设置环境变量 `NEUTTS_TELEMETRY=0`。 |

## 在 Mac 上使用神经网络引擎

在 M2 或更新的芯片上，模型的一部分会运行在神经网络引擎（Neural Engine）上（macOS 14 起部分使用，macOS 15 起全部使用）。它会在处理器朗读的同时于后台加载。

当你确定马上要说话时（例如用户开始与助手对话），可以调用 `tts.prepare()`：在安静一段时间之后，它会唤醒神经网络引擎。它立即返回，不改变音频。

```python
tts.prepare()
```

## 下一步

- 需要命令行工具、Swift、Android 或 C 接口：阅读「模型与运行时」中对应的运行时文档。
- 需要克隆自己的音色：阅读「克隆音色」。
- 需要情感语音（NeuTTS-2E）：阅读「情感语音」。