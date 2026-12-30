import { usePageMeta } from "../lib/router";
import { SITE } from "../data/site";
import { SiteHeader } from "../components/SiteHeader";
import { SiteFooter } from "../components/SiteFooter";
import { Hero } from "../components/landing/Hero";
import { CapabilityLedger } from "../components/landing/CapabilityLedger";
import { ListeningRoom } from "../components/landing/ListeningRoom";
import { Benchmarks } from "../components/landing/Benchmarks";
import { Models } from "../components/landing/Models";
import { RuntimeSection } from "../components/landing/RuntimeSection";
import { CloneStudio } from "../components/landing/CloneStudio";
import { VoiceAtlas } from "../components/landing/VoiceAtlas";
import { FaqSection, StartSlab } from "../components/landing/StartAndFaq";
import { SectionHead } from "../components/landing/SectionHead";

function LanguageBand() {
  const items = [
    "English",
    "Français",
    "Deutsch",
    "Español",
    "Português",
    "Italiano",
    "한국어",
    "中文",
    "日本語",
  ];
  const row = [...items, ...items];
  return (
    <div className="langband" aria-hidden="true">
      <div className="langband__track">
        {[0, 1].map((copy) => (
          <div className="langband__group" key={copy}>
            {row.map((item, index) => (
              <span key={`${copy}-${item}-${index}`}>
                {item}
                <i />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export function LandingPage() {
  usePageMeta(SITE.title, SITE.description, "/");
  return (
    <>
      <SiteHeader />
      <main id="main">
        <Hero />
        <LanguageBand />
        <section className="cap section" id="capabilities">
          <div className="container">
            <SectionHead
              index="01"
              latin="WHAT YOU GET"
              title={
                <>
                  把一整套语音栈，
                  <br />
                  <em>收进 80 MB。</em>
                </>
              }
              lead={
                <p>
                  NeuTTS Mini 1 不是把云端模型缩小，而是为设备端重新设计：
                  小、快、能流式、能克隆，还能告诉你每个字落在哪一秒。
                </p>
              }
            />
            <CapabilityLedger />
          </div>
        </section>
        <ListeningRoom />
        <Benchmarks />
        <Models />
        <RuntimeSection />
        <CloneStudio />
        <VoiceAtlas />
        <StartSlab />
        <FaqSection />
      </main>
      <SiteFooter />
    </>
  );
}
