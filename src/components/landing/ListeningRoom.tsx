import waveforms from "../../data/waveforms.json";
import { SAMPLE_TRACKS } from "../../data/site";
import { formatTime, useAudio } from "../../lib/audio";
import { media } from "../../lib/media";
import { PauseIcon, PlayIcon } from "../ui/Icons";
import { Waveform } from "../ui/Waveform";
import { SectionHead } from "./SectionHead";

const peaks = waveforms as Record<string, { duration: number; peaks: number[] }>;

export function ListeningRoom() {
  const audio = useAudio();
  const active = audio.current;
  const waves = peaks[active.id] ?? { peaks: [], duration: 0 };
  const isActive = audio.playing;

  return (
    <section className="listen section" id="listen">
      <div className="container">
        <SectionHead
          index="02"
          latin="LISTENING ROOM"
          title={
            <>
              先听，
              <br />
              <em>再相信。</em>
            </>
          }
          lead={
            <p>
              六段项目附带的真实录音：英语、德语、法语与西班牙语。点开任意一条，
              在波形上拖动，听它原本的样子。
            </p>
          }
        />

        <div className="listen__deck">
          <div className="listen__tracks" role="list" aria-label="录音样本列表">
            {SAMPLE_TRACKS.map((track, index) => {
              const selected = track.id === active.id;
              return (
                <button
                  key={track.id}
                  type="button"
                  role="listitem"
                  className={`listen__track ${selected ? "is-active" : ""}`.trim()}
                  onClick={() => audio.playTrack(track.id)}
                  aria-pressed={selected}
                >
                  <span className="listen__track-num">0{index + 1}</span>
                  <span className="listen__track-body">
                    <span className="listen__track-name">{track.label}</span>
                    <span className="listen__track-meta">
                      {track.language} · {track.speaker}
                    </span>
                  </span>
                  <span className="listen__track-dur">
                    {formatTime(peaks[track.id]?.duration ?? 0)}
                  </span>
                  <span className="listen__track-play" aria-hidden="true">
                    {selected && isActive ? <PauseIcon size={13} /> : <PlayIcon size={13} />}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="listen__stage">
            <div className="listen__stage-top">
              <div>
                <span className="mono-label">NOW PLAYING / {active.accent}</span>
                <h3 className="listen__stage-title">{active.label}</h3>
              </div>
              <span className="listen__stage-speaker">voice sample — {active.speaker}</span>
            </div>

            <Waveform
              peaks={waves.peaks}
              progress={audio.progress}
              onSeek={audio.seek}
              height={172}
              tone="light"
              label={`${active.speaker} 录音播放进度`}
            />

            <div className="listen__transport">
              <button
                type="button"
                className="listen__play"
                onClick={() => audio.playTrack(active.id)}
                aria-label={isActive ? "暂停" : "播放"}
              >
                {isActive ? <PauseIcon size={22} /> : <PlayIcon size={22} />}
              </button>
              <span className="listen__clock">{formatTime(audio.currentTime)}</span>
              <span className="listen__line" aria-hidden="true">
                <i style={{ transform: `scaleX(${audio.progress})` }} />
              </span>
              <span className="listen__clock">{formatTime(waves.duration)}</span>
            </div>

            <blockquote className="listen__quote">
              <p>{active.transcript}</p>
              <footer>
                <span>{active.language}</span>
                <span aria-hidden="true">—</span>
                <span>{active.speaker}</span>
              </footer>
            </blockquote>
          </div>
        </div>

        <p className="listen__note">
          以上音频均为项目 samples 目录中的真实录音，用于展示音色与语言质感，并非 NeuTTS 合成结果。
        </p>

        <div className="film">
          <div className="film__media">
            <video
              className="film__video"
              controls
              playsInline
              preload="none"
              poster={media("video/neutts-mini-1-poster.jpg")}
              aria-label="NeuTTS Mini 1 手机端离线克隆与朗读演示"
            >
              <source src={media("video/neutts-mini-1-demo.mp4")} type="video/mp4" />
              你的浏览器无法播放这段演示视频。
            </video>
          </div>
          <div className="film__copy">
            <span className="mono-label">POCKET DEMO / 00:32</span>
            <h3>
              打开飞行模式，
              <br />
              <em>它照样开口。</em>
            </h3>
            <p>
              在一台普通手机上录下 6.7 秒的人声，生成专属音色，然后朗读你写下的任何一句话。
              没有云端请求，没有等待队列。
            </p>
            <dl className="film__facts">
              <div>
                <dt>
                  41 <small>ms</small>
                </dt>
                <dd>视频中首字发声</dd>
              </div>
              <div>
                <dt>
                  6.7 <small>s</small>
                </dt>
                <dd>克隆所需录音</dd>
              </div>
              <div>
                <dt>0</dt>
                <dd>网络请求</dd>
              </div>
            </dl>
            <p className="film__fine">
              视频由 Neuphonic 发布，演示 NeuTTS Mini 1 在手机上的离线声音克隆。
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
