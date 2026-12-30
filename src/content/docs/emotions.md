## 概览

**NeuTTS-2E** 是一个独立的英语情感模型，参数量约 236M。它有 4 个固定说话人，并使用随包附带的预编码参考，因此不需要提供参考音频，也不支持克隆新音色。

- 参数与规模：约 236M（仅语音模型）。
- 语言：英语。
- 说话人：`emily`（默认）、`paul`、`sophie`、`steven`。
- 情绪：`angry`、`disgusted`、`fearful`、`happy`、`neutral`、`sad`、`surprised`。
- 流式：需要 GGUF 权重。
- 许可：Apache 2.0。
- 单次大约处理 30 秒音频。

## 安装

```sh
pip install "neutts[torch]"
```

这组依赖包含 PyTorch，以及在语音模型之外把输出解码为音频所需的组件。若还要流式推理，需要再安装：

```sh
pip install "neutts[all]"
```

`all` 会额外带入 `llama-cpp-python` 与 ONNX Runtime。

首次运行会从 Hugging Face 下载模型，请先在 [NeuTTS-2E 模型页](https://huggingface.co/neuphonic/neutts-2e) 与 [NeuCodec 页面](https://huggingface.co/neuphonic/neucodec) 接受条款，然后用 `hf auth login` 登录或设置 `HF_TOKEN`。

## Python 合成

```python
from neutts import NeuTTS2E
import soundfile as sf

tts = NeuTTS2E()
wav = tts.infer("I can't believe it's finally here!", speaker="emily", emotion="happy")
sf.write("speech.wav", wav, 24000)
```

`NeuTTS2E.infer` 的签名：

```python
infer(text: str, speaker: str = "emily", emotion: str = "neutral",
      temperature: float = 1.0, top_k: int = 50) -> np.ndarray
```

| 参数 | 默认值 | 说明 |
|---|---|---|
| `speaker` | `"emily"` | 四个固定说话人之一 |
| `emotion` | `"neutral"` | 七种情绪标签之一 |
| `temperature` | `1.0` | 采样温度 |
| `top_k` | `50` | 采样时的 top-k |

流式合成使用 `infer_stream(text, speaker="emily", emotion="neutral", temperature=1.0, top_k=50)`，参数相同，返回音频分块的生成器。`tts.warmup()` 可以先做一次预热。

## 示例脚本

从项目源码运行（先完成上面的模型条款与登录）：

```sh
python -m examples.basic_example_emotions \
    --input_text "I can't believe it's finally here!" --speaker emily --emotion happy
```

流式示例使用 GGUF 骨干，默认 `neuphonic/neutts-2e-q8-gguf`，也可以指定 Q4：

```sh
python -m examples.basic_streaming_example_emotions \
    --input_text "I can't believe it's finally here!" \
    --speaker emily \
    --emotion happy \
    --backbone neuphonic/neutts-2e-q4-gguf
```

## 模型文件

| 版本 | Hugging Face |
|---|---|
| PyTorch 模型 | [neuphonic/neutts-2e](https://huggingface.co/neuphonic/neutts-2e) |
| Q8 GGUF | [neuphonic/neutts-2e-q8-gguf](https://huggingface.co/neuphonic/neutts-2e-q8-gguf) |
| Q4 GGUF | [neuphonic/neutts-2e-q4-gguf](https://huggingface.co/neuphonic/neutts-2e-q4-gguf) |
| 在线演示 | [neuphonic/neutts-2e](https://huggingface.co/spaces/neuphonic/neutts-2e) |

## 与 NeuTTS Mini 1 的分工

| 需求 | 选择 |
|---|---|
| 手机、笔记本与服务器上的多语言语音 | NeuTTS Mini 1 |
| 克隆自己的音色 | NeuTTS Mini 1 |
| 英语情感表达（高兴、愤怒、悲伤等） | NeuTTS-2E |
| 流式输出且无需 PyTorch | NeuTTS Mini 1 |

> 示例脚本中的情绪演示视频可在 [NeuTTS-2E 演示](https://github.com/user-attachments/assets/07bf3eaf-2ade-47c4-9d8e-82b583bfbd88) 查看。