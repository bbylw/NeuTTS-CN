import type { ReactNode } from "react";

type Props = {
  index: string;
  latin: string;
  title: ReactNode;
  lead?: ReactNode;
  tone?: "light" | "dark";
  align?: "left" | "split";
  className?: string;
};

export function SectionHead({
  index,
  latin,
  title,
  lead,
  tone = "light",
  align = "split",
  className = "",
}: Props) {
  return (
    <header className={`sec-head sec-head--${tone} sec-head--${align} ${className}`.trim()}>
      <div className="sec-head__meta">
        <span className="sec-head__index">{index}</span>
        <span className="sec-head__latin">{latin}</span>
      </div>
      <div className="sec-head__main">
        <h2 className="sec-head__title">{title}</h2>
        {lead ? <div className="sec-head__lead">{lead}</div> : null}
      </div>
    </header>
  );
}
