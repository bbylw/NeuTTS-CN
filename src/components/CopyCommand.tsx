import { useEffect, useRef, useState } from "react";
import { copyText } from "../lib/copy";
import { CheckIcon, CopyIcon } from "./ui/Icons";

type Props = { label?: string; code: string; className?: string; tone?: "light" | "dark" };

export function CopyCommand({ label, code, className = "", tone = "light" }: Props) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | null>(null);
  useEffect(
    () => () => {
      if (timer.current) window.clearTimeout(timer.current);
    },
    [],
  );
  const handleCopy = async () => {
    try {
      await copyText(code);
      setCopied(true);
      if (timer.current) window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };
  return (
    <div className={`copycmd copycmd--${tone} ${className}`.trim()}>
      {label ? <span className="copycmd__label">{label}</span> : null}
      <code className="copycmd__code" tabIndex={0} aria-label="命令">
        {code}
      </code>
      <button
        type="button"
        className="copycmd__btn"
        onClick={handleCopy}
        aria-label={copied ? "命令已复制" : "复制命令"}
      >
        {copied ? <CheckIcon size={15} /> : <CopyIcon size={15} />}
        <span aria-live="polite">{copied ? "已复制" : "复制"}</span>
      </button>
    </div>
  );
}
