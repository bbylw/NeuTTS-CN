## 概览

Swift 包包含两个模块：

- `NeuTTS`：C 接口（`include/neutts.h`）的 Swift 封装；
- `NeuTTSModels`：在应用内下载模型文件。

要求 iOS 16 或 macOS 13 及以上。

## 第一步：构建库并准备模型

在装有 Xcode 的 Mac 上，从项目源码开始（`git clone --recurse-submodules`）：

```sh
cd runtime
scripts/build_apple.sh
scripts/get_models.sh /path/to/MyApp/Models
cp ../neutts/voices/arthur.mtv /path/to/MyApp/Models
```

- `scripts/build_apple.sh` 生成 `dist/apple/NeuTTS.xcframework`，覆盖 macOS、iOS 与 iOS 模拟器（arm64）。
- `scripts/get_models.sh` 下载全部模型约 200 MB；加上 `--cpu-only` 约 80 MB，不含神经网络引擎的 Core ML 模型。
- `arthur.mtv` 是示例音色；请在应用中注明其录音来源，详见 `neutts/voices/VOICES.md`。

模型的 Hugging Face 页面要求接受条款，因此从该页面下载需要 token。`scripts/get_models.sh` 只在你自己的电脑上使用你的 token（`HF_TOKEN` 或 `hf auth login` 保存的），或直接询问你。**永远不要把 token 放进应用里**：拿到应用的人都能读到它。

## 第二步：在 Xcode 中接入

1. 选择 **File > Add Package Dependencies > Add Local**，选中包含 `Package.swift` 的 `runtime` 文件夹。
2. 把其中的 `NeuTTS` 库添加到你的应用。
3. 把 `Models` 文件夹作为文件夹（folder，而非 group）添加到应用目标，这样 `.mlmodelc` 文件夹才能保持完整。

## 第三步：合成语音

下面是一个最小的播放封装，保持一个 `Speaker` 贯穿应用生命周期，并在非主线程创建它、调用 `speak()`：

```swift
import AVFoundation
import NeuTTS

final class Speaker {
    private var model: OpaquePointer?
    private var voice: OpaquePointer?
    private let engine = AVAudioEngine()
    private let player = AVAudioPlayerNode()
    private let format = AVAudioFormat(standardFormatWithSampleRate: Double(NEUTTS_SAMPLE_RATE), channels: 1)!

    init(models: URL) throws {
        let data = Bundle(identifier: "com.neuphonic.NeuTTS")!.path(forResource: "neutts-data", ofType: nil)!
        let path = { models.appendingPathComponent($0).path }
        var options = neutts_options_default()
        let opened = data.withCString { data in
            options.data_dir = data
            return neutts_model_open(path("neutts-backbone-q8_0.gguf"), path("neutts-decoder-q8_0.gguf"), &options, &model)
        }
        guard opened == NEUTTS_OK,
              neutts_voice_open(model, path("arthur.mtv"), "People look, but no one ever finds it.", "en", &voice) == NEUTTS_OK
        else { fatalError(String(cString: neutts_last_error())) }

        engine.attach(player)
        engine.connect(player, to: engine.mainMixerNode, format: format)
        try engine.start()
        player.play()
    }

    // 每个片段生成后立即播放
    func speak(_ text: String) {
        _ = neutts_synthesize_stream(model, voice, text, "en", 0, { samples, count, user in
            Unmanaged<Speaker>.fromOpaque(user!).takeUnretainedValue().play(samples!, count)
            return 1   // 返回 0 会提前停止
        }, Unmanaged.passUnretained(self).toOpaque(), nil)
    }

    private func play(_ samples: UnsafePointer<Float>, _ count: Int) {
        let buffer = AVAudioPCMBuffer(pcmFormat: format, frameCapacity: AVAudioFrameCount(count))!
        buffer.frameLength = AVAudioFrameCount(count)
        buffer.floatChannelData![0].update(from: samples, count: count)
        player.scheduleBuffer(buffer)
    }
}
```

然后：

```swift
let models = Bundle.main.url(forResource: "Models", withExtension: nil)!
let speaker = try Speaker(models: models)
speaker.speak("Hello from my iPhone.")
```

## 神经网络引擎

在采用 int8 矩阵指令的 Apple 芯片上（2021 年起的 iPhone、2022 年起的 Mac）：

- 编译好的 Core ML 模型放在模型文件旁边时，提示处理与音频解码器会运行在神经网络引擎上，首次出声时间相比纯 CPU 缩短约一半或更多。
- 使用 iPhone 需 iOS 17 或 macOS 14，全部启用需 iOS 18 或 macOS 15。
- 设备首次运行时会在后台准备神经网络引擎的文件，同时处理器照常朗读。首次编译需要数秒，之后的加载只需不到一秒。

### 让语音更快开始

两个调用可以让语音更快开始：

```swift
// 当你知道马上要说话时（例如用户开始与助手对话），在安静一段时间后唤醒神经网络引擎
_ = neutts_model_prepare(model)

// 对长文本逐句合成，句子之间的停顿通常更短
var options = neutts_stream_options_default()
options.sentences = 1
_ = neutts_synthesize_stream_ex(model, voice, text, "en", 0, &options, onAudio, nil, nil, user, nil)
```

`neutts_model_prepare` 会立即返回、不改变音频；`onAudio` 与 `user` 的写法与 `neutts_synthesize_stream` 相同。

## 在应用内下载模型

也可以不随应用携带模型，而在首次运行时下载。

### 方式一：托管在自己的服务器

把 `get_models.sh` 生成的文件夹连同 `SHA256SUMS` 放到自己的服务器上（需符合模型许可）：

```swift
import NeuTTS
import NeuTTSModels

let models = NeuTTSModels(source: URL(string: "https://example.com/neutts-mini-1/")!)
try await models.downloadModel { print("\(Int($0 * 100))%") }   // 约 80 MB，仅首次

var options = neutts_options_default()
let data = Bundle(identifier: "com.neuphonic.NeuTTS")!.path(forResource: "neutts-data", ofType: nil)!
var model: OpaquePointer?
let status = data.withCString { data -> neutts_status in
    options.data_dir = data
    return neutts_model_open(models.backbone.path, models.decoder.path, &options, &model)
}
guard status == NEUTTS_OK else { fatalError(String(cString: neutts_last_error())) }

try await models.downloadNeuralEngine()   // 约 120 MB，仅在会使用的设备上下载
```

- `downloadModel` 完成后应用即可开始说话。
- 神经网络引擎的模型从下一次 `neutts_model_open` 起生效。

### 方式二：直接从 Hugging Face 下载

对于面向拥有自己 Hugging Face 账号的用户的应用（例如开发者工具），可以让用户输入 token，并从模型页面下载：

```swift
let models = NeuTTSModels(source: NeuTTSModels.huggingFace(), token: tokenTheyTyped)
```

把这种 token 保存在钥匙串（Keychain）里。它只会发送到 huggingface.co，绝不会发往下载重定向的服务器。错误类型 `NeuTTSModelsError` 会说明是 token 有误还是尚未接受条款。

### 按需下载附加内容

```swift
try await models.downloadJapanese()       // 约 107 MB，日语词典
try await models.downloadVoiceEncoder()   // 约 50 MB，用于克隆音色
```

日语词典下载后，打开的模型会自动找到它。要允许用户使用自己的声音，可下载音色编码器并从录音制作音色文件：

```swift
// samples: [Float]，单声道，-1 到 1，5 到 8 秒语音；sampleRate: 录音采样率；transcript: 其中的每一个词
let file = URL.documentsDirectory.appendingPathComponent("me.mtv")
let made = neutts_voice_create(model, models.voiceEncoder.path, samples, samples.count, sampleRate, transcript, "en", file.path)
guard made == NEUTTS_OK else { fatalError(String(cString: neutts_last_error())) }
```

随后用 `neutts_voice_open` 和相同的 transcript 打开 `me.mtv`，就像任何其他音色一样。使用 `get_models.sh` 时，`--cloning` 会把编码器加入下载。

只允许克隆你有权使用的声音。