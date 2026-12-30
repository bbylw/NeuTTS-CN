import { Link, usePageMeta } from "../lib/router";
import { SiteHeader } from "../components/SiteHeader";
import { SiteFooter } from "../components/SiteFooter";

export function NotFound() {
  usePageMeta("页面未找到 — NeuTTS", "这个地址没有对应的内容。", "/404");
  return (
    <>
      <SiteHeader />
      <main id="main" className="notfound">
        <div className="container notfound__inner">
          <span className="mono-label">ERROR / 404</span>
          <h1>
            这段声音，
            <br />
            <em>没有录到。</em>
          </h1>
          <p>你访问的页面不存在，或者已经移动。回到首页，或者从手册重新开始。</p>
          <div className="notfound__actions">
            <Link to="/" className="btn btn--signal">
              回到首页
            </Link>
            <Link to="/docs" className="btn btn--line">
              打开手册
            </Link>
          </div>
          <div className="notfound__wave" aria-hidden="true">
            {Array.from({ length: 48 }).map((_, index) => (
              <i key={index} style={{ height: `${18 + Math.abs(Math.sin(index * 0.7)) * 70}%` }} />
            ))}
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
