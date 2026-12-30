import { Link } from "../../lib/router";
import { WaveMark } from "./Icons";

type LogoProps = { compact?: boolean; light?: boolean };

export function Logo({ compact = false, light = false }: LogoProps) {
  return (
    <Link to="/" className={`brand ${light ? "brand--light" : ""}`.trim()} aria-label="NeuTTS 首页">
      <WaveMark size={26} className="brand__mark" />
      <span className="brand__word">NeuTTS</span>
      {compact ? null : <span className="brand__ver">2.1</span>}
    </Link>
  );
}
