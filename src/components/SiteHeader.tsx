import { useEffect, useRef, useState } from "react";
import { NAV } from "../data/site";
import { Link, useRoute } from "../lib/router";
import { Logo } from "./ui/Logo";
import { CloseIcon, MenuIcon } from "./ui/Icons";

export function SiteHeader({ docs = false }: { docs?: boolean }) {
  const route = useRoute();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [progress, setProgress] = useState(0);
  const menuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = window.scrollY;
      setScrolled(y > 12);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, y / max) : 0);
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [route.path]);

  useEffect(() => {
    setOpen(false);
  }, [route.path, route.hash]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <header
        className={`site-head ${scrolled ? "is-scrolled" : ""} ${docs ? "site-head--docs" : ""}`.trim()}
      >
        <div className="container site-head__inner">
          <Logo compact />
          <nav className="site-head__nav" aria-label="主导航">
            {NAV.map((item) => {
              const target = item.href.startsWith("#") ? `/${item.href}` : item.href;
              return (
                <Link
                  key={item.href}
                  to={target}
                  className={`site-head__link ${item.href === "/docs" && docs ? "is-active" : ""}`.trim()}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <div className="site-head__actions">
            <a
              className="site-head__repo"
              href="https://github.com/neuphonic/neutts"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>
            <Link to="/docs/quickstart" className="btn btn--ink btn--small site-head__cta">
              开始使用
            </Link>
            <button
              type="button"
              className="site-head__menu"
              aria-label={open ? "关闭菜单" : "打开菜单"}
              aria-expanded={open}
              aria-controls="mobile-nav"
              onClick={() => setOpen((value) => !value)}
            >
              {open ? <CloseIcon size={22} /> : <MenuIcon size={22} />}
            </button>
          </div>
        </div>
        <div className="site-head__progress" aria-hidden="true">
          <span style={{ transform: `scaleX(${progress})` }} />
        </div>
      </header>

      {open ? (
        <div
          className="mobile-nav"
          id="mobile-nav"
          ref={menuRef}
          role="dialog"
          aria-modal="true"
          aria-label="站点导航"
        >
          <div className="mobile-nav__top container">
            <span className="mono-label">MENU / 2.1.0</span>
            <button
              type="button"
              className="mobile-nav__close"
              onClick={() => setOpen(false)}
              aria-label="关闭菜单"
            >
              <CloseIcon size={24} />
            </button>
          </div>
          <nav className="mobile-nav__links container" aria-label="移动端导航">
            {NAV.map((item, index) => {
              const target = item.href.startsWith("#") ? `/${item.href}` : item.href;
              return (
                <Link key={item.href} to={target} className="mobile-nav__link">
                  <span className="mobile-nav__num">0{index + 1}</span>
                  <span className="mobile-nav__label">{item.label}</span>
                </Link>
              );
            })}
          </nav>
          <div className="mobile-nav__foot container">
            <Link to="/docs/quickstart" className="btn btn--signal btn--block">
              从安装开始
            </Link>
            <p>NeuTTS 2.1.0 · NeuTTS Mini 1 · 九种语言 · 设备端运行</p>
          </div>
        </div>
      ) : null}
    </>
  );
}
