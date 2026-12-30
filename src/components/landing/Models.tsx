import { useState } from "react";
import { EMOTIONS, SITE } from "../../data/site";
import { Link } from "../../lib/router";
import { SectionHead } from "./SectionHead";

const SPECS = [
  { label: "最适合", mini: "手机与电脑 · 克隆音色", twoE: "带情绪的表达" },
  { label: "语言", mini: "9 种：英、法、德、西、葡、意、韩、中、日", twoE: "英语" },
  { label: "声音", mini: "20 个内置音色，或用录音克隆", twoE: "4 位说话人 · 6 种情绪与平静" },
  { label: "参数量", mini: "约 37M", twoE: "约 236M" },
  { label: "流式输出", mini: "支持", twoE: "使用 GGUF 时支持" },
  { label: "许可", mini: "NeuTTS Open License 1.1", twoE: "Apache 2.0" },
];

export function Models() {
  const [emotion, setEmotion] = useState("happy");
  const activeEmotion = EMOTIONS.find((item) => item.name === emotion) ?? EMOTIONS[0];

  return (
    <section className="models section" id="models">
      <div className="container">
        <SectionHead
          index="04"
          latin="TWO MODELS"
          title={
            <>
              两种天赋，
              <br />
              <em>同一家族。</em>
            </>
          }
          lead={
            <p>
              NeuTTS Mini 1 把九种语言与声音克隆塞进 80 MB；NeuTTS-2E 专为英语情绪表达而生。
              一个负责随身，一个负责入戏。
            </p>
          }
        />

        <div className="models__grid">
          <article className="model-card model-card--mini">
            <div className="model-card__top">
              <span className="mono-label">MODEL 01 / FLAGSHIP</span>
              <span className="pill pill--signal">九种语言</span>
            </div>
            <h3 className="model-card__name">NeuTTS Mini 1</h3>
            <p className="model-card__tagline">随身携带的完整语音引擎。</p>
            <div className="model-card__figure">
              <strong>37</strong>
              <span>
                M<small>参数 · 不含声码器</small>
              </span>
            </div>
            <div className="model-card__langs" aria-label="支持的语言">
              {[
                "English",
                "Français",
                "Deutsch",
                "Español",
                "Português",
                "Italiano",
                "한국어",
                "中文",
                "日本語",
              ].map((lang) => (
                <span key={lang}>{lang}</span>
              ))}
            </div>
            <ul className="model-card__list">
              <li>80 MB 下载，无需 GPU、无需 PyTorch</li>
              <li>20 个内置音色，或几秒录音克隆</li>
              <li>流式输出、逐词时间戳、纯文本规范化</li>
              <li>Python · Swift · Android · C 四种运行时</li>
            </ul>
            <div className="model-card__actions">
              <Link to="/docs/python" className="btn btn--ink btn--small">
                Python 指南
              </Link>
              <a href={SITE.model} target="_blank" rel="noreferrer" className="text-link">
                Hugging Face 模型页
              </a>
            </div>
          </article>

          <article className="model-card model-card--2e">
            <div className="model-card__top">
              <span className="mono-label mono-label--light">MODEL 02 / EXPRESSIVE</span>
              <span className="pill pill--paper">英语 · 情绪</span>
            </div>
            <h3 className="model-card__name">NeuTTS-2E</h3>
            <p className="model-card__tagline">让同一句话，换七种心情。</p>
            <div className="model-card__figure">
              <strong>236</strong>
              <span>
                M<small>参数 · 英语专用</small>
              </span>
            </div>

            <div className="emotion-dial">
              <div className="emotion-dial__pills" role="group" aria-label="选择情绪">
                {EMOTIONS.map((item) => (
                  <button
                    key={item.name}
                    type="button"
                    className={emotion === item.name ? "is-active" : ""}
                    onClick={() => setEmotion(item.name)}
                    aria-pressed={emotion === item.name}
                  >
                    {item.zh}
                  </button>
                ))}
              </div>
              <div className="emotion-dial__quote" aria-live="polite">
                <span className="mono-label mono-label--light">
                  emotion = "{activeEmotion.name}"
                </span>
                <p key={emotion}>“I can't believe it's finally here!”</p>
                <footer>
                  <span>emily</span>
                  <span aria-hidden="true">/</span>
                  <span>{activeEmotion.zh}</span>
                </footer>
              </div>
            </div>

            <div className="model-card__actions">
              <Link to="/docs/emotions" className="btn btn--signal btn--small">
                情感语音指南
              </Link>
              <a
                href="https://huggingface.co/neuphonic/neutts-2e"
                target="_blank"
                rel="noreferrer"
                className="text-link text-link--light"
              >
                Hugging Face 模型页
              </a>
            </div>
          </article>
        </div>

        <div className="spec-table" role="table" aria-label="模型参数对比">
          <div className="spec-table__row spec-table__row--head" role="row">
            <span role="columnheader">对照</span>
            <span role="columnheader">NeuTTS Mini 1</span>
            <span role="columnheader">NeuTTS-2E</span>
          </div>
          {SPECS.map((row) => (
            <div className="spec-table__row" role="row" key={row.label}>
              <span role="rowheader">{row.label}</span>
              <span role="cell">{row.mini}</span>
              <span role="cell">{row.twoE}</span>
            </div>
          ))}
        </div>
        <p className="models__note">
          更早的 NeuTTS-Air 与 NeuTTS-Nano 仍然可用：2.0.0 起需要
          <code>pip install "neutts[torch]"</code>，为 1.4.1 写的代码无需改动。
        </p>
      </div>
    </section>
  );
}
