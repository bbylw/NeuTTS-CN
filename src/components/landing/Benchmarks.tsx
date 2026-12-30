import { useEffect, useState } from "react";
import {
  LEADERBOARD_BUILT_IN,
  LEADERBOARD_CLONING,
  PHONE_MODELS,
  SITE,
  type ModelPoint,
} from "../../data/site";
import { SectionHead } from "./SectionHead";

type ChartLayout = {
  w: number;
  h: number;
  m: { top: number; right: number; bottom: number; left: number };
};

const WIDE: ChartLayout = { w: 760, h: 470, m: { top: 28, right: 22, bottom: 52, left: 58 } };
const NARROW: ChartLayout = { w: 360, h: 360, m: { top: 24, right: 14, bottom: 46, left: 44 } };
const MIN_PARAMS = 35;
const MAX_PARAMS = 42000;
const MIN_ERROR = 1.5;
const MAX_ERROR = 11.8;

function xScale(params: number, layout: ChartLayout) {
  const plotW = layout.w - layout.m.left - layout.m.right;
  const t =
    (Math.log10(params) - Math.log10(MIN_PARAMS)) /
    (Math.log10(MAX_PARAMS) - Math.log10(MIN_PARAMS));
  return layout.m.left + Math.max(0, Math.min(1, t)) * plotW;
}
function yScale(error: number, layout: ChartLayout) {
  const plotH = layout.h - layout.m.top - layout.m.bottom;
  return layout.m.top + ((error - MIN_ERROR) / (MAX_ERROR - MIN_ERROR)) * plotH;
}

const X_TICKS = [
  { value: 40, label: "40M" },
  { value: 100, label: "100M" },
  { value: 300, label: "300M" },
  { value: 1000, label: "1B" },
  { value: 3000, label: "3B" },
  { value: 10000, label: "10B" },
  { value: 35000, label: "35B" },
];
const X_TICKS_NARROW = [
  { value: 40, label: "40M" },
  { value: 100, label: "100M" },
  { value: 1000, label: "1B" },
  { value: 10000, label: "10B" },
  { value: 35000, label: "35B" },
];
const Y_TICKS = [2, 4, 6, 8, 10, 12];

function ScatterChart({
  data,
  active,
  onActive,
}: {
  data: ModelPoint[];
  active: string;
  onActive: (name: string) => void;
}) {
  const activePoint = data.find((point) => point.name === active) ?? data[0];
  const [narrow, setNarrow] = useState(false);
  useEffect(() => {
    const query = window.matchMedia("(max-width: 680px)");
    const update = () => setNarrow(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  const layout = narrow ? NARROW : WIDE;
  const { w, h, m } = layout;
  const ticks = narrow ? X_TICKS_NARROW : X_TICKS;
  return (
    <div className="scatter">
      <div className="scatter__plot">
        <svg
          viewBox={`0 0 ${w} ${h}`}
          role="img"
          aria-label="错误率与模型参数规模散点图，越低越靠左越好"
        >
          <defs>
            <pattern id="plot-grid" width="1" height="1" patternUnits="userSpaceOnUse">
              <rect width="1" height="1" fill="transparent" />
            </pattern>
          </defs>
          {Y_TICKS.map((tick) => {
            const y = yScale(tick, layout);
            return (
              <g key={tick}>
                <line x1={m.left} x2={w - m.right} y1={y} y2={y} className="scatter__grid" />
                <text x={m.left - 9} y={y + 3.5} textAnchor="end" className="scatter__tick">
                  {tick}%
                </text>
              </g>
            );
          })}
          {ticks.map((tick) => {
            const x = xScale(tick.value, layout);
            return (
              <g key={tick.value}>
                <line
                  x1={x}
                  x2={x}
                  y1={m.top}
                  y2={h - m.bottom}
                  className="scatter__grid scatter__grid--v"
                />
                <text x={x} y={h - m.bottom + 22} textAnchor="middle" className="scatter__tick">
                  {tick.label}
                </text>
              </g>
            );
          })}
          <line x1={m.left} x2={m.left} y1={m.top} y2={h - m.bottom} className="scatter__axis" />
          <line
            x1={m.left}
            x2={w - m.right}
            y1={h - m.bottom}
            y2={h - m.bottom}
            className="scatter__axis"
          />
          <text x={m.left} y={h - 7} className="scatter__axis-label">
            {narrow ? "参数规模（对数刻度）" : "模型参数规模（对数刻度）"}
          </text>
          <text
            x={narrow ? 8 : 12}
            y={m.top + 8}
            className="scatter__axis-label"
            transform={`rotate(-90 ${narrow ? 8 : 12} ${m.top + 8})`}
            textAnchor="end"
          >
            错误率（越低越好）
          </text>

          {data.map((point) => {
            const x = xScale(point.paramsMillions, layout);
            const y = yScale(point.error, layout);
            const isHot = point.name === "NeuTTS Mini 1";
            const isActive = point.name === activePoint.name;
            return (
              <g key={point.name} transform={`translate(${x} ${y})`}>
                {isActive && !isHot ? <circle r="13" className="scatter__halo" /> : null}
                {isHot ? <circle r="16" className="scatter__pulse" /> : null}
                <circle
                  r={isHot ? 8 : isActive ? 6.4 : 4.4}
                  className={`scatter__dot ${isHot ? "is-hot" : ""} ${isActive ? "is-active" : ""}`.trim()}
                />
                {isHot ? (
                  <text x="13" y="-10" className="scatter__hot-label">
                    NeuTTS Mini 1
                  </text>
                ) : null}
              </g>
            );
          })}
        </svg>
        <div className="scatter__detail" aria-live="polite">
          <span className="mono-label">FOCUS</span>
          <strong>{activePoint.name}</strong>
          <div>
            <span>
              错误率 <b>{activePoint.error.toFixed(2)}%</b>
            </span>
            <span>
              参数 <b>{activePoint.params}</b>
            </span>
          </div>
        </div>
      </div>

      <ol className="scatter__list" aria-label="排行榜模型列表">
        {data.map((point, index) => {
          const isHot = point.name === "NeuTTS Mini 1";
          return (
            <li key={point.name}>
              <button
                type="button"
                className={`scatter__row ${active === point.name ? "is-active" : ""} ${isHot ? "is-hot" : ""}`.trim()}
                onMouseEnter={() => onActive(point.name)}
                onFocus={() => onActive(point.name)}
                onClick={() => onActive(point.name)}
                aria-pressed={active === point.name}
              >
                <span className="scatter__rank">{String(index + 1).padStart(2, "0")}</span>
                <span className="scatter__name">{point.name}</span>
                <span className="scatter__params">{point.params}</span>
                <span className="scatter__error">{point.error.toFixed(2)}%</span>
              </button>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

const METRICS = [
  { id: "ttfa", label: "首字发声", unit: "ms", max: 2752, format: (v: number) => `${v} ms` },
  { id: "rtf", label: "实时率", unit: "RTF", max: 1.081, format: (v: number) => v.toFixed(3) },
  { id: "memory", label: "峰值内存", unit: "MB", max: 673, format: (v: number) => `${v} MB` },
] as const;

export function Benchmarks() {
  const [tab, setTab] = useState<"builtin" | "cloning">("builtin");
  const [active, setActive] = useState("NeuTTS Mini 1");
  const [metric, setMetric] = useState<(typeof METRICS)[number]["id"]>("ttfa");
  const data = tab === "builtin" ? LEADERBOARD_BUILT_IN : LEADERBOARD_CLONING;
  const currentMetric = METRICS.find((item) => item.id === metric) ?? METRICS[0];

  const switchTab = (next: "builtin" | "cloning") => {
    setTab(next);
    setActive("NeuTTS Mini 1");
  };

  return (
    <section className="measure section" id="measure">
      <div className="container">
        <SectionHead
          index="03"
          latin="MEASUREMENTS"
          title={
            <>
              更小，
              <br />
              <em>也更准。</em>
            </>
          }
          lead={
            <p>
              2026 年 12 月 23 日，Open TTS Leaderboard 在九种语言综合排名中， NeuTTS Mini 1
              同时拿下内置音色与声音克隆两项第一——而且参数量最少。
            </p>
          }
        />

        <div className="measure__grid">
          <div className="measure__board">
            <div className="measure__board-head">
              <div>
                <span className="mono-label">OPEN TTS LEADERBOARD / 2026.12.23</span>
                <h3>
                  九语言平均错误率 <span>×</span> 参数规模
                </h3>
              </div>
              <div className="seg" role="tablist" aria-label="排行榜类别">
                <button
                  type="button"
                  role="tab"
                  aria-selected={tab === "builtin"}
                  className={tab === "builtin" ? "is-active" : ""}
                  onClick={() => switchTab("builtin")}
                >
                  内置音色
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={tab === "cloning"}
                  className={tab === "cloning" ? "is-active" : ""}
                  onClick={() => switchTab("cloning")}
                >
                  声音克隆
                </button>
              </div>
            </div>
            <ScatterChart data={data} active={active} onActive={setActive} />
            <div className="measure__board-foot">
              <p>
                错误率指语音识别器听错的词所占比例；中文、日语与韩语按字符计。
                圆点越靠左上，模型越小、读得越准。
                <span className="measure__note">
                  参数口径：榜单按整模型（含声码器）约 47M 计；模型档案里的约 37M
                  指主干参数，不含声码器。
                </span>
              </p>
              <a href={SITE.leaderboard} target="_blank" rel="noreferrer">
                查看完整榜单
              </a>
            </div>
          </div>

          <aside className="measure__phone" aria-label="安卓手机基准">
            <div className="measure__phone-head">
              <span className="mono-label mono-label--light">ANDROID MEDIAN / 43 PHONES</span>
              <h3>
                普通手机，
                <br />
                <em>快到先出声。</em>
              </h3>
              <p>五句短英语的中位数：NeuTTS Mini 1 不牺牲速度，也不需要旗舰芯片。</p>
            </div>

            <div className="measure__metrics" role="tablist" aria-label="基准指标">
              {METRICS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={metric === item.id}
                  className={metric === item.id ? "is-active" : ""}
                  onClick={() => setMetric(item.id)}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div className="bars">
              {PHONE_MODELS.map((model) => {
                const value = model[metric];
                const width = Math.max(3, (value / currentMetric.max) * 100);
                return (
                  <div key={model.name} className={`bars__row ${model.hot ? "is-hot" : ""}`.trim()}>
                    <div className="bars__label">
                      <span>{model.name}</span>
                      <strong>{currentMetric.format(value)}</strong>
                    </div>
                    <div className="bars__track">
                      <span className="bars__fill" style={{ width: `${width}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>

            <dl className="measure__phone-notes">
              <div>
                <dt>测试集</dt>
                <dd>43 台安卓手机中位数 · 2026.12</dd>
              </div>
              <div>
                <dt>运行设置</dt>
                <dd>Mini 1 默认线程，8-bit；Kokoro 全精度</dd>
              </div>
              <div>
                <dt>测量设备</dt>
                <dd>较早的 16M 解码器；发布的 10.7M 更小、不更慢</dd>
              </div>
            </dl>
          </aside>
        </div>
      </div>
    </section>
  );
}
