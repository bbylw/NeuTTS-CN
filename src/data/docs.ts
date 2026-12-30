export type DocSectionId = "start" | "runtime" | "capability" | "reference";

export type DocSection = {
  id: DocSectionId;
  label: string;
  latin: string;
};

export type DocEntry = {
  slug: string;
  title: string;
  nav: string;
  description: string;
  section: DocSectionId;
  eyebrow: string;
};

export const DOC_SECTIONS: DocSection[] = [
  { id: "start", label: "开始", latin: "START" },
  { id: "runtime", label: "运行时", latin: "RUNTIMES" },
  { id: "capability", label: "能力", latin: "CAPABILITIES" },
  { id: "reference", label: "参考", latin: "REFERENCE" },
];

export const DOCS: DocEntry[] = [
  {
    slug: "overview",
    title: "NeuTTS 概览",
    nav: "概览",
    description: "NeuTTS 是什么：在手机、笔记本与服务器上本地运行的语音模型家族。",
    section: "start",
    eyebrow: "01 / OVERVIEW",
  },
  {
    slug: "quickstart",
    title: "快速开始",
    nav: "快速开始",
    description: "安装 neutts，写下第一行 Python，几秒内合成第一段语音。",
    section: "start",
    eyebrow: "02 / QUICKSTART",
  },
  {
    slug: "models",
    title: "模型与运行时",
    nav: "模型与运行时",
    description: "NeuTTS Mini 1 与 NeuTTS-2E 的能力边界，以及七种使用方式对应的平台。",
    section: "start",
    eyebrow: "03 / MODELS & RUNTIMES",
  },
  {
    slug: "python",
    title: "Python 应用",
    nav: "Python",
    description: "用 NeuTTSMini 完成整句合成、流式输出、逐词时间戳、多语言与多进程。",
    section: "runtime",
    eyebrow: "01 / PYTHON",
  },
  {
    slug: "cli",
    title: "命令行工具",
    nav: "命令行",
    description: "从源码构建 neutts 命令行工具，在终端生成 WAV 文件。",
    section: "runtime",
    eyebrow: "02 / COMMAND LINE",
  },
  {
    slug: "swift",
    title: "iPhone 与 Mac 应用",
    nav: "Swift",
    description: "构建 Swift 包，把 NeuTTS 接入 iOS 与 macOS 应用，并用上 Neural Engine。",
    section: "runtime",
    eyebrow: "03 / SWIFT",
  },
  {
    slug: "android",
    title: "Android 应用",
    nav: "Android",
    description: "构建 AAR 库，通过 JNI 与 Kotlin 在 Android 手机上本地合成语音。",
    section: "runtime",
    eyebrow: "04 / ANDROID",
  },
  {
    slug: "c",
    title: "C 与 C++",
    nav: "C 与 C++",
    description: "使用单头文件 C API 打开模型、流式合成，并接入任意支持 C 的语言。",
    section: "runtime",
    eyebrow: "05 / C API",
  },
  {
    slug: "voices",
    title: "音色与语言",
    nav: "音色与语言",
    description: "20 个内置音色、语言默认值、日语词典，以及录制高质量克隆素材的要点。",
    section: "capability",
    eyebrow: "01 / VOICES",
  },
  {
    slug: "clone",
    title: "克隆音色",
    nav: "克隆音色",
    description: "用几秒真实录音在设备上克隆声音：Python、命令行与 C 接口。",
    section: "capability",
    eyebrow: "02 / VOICE CLONING",
  },
  {
    slug: "emotions",
    title: "情感语音",
    nav: "情感语音",
    description: "用 NeuTTS-2E 在英语中表达七种情绪，支持 PyTorch 与 GGUF 流式推理。",
    section: "capability",
    eyebrow: "03 / EMOTIONS",
  },
  {
    slug: "languages",
    title: "语言与文本",
    nav: "语言与文本",
    description: "九种语言的朗读规则、数字与日期处理、文本长度限制和可复现输出。",
    section: "capability",
    eyebrow: "04 / LANGUAGES",
  },
  {
    slug: "performance",
    title: "性能与基准",
    nav: "性能与基准",
    description: "Open TTS Leaderboard 成绩与 43 台安卓手机的中位数基准。",
    section: "capability",
    eyebrow: "05 / PERFORMANCE",
  },
  {
    slug: "faq",
    title: "常见问题",
    nav: "常见问题",
    description: "GPU、离线、隐私、音频长度、复现性与多进程的简短回答。",
    section: "reference",
    eyebrow: "01 / FAQ",
  },
  {
    slug: "license",
    title: "许可与声明",
    nav: "许可与声明",
    description: "代码与各模型的许可范围、第三方组件与使用边界。",
    section: "reference",
    eyebrow: "02 / LICENSE",
  },
];

export function getDoc(slug: string) {
  return DOCS.find((doc) => doc.slug === slug);
}

export function getDocNeighbours(slug: string) {
  const index = DOCS.findIndex((doc) => doc.slug === slug);
  return {
    prev: index > 0 ? DOCS[index - 1] : null,
    next: index >= 0 && index < DOCS.length - 1 ? DOCS[index + 1] : null,
  };
}
