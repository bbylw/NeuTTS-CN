import waveforms from "../../data/waveforms.json";
import { SAMPLE_TRACKS } from "../../data/site";
import { formatTime, useAudio } from "../../lib/audio";
import { Link } from "../../lib/router";
import { PauseIcon, PlayIcon } from "../ui/Icons";
import { Waveform } from "../ui/Waveform";

const peaks = waveforms as Record<string, { duration: number; peaks: number[] }>;
const HERO_CHANNELS = ["jo", "greta", "juliette", "mateo"];
const HERO_STATS_LOCAL = [
  { value: "9", unit: "种语言", note: "en · fr · de · es · pt · it · ko · zh · ja" },
  { value: "80", unit: "MB", note: "无需 GPU，手机就能跑" },
  { value: "#1", unit: "榜单", note: "Open TTS Leaderboard" },
  { value: "47", unit: "ms", note: "安卓首字发声中位数" },
];

export function Hero() {
  const audio = useAudio();
  const active = audio.current;
  const activeWave = peaks[active.id] ?? { peaks: [], duration: 0 };
  const isHeroChannel = HERO_CHANNELS.includes(active.id);

  return (
    <section className="hero" id="top">
      <div className="hero__art" aria-hidden="true">
        <span className="hero__art-ring hero__art-ring--a" />
        <span className="hero__art-ring hero__art-ring--b" />
        <span className="hero__art-ring hero__art-ring--c" />
        <span className="hero__art-word">voice</span>
      </div>

      <div className="container hero__inner">
        <div className="hero__topline">
          <span className="mono-label">NEUTTS 2.1.0</span>
          <span className="hero__rule" aria-hidden="true" />
          <span className="mono-label">ON-DEVICE SPEECH · NEUPHONIC</span>
          <span className="hero__rule" aria-hidden="true" />
          <span className="mono-label">EST. 2026</span>
        </div>

        <div className="hero__grid">
          <div className="hero__copy">
            <p className="eyebrow">
              <i className="eyebrow__dot" aria-hidden="true" />
              NeuTTS Mini 1 · 九种语言 · 无需显卡
            </p>
            <h1 className="hero__title">
              <span>把声音，</span>
              <span>留在自己的</span>
              <span className="hero__title-last">
                设备里<span className="hero__dot">。</span>
              </span>
            </h1>
            <p className="hero__latin">
              <em>Text to speech, on your own device.</em>
            </p>
            <p className="hero__lead">
              NeuTTS 是 Neuphonic 的小型语音模型家族。80 MB 的 NeuTTS Mini 1，
              在手机、笔记本与服务器上离线合成九种语言——支持流式输出、逐词时间戳，
              几秒录音就能克隆一个声音。
            </p>
            <div className="hero__actions">
              <button
                type="button"
                className="btn btn--signal"
                onClick={() => audio.playTrack("jo")}
              >
                {audio.playing && active.id === "jo" ? (
                  <PauseIcon size={16} />
                ) : (
                  <PlayIcon size={16} />
                )}
                <span>{audio.playing && active.id === "jo" ? "暂停试听" : "听一段真实录音"}</span>
              </button>
              <Link to="/docs/quickstart" className="btn btn--line">
                阅读快速开始
              </Link>
            </div>
            <p className="hero__fineprint">
              <span>pip install neutts</span>
              <span className="hero__fineprint-sep" aria-hidden="true">
                /
              </span>
              <span>Python 3.10+</span>
              <span className="hero__fineprint-sep" aria-hidden="true">
                /
              </span>
              <span>Linux 约 130 MB</span>
            </p>
          </div>

          <aside className="tuner" aria-label="真实录音试听台">
            <div className="tuner__top">
              <span className="tuner__rec">
                <i aria-hidden="true" />
                REC · REAL RECORDING
              </span>
              <span className="tuner__no">CH / 0{HERO_CHANNELS.indexOf(active.id) + 1 || 1}</span>
            </div>

            <div className="tuner__display">
              <div className="tuner__meta">
                <span className="tuner__lang">{active.accent}</span>
                <div>
                  <p className="tuner__label">{active.label}</p>
                  <p className="tuner__speaker">voice sample — {active.speaker}</p>
                </div>
              </div>
              <Waveform
                peaks={activeWave.peaks}
                progress={audio.progress}
                onSeek={audio.seek}
                tone="dark"
                height={128}
                label={`${active.speaker} 录音播放进度`}
              />
              <div className="tuner__time">
                <span>{formatTime(audio.currentTime)}</span>
                <span className="tuner__time-line">
                  <i style={{ transform: `scaleX(${audio.progress})` }} />
                </span>
                <span>{formatTime(activeWave.duration)}</span>
              </div>
              <p className="tuner__transcript">“{active.transcript}”</p>
            </div>

            <div className="tuner__controls">
              <button
                type="button"
                className="tuner__play"
                onClick={() => audio.playTrack(active.id)}
                aria-label={audio.playing ? "暂停录音" : "播放录音"}
              >
                {audio.playing ? <PauseIcon size={20} /> : <PlayIcon size={20} />}
              </button>
              <div className="tuner__channels" role="group" aria-label="切换真实录音">
                {SAMPLE_TRACKS.filter((track) => HERO_CHANNELS.includes(track.id)).map((track) => (
                  <button
                    key={track.id}
                    type="button"
                    className={`tuner__channel ${active.id === track.id ? "is-active" : ""}`.trim()}
                    onClick={() => audio.playTrack(track.id)}
                    aria-pressed={active.id === track.id}
                  >
                    <span>{track.accent}</span>
                    <small>{track.speaker}</small>
                  </button>
                ))}
              </div>
            </div>
            <p className="tuner__note">
              {isHeroChannel
                ? "录音来自项目附带的真实声音样本，不是合成音频。"
                : "正在播放录音样本。"}
            </p>
          </aside>
        </div>

        <div className="hero__stats">
          {HERO_STATS_LOCAL.map((stat) => (
            <div className="hero__stat" key={stat.unit + stat.value}>
              <div className="hero__stat-value">
                <span>{stat.value}</span>
                <small>{stat.unit}</small>
              </div>
              <p>{stat.note}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
