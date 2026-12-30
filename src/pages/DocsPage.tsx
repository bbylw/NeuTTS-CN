import { useEffect, useMemo, useRef, useState, type MouseEvent } from "react";
import { DOC_SECTIONS, DOCS, getDoc, getDocNeighbours, type DocEntry } from "../data/docs";
import { getRawMarkdown, renderMarkdown } from "../data/docsContent";
import { copyText } from "../lib/copy";
import { Link, navigate, usePageMeta } from "../lib/router";
import { SITE } from "../data/site";
import { SiteHeader } from "../components/SiteHeader";
import { SiteFooter } from "../components/SiteFooter";
import { DocsMobileMenu, DocsNav } from "../components/docs/DocsNav";
import { CopyCommand } from "../components/CopyCommand";
import { NotFound } from "./NotFound";

function DocsHome() {
  usePageMeta(
    "NeuTTS 手册 — 从第一行代码到设备端发声",
    "NeuTTS 2.1.0 使用手册：快速开始、Python、命令行、Swift、Android、C、声音克隆、情感语音、音色与性能基准。",
    "/docs",
  );

  return (
    <>
      <SiteHeader docs />
      <main id="main" className="docs-home">
        <div className="container">
          <section className="docs-home__hero">
            <div className="docs-home__title">
              <span className="mono-label">NEUTTS MANUAL / VERSION 2.1.0</span>
              <h1>
                NeuTTS
                <br />
                <em>手册。</em>
              </h1>
              <p className="docs-home__latin">
                <em>Everything it takes to make a device speak.</em>
              </p>
              <p className="docs-home__lead">
                从第一行 <code>pip install</code>，到 Swift、Android 与 C 的每一个接口。 这里收录
                NeuTTS Mini 1 与 NeuTTS-2E 的完整用法、真实数字与边界。
              </p>
              <div className="docs-home__stats">
                <div>
                  <strong>15</strong>
                  <span>篇章节</span>
                </div>
                <div>
                  <strong>4</strong>
                  <span>个部分</span>
                </div>
                <div>
                  <strong>9</strong>
                  <span>种语言</span>
                </div>
                <div>
                  <strong>2</strong>
                  <span>个模型</span>
                </div>
              </div>
            </div>

            <aside className="docs-home__start">
              <span className="mono-label mono-label--light">START HERE / 从这里开始</span>
              <h2>
                第一句话，
                <br />
                <em>三步之内。</em>
              </h2>
              <ol>
                {[
                  {
                    slug: "quickstart",
                    title: "快速开始",
                    note: "安装、登录 Hugging Face，把文字变成 wav。",
                    num: "01",
                  },
                  {
                    slug: "python",
                    title: "Python 应用",
                    note: "整句、流式、逐词时间戳与多语言。",
                    num: "02",
                  },
                  {
                    slug: "clone",
                    title: "克隆音色",
                    note: "五到八秒录音，生成离线可用的 .mtv。",
                    num: "03",
                  },
                  {
                    slug: "emotions",
                    title: "情感语音",
                    note: "NeuTTS-2E 的七种情绪表达。",
                    num: "04",
                  },
                ].map((item) => (
                  <li key={item.slug}>
                    <Link to={`/docs/${item.slug}`}>
                      <span className="docs-home__start-num">{item.num}</span>
                      <span>
                        <strong>{item.title}</strong>
                        <small>{item.note}</small>
                      </span>
                    </Link>
                  </li>
                ))}
              </ol>
              <CopyCommand code="pip install neutts" label="INSTALL" tone="dark" />
            </aside>
          </section>

          <div className="docs-home__index-head">
            <span className="mono-label">INDEX / 全部章节</span>
            <span className="mono-label">15 CHAPTERS · 4 PARTS</span>
          </div>

          <div className="docs-home__index">
            {DOC_SECTIONS.map((section) => {
              const docs = DOCS.filter((doc) => doc.section === section.id);
              return (
                <section className="docs-index" key={section.id}>
                  <div className="docs-index__label">
                    <span className="docs-index__latin">{section.latin}</span>
                    <h2>{section.label}</h2>
                    <span className="mono-label">0{docs.length} CHAPTERS</span>
                  </div>
                  <div className="docs-index__grid">
                    {docs.map((doc) => (
                      <Link to={`/docs/${doc.slug}`} className="docs-card" key={doc.slug}>
                        <span className="docs-card__eyebrow">{doc.eyebrow}</span>
                        <h3>{doc.title}</h3>
                        <p>{doc.description}</p>
                        <span className="docs-card__more">阅读本章</span>
                      </Link>
                    ))}
                  </div>
                </section>
              );
            })}
          </div>

          <div className="docs-home__note">
            <div>
              <span className="mono-label">BEFORE YOU DOWNLOAD / 下载之前</span>
              <p>
                所有模型都从受门控的 Hugging Face 项目下载。先在模型页接受条款，再用
                <code>hf auth login</code> 或 <code>HF_TOKEN</code> 登录一次。
              </p>
            </div>
            <a
              href={SITE.demo}
              target="_blank"
              rel="noreferrer"
              className="btn btn--line btn--small"
            >
              在浏览器里试听
            </a>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}

function DocsArticle({ entry, markdown }: { entry: DocEntry; markdown: string }) {
  usePageMeta(`${entry.title} — NeuTTS 手册`, entry.description, `/docs/${entry.slug}`);
  const { html, toc } = useMemo(() => renderMarkdown(markdown), [markdown]);
  const { prev, next } = getDocNeighbours(entry.slug);
  const articleRef = useRef<HTMLElement | null>(null);
  const [activeId, setActiveId] = useState<string>(toc[0]?.id ?? "");
  const [tocOpen, setTocOpen] = useState(false);

  useEffect(() => {
    setActiveId(toc[0]?.id ?? "");
    setTocOpen(false);
  }, [entry.slug, toc]);

  useEffect(() => {
    const root = articleRef.current;
    if (!root) return;
    const headings = Array.from(
      root.querySelectorAll<HTMLElement>(".doc-content h2, .doc-content h3"),
    );
    if (!headings.length) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((item) => item.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]?.target.id) setActiveId(visible[0].target.id);
      },
      { rootMargin: "-96px 0px -68% 0px", threshold: 0 },
    );
    headings.forEach((heading) => observer.observe(heading));
    return () => observer.disconnect();
  }, [html]);

  const handleClick = async (event: MouseEvent<HTMLElement>) => {
    const target = event.target as HTMLElement;
    const copyButton = target.closest<HTMLButtonElement>(".doc-code__copy");
    if (copyButton) {
      const encoded = copyButton.dataset.code;
      if (!encoded) return;
      try {
        await copyText(decodeURIComponent(encoded));
        const original = copyButton.textContent;
        copyButton.textContent = "已复制";
        window.setTimeout(() => {
          copyButton.textContent = original ?? "复制";
        }, 1500);
      } catch {
        /* clipboard unavailable */
      }
      return;
    }
    const anchor = target.closest<HTMLAnchorElement>("a");
    if (!anchor) return;
    if (anchor.dataset.internal === "true") {
      event.preventDefault();
      const href = anchor.getAttribute("href");
      if (href) navigate(href);
      return;
    }
    if (anchor.classList.contains("doc-anchor")) {
      event.preventDefault();
      const id = anchor.getAttribute("href")?.slice(1);
      const node = id ? document.getElementById(id) : null;
      if (node) {
        node.scrollIntoView({ behavior: "smooth", block: "start" });
        window.history.replaceState(null, "", `#${id}`);
      }
    }
  };

  const tocList = (
    <ul>
      {toc.map((item) => (
        <li key={item.id} className={item.level === 3 ? "is-sub" : ""}>
          <a
            href={`#${item.id}`}
            className={activeId === item.id ? "is-active" : ""}
            onClick={(event) => {
              event.preventDefault();
              const node = document.getElementById(item.id);
              if (node) {
                node.scrollIntoView({ behavior: "smooth", block: "start" });
                setActiveId(item.id);
                window.history.replaceState(null, "", `#${item.id}`);
              }
            }}
          >
            {item.text}
          </a>
        </li>
      ))}
    </ul>
  );

  return (
    <>
      <SiteHeader docs />
      <div className="docs-root">
        <div className={`docs-shell container ${toc.length > 1 ? "has-toc" : ""}`.trim()}>
          <aside className="docs-side">
            <DocsNav activeSlug={entry.slug} />
          </aside>

          <main id="main" className="doc-article" ref={articleRef} onClick={handleClick}>
            <div className="doc-mobile-nav">
              <DocsMobileMenu entry={entry} />
            </div>

            <nav className="doc-crumb" aria-label="面包屑">
              <Link to="/docs">手册</Link>
              <span aria-hidden="true">/</span>
              <span>{DOC_SECTIONS.find((section) => section.id === entry.section)?.label}</span>
            </nav>

            <header className="doc-head">
              <span className="mono-label">{entry.eyebrow}</span>
              <h1>{entry.title}</h1>
              <p>{entry.description}</p>
            </header>

            {toc.length > 2 ? (
              <div className={`doc-mobile-toc ${tocOpen ? "is-open" : ""}`.trim()}>
                <button
                  type="button"
                  onClick={() => setTocOpen((value) => !value)}
                  aria-expanded={tocOpen}
                >
                  <span className="mono-label">本页目录</span>
                  <span>{tocOpen ? "收起" : "展开"}</span>
                </button>
                {tocOpen ? <div className="doc-mobile-toc__body">{tocList}</div> : null}
              </div>
            ) : null}

            <div className="doc-content" dangerouslySetInnerHTML={{ __html: html }} />

            <nav className="doc-pager" aria-label="章节导航">
              {prev ? (
                <Link to={`/docs/${prev.slug}`} className="doc-pager__item">
                  <span className="mono-label">PREVIOUS / 上一篇</span>
                  <strong>{prev.title}</strong>
                </Link>
              ) : (
                <span />
              )}
              {next ? (
                <Link to={`/docs/${next.slug}`} className="doc-pager__item doc-pager__item--next">
                  <span className="mono-label">NEXT / 下一篇</span>
                  <strong>{next.title}</strong>
                </Link>
              ) : null}
            </nav>
          </main>

          {toc.length > 1 ? (
            <aside className="docs-toc">
              <div className="docs-toc__inner">
                <span className="mono-label">ON THIS PAGE</span>
                {tocList}
              </div>
            </aside>
          ) : null}
        </div>
      </div>
      <SiteFooter />
    </>
  );
}

export function DocsPage({ slug }: { slug: string }) {
  if (!slug) return <DocsHome />;
  const entry = getDoc(slug);
  const markdown = getRawMarkdown(slug);
  if (!entry || !markdown) return <NotFound />;
  return <DocsArticle entry={entry} markdown={markdown} />;
}
