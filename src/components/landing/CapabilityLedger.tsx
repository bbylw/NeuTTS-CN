import { useState } from "react";
import { CAPABILITIES } from "../../data/site";

type CapId = (typeof CAPABILITIES)[number]["id"];

function Specimen({ id }: { id: CapId }) {
  if (id === "size") {
    return (
      <div className="specimen specimen--size">
        <div className="specimen__rings" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <span className="mono-label specimen__size-label">DOWNLOAD SIZE</span>
        <div className="specimen__size-copy">
          <strong>
            80<small>MB</small>
          </strong>
        </div>
        <div className="specimen__ruler" aria-hidden="true">
          {Array.from({ length: 25 }).map((_, i) => (
            <i key={i} style={{ height: i % 5 === 0 ? "100%" : "42%" }} />
          ))}
        </div>
      </div>
    );
  }
  if (id === "stream") {
    return (
      <div className="specimen specimen--stream">
        <div className="specimen__stream-head">
          <span className="mono-label">infer_stream()</span>
          <span className="specimen__pulse">
            <i />
            STREAMING
          </span>
        </div>
        <div className="specimen__stream-bars" aria-hidden="true">
          {[
            0.35, 0.7, 0.45, 0.9, 0.62, 0.82, 0.4, 0.96, 0.58, 0.76, 0.5, 0.88, 0.66, 0.94, 0.48,
            0.8, 0.56, 0.72,
          ].map((h, i) => (
            <span key={i} style={{ height: `${h * 100}%`, animationDelay: `${i * 0.09}s` }} />
          ))}
        </div>
        <div className="specimen__stream-foot">
          <span>首块音频抵达</span>
          <span>整句仍在生成</span>
        </div>
        <p className="specimen__caption">
          float32 采样 · 单声道 · 24 kHz · sentences=True 逐句合成
        </p>
      </div>
    );
  }
  if (id === "languages") {
    const greetings = [
      ["English", "Hello"],
      ["Français", "Bonjour"],
      ["Deutsch", "Hallo"],
      ["Español", "Hola"],
      ["Português", "Olá"],
      ["Italiano", "Ciao"],
      ["한국어", "안녕하세요"],
      ["中文", "你好"],
      ["日本語", "こんにちは"],
    ];
    return (
      <div className="specimen specimen--languages">
        <div className="specimen__lang-grid">
          {greetings.map(([lang, word]) => (
            <div key={lang} className="specimen__lang-cell">
              <small>{lang}</small>
              <span>{word}</span>
            </div>
          ))}
        </div>
        <p className="specimen__caption">每种语言都有独立音色、数字读法与文本规范。</p>
      </div>
    );
  }
  if (id === "text") {
    return (
      <div className="specimen specimen--text">
        <div className="specimen__text-row">
          <span className="mono-label">AS WRITTEN</span>
          <p className="specimen__text-src">
            It costs <mark>$5</mark> on <mark>3 May</mark>.
          </p>
        </div>
        <div className="specimen__text-divider" aria-hidden="true">
          <span>SAYS</span>
        </div>
        <div className="specimen__text-row">
          <span className="mono-label">SPOKEN</span>
          <p className="specimen__text-dst">
            It costs <mark>five dollars</mark> on <mark>the third of May</mark>.
          </p>
        </div>
        <p className="specimen__caption">数字、日期、时间与价格，按所选语言完整读出。</p>
      </div>
    );
  }
  if (id === "timings") {
    const words = [
      ["Follow", "0.00", "0.24"],
      ["along", "0.24", "0.52"],
      ["with", "0.52", "0.74"],
      ["me.", "0.74", "1.02"],
    ];
    return (
      <div className="specimen specimen--timings">
        <div className="specimen__words">
          {words.map(([word, start, end], i) => (
            <span key={word} className="specimen__word" style={{ animationDelay: `${i * 0.55}s` }}>
              <strong>{word}</strong>
              <small>
                {start}–{end}s
              </small>
            </span>
          ))}
        </div>
        <div className="specimen__timeline" aria-hidden="true">
          <i />
          <i />
          <i />
          <i />
        </div>
        <p className="specimen__caption">
          infer_with_words() 返回每个词的 text、start 与 end；图中时间为接口示意。
        </p>
      </div>
    );
  }
  return (
    <div className="specimen specimen--clone">
      <div className="specimen__clone-col">
        <span className="mono-label">RECORDING</span>
        <div className="specimen__clone-wave" aria-hidden="true">
          {[0.2, 0.4, 0.85, 0.55, 0.95, 0.4, 0.72, 0.3, 0.6, 0.9, 0.45, 0.7, 0.25].map((h, i) => (
            <span key={i} style={{ height: `${h * 100}%` }} />
          ))}
        </div>
        <strong>me.wav</strong>
        <small>5–8 秒 · 16–44 kHz · 单声道</small>
      </div>
      <div className="specimen__clone-mid" aria-hidden="true">
        <span>ENCODE ONCE</span>
        <i />
      </div>
      <div className="specimen__clone-col specimen__clone-col--out">
        <span className="mono-label">SAVED VOICE</span>
        <div className="specimen__clone-wave" aria-hidden="true">
          {[0.3, 0.55, 0.95, 0.7, 0.5, 0.88, 0.62, 0.4, 0.78, 0.96, 0.52, 0.68, 0.36].map(
            (h, i) => (
              <span key={i} style={{ height: `${h * 100}%` }} />
            ),
          )}
        </div>
        <strong>me.mtv</strong>
        <small>之后离线复用 · 无需编码器</small>
      </div>
    </div>
  );
}

export function CapabilityLedger() {
  const [active, setActive] = useState<CapId>("size");
  const current = CAPABILITIES.find((item) => item.id === active) ?? CAPABILITIES[0];

  return (
    <div className="ledger">
      <div className="ledger__list" role="tablist" aria-label="NeuTTS 核心能力">
        {CAPABILITIES.map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            id={`cap-tab-${item.id}`}
            aria-selected={active === item.id}
            aria-controls={`cap-panel-${item.id}`}
            className={`ledger__row ${active === item.id ? "is-active" : ""}`.trim()}
            onClick={() => setActive(item.id)}
            onMouseEnter={() => setActive(item.id)}
          >
            <span className="ledger__num">{item.index}</span>
            <span className="ledger__copy">
              <span className="ledger__title">{item.title}</span>
              <span className="ledger__en">{item.en}</span>
            </span>
            <span className="ledger__plus" aria-hidden="true">
              +
            </span>
          </button>
        ))}
      </div>

      <div
        className="ledger__panel"
        role="tabpanel"
        id={`cap-panel-${current.id}`}
        aria-labelledby={`cap-tab-${current.id}`}
      >
        <div className="ledger__panel-head">
          <span className="mono-label">SPECIMEN / {current.index}</span>
          <span className="mono-label">NEUTTS MINI 1</span>
        </div>
        <Specimen id={current.id} />
        <div className="ledger__panel-copy">
          <h3>{current.title}</h3>
          <p>{current.body}</p>
          <span className="ledger__meta">{current.meta}</span>
        </div>
      </div>
    </div>
  );
}
