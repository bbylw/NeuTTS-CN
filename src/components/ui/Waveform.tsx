import { useCallback, useRef, type KeyboardEvent, type PointerEvent } from "react";

type Props = {
  peaks: number[];
  progress?: number;
  onSeek?: (ratio: number) => void;
  height?: number;
  tone?: "light" | "dark";
  interactive?: boolean;
  label?: string;
  className?: string;
};

export function Waveform({
  peaks,
  progress = 0,
  onSeek,
  height = 84,
  tone = "light",
  interactive = true,
  label = "播放进度",
  className = "",
}: Props) {
  const ref = useRef<HTMLDivElement | null>(null);
  const ratioFromEvent = useCallback((clientX: number) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect || rect.width === 0) return 0;
    return Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
  }, []);

  const handlePointer = (event: PointerEvent<HTMLDivElement>) => {
    if (!interactive || !onSeek) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    onSeek(ratioFromEvent(event.clientX));
  };
  const handleMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!interactive || !onSeek) return;
    if (event.buttons === 1) onSeek(ratioFromEvent(event.clientX));
  };
  const handleKey = (event: KeyboardEvent<HTMLDivElement>) => {
    if (!interactive || !onSeek) return;
    if (event.key === "ArrowRight") {
      event.preventDefault();
      onSeek(Math.min(1, progress + 0.04));
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      onSeek(Math.max(0, progress - 0.04));
    } else if (event.key === "Home") {
      event.preventDefault();
      onSeek(0);
    } else if (event.key === "End") {
      event.preventDefault();
      onSeek(1);
    }
  };

  const playedCount = peaks.length * progress;

  return (
    <div
      ref={ref}
      className={`wave waveform waveform--${tone} ${interactive ? "is-interactive" : ""} ${className}`.trim()}
      style={{ height }}
      role={interactive ? "slider" : undefined}
      tabIndex={interactive ? 0 : undefined}
      aria-label={interactive ? label : undefined}
      aria-valuemin={interactive ? 0 : undefined}
      aria-valuemax={interactive ? 100 : undefined}
      aria-valuenow={interactive ? Math.round(progress * 100) : undefined}
      onPointerDown={handlePointer}
      onPointerMove={handleMove}
      onKeyDown={handleKey}
    >
      {peaks.map((peak, index) => {
        const played = index < playedCount;
        return (
          <span
            key={index}
            className={`wave__bar ${played ? "is-played" : ""}`.trim()}
            style={{ height: `${Math.max(6, peak * 100)}%` }}
          />
        );
      })}
    </div>
  );
}
