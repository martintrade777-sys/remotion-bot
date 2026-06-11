import {
  AbsoluteFill,
  Video,
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
  staticFile,
  delayRender,
  continueRender,
} from "remotion";
import { Lottie, LottieAnimationData } from "@remotion/lottie";
import { useEffect, useState } from "react";

type Word = { word: string; start: number; end: number; color?: string };
type Props = {
  videoSrc: string;
  words: Word[];
  hook: string;
  style: number;
  inserts: any[];
  brolls: any[];
};

const STYLES = [
  { color: "#ffffff", accent: "#ff3232" },
  { color: "#ffe600", accent: "#ffffff" },
  { color: "#ffffff", accent: "#00e5ff" },
  { color: "#ffffff", accent: "#ff3232" },
  { color: "#64ffc8", accent: "#ff64c8" },
  { color: "#ffffff", accent: "#ff9600" },
];

const LOTTIE_MAP: Record<string, string> = {
  деньги: "lottie/money.json",
  деньгами: "lottie/money.json",
  бабки: "lottie/money.json",
  заработать: "lottie/money.json",
  богатый: "lottie/money.json",
  богатство: "lottie/money.json",
  любовь: "lottie/heart.json",
  люблю: "lottie/heart.json",
  сердце: "lottie/heart.json",
  чувства: "lottie/heart.json",
  огонь: "lottie/fire.json",
  горит: "lottie/fire.json",
  жарко: "lottie/fire.json",
  мощно: "lottie/fire.json",
  успех: "lottie/confetti.json",
  победа: "lottie/confetti.json",
  круто: "lottie/confetti.json",
  отлично: "lottie/confetti.json",
  вау: "lottie/wow.json",
  невероятно: "lottie/wow.json",
  удивительно: "lottie/wow.json",
  шок: "lottie/wow.json",
  молния: "lottie/lightning.json",
  быстро: "lottie/lightning.json",
  скорость: "lottie/lightning.json",
  мгновенно: "lottie/lightning.json",
  звезда: "lottie/star.json",
  лучший: "lottie/star.json",
  топ: "lottie/star.json",
  первый: "lottie/star.json",
  победитель: "lottie/trophy.json",
  чемпион: "lottie/trophy.json",
  выиграл: "lottie/trophy.json",
  кубок: "lottie/trophy.json",
};

const useLottie = (file: string) => {
  const [data, setData] = useState<LottieAnimationData | null>(null);
  const [handle] = useState(() => delayRender());

  useEffect(() => {
    fetch(staticFile(file))
      .then((r) => r.json())
      .then((d) => {
        setData(d);
        continueRender(handle);
      })
      .catch(() => continueRender(handle));
  }, [file]);

  return data;
};

const LottieOverlay: React.FC<{ file: string; frame: number; startFrame: number }> = ({ file, frame, startFrame }) => {
  const { fps } = useVideoConfig();
  const data = useLottie(file);
  const localFrame = frame - startFrame;
  const duration = fps * 3;

  if (!data || localFrame < 0) return null;

  const fadeInProgress = spring({ fps, frame: localFrame, config: { damping: 15, stiffness: 200 } });
  const fadeOutStart = fps * 2.5;
  const fadeOut = localFrame > fadeOutStart ? interpolate(localFrame, [fadeOutStart, fadeOutStart + fps * 0.5], [1, 0], {extrapolateRight: "clamp"}) : 1;
  const opacity = interpolate(fadeInProgress, [0, 1], [0, 1]) * fadeOut;
  const scale = interpolate(fadeInProgress, [0, 1], [0.3, 1]);

  return (
    <div style={{ position: "absolute", right: 20, top: "20%", width: "45%", height: "45%", opacity, transform: `scale(${scale})`, pointerEvents: "none" }}>
      <Lottie animationData={data} loop={true} style={{ width: "100%", height: "100%" }} />
    </div>
  );
};

const WordSub: React.FC<{ text: string; frame: number; startFrame: number; style: number; color?: string }> = ({ text, frame, startFrame, style, color }) => {
  const { fps } = useVideoConfig();
  const s = STYLES[style % STYLES.length];
  const wordColor = color || s.color;
  const progress = spring({ fps, frame: frame - startFrame, config: { damping: 12, stiffness: 200 } });
  const scale = interpolate(progress, [0, 1], [0.5, 1]);
  const opacity = interpolate(progress, [0, 1], [0, 1]);
  const lottieFile = LOTTIE_MAP[text.toLowerCase().replace(/[^а-яёa-z]/gi, "")];

  return (
    <>
      {lottieFile && <LottieOverlay file={lottieFile} frame={frame} startFrame={startFrame} />}
      <div style={{ position: "absolute", bottom: 180, left: 0, right: 0, textAlign: "center", transform: `scale(${scale})`, opacity }}>
        <span style={{
          fontSize: 110,
          fontWeight: 900,
          fontFamily: "Arial Black, Arial, sans-serif",
          color: wordColor,
          textShadow: "-5px -5px 0 #000, 5px -5px 0 #000, -5px 5px 0 #000, 5px 5px 0 #000",
          textTransform: "uppercase",
          letterSpacing: -2,
        }}>{text}</span>
      </div>
    </>
  );
};

const Hook: React.FC<{ text: string; frame: number; style: number }> = ({ text, frame, style }) => {
  const { fps } = useVideoConfig();
  const s = STYLES[style % STYLES.length];
  const progress = spring({ fps, frame, config: { damping: 10, stiffness: 150 } });
  const scale = interpolate(progress, [0, 1], [1.4, 1]);
  const opacity = interpolate(progress, [0, 1], [0, 1]);

  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
      <div style={{ transform: `scale(${scale})`, opacity, textAlign: "center", padding: "0 40px" }}>
        <div style={{
          fontSize: 120,
          fontWeight: 900,
          fontFamily: "Arial Black, Arial, sans-serif",
          color: s.accent,
          textShadow: "-6px -6px 0 #000, 6px -6px 0 #000, -6px 6px 0 #000, 6px 6px 0 #000",
          textTransform: "uppercase",
          letterSpacing: -3,
          lineHeight: 1.1,
        }}>{text}</div>
      </div>
    </AbsoluteFill>
  );
};

export const VideoComposition: React.FC<Props> = ({ videoSrc, words, hook, style }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const currentTime = frame / fps;
  const isHook = currentTime < 2.5;
  const currentWord = words.find((w) => currentTime >= w.start && currentTime <= w.end);

  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      <AbsoluteFill>
        <Video src={videoSrc} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </AbsoluteFill>
      <AbsoluteFill style={{ background: "linear-gradient(to top, rgba(0,0,0,0.6) 0%, transparent 50%)" }} />
      {isHook ? (
        <Hook text={hook} frame={frame} style={style} />
      ) : (
        currentWord && (
          <WordSub text={currentWord.word} frame={frame} startFrame={Math.round(currentWord.start * fps)} style={style} color={currentWord.color} />
        )
      )}
    </AbsoluteFill>
  );
};
