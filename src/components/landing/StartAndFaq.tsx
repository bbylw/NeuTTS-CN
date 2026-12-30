import { useState } from "react";
import { FAQS, SITE } from "../../data/site";
import { Link } from "../../lib/router";
import { CopyCommand } from "../CopyCommand";
import { PlusIcon } from "../ui/Icons";
import { SectionHead } from "./SectionHead";

export function StartSlab() {
  return (
    <section className="start" id="start">
      <div className="container">
        <div className="start__slab">
          <div className="start__copy">
            <span className="mono-label mono-label--light">READY WHEN YOU ARE / 2.1.0</span>
            <h2>
              现在，
              <br />
              <em>让它开口。</em>
            </h2>
            <p>
              一行安装，两行代码。第一次运行会请求 Hugging Face 令牌并下载模型；
              之后，每个字都在你自己的设备上合成。
            </p>
            <CopyCommand code="pip install neutts" label="INSTALL" tone="dark" />
            <div className="start__actions">
              <Link to="/docs/quickstart" className="btn btn--paper btn--small">
                阅读快速开始
              </Link>
              <a
                href={SITE.demo}
                target="_blank"
                rel="noreferrer"
                className="text-link text-link--light"
              >
                在浏览器里试听
              </a>
            </div>
          </div>

          <ol className="start__steps">
            <li>
              <span>01</span>
              <div>
                <h3>接受模型条款</h3>
                <p>打开 Hugging Face 模型页登录并接受条款；使用旧模型时也需接受 NeuCodec 条款。</p>
              </div>
            </li>
            <li>
              <span>02</span>
              <div>
                <h3>登录一次</h3>
                <p>
                  运行 <code>hf auth login</code>，或把只读令牌放进 <code>HF_TOKEN</code>
                  。终端里留空时 Python 会询问。
                </p>
              </div>
            </li>
            <li>
              <span>03</span>
              <div>
                <h3>合成第一句话</h3>
                <p>
                  <code>NeuTTSMini()</code> 会自动下载模型；也可以先运行 <code>get_models.sh</code>{" "}
                  存到本地目录。
                </p>
              </div>
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
}

export function FaqSection() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="faq section" id="faq">
      <div className="container">
        <SectionHead
          index="08"
          latin="QUESTIONS, ANSWERED"
          title={
            <>
              还有几个，
              <br />
              <em>常被问到的问题。</em>
            </>
          }
          lead={
            <p>
              关于 GPU、离线、隐私与文本长度，官方说明里最常被引用的回答。
              更多细节在手册的常见问题页。
            </p>
          }
        />

        <div className="faq__list">
          {FAQS.map((item, index) => {
            const isOpen = open === index;
            return (
              <div className={`faq__item ${isOpen ? "is-open" : ""}`.trim()} key={item.q}>
                <button
                  type="button"
                  className="faq__q"
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${index}`}
                  id={`faq-button-${index}`}
                  onClick={() => setOpen(isOpen ? null : index)}
                >
                  <span className="faq__num">0{index + 1}</span>
                  <span className="faq__q-text">{item.q}</span>
                  <PlusIcon size={20} className="faq__icon" />
                </button>
                <div
                  className="faq__a"
                  id={`faq-panel-${index}`}
                  role="region"
                  aria-labelledby={`faq-button-${index}`}
                  hidden={!isOpen}
                >
                  <p>{item.a}</p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="faq__more">
          <Link to="/docs/faq" className="btn btn--line btn--small">
            查看全部问题
          </Link>
          <p>没找到答案？在 GitHub Issues 里附上版本、设备与一小段示例。</p>
        </div>
      </div>
    </section>
  );
}
