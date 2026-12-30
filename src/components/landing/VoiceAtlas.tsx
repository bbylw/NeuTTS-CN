import { useEffect, useRef, useState } from "react";
import { VOICE_GROUPS } from "../../data/site";
import { Link } from "../../lib/router";
import { SectionHead } from "./SectionHead";

function voiceprint(name: string) {
  let seed = 0;
  for (const char of name) seed = (seed * 31 + char.charCodeAt(0)) % 9973;
  return Array.from({ length: 22 }, (_, index) => {
    const value = Math.abs(Math.sin(seed + index * 1.73));
    return 0.18 + value * 0.82;
  });
}

export function VoiceAtlas() {
  const [code, setCode] = useState("zh");
  const group = VOICE_GROUPS.find((item) => item.code === code) ?? VOICE_GROUPS[0];
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  useEffect(() => {
    const button = tabRefs.current[code];
    const bar = button?.parentElement;
    if (!button || !bar || bar.scrollWidth <= bar.clientWidth + 1) return;
    const buttonRect = button.getBoundingClientRect();
    const barRect = bar.getBoundingClientRect();
    const target =
      bar.scrollLeft +
      (buttonRect.left - barRect.left) -
      (bar.clientWidth - button.offsetWidth) / 2;
    bar.scrollTo({ left: Math.max(0, target), behavior: "smooth" });
  }, [code]);

  return (
    <section className="voices section" id="voices">
      <div className="container">
        <SectionHead
          index="07"
          latin="VOICE ATLAS"
          title={
            <>
              二十个声音，
              <br />
              <em>先挑一个。</em>
            </>
          }
          lead={
            <p>
              每种语言两到三个内置音色，全部来自开放许可的真实录音。不指定 speaker 时，
              该语言自动使用列表中的第一个，也就是标注“默认”的那一个。
            </p>
          }
        />

        <div className="atlas">
          <div className="atlas__langs" role="tablist" aria-label="按语言选择音色">
            {VOICE_GROUPS.map((item, index) => (
              <button
                key={item.code}
                type="button"
                role="tab"
                aria-selected={code === item.code}
                className={`atlas__lang ${code === item.code ? "is-active" : ""}`.trim()}
                ref={(node) => {
                  tabRefs.current[item.code] = node;
                }}
                onClick={() => setCode(item.code)}
              >
                <span className="atlas__lang-num">0{index + 1}</span>
                <span className="atlas__lang-native">{item.native}</span>
                <span className="atlas__lang-code">
                  {item.code} · {item.voices.length}
                </span>
              </button>
            ))}
          </div>

          <div className="atlas__panel" role="tabpanel" aria-label={`${group.language} 音色`}>
            <div className="atlas__head">
              <div>
                <span className="mono-label">LANGUAGE / {group.code.toUpperCase()}</span>
                <h3 key={group.code}>{group.native}</h3>
              </div>
              <p key={`${group.code}-note`}>{group.note}</p>
            </div>

            <div className="atlas__voices" key={group.code}>
              {group.voices.map((voice, index) => (
                <div
                  className="voice-card"
                  key={voice.name}
                  style={{ animationDelay: `${index * 0.07}s` }}
                >
                  <div className="voice-card__top">
                    <span className="voice-card__idx">0{index + 1}</span>
                    {voice.isDefault ? <span className="voice-card__default">默认</span> : null}
                  </div>
                  <div className="voice-card__print" aria-hidden="true">
                    {voiceprint(voice.name).map((height, bar) => (
                      <i key={bar} style={{ height: `${height * 100}%` }} />
                    ))}
                  </div>
                  <h4>{voice.name}</h4>
                  <p>
                    {voice.gender} · {voice.detail}
                  </p>
                </div>
              ))}
            </div>

            <div className="atlas__foot">
              <p>
                音色最好用它录音时的语言来说话；它也能说别的语言，但稳定性会下降。 日语另需 107 MB
                词典，Python 首次使用时会自动下载。
              </p>
              <div className="atlas__links">
                <Link to="/docs/voices" className="text-link">
                  音色与语言指南
                </Link>
                <a
                  href="https://github.com/neuphonic/neutts/blob/main/neutts/voices/VOICES.md"
                  target="_blank"
                  rel="noreferrer"
                  className="text-link"
                >
                  查看来历与录音归属
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
