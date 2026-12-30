## 安装

```sh
pip install neutts
```

精简安装面向 Python 3.10 或更新版本，只依赖 `numpy`、`soundfile` 与 `huggingface_hub`，在 Linux 上约占 130 MB，运行 NeuTTS Mini 1 不需要 PyTorch 或 GPU。若要从源码构建，`pip install .` 会编译 NeuTTS Mini 1 的引擎，需要 git 与 C++20 编译器（Linux 上为 GCC 11+ 或 clang 16+），CMake 由 pip 自行获取。

## 打开模型

```python
from neutts import NeuTTSMini
import soundfile as sf

tts = NeuTTSMini()    # 打开一次并一直保留
```

`NeuTTSMini()` 会打开模型 `neuphonic/neutts-mini-1`，也可以传入本地模型文件夹，例如 `NeuTTSMini("runtime/models")`。首次运行会要求 Hugging Face token 并下载模型。

### 构造参数

| 参数 | 默认值 | 说明 |
|---|---|---|
| `backbone_repo` | `"neuphonic/neutts-mini-1"` | Hugging Face 模型名或本地文件夹，包含主干与解码器两个文件 |
| `language` | `"en"` | 文本语言，例如 `"en"`；`"en-GB"` 用英式读法读数字、日期和时间，`"en"` 用美式 |
| `seed` | `None` | 固定每次调用的随机种子；`None` 表示每次抽取新种子并打印出来 |
| `n_threads` | `0` | CPU 线程数；`0` 表示为本机自动选择合适数量 |
| `neural_engine` | `"background"` | `"background"` 在 CPU 朗读时后台加载 Core ML 模型；`"wait"` 立即加载；`"off"` 既不下载也不加载 |
| `watermark` | `False` | 是否为音频添加 Resemble AI 的 Perth 水印（需要 `pip install "neutts[watermark]"`） |
| `telemetry` | `None` | `True` 开启匿名使用统计，`False` 关闭，`None` 采用构建默认值（开启） |
| `revision` | `None` | 下载 Hugging Face 模型时的分支、标签或提交 |

`tts.sample_rate` 为 24,000 Hz。

## 整句合成

```python
# 整句
wav = tts.infer("It costs $5 on 3 May.", speaker="arthur")
sf.write("speech.wav", wav, tts.sample_rate)
```

`infer(text, speaker=None, language=None)` 返回 float32、单声道、24 kHz 的 NumPy 数组：

- `speaker`：20 个内置音色之一，或通过 `add_voice` 添加的名字；不填时使用该语言的第一个内置音色。
- `language`：当文本语言与模型默认语言不同时传入，如 `language="de"`。

## 流式输出

```python
# 分块返回，边生成边播放
for chunk in tts.infer_stream("You can hear this before it is finished."):
    ...    # float32、单声道、24 kHz 的 NumPy 数组
```

`infer_stream(text, speaker=None, language=None, sentences=False)` 是生成器，音频从第一个词开始产生。提前停止（`break` 或调用 `close()`）会中止生成。

对多句长文本，传入 `sentences=True` 会逐句合成，句子之间的停顿通常更短，长文本的音频也更早开始：

- 中文句子超过约 19 秒、日语句子超过约 26 秒时不会拆成逐句的多个部分。
- 句号、感叹号、问号（含全角形式）以及某些缩写和姓名首字母后的点会结束一句；省略号不会。
- 文本最多 2,000 个字符，或无可断句空格时最多 600 个字符。

## 逐词时间戳

```python
wav, words = tts.infer_with_words("Follow along with me.")
for word in words:
    print(word.text, word.start, word.end)
```

- `infer_with_words(text, speaker=None, language=None, as_written=True)` 返回 `(waveform, words)`。
- 默认 `as_written=True` 返回 `WrittenWord`，每个词形与文本一致（如 `"$5"`），并带有 `char_start`、`char_end` 与 `spoken` 字段。
- `as_written=False` 返回 `Word(text, start, end)`，是模型实际朗读的形式：数字展开为文字，中文为带声调数字的拼音（如 `wo3`），日语为假名。

流式与时间戳同时使用：

```python
for chunk, words in tts.infer_stream_with_words("Follow along with me.", sentences=True):
    ...    # chunk 为音频分块，words 为自上一分块以来确定时间的词
```

相同种子下，流式分块与 `infer_stream` 一致，所有词合起来与 `infer_with_words` 一致。

## 音色克隆

```python
tts.add_voice("me", "me.wav", "Every word I say in the recording.", save_as="me.mtv")
sf.write("cloned.wav", tts.infer("This is my own voice.", speaker="me"), tts.sample_rate)
```

- 第一次克隆会下载 50 MB 的音色编码器。
- 之后可直接加载保存的 `.mtv` 文件：`tts.add_voice("me", "me.mtv", "Every word I say in the recording.")`。
- 用 `language="de"` 指定录音语言；`tts.remove_voice("me")` 释放不再需要的音色。
- 录音若可能生成更好的音色，会给出带原因的警告。

详细步骤见「克隆音色」。

## 多进程与多线程

- 同一模型的调用会依次执行；多线程调用会轮流进行。
- **不要在被 fork 的进程里使用已打开的模型**，请在每个进程中各自打开模型。使用 `multiprocessing` 时采用 `spawn` 启动方式，或在 worker 内部打开模型。

## 在 Mac 上使用神经网络引擎

在 M2 或更新的芯片、macOS 14 及以上系统中，模型的部分运算会交由神经网络引擎执行。

```python
tts.prepare()        # 在预计马上要合成时调用，立即返回，不改变音频
print(tts.compute)   # "cpu"、"cpu (neural engine loading)" 或 "neural engine"
```

- 首次加载会在设备上编译 Core ML 模型，需要数秒；之后的加载只需不到一秒。
- 你可以用 `tts.warmup()` 先做一次预热合成，或用 `tts.prepare()` 在安静一段时间后唤醒神经网络引擎。
- 约 3 秒的短音色片段能带来最快的首次出声。

## 资源管理与遥测

```python
tts.close()          # 释放模型，并停止仍在进行的流
```

- 不再使用时调用 `tts.close()`；对象销毁时也会释放模型。
- 匿名使用统计只包含调用次数、语言、速度与错误，不包含文本或音频。可在打开第一个模型前设置 `NEUTTS_TELEMETRY=0` 或 `DO_NOT_TRACK=1`，也可以传 `telemetry=False`。

## 单次长度与可复现性

- 一次调用最多朗读 30 秒；明显更长的文本会被拒绝，达到上限的音频会截断并给出警告。使用 `sentences=True` 时限制按句计算。
- 每次调用都会打印所使用的随机种子。在相同的新打开模型、相同的计算设备与相同的电脑上，相同文本、音色与 `seed` 会产生相同音频。