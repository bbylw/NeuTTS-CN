import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { SAMPLE_TRACKS, type SampleTrack } from "../data/site";
import { media } from "./media";

type AudioState = {
  tracks: SampleTrack[];
  current: SampleTrack;
  playing: boolean;
  currentTime: number;
  duration: number;
  progress: number;
  playTrack: (id: string) => void;
  toggle: () => void;
  seek: (ratio: number) => void;
};

const AudioContext = createContext<AudioState | null>(null);

export function AudioProvider({ children }: { children: ReactNode }) {
  const [currentId, setCurrentId] = useState(SAMPLE_TRACKS[1].id);
  const [playing, setPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const current = SAMPLE_TRACKS.find((track) => track.id === currentId) ?? SAMPLE_TRACKS[0];

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    const onTime = () => setCurrentTime(audio.currentTime || 0);
    const onMeta = () => setDuration(audio.duration || 0);
    const onPlay = () => setPlaying(true);
    const onPause = () => setPlaying(false);
    const onEnded = () => {
      setPlaying(false);
      setCurrentTime(0);
    };
    audio.addEventListener("timeupdate", onTime);
    audio.addEventListener("loadedmetadata", onMeta);
    audio.addEventListener("durationchange", onMeta);
    audio.addEventListener("play", onPlay);
    audio.addEventListener("pause", onPause);
    audio.addEventListener("ended", onEnded);
    return () => {
      audio.removeEventListener("timeupdate", onTime);
      audio.removeEventListener("loadedmetadata", onMeta);
      audio.removeEventListener("durationchange", onMeta);
      audio.removeEventListener("play", onPlay);
      audio.removeEventListener("pause", onPause);
      audio.removeEventListener("ended", onEnded);
    };
  }, []);

  const playTrack = useCallback(
    (id: string) => {
      const audio = audioRef.current;
      if (!audio) return;
      if (id === currentId) {
        if (!audio.paused) {
          audio.pause();
          return;
        }
        if (audio.error) audio.load();
        audio.play().catch(() => setPlaying(false));
        return;
      }
      const track = SAMPLE_TRACKS.find((item) => item.id === id);
      if (!track) return;
      setCurrentId(id);
      setCurrentTime(0);
      setDuration(0);
      // Switch source and start playback within the click gesture so mobile
      // browsers such as iOS Safari allow the new track to play.
      audio.src = media(track.file);
      audio.load();
      audio.play().catch(() => setPlaying(false));
    },
    [currentId],
  );

  const toggle = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) audio.play().catch(() => setPlaying(false));
    else audio.pause();
  }, []);

  const seek = useCallback((ratio: number) => {
    const audio = audioRef.current;
    if (!audio || !Number.isFinite(audio.duration)) return;
    audio.currentTime = Math.max(0, Math.min(audio.duration, ratio * audio.duration));
    setCurrentTime(audio.currentTime);
  }, []);

  const value = useMemo<AudioState>(
    () => ({
      tracks: SAMPLE_TRACKS,
      current,
      playing,
      currentTime,
      duration,
      progress: duration > 0 ? Math.min(1, currentTime / duration) : 0,
      playTrack,
      toggle,
      seek,
    }),
    [current, playing, currentTime, duration, playTrack, toggle, seek],
  );

  return (
    <AudioContext.Provider value={value}>
      {children}
      <audio
        ref={audioRef}
        src={media(SAMPLE_TRACKS[1].file)}
        preload="metadata"
        aria-hidden="true"
      />
    </AudioContext.Provider>
  );
}

export function useAudio() {
  const value = useContext(AudioContext);
  if (!value) throw new Error("useAudio must be used inside AudioProvider");
  return value;
}

export function formatTime(seconds: number) {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const total = Math.floor(seconds);
  const mins = Math.floor(total / 60);
  const secs = total % 60;
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}
