export const SITE = {
  name: "NeuTTS",
  version: "2.1.0",
  title: "NeuTTS — 把声音留在自己的设备里",
  description:
    "NeuTTS 是 Neuphonic 的小型语音模型家族：80 MB 的 NeuTTS Mini 1 在手机、笔记本与服务器上离线合成九种语言，支持流式输出、逐词时间戳与设备端声音克隆。",
  repo: "https://github.com/neuphonic/neutts",
  repoCn: "https://github.com/bbylw/NeuTTS-CN",
  site: "https://neuphonic.com/models/neutts-mini-1",
  demo: "https://huggingface.co/spaces/neuphonic/neutts-mini-1",
  model: "https://huggingface.co/neuphonic/neutts-mini-1",
  pypi: "https://pypi.org/project/neutts/",
  leaderboard:
    "https://huggingface.co/spaces/hf-audio/open_tts_leaderboard?model=neuphonic/neutts-mini-1",
  license: "https://github.com/neuphonic/neutts/blob/main/LICENSE",
} as const;

export const NAV = [
  { href: "#listen", label: "试听" },
  { href: "#measure", label: "实测" },
  { href: "#models", label: "模型" },
  { href: "#runtime", label: "运行时" },
  { href: "#voices", label: "音色" },
  { href: "/docs", label: "手册" },
] as const;

export const HERO_STATS = [
  { value: "9", unit: "种语言", note: "en · fr · de · es · pt · it · ko · zh · ja" },
  { value: "80", unit: "MB", note: "无需 GPU，手机就能跑" },
  { value: "#1", unit: "榜单", note: "Open TTS Leaderboard" },
  { value: "47", unit: "ms", note: "安卓首字发声中位数" },
] as const;

export const LANGUAGES = ["en", "fr", "de", "es", "pt", "it", "ko", "zh", "ja"] as const;

export type SampleTrack = {
  id: string;
  file: string;
  speaker: string;
  language: string;
  langCode: string;
  label: string;
  transcript: string;
  accent: string;
};

export const SAMPLE_TRACKS: SampleTrack[] = [
  {
    id: "dave",
    file: "audio/dave.mp3",
    speaker: "dave",
    language: "English",
    langCode: "en",
    label: "Radio memory",
    transcript:
      "So I'm live on radio. And I say, well, my dear friend James here clearly, and the whole room just froze. Turns out I'd completely misspoken and mentioned our other friend.",
    accent: "EN",
  },
  {
    id: "jo",
    file: "audio/jo.mp3",
    speaker: "jo",
    language: "English",
    langCode: "en",
    label: "Impromptu review",
    transcript:
      "So I just tried Neuphonic and I’m genuinely impressed. It's super responsive, it sounds clean, supports voice cloning, and the agent feature is fun to play with too. Highly recommend it for podcasts, conversations, or even just messing around with voiceovers.",
    accent: "EN",
  },
  {
    id: "greta",
    file: "audio/greta.mp3",
    speaker: "greta",
    language: "Deutsch",
    langCode: "de",
    label: "News brief",
    transcript: "Es wurde eine Untersuchung zur Aufklärung des Unfalls eingeleitet.",
    accent: "DE",
  },
  {
    id: "juliette",
    file: "audio/juliette.mp3",
    speaker: "juliette",
    language: "Français",
    langCode: "fr",
    label: "Solar field note",
    transcript:
      "Dans les zones rurales où de nombreuses communautés n'ont pas accès à l'électricité, l'énergie solaire peut faire une énorme différence.",
    accent: "FR",
  },
  {
    id: "mateo",
    file: "audio/mateo.mp3",
    speaker: "mateo",
    language: "Español",
    langCode: "es",
    label: "Weather note",
    transcript:
      "Además su eficiencia depende del clima. En días nublados o durante la noche producen menos energía.",
    accent: "ES",
  },
  {
    id: "paul",
    file: "audio/paul.mp3",
    speaker: "paul",
    language: "English",
    langCode: "en",
    label: "Halloween origin",
    transcript:
      "Halloween came from the ancient Celtic festival Soin. Soin comes from Old Irish and means end of summer.",
    accent: "EN",
  },
];

export const CAPABILITIES = [
  {
    id: "size",
    index: "01",
    title: "小到可以随身携带",
    en: "80 MB DOWNLOAD",
    body: "NeuTTS Mini 1 只有 80 MB。一台普通笔记本的年轮，也能装进整个语音引擎；不需要显卡，不需要网络。",
    meta: "37M 参数 · 不含声码器",
  },
  {
    id: "stream",
    index: "02",
    title: "话还没想完，声音已经出来",
    en: "STREAMING OUTPUT",
    body: "音频在句子尚未全部生成时就开始播放。长文本加上 sentences=True，会逐句合成，让第一声更早抵达。",
    meta: "infer_stream · float32 单声道 24 kHz",
  },
  {
    id: "languages",
    index: "03",
    title: "九种语言，一种口吻",
    en: "NINE LANGUAGES",
    body: "英语、法语、德语、西班牙语、葡萄牙语、意大利语、韩语、中文与日语。每种语言都有专属内置音色与朗读规则。",
    meta: "en · fr · de · es · pt · it · ko · zh · ja",
  },
  {
    id: "text",
    index: "04",
    title: "把文字，读成人的说法",
    en: "PLAIN TEXT IN",
    body: "数字、日期、时间与价格会被完整读出，并按所选语言的读法展开——$5 是 five dollars，3 May 是 the third of May。",
    meta: 'language="en-GB" 可切换地区读法',
  },
  {
    id: "timings",
    index: "05",
    title: "每个词，都知道自己在第几秒",
    en: "WORD TIMINGS",
    body: "infer_with_words 返回每个词被说出的起止时间，按原文书写形式返回，直接用于字幕、朗读高亮与后续对齐。",
    meta: "word.text · word.start · word.end",
  },
  {
    id: "clone",
    index: "06",
    title: "几秒录音，留下一个声音",
    en: "VOICE CLONING",
    body: "在设备上从 5 到 8 秒的干净录音中克隆音色，编码一次，之后离线可用。整个过程不出设备。",
    meta: "add_voice · .mtv 音色文件",
  },
] as const;

export type ModelPoint = {
  name: string;
  error: number;
  params: string;
  paramsMillions: number;
};

export const LEADERBOARD_BUILT_IN: ModelPoint[] = [
  { name: "NeuTTS Mini 1", error: 2.36, params: "47M", paramsMillions: 47 },
  { name: "pokka", error: 2.85, params: "421M", paramsMillions: 421 },
  { name: "pokka Mini", error: 2.89, params: "120M", paramsMillions: 120 },
  { name: "OmniVoice", error: 3.45, params: "810M", paramsMillions: 810 },
  { name: "Drama 3", error: 4.36, params: "35B", paramsMillions: 35000 },
  { name: "MOSS-TTS", error: 5.3, params: "8.49B", paramsMillions: 8490 },
  { name: "VoxCPM2", error: 5.33, params: "2.38B", paramsMillions: 2380 },
  { name: "Qwen3-TTS 1.7B", error: 5.59, params: "1.92B", paramsMillions: 1920 },
  { name: "Audio8", error: 5.7, params: "940M", paramsMillions: 940 },
  { name: "Higgs TTS 3", error: 6.72, params: "4.65B", paramsMillions: 4650 },
  { name: "LFM3-Audio", error: 10.18, params: "2.05B", paramsMillions: 2050 },
  { name: "Seamless M4T v2", error: 10.99, params: "1.67B", paramsMillions: 1670 },
];

export const LEADERBOARD_CLONING: ModelPoint[] = [
  { name: "NeuTTS Mini 1", error: 1.94, params: "47M", paramsMillions: 47 },
  { name: "OmniVoice", error: 1.99, params: "810M", paramsMillions: 810 },
  { name: "Qwen3-TTS 1.7B", error: 2.2, params: "1.92B", paramsMillions: 1920 },
  { name: "pokka Mini", error: 2.39, params: "120M", paramsMillions: 120 },
  { name: "ZONOS3-Mini", error: 2.41, params: "800M", paramsMillions: 800 },
  { name: "Audio8", error: 2.43, params: "940M", paramsMillions: 940 },
  { name: "VoxCPM2", error: 2.88, params: "2.38B", paramsMillions: 2380 },
  { name: "MOSS-TTS", error: 3.04, params: "8.49B", paramsMillions: 8490 },
  { name: "Drama 3", error: 3.63, params: "35B", paramsMillions: 35000 },
  { name: "Higgs TTS 3", error: 3.83, params: "4.65B", paramsMillions: 4650 },
  { name: "pokka", error: 4.37, params: "421M", paramsMillions: 421 },
];

export const PHONE_MODELS = [
  { name: "NeuTTS Mini 1", short: "NeuTTS", ttfa: 47, rtf: 0.095, memory: 206, hot: true },
  { name: "Phonon 40M", short: "Phonon", ttfa: 209, rtf: 0.193, memory: 262, hot: false },
  { name: "Kokoro-82M", short: "Kokoro", ttfa: 2752, rtf: 1.081, memory: 673, hot: false },
] as const;

export type RuntimeTab = {
  id: string;
  label: string;
  latin: string;
  platforms: string;
  note: string;
  install: string;
  lang: "python" | "shell" | "swift" | "kotlin" | "c" | "cmake";
  code: string;
  doc: string;
};

export const RUNTIMES: RuntimeTab[] = [
  {
    id: "python",
    label: "Python",
    latin: "PY",
    platforms: "macOS 13+ · Linux x86-64 / ARM64 · Windows 64-bit",
    note: "Python 3.10+，只依赖 numpy、soundfile 与 huggingface_hub，Linux 上约 130 MB，无需 PyTorch。",
    install: "pip install neutts",
    lang: "python",
    code: `from neutts import NeuTTSMini
import soundfile as sf

tts = NeuTTSMini()  # 打开一次，持续复用

# 整句合成
wav = tts.infer("It costs $5 on 3 May.", speaker="arthur")
sf.write("speech.wav", wav, tts.sample_rate)

# 边生成边播放：float32、单声道、24 kHz
for chunk in tts.infer_stream("You can hear this before it is finished."):
    play(chunk)

# 逐词时间戳（秒）
wav, words = tts.infer_with_words("Follow along with me.")
for word in words:
    print(word.text, word.start, word.end)`,
    doc: "/docs/python",
  },
  {
    id: "cli",
    label: "命令行",
    latin: "CLI",
    platforms: "macOS · Linux · Windows",
    note: "从源码构建，需要 curl、CMake 3.20+ 与 C++20 编译器；Windows 首次 cmake 加 -T ClangCL。",
    install: "cmake --build build -j --config Release",
    lang: "shell",
    code: `git clone --recurse-submodules https://github.com/neuphonic/neutts
cd neutts/runtime
cmake -S . -B build -DCMAKE_BUILD_TYPE=Release
cmake --build build -j --config Release
scripts/get_models.sh models

build/neutts \\
  --backbone models/neutts-backbone-q8_0.gguf \\
  --decoder models/neutts-decoder-q8_0.gguf \\
  --voice ../neutts/voices/arthur.mtv \\
  --voice-text "People look, but no one ever finds it." \\
  --data build/neutts-data \\
  --text "Hello from my own computer." \\
  --out hello.wav`,
    doc: "/docs/cli",
  },
  {
    id: "swift",
    label: "Swift",
    latin: "SWIFT",
    platforms: "iOS 16+ · macOS 13+（Apple silicon）",
    note: "以本地 Swift Package 接入 Xcode；M 系列与 2021 年后的 iPhone 会自动使用 Neural Engine。",
    install: "scripts/build_apple.sh",
    lang: "swift",
    code: `import AVFoundation
import NeuTTS

// 每个 App 只保留一个 Speaker，在后台线程调用 speak()
let models = Bundle.main.url(forResource: "Models", withExtension: nil)!
let speaker = try Speaker(models: models)

func speak(_ text: String) {
    _ = neutts_synthesize_stream(model, voice, text, "en", 0, { samples, count, user in
        Unmanaged<Speaker>.fromOpaque(user!).takeUnretainedValue().play(samples!, count)
        return 1  // 0 可提前停止
    }, Unmanaged.passUnretained(speaker).toOpaque(), nil)
}

speaker.speak("Hello from my iPhone.")`,
    doc: "/docs/swift",
  },
  {
    id: "android",
    label: "Android",
    latin: "ANDROID",
    platforms: "Android 7+ · 64-bit ARM（arm64-v8a）",
    note: "用 NDK r28+ 构建 neutts.aar，经 JNI 连接到 Kotlin，以 24 kHz PCM float 单声道播放。",
    install: "scripts/build_android.sh",
    lang: "kotlin",
    code: `// app/build.gradle.kts
android {
    defaultConfig { ndk { abiFilters += "arm64-v8a" } }
    buildFeatures { prefab = true }
    externalNativeBuild { cmake { path = file("src/main/cpp/CMakeLists.txt") } }
}
dependencies { implementation(files("libs/neutts.aar")) }

// Speaker.kt — 在后台线程初始化并朗读
val speaker = Speaker(context)
speaker.say("Hello from my Android phone.")

// 音频格式：24 kHz · 单声道 · PCM float
val format = AudioFormat.Builder().setSampleRate(24000)
    .setEncoding(AudioFormat.ENCODING_PCM_FLOAT)
    .setChannelMask(AudioFormat.CHANNEL_OUT_MONO).build()`,
    doc: "/docs/android",
  },
  {
    id: "c",
    label: "C / C++",
    latin: "C",
    platforms: "以上全部平台 · 任何可调用 C 的语言",
    note: "单头文件 neutts.h。打开一次模型，反复复用；流式回调每次收到 float 单声道 24 kHz 采样。",
    install: "cmake -DNEUTTS_SHARED=ON ..",
    lang: "c",
    code: `#include <stdio.h>
#include "neutts.h"

static int on_audio(const float *samples, size_t count, void *file) {
    fwrite(samples, sizeof(float), count, file);  // 单声道，24 kHz，-1 到 1
    return 1;                                      // 返回 0 可提前停止
}

neutts_options options = neutts_options_default();
options.data_dir = "build/neutts-data";

neutts_model *model = NULL;
neutts_voice *voice = NULL;
neutts_model_open("models/neutts-backbone-q8_0.gguf",
                  "models/neutts-decoder-q8_0.gguf", &options, &model);
neutts_voice_open(model, "../neutts/voices/arthur.mtv",
                  "People look, but no one ever finds it.", "en", &voice);

FILE *file = fopen("hello.f32", "wb");
neutts_synthesize_stream(model, voice, "Hello from my own computer.",
                         "en", 0, on_audio, file, NULL);
fclose(file);`,
    doc: "/docs/c",
  },
];

export const VOICE_GROUPS = [
  {
    code: "en",
    language: "English",
    native: "English",
    note: "美式与英式各一，默认 arthur。",
    voices: [
      { name: "arthur", gender: "男声", detail: "British", isDefault: true },
      { name: "nora", gender: "女声", detail: "American", isDefault: false },
    ],
  },
  {
    code: "fr",
    language: "French",
    native: "Français",
    note: "三种法语音色，默认 camille。",
    voices: [
      { name: "camille", gender: "女声", detail: "French", isDefault: true },
      { name: "louis", gender: "男声", detail: "French", isDefault: false },
      { name: "elise", gender: "女声", detail: "French", isDefault: false },
    ],
  },
  {
    code: "de",
    language: "German",
    native: "Deutsch",
    note: "一男一女，默认 jonas。",
    voices: [
      { name: "jonas", gender: "男声", detail: "German", isDefault: true },
      { name: "lena", gender: "女声", detail: "German", isDefault: false },
    ],
  },
  {
    code: "es",
    language: "Spanish",
    native: "Español",
    note: "拉美西语录音，默认 javier。",
    voices: [
      { name: "javier", gender: "男声", detail: "Spanish", isDefault: true },
      { name: "valeria", gender: "女声", detail: "Spanish", isDefault: false },
    ],
  },
  {
    code: "pt",
    language: "Portuguese",
    native: "Português",
    note: "巴西葡语录音，默认 rafael。",
    voices: [
      { name: "rafael", gender: "男声", detail: "Portuguese", isDefault: true },
      { name: "sofia", gender: "女声", detail: "Portuguese", isDefault: false },
    ],
  },
  {
    code: "it",
    language: "Italian",
    native: "Italiano",
    note: "一男一女，默认 giulia。",
    voices: [
      { name: "giulia", gender: "女声", detail: "Italian", isDefault: true },
      { name: "luca", gender: "男声", detail: "Italian", isDefault: false },
    ],
  },
  {
    code: "ja",
    language: "Japanese",
    native: "日本語",
    note: "日语另需 107 MB 词典，首次使用自动下载。",
    voices: [
      { name: "haruka", gender: "女声", detail: "Japanese", isDefault: true },
      { name: "ren", gender: "男声", detail: "Japanese", isDefault: false },
    ],
  },
  {
    code: "ko",
    language: "Korean",
    native: "한국어",
    note: "一男一女，默认 minji。",
    voices: [
      { name: "minji", gender: "女声", detail: "Korean", isDefault: true },
      { name: "junho", gender: "男声", detail: "Korean", isDefault: false },
    ],
  },
  {
    code: "zh",
    language: "Chinese",
    native: "中文",
    note: "两男一女，默认 wei。",
    voices: [
      { name: "wei", gender: "男声", detail: "Chinese", isDefault: true },
      { name: "lin", gender: "女声", detail: "Chinese", isDefault: false },
      { name: "jun", gender: "男声", detail: "Chinese", isDefault: false },
    ],
  },
] as const;

export const EMOTIONS = [
  { name: "happy", zh: "喜悦" },
  { name: "sad", zh: "悲伤" },
  { name: "angry", zh: "愤怒" },
  { name: "surprised", zh: "惊讶" },
  { name: "fearful", zh: "恐惧" },
  { name: "disgusted", zh: "厌恶" },
  { name: "neutral", zh: "平静" },
] as const;

export const CLONE_CHECKS = [
  "单声道，16–44 kHz 的 .wav 文件",
  "最长 20 秒；Mini 1 最佳 5–8 秒",
  "背景干净，几乎没有环境噪声",
  "自然连贯，像日常对话一样少停顿",
  "已获得说话人的明确许可",
] as const;

export const CLONE_STEPS = [
  { n: "01", title: "录一段", detail: "5–8 秒的干净人声，单声道 WAV。" },
  { n: "02", title: "写下每个字", detail: "转录文本要和录音逐字对应。" },
  { n: "03", title: "编码一次", detail: "生成 .mtv 音色文件，可保存、可分发。" },
  { n: "04", title: "离线发声", detail: "之后每次合成都只用这份音色，不再需要编码器。" },
] as const;

export const FAQS = [
  {
    q: "需要 GPU 吗？",
    a: "不需要。NeuTTS Mini 1 面向普通手机与电脑的处理器设计；在 Apple 设备上还会使用 Neural Engine。",
  },
  {
    q: "能离线工作吗？",
    a: "能。模型文件放到设备上之后，文本与音频都留在本机，不需要网络连接。",
  },
  {
    q: "它会发送数据吗？",
    a: "在首次打开模型之前设置 NEUTTS_TELEMETRY=0，即可关闭匿名使用计数。文本和音频不会离开设备。",
  },
  {
    q: "一次能合成多长的文本？",
    a: "NeuTTS Mini 1 单次最多约 30 秒语音；明显超长的文本会被拒绝，达到上限时停止并给出警告。长文本按句拆开，或用 sentences=True 流式合成。",
  },
  {
    q: "每次生成的声音都一样吗？",
    a: "每次调用都会打印随机种子。相同文本、音色与 seed，在同一台电脑上新打开的模型上会得到相同音频。",
  },
] as const;

export const FOOTER_LINKS = [
  {
    title: "产品",
    links: [
      { label: "试听真实录音", href: "#listen" },
      { label: "性能实测", href: "#measure" },
      { label: "两种模型", href: "#models" },
      { label: "运行时选择", href: "#runtime" },
    ],
  },
  {
    title: "手册",
    links: [
      { label: "快速开始", href: "/docs/quickstart" },
      { label: "Python", href: "/docs/python" },
      { label: "克隆音色", href: "/docs/clone" },
      { label: "常见问题", href: "/docs/faq" },
    ],
  },
  {
    title: "资源",
    links: [
      { label: "Hugging Face 模型", href: "https://huggingface.co/neuphonic/neutts-mini-1" },
      { label: "PyPI", href: "https://pypi.org/project/neutts/" },
      {
        label: "Open TTS Leaderboard",
        href: "https://huggingface.co/spaces/hf-audio/open_tts_leaderboard?model=neuphonic/neutts-mini-1",
      },
      { label: "GitHub", href: "https://github.com/neuphonic/neutts" },
    ],
  },
] as const;
