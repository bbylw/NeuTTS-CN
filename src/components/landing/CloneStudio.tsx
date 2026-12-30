import { useMemo, useState } from "react";
import { CLONE_CHECKS, CLONE_STEPS } from "../../data/site";
import { CodeBlock } from "../CodeBlock";
import { Link } from "../../lib/router";
import { SectionHead } from "./SectionHead";

const CLONE_CODE = `from neutts import NeuTTSMini
import soundfile as sf

tts = NeuTTSMini()
tts.add_voice("me", "me.wav", "Every word I say in the recording.", save_as="me.mtv")

# 下次直接加载 .mtv，不再需要编码器
# tts.add_voice("me", "me.mtv", "Every word I say in the recording.")

wav = tts.infer("This is my own voice.", speaker="me")
sf.write("cloned.wav", wav, tts.sample_rate)`;

export function CloneStudio() {
  const [seconds, setSeconds] = useState(6.5);

  const verdict = useMemo(() => {
    if (seconds < 5) {
      return {
        key: "short",
        label: "偏短",
        text: "音色特征还没完全展开。再录长一点，让声音的节奏更完整。",
      };
    }
    if (seconds <= 8) {
      return {
        key: "best",
        label: "最佳区间",
        text: "NeuTTS Mini 1 用 5–8 秒就能稳定抓住音色与语调。",
      };
    }
    return { key: "ok", label: "可用", text: "20 秒以内都可用；再长可能带入更多停顿与语调变化。" };
  }, [seconds]);

  return (
    <section className="clone section" id="clone">
      <div className="container">
        <SectionHead
          index="06"
          latin="VOICE CLONING"
          title={
            <>
              五秒钟，
              <br />
              <em>留下一个声音。</em>
            </>
          }
          lead={
            <p>
              录一段干净的人声，写下每个字，设备会把它编码成一份 .mtv 音色。
              从那一刻起，这个声音可以在完全离线的状态下说任何话。
            </p>
          }
        />

        <div className="clone__grid">
          <div className="clone__left">
            <ol className="clone__steps">
              {CLONE_STEPS.map((step) => (
                <li key={step.n}>
                  <span className="clone__step-num">{step.n}</span>
                  <div>
                    <h3>{step.title}</h3>
                    <p>{step.detail}</p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="clone__checklist">
              <span className="mono-label">RECORDING CHECKLIST / 素材要求</span>
              <ul>
                {CLONE_CHECKS.map((item, index) => (
                  <li key={item}>
                    <span className="clone__check-mark" aria-hidden="true">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <p className="clone__permission">
              只在获得说话人许可的前提下克隆声音。不要用它欺骗或伤害他人。
            </p>
          </div>

          <div className="clone__lab">
            <div className="clone__lab-head">
              <span className="mono-label">RECORDING LENGTH / 录音长度</span>
              <span className="clone__lab-status">
                <i aria-hidden="true" />
                LIVE CHECK
              </span>
            </div>

            <div className="clone__dial">
              <div className="clone__readout" aria-live="polite">
                <strong>{seconds.toFixed(1)}</strong>
                <span>秒</span>
              </div>
              <div className="clone__ticks" aria-hidden="true">
                {Array.from({ length: 20 }).map((_, index) => (
                  <i key={index} className={index + 1 <= seconds ? "is-on" : ""} />
                ))}
              </div>
            </div>

            <div className="clone__range-wrap">
              <input
                type="range"
                min={1}
                max={20}
                step={0.5}
                value={seconds}
                onChange={(event) => setSeconds(Number(event.target.value))}
                aria-label="模拟录音长度，单位秒"
                aria-valuetext={`${seconds.toFixed(1)} 秒，${verdict.label}`}
              />
              <div className="clone__range-labels" aria-hidden="true">
                <span>1s</span>
                <span>5s</span>
                <span>8s</span>
                <span>20s</span>
              </div>
            </div>

            <div className={`clone__verdict clone__verdict--${verdict.key}`} aria-live="polite">
              <span>{verdict.label}</span>
              <p>{verdict.text}</p>
            </div>

            <CodeBlock code={CLONE_CODE} lang="python" label="CLONE.PY" />
            <p className="clone__fine">
              首次创建音色会下载 50 MB 的 voice encoder；保存为 .mtv 后，下次加载不再需要编码器。
              <Link to="/docs/clone" className="text-link">
                {" "}
                阅读克隆指南
              </Link>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
