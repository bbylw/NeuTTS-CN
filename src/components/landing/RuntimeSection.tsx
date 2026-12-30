import { useState } from "react";
import { RUNTIMES } from "../../data/site";
import { Link } from "../../lib/router";
import { CodeBlock } from "../CodeBlock";
import { CopyCommand } from "../CopyCommand";
import { SectionHead } from "./SectionHead";

export function RuntimeSection() {
  const [active, setActive] = useState(RUNTIMES[0].id);
  const current = RUNTIMES.find((item) => item.id === active) ?? RUNTIMES[0];

  return (
    <section className="runtime section" id="runtime">
      <div className="container">
        <SectionHead
          index="05"
          latin="ONE ENGINE / FIVE DOORS"
          tone="dark"
          title={
            <>
              写进你已经在用的
              <br />
              <em>东西里。</em>
            </>
          }
          lead={
            <p>
              同一个 NeuTTS Mini 1 引擎，可以从 Python、终端、Swift、Android 或任意 C 语言调用。
              选一个入口，复制，跑起来。
            </p>
          }
        />

        <div className="runtime__shell">
          <div className="runtime__rail" role="tablist" aria-label="运行时选择">
            {RUNTIMES.map((runtime, index) => (
              <button
                key={runtime.id}
                type="button"
                role="tab"
                id={`runtime-tab-${runtime.id}`}
                aria-selected={active === runtime.id}
                aria-controls={`runtime-panel-${runtime.id}`}
                className={`runtime__tab ${active === runtime.id ? "is-active" : ""}`.trim()}
                onClick={() => setActive(runtime.id)}
              >
                <span className="runtime__tab-num">0{index + 1}</span>
                <span className="runtime__tab-name">{runtime.label}</span>
                <span className="runtime__tab-latin">{runtime.latin}</span>
              </button>
            ))}
          </div>

          <div
            className="runtime__panel"
            role="tabpanel"
            id={`runtime-panel-${current.id}`}
            aria-labelledby={`runtime-tab-${current.id}`}
          >
            <div className="runtime__panel-head">
              <div>
                <span className="mono-label mono-label--light">RUNTIME / {current.latin}</span>
                <h3>{current.label}</h3>
              </div>
              <span className="runtime__platforms">{current.platforms}</span>
            </div>
            <p className="runtime__note">{current.note}</p>

            <CopyCommand code={current.install} label="QUICK COMMAND" tone="dark" />
            <CodeBlock code={current.code} lang={current.lang} label={`${current.latin}.EXAMPLE`} />

            <div className="runtime__foot">
              <span className="mono-label mono-label--light">
                SAME MODEL · SAME VOICES · SAME LICENSE
              </span>
              <Link to={current.doc} className="btn btn--paper btn--small">
                阅读 {current.label} 指南
              </Link>
            </div>
          </div>
        </div>

        <div className="runtime__platforms-grid">
          <div>
            <span className="mono-label mono-label--light">CPU</span>
            <p>
              Intel / AMD 需 AVX2；ARM Linux 需 Armv8.2 dot product 与半精度，如树莓派 5、AWS
              Graviton2。
            </p>
          </div>
          <div>
            <span className="mono-label mono-label--light">APPLE</span>
            <p>
              iPhone 2021+ 与 Mac 2022+ 自动使用 Neural Engine；macOS 14 / iOS 17 起部分运行，macOS
              15 / iOS 18 起全部运行。
            </p>
          </div>
          <div>
            <span className="mono-label mono-label--light">MEMORY</span>
            <p>
              安卓 43 台手机中位数峰值内存 206 MB；Linux Python 安装体积约 130 MB，运行时不再需要
              PyTorch。
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
