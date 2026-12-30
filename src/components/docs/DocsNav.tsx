import { useEffect, useState } from "react";
import { DOCS, DOC_SECTIONS, type DocEntry } from "../../data/docs";
import { Link } from "../../lib/router";
import { CloseIcon, MenuIcon } from "../ui/Icons";

export function DocsNav({
  activeSlug,
  onNavigate,
}: {
  activeSlug?: string;
  onNavigate?: () => void;
}) {
  return (
    <nav className="docs-nav" aria-label="手册目录">
      <Link
        to="/docs"
        className={`docs-nav__home ${activeSlug ? "" : "is-active"}`.trim()}
        onClick={onNavigate}
      >
        <span className="mono-label">NEUTTS MANUAL</span>
        <strong>手册首页</strong>
      </Link>
      {DOC_SECTIONS.map((section) => (
        <div className="docs-nav__group" key={section.id}>
          <div className="docs-nav__label">
            <span>{section.label}</span>
            <small>{section.latin}</small>
          </div>
          <ul>
            {DOCS.filter((doc) => doc.section === section.id).map((doc) => (
              <li key={doc.slug}>
                <Link
                  to={`/docs/${doc.slug}`}
                  className={`docs-nav__link ${activeSlug === doc.slug ? "is-active" : ""}`.trim()}
                  onClick={onNavigate}
                  aria-current={activeSlug === doc.slug ? "page" : undefined}
                >
                  {doc.nav}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </nav>
  );
}

export function DocsMobileMenu({ entry }: { entry?: DocEntry }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [entry?.slug]);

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
      <button
        type="button"
        className="docs-mobile-btn"
        onClick={() => setOpen(true)}
        aria-expanded={open}
      >
        <MenuIcon size={17} />
        <span>目录</span>
        {entry ? <em>/ {entry.nav}</em> : null}
      </button>
      {open ? (
        <div className="docs-drawer" role="dialog" aria-modal="true" aria-label="手册目录">
          <div className="docs-drawer__top container">
            <span className="mono-label">MANUAL / 2.1.0</span>
            <button
              type="button"
              className="docs-drawer__close"
              onClick={() => setOpen(false)}
              aria-label="关闭目录"
            >
              <CloseIcon size={22} />
            </button>
          </div>
          <div className="docs-drawer__body container">
            <DocsNav activeSlug={entry?.slug} onNavigate={() => setOpen(false)} />
          </div>
        </div>
      ) : null}
    </>
  );
}
