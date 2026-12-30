import { FOOTER_LINKS } from "../data/site";
import { Link } from "../lib/router";
import { WaveMark } from "./ui/Icons";

export function SiteFooter() {
  return (
    <footer className="site-foot" id="footer">
      <div className="container">
        <div className="site-foot__top">
          <div className="site-foot__brand">
            <div className="site-foot__mark">
              <WaveMark size={58} />
              <span>NeuTTS</span>
            </div>
            <p className="site-foot__pitch">
              把声音留在自己的设备里。
              <br />
              <em>Text to speech, on your own device.</em>
            </p>
            <div className="site-foot__badge">
              <span className="live-dot" aria-hidden="true" />
              <span>NeuTTS 2.1.0 · NeuTTS Mini 1</span>
            </div>
          </div>

          <div className="site-foot__cols">
            {FOOTER_LINKS.map((group) => (
              <div className="site-foot__col" key={group.title}>
                <h3>{group.title}</h3>
                <ul>
                  {group.links.map((link) =>
                    link.href.startsWith("http") ? (
                      <li key={link.label}>
                        <a href={link.href} target="_blank" rel="noreferrer">
                          {link.label}
                        </a>
                      </li>
                    ) : (
                      <li key={link.label}>
                        <Link to={link.href.startsWith("#") ? `/${link.href}` : link.href}>
                          {link.label}
                        </Link>
                      </li>
                    ),
                  )}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="site-foot__wordmark" aria-hidden="true">
          <span>NeuTTS</span>
        </div>

        <div className="site-foot__bottom">
          <p>© 2025–2026 Neuphonic Limited · 模型与代码遵循各自许可</p>
          <div className="site-foot__meta">
            <Link to="/docs/license">许可与声明</Link>
            <span aria-hidden="true">/</span>
            <a href="https://neuphonic.com" target="_blank" rel="noreferrer">
              neuphonic.com
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
