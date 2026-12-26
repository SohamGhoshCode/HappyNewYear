"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion";
import confetti from "canvas-confetti";
import {
  Check,
  Gift,
  Heart,
  MailOpen,
  Music,
  Pause,
  Play,
  Sparkles,
  X,
} from "lucide-react";
import { GIFT_CONFIG, type MemoryPhoto } from "@/data/giftConfig";

const CONFETTI_COLORS = ["#c83755", "#f59e0b", "#fde047", "#fb7185", "#fffdf7"];

const AMBIENT_HEARTS = [
  { left: "8%", delay: 0, duration: 13, size: 18 },
  { left: "22%", delay: 2.5, duration: 16, size: 24 },
  { left: "38%", delay: 1.2, duration: 14, size: 16 },
  { left: "54%", delay: 4, duration: 17, size: 22 },
  { left: "70%", delay: 0.8, duration: 15, size: 20 },
  { left: "86%", delay: 3.1, duration: 13.5, size: 18 },
];

interface HeartBalloon {
  id: number;
  left: number;
  color: string;
  size: number;
  duration: number;
  sway: number;
  message: string;
}

const BALLOON_COLORS = ["#e11d48", "#fb7185", "#f59e0b", "#f43f5e", "#ec4899"];

const SMOOTH_SPRING = { type: "spring" as const, stiffness: 190, damping: 22, mass: 0.85 };

function getTimeLeft() {
  const diff = (new Date(2027, 0, 1).getTime() - Date.now()) / 1000;
  if (diff <= 0) {
    return { arrived: true, days: 0, hours: 0, minutes: 0, seconds: 0 };
  }
  return {
    arrived: false,
    days: Math.floor(diff / 86400),
    hours: Math.floor(diff / 3600) % 24,
    minutes: Math.floor(diff / 60) % 60,
    seconds: Math.floor(diff % 60),
  };
}

function HeartBalloonSvg({ color, size }: { color: string; size: number }) {
  return (
    <svg
      width={size}
      height={size * 1.45}
      viewBox="0 0 64 92"
      fill="none"
      aria-hidden="true"
    >
      {/* Heart body */}
      <path
        d="M32 58C32 58 6 41.5 6 22.5C6 13.4 13.2 6 22.1 6C27.2 6 30.4 8.6 32 11.4C33.6 8.6 36.8 6 41.9 6C50.8 6 58 13.4 58 22.5C58 41.5 32 58 32 58Z"
        fill={color}
      />
      {/* Glossy highlight */}
      <ellipse cx="20" cy="20" rx="4.5" ry="7.5" transform="rotate(-24 20 20)" fill="white" fillOpacity="0.38" />
      {/* Knot */}
      <path d="M29 59L35 59L32 63Z" fill={color} />
      {/* Curving string */}
      <path
        d="M32 63C28 70 36 76 31 83C28 87 32 90 32 91"
        stroke="#9f5838"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

function EngagementRingSvg() {
  return (
    <svg
      width="150"
      height="150"
      viewBox="0 0 160 160"
      fill="none"
      aria-hidden="true"
      style={{ filter: "drop-shadow(0 12px 24px rgba(217, 119, 6, 0.28))" }}
    >
      <defs>
        <linearGradient id="ringGold" x1="30" y1="60" x2="130" y2="145" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#fde68a" />
          <stop offset="35%" stopColor="#f59e0b" />
          <stop offset="70%" stopColor="#fef3c7" />
          <stop offset="100%" stopColor="#d97706" />
        </linearGradient>
        <linearGradient id="diamondTop" x1="56" y1="22" x2="104" y2="62" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="45%" stopColor="#e0f2fe" />
          <stop offset="100%" stopColor="#bae6fd" />
        </linearGradient>
      </defs>

      {/* Soft halo behind diamond */}
      <circle cx="80" cy="48" r="36" fill="#fef08a" fillOpacity="0.4" />

      {/* Ring band (outer & inner) */}
      <path
        d="M80 62C53 62 32 82 32 107C32 132 53 150 80 150C107 150 128 132 128 107C128 82 107 62 80 62ZM80 74C100 74 115 88 115 107C115 125 100 138 80 138C60 138 45 125 45 107C45 88 60 74 80 74Z"
        fill="url(#ringGold)"
        stroke="#b45309"
        strokeWidth="1.5"
      />

      {/* Side accent diamonds on band */}
      <circle cx="51" cy="79" r="3.2" fill="#ffffff" stroke="#cbd5e1" strokeWidth="0.8" />
      <circle cx="60" cy="72" r="3.2" fill="#ffffff" stroke="#cbd5e1" strokeWidth="0.8" />
      <circle cx="100" cy="72" r="3.2" fill="#ffffff" stroke="#cbd5e1" strokeWidth="0.8" />
      <circle cx="109" cy="79" r="3.2" fill="#ffffff" stroke="#cbd5e1" strokeWidth="0.8" />

      {/* Prongs */}
      <path d="M64 62L69 52M96 62L91 52M80 63V54" stroke="#d97706" strokeWidth="3.2" strokeLinecap="round" />

      {/* Center Diamond */}
      <polygon
        points="62,32 98,32 108,44 80,66 52,44"
        fill="url(#diamondTop)"
        stroke="#7dd3fc"
        strokeWidth="1.5"
      />
      {/* Diamond facets */}
      <polygon points="62,32 98,32 90,44 70,44" fill="#ffffff" fillOpacity="0.85" />
      <polygon points="52,44 70,44 80,66" fill="#bae6fd" fillOpacity="0.7" />
      <polygon points="108,44 90,44 80,66" fill="#7dd3fc" fillOpacity="0.55" />
      <polygon points="70,44 90,44 80,66" fill="#e0f2fe" fillOpacity="0.9" />

      {/* Sparkle stars */}
      <path d="M80 10L82 18L90 20L82 22L80 30L78 22L70 20L78 18Z" fill="#f59e0b" />
      <path d="M36 32L37.5 37L42 38.5L37.5 40L36 45L34.5 40L30 38.5L34.5 37Z" fill="#fb7185" />
      <path d="M124 28L125.5 33L130 34.5L125.5 36L124 41L122.5 36L118 34.5L122.5 33Z" fill="#f59e0b" />
    </svg>
  );
}

export default function RomanticGift() {
  const shouldReduceMotion = useReducedMotion();
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const balloonIdRef = useRef(1);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001,
  });

  const [opened, setOpened] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [timeLeft, setTimeLeft] = useState(getTimeLeft);
  const [daysTogether, setDaysTogether] = useState(0);

  const [revealedPhotos, setRevealedPhotos] = useState<Record<number, boolean>>({});
  const [lightboxPhoto, setLightboxPhoto] = useState<MemoryPhoto | null>(null);

  const [revealedReasons, setRevealedReasons] = useState<Record<number, boolean>>({});
  const [letterOpen, setLetterOpen] = useState(false);
  const [checkedPromises, setCheckedPromises] = useState<Record<number, boolean>>({});

  const [kissCount, setKissCount] = useState(0);
  const [noteIndex, setNoteIndex] = useState<number | null>(null);

  const [balloons, setBalloons] = useState<HeartBalloon[]>([]);
  const [balloonToast, setBalloonToast] = useState<string | null>(null);
  const [wishIndex, setWishIndex] = useState<number | null>(null);
  const [ringAccepted, setRingAccepted] = useState(false);

  useEffect(() => {
    const updateClock = () => {
      setTimeLeft(getTimeLeft());
      const ms = Date.now() - new Date(GIFT_CONFIG.since + "T00:00:00").getTime();
      setDaysTogether(Math.max(0, Math.floor(ms / 86400000)));
    };
    updateClock();
    const timer = setInterval(updateClock, 1000);
    return () => clearInterval(timer);
  }, []);

  const fireLoveConfetti = (amount = 45, origin?: { x: number; y: number }) => {
    if (shouldReduceMotion) return;
    confetti({
      particleCount: amount,
      spread: 75,
      origin: origin ?? { y: 0.65 },
      colors: CONFETTI_COLORS,
    });
  };

  const fireGrandFireworks = () => {
    if (shouldReduceMotion) return;
    [0, 220, 450, 700].forEach((delay, idx) => {
      setTimeout(() => {
        confetti({
          particleCount: 55,
          angle: idx % 2 === 0 ? 60 : 120,
          spread: 70,
          origin: { x: idx % 2 === 0 ? 0.15 : 0.85, y: 0.65 },
          colors: CONFETTI_COLORS,
        });
      }, delay);
    });
  };

  const releaseBalloons = (count = 7) => {
    if (shouldReduceMotion) return;
    const spawned: HeartBalloon[] = Array.from({ length: count }).map((_, i) => {
      const id = balloonIdRef.current++;
      return {
        id,
        left: 8 + Math.random() * 82,
        color: BALLOON_COLORS[i % BALLOON_COLORS.length],
        size: 48 + Math.floor(Math.random() * 20),
        duration: 8.5 + Math.random() * 4.5,
        sway: (Math.random() > 0.5 ? 1 : -1) * (18 + Math.random() * 26),
        message:
          GIFT_CONFIG.balloonMessages[
            Math.floor(Math.random() * GIFT_CONFIG.balloonMessages.length)
          ],
      };
    });
    setBalloons((prev) => [...prev.slice(-14), ...spawned]);
  };

  // Gently release a few heart balloons right after opening the gift
  useEffect(() => {
    if (!opened || shouldReduceMotion) return;
    const initial = setTimeout(() => releaseBalloons(6), 600);
    return () => clearTimeout(initial);
  }, [opened, shouldReduceMotion]);

  const popBalloon = (balloon: HeartBalloon, event: React.MouseEvent) => {
    const x = event.clientX / window.innerWidth;
    const y = event.clientY / window.innerHeight;
    fireLoveConfetti(32, { x, y });
    setBalloons((prev) => prev.filter((b) => b.id !== balloon.id));
    setBalloonToast(balloon.message);
    setTimeout(() => {
      setBalloonToast((current) => (current === balloon.message ? null : current));
    }, 2600);
  };

  const handleOpenGift = () => {
    setOpened(true);
    window.scrollTo({ top: 0, behavior: shouldReduceMotion ? "auto" : "smooth" });
    if (audioRef.current) {
      audioRef.current
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    }
    fireGrandFireworks();
  };

  const toggleMusic = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      audio
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    } else {
      audio.pause();
      setIsPlaying(false);
    }
  };

  const revealPhoto = (index: number) => {
    if (revealedPhotos[index]) return;
    const next = { ...revealedPhotos, [index]: true };
    setRevealedPhotos(next);
    fireLoveConfetti(50);
    if (Object.keys(next).length === GIFT_CONFIG.photos.length) {
      setTimeout(() => {
        fireGrandFireworks();
        releaseBalloons(8);
      }, 300);
    }
  };

  const sendKiss = () => {
    setKissCount((c) => c + 1);
    setNoteIndex((prev) =>
      prev === null ? 0 : (prev + 1) % GIFT_CONFIG.loveNotes.length
    );
    fireLoveConfetti(35);
    releaseBalloons(2);
  };

  const drawDateIdea = () => {
    setWishIndex((prev) => {
      if (prev === null) return 0;
      return (prev + 1) % GIFT_CONFIG.dateIdeas.length;
    });
    fireLoveConfetti(38);
  };

  const openedPhotoCount = Object.values(revealedPhotos).filter(Boolean).length;
  const acceptedPromiseCount = GIFT_CONFIG.promises.filter(
    (_, idx) => checkedPromises[idx]
  ).length;
  const allPromisesAccepted =
    acceptedPromiseCount === GIFT_CONFIG.promises.length;

  return (
    <div className="gift-shell">
      <audio ref={audioRef} src="/song.mp3" loop preload="auto" />

      {/* Smooth Scroll Progress Bar */}
      {opened && (
        <motion.div
          className="scroll-progress-bar"
          style={{ scaleX: smoothProgress }}
          aria-hidden="true"
        />
      )}

      {/* Balloon Pop Toast */}
      <AnimatePresence>
        {balloonToast && (
          <motion.div
            className="balloon-toast"
            initial={{ opacity: 0, y: -18, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -14, scale: 0.92 }}
            transition={SMOOTH_SPRING}
          >
            {balloonToast}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Interactive Floating Heart Balloons */}
      {!shouldReduceMotion && (
        <div className="balloon-layer">
          <AnimatePresence>
            {balloons.map((b) => (
              <motion.button
                key={b.id}
                type="button"
                className="heart-balloon-btn"
                style={{ left: `${b.left}%` }}
                aria-label="Pop heart balloon for a surprise"
                onClick={(e) => popBalloon(b, e)}
                initial={{ y: 0, opacity: 0, scale: 0.8 }}
                animate={{
                  y: -1250,
                  x: [0, b.sway, -b.sway * 0.6, b.sway * 0.4, 0],
                  opacity: [0, 1, 1, 1, 0],
                  scale: 1,
                }}
                exit={{ scale: 1.5, opacity: 0 }}
                transition={{
                  duration: b.duration,
                  ease: "easeOut",
                }}
                onAnimationComplete={() =>
                  setBalloons((prev) => prev.filter((item) => item.id !== b.id))
                }
                whileHover={{ scale: 1.15 }}
                whileTap={{ scale: 0.8 }}
              >
                <HeartBalloonSvg color={b.color} size={b.size} />
              </motion.button>
            ))}
          </AnimatePresence>
        </div>
      )}

      {/* Ambient Floating Hearts */}
      {!shouldReduceMotion && (
        <div className="ambient-layer" aria-hidden="true">
          {AMBIENT_HEARTS.map((item, idx) => (
            <motion.span
              key={idx}
              className="floating-heart"
              style={{ left: item.left, fontSize: item.size }}
              animate={{
                y: [0, -1050],
                x: [0, idx % 2 === 0 ? 22 : -22, 0],
                opacity: [0, 0.45, 0.4, 0],
              }}
              transition={{
                duration: item.duration,
                repeat: Infinity,
                delay: item.delay,
                ease: "linear",
              }}
            >
              💛
            </motion.span>
          ))}
        </div>
      )}

      <AnimatePresence mode="wait">
        {!opened ? (
          <motion.section
            key="cover"
            className="section-block"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, y: -32, scale: 0.97 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.div
              animate={
                shouldReduceMotion
                  ? undefined
                  : { y: [0, -10, 0], scale: [1, 1.04, 1] }
              }
              transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
              style={{
                width: 88,
                height: 88,
                borderRadius: "50%",
                background: "linear-gradient(135deg, #fff6d1, #ffe1e8)",
                border: "2px solid rgba(200, 55, 85, 0.28)",
                display: "grid",
                placeItems: "center",
                boxShadow: "var(--shadow-md)",
              }}
            >
              <Heart size={36} color="#c83755" fill="#c83755" />
            </motion.div>

            <p className="font-hand" style={{ fontSize: "2.2rem", color: "var(--rose)" }}>
              For {GIFT_CONFIG.herName}
            </p>

            <h1 className="hero-title">To the most special person in the world</h1>

            <p
              style={{
                background: "var(--surface)",
                border: "1px solid var(--border)",
                padding: "8px 18px",
                borderRadius: 999,
                fontSize: "0.95rem",
                color: "var(--ink-muted)",
                boxShadow: "var(--shadow-sm)",
              }}
            >
              A sunlit New Year surprise from {GIFT_CONFIG.yourName} ✨
            </p>

            <motion.button
              type="button"
              className="btn-rose"
              onClick={handleOpenGift}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.96 }}
              transition={SMOOTH_SPRING}
            >
              <Sparkles size={20} />
              Open your gift
            </motion.button>
          </motion.section>
        ) : (
          <motion.main
            key="main"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.65, ease: "easeOut" }}
          >
            {/* 1. Hero & Countdown */}
            <section className="section-block">
              <motion.h2
                className="section-title"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={SMOOTH_SPRING}
              >
                Happy New Year, {GIFT_CONFIG.herName} 💛
              </motion.h2>

              <motion.div
                className="glass-card"
                style={{
                  width: "min(520px, 100%)",
                  display: "flex",
                  flexDirection: "column",
                  gap: 18,
                  alignItems: "center",
                }}
                initial={{ opacity: 0, y: 26, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ ...SMOOTH_SPRING, delay: 0.08 }}
              >
                {timeLeft.arrived ? (
                  <p style={{ fontSize: "1.4rem", fontWeight: 700, color: "var(--rose)" }}>
                    2027 is here, and I’m so glad it’s with you 🎉
                  </p>
                ) : (
                  <>
                    <p style={{ color: "var(--ink-muted)", fontSize: "0.95rem" }}>
                      Counting down every second to our 2027
                    </p>
                    <div className="countdown-grid">
                      {[
                        ["Days", timeLeft.days],
                        ["Hours", timeLeft.hours],
                        ["Mins", timeLeft.minutes],
                        ["Secs", timeLeft.seconds],
                      ].map(([label, val]) => (
                        <div key={String(label)} className="time-box">
                          <span className="time-num">{String(val).padStart(2, "0")}</span>
                          <span className="time-label">{label}</span>
                        </div>
                      ))}
                    </div>
                  </>
                )}

                <span
                  style={{
                    background: "var(--gold-soft)",
                    color: "#78350f",
                    padding: "7px 18px",
                    borderRadius: 999,
                    fontSize: "0.95rem",
                    fontWeight: 600,
                  }}
                >
                  {daysTogether} days of us, and counting 💛
                </span>

                <motion.button
                  type="button"
                  className="btn-soft"
                  onClick={() => releaseBalloons(7)}
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.95 }}
                >
                  🎈 Release Heart Balloons (tap them!)
                </motion.button>
              </motion.div>

              <p className="font-hand" style={{ fontSize: "1.8rem", color: "var(--rose)" }}>
                Scroll down, there’s more ↓
              </p>
            </section>

            {/* 2. Separate Interactive Photo Memories */}
            <section className="section-block">
              <motion.h2
                className="section-title"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={SMOOTH_SPRING}
              >
                Our moments
              </motion.h2>
              <p className="section-subtitle">
                Every memory is tucked inside its own keepsake — click on each one to reveal it.
              </p>

              <div
                style={{
                  background: "var(--surface)",
                  border: "1px solid var(--border)",
                  padding: "7px 18px",
                  borderRadius: 999,
                  fontSize: "0.92rem",
                  color: "var(--ink-muted)",
                  boxShadow: "var(--shadow-sm)",
                }}
              >
                {openedPhotoCount} of {GIFT_CONFIG.photos.length} memories opened
              </div>

              <div className="memories-stack">
                {GIFT_CONFIG.photos.map((photo, index) => {
                  const isRevealed = Boolean(revealedPhotos[index]);
                  return (
                    <motion.div
                      key={photo.caption}
                      initial={{ opacity: 0, y: 26 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ ...SMOOTH_SPRING, delay: index * 0.04 }}
                      style={{ width: "100%", display: "flex", justifyContent: "center" }}
                    >
                      <AnimatePresence mode="wait">
                        {!isRevealed ? (
                          <motion.button
                            key="trigger"
                            type="button"
                            className="memory-trigger"
                            onClick={() => revealPhoto(index)}
                            whileHover={{ scale: 1.03, y: -4 }}
                            whileTap={{ scale: 0.96 }}
                            transition={SMOOTH_SPRING}
                            exit={{ opacity: 0, scale: 0.88 }}
                          >
                            <span
                              style={{
                                fontSize: "0.78rem",
                                textTransform: "uppercase",
                                letterSpacing: "0.12em",
                                color: "var(--gold)",
                                fontWeight: 700,
                              }}
                            >
                              Memory 0{index + 1}
                            </span>
                            <span style={{ fontSize: "1.4rem", fontWeight: 700 }}>
                              {photo.caption}
                            </span>
                            <span
                              style={{
                                marginTop: 4,
                                padding: "5px 15px",
                                borderRadius: 999,
                                background: "var(--rose-soft)",
                                color: "var(--rose-dark)",
                                fontSize: "0.88rem",
                                fontWeight: 600,
                              }}
                            >
                              Click on it ✨
                            </span>
                          </motion.button>
                        ) : (
                          <motion.figure
                            key="polaroid"
                            layoutId={`photo-card-${photo.src}`}
                            className="memory-polaroid"
                            onClick={() => setLightboxPhoto(photo)}
                            initial={{ opacity: 0, scale: 0.84, rotate: index % 2 === 0 ? -5 : 5 }}
                            animate={{ opacity: 1, scale: 1, rotate: index % 2 === 0 ? -1.5 : 1.5 }}
                            whileHover={{ scale: 1.04, rotate: 0 }}
                            transition={SMOOTH_SPRING}
                          >
                            <span
                              aria-hidden="true"
                              style={{
                                position: "absolute",
                                top: -14,
                                left: "50%",
                                transform: "translateX(-50%)",
                                fontSize: "1.3rem",
                              }}
                            >
                              💛
                            </span>
                            <img src={photo.src} alt={photo.caption} />
                            <figcaption
                              className="font-hand"
                              style={{
                                marginTop: 10,
                                fontSize: "1.75rem",
                                color: "var(--rose-dark)",
                              }}
                            >
                              {photo.caption}
                            </figcaption>
                            <p style={{ fontSize: "0.82rem", color: "var(--ink-muted)" }}>
                              Tap photo to zoom
                            </p>
                          </motion.figure>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  );
                })}
              </div>
            </section>

            {/* 3. Pocket Love Meter + 2027 Date Wish Jar */}
            <section className="section-block" style={{ minHeight: "85vh" }}>
              <div
                style={{
                  display: "grid",
                  gap: 24,
                  width: "min(500px, 100%)",
                }}
              >
                <motion.div
                  className="glass-card"
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: 16,
                  }}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={SMOOTH_SPRING}
                >
                  <h2 className="section-title" style={{ fontSize: "1.8rem" }}>
                    Pocket Love Meter 💛
                  </h2>
                  <p className="section-subtitle">
                    Tap whenever you miss me for a virtual kiss, balloons & a secret note.
                  </p>

                  <motion.button
                    type="button"
                    className="btn-rose"
                    onClick={sendKiss}
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.94 }}
                    transition={SMOOTH_SPRING}
                  >
                    <Heart size={18} fill="#fffdf7" />
                    Send {GIFT_CONFIG.yourName} a kiss ({kissCount})
                  </motion.button>

                  <AnimatePresence mode="wait">
                    {noteIndex !== null && (
                      <motion.p
                        key={noteIndex}
                        initial={{ opacity: 0, y: 10, scale: 0.96 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -10, scale: 0.96 }}
                        transition={SMOOTH_SPRING}
                        className="font-hand"
                        style={{
                          fontSize: "1.7rem",
                          color: "var(--rose-dark)",
                          background: "var(--rose-soft)",
                          padding: "10px 20px",
                          borderRadius: 16,
                        }}
                      >
                        “{GIFT_CONFIG.loveNotes[noteIndex]}”
                      </motion.p>
                    )}
                  </AnimatePresence>
                </motion.div>

                <motion.div
                  className="glass-card"
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: 16,
                  }}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ ...SMOOTH_SPRING, delay: 0.08 }}
                >
                  <h2 className="section-title" style={{ fontSize: "1.8rem" }}>
                    Our 2027 Date Wish Jar ✨
                  </h2>
                  <p className="section-subtitle">
                    Pick a surprise date-night wish for us to do together this year.
                  </p>

                  <motion.button
                    type="button"
                    className="btn-soft"
                    onClick={drawDateIdea}
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.95 }}
                    transition={SMOOTH_SPRING}
                  >
                    <Gift size={18} />
                    Draw a 2027 date wish
                  </motion.button>

                  <AnimatePresence mode="wait">
                    {wishIndex !== null && (
                      <motion.div
                        key={wishIndex}
                        initial={{ opacity: 0, rotateX: -25, scale: 0.94 }}
                        animate={{ opacity: 1, rotateX: 0, scale: 1 }}
                        exit={{ opacity: 0, rotateX: 25, scale: 0.94 }}
                        transition={SMOOTH_SPRING}
                        style={{
                          background: "linear-gradient(135deg, #fffdf7 0%, #fef0b3 100%)",
                          border: "1px solid var(--border)",
                          padding: "14px 22px",
                          borderRadius: 18,
                          fontWeight: 600,
                          color: "var(--ink)",
                          boxShadow: "var(--shadow-sm)",
                        }}
                      >
                        {GIFT_CONFIG.dateIdeas[wishIndex]}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              </div>
            </section>

            {/* 4. Why you're so special */}
            <section className="section-block">
              <h2 className="section-title">Why you’re so special</h2>
              <p className="section-subtitle">Tap each note to uncover it</p>
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: 12,
                  width: "min(460px, 100%)",
                }}
              >
                {GIFT_CONFIG.reasons.map((reason, idx) => {
                  const isOpen = Boolean(revealedReasons[idx]);
                  return (
                    <motion.button
                      key={idx}
                      type="button"
                      onClick={() => {
                        if (!isOpen) {
                          setRevealedReasons((prev) => ({ ...prev, [idx]: true }));
                          fireLoveConfetti(30);
                        }
                      }}
                      whileHover={{ y: -2, scale: 1.01 }}
                      whileTap={{ scale: 0.98 }}
                      transition={SMOOTH_SPRING}
                      style={{
                        width: "100%",
                        padding: "17px 22px",
                        borderRadius: 18,
                        border: isOpen
                          ? "1px solid rgba(200, 55, 85, 0.4)"
                          : "1px solid var(--border)",
                        background: isOpen
                          ? "linear-gradient(135deg, #fffdf7 0%, #ffe9ee 100%)"
                          : "var(--surface)",
                        color: isOpen ? "var(--rose-dark)" : "var(--ink)",
                        fontWeight: 600,
                        fontSize: "1rem",
                        boxShadow: "var(--shadow-sm)",
                      }}
                    >
                      {isOpen ? reason : `Reason 0${idx + 1} — Click on it ✨`}
                    </motion.button>
                  );
                })}
              </div>
            </section>

            {/* 5. Wax-Sealed Letter */}
            <section className="section-block">
              <h2 className="section-title">A letter for you</h2>
              <AnimatePresence mode="wait">
                {!letterOpen ? (
                  <motion.button
                    key="seal"
                    type="button"
                    className="btn-rose"
                    onClick={() => {
                      setLetterOpen(true);
                      fireLoveConfetti(55);
                      releaseBalloons(4);
                    }}
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.96 }}
                    transition={SMOOTH_SPRING}
                    exit={{ opacity: 0, scale: 0.9 }}
                  >
                    <MailOpen size={20} />
                    Break the seal 💌
                  </motion.button>
                ) : (
                  <motion.div
                    key="letter"
                    className="glass-card"
                    initial={{ opacity: 0, y: 24, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={SMOOTH_SPRING}
                    style={{
                      maxWidth: 520,
                      width: "100%",
                      textAlign: "left",
                      whiteSpace: "pre-line",
                      background: "var(--surface)",
                      boxShadow: "var(--shadow-lg)",
                    }}
                  >
                    {GIFT_CONFIG.letter}
                  </motion.div>
                )}
              </AnimatePresence>
            </section>

            {/* 6. My Promises for 2027 */}
            <section className="section-block">
              <h2 className="section-title">My promises for 2027</h2>
              <p className="section-subtitle">
                Accept all {GIFT_CONFIG.promises.length} promises to unlock a special surprise 💍
              </p>
              <div
                className="glass-card"
                style={{ width: "min(480px, 100%)", padding: "12px 24px" }}
              >
                {GIFT_CONFIG.promises.map((promise, idx) => {
                  const checked = Boolean(checkedPromises[idx]);
                  return (
                    <label
                      key={promise}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 14,
                        textAlign: "left",
                        padding: "15px 0",
                        borderBottom:
                          idx === GIFT_CONFIG.promises.length - 1
                            ? "none"
                            : "1px solid rgba(180, 118, 42, 0.16)",
                        cursor: "pointer",
                      }}
                    >
                      <motion.button
                        type="button"
                        role="checkbox"
                        aria-checked={checked}
                        whileTap={{ scale: 0.85 }}
                        onClick={() => {
                          const nextVal = !checked;
                          const nextMap = { ...checkedPromises, [idx]: nextVal };
                          setCheckedPromises(nextMap);
                          if (nextVal) {
                            fireLoveConfetti(28);
                            const allDone = GIFT_CONFIG.promises.every((_, i) => nextMap[i]);
                            if (allDone) {
                              setTimeout(() => {
                                fireGrandFireworks();
                                releaseBalloons(10);
                              }, 250);
                            }
                          }
                        }}
                        style={{
                          width: 24,
                          height: 24,
                          borderRadius: 8,
                          border: checked
                            ? "2px solid var(--rose)"
                            : "2px solid rgba(180, 118, 42, 0.45)",
                          background: checked ? "var(--rose)" : "#fff",
                          color: "#fff",
                          display: "grid",
                          placeItems: "center",
                          flexShrink: 0,
                        }}
                      >
                        {checked && <Check size={15} strokeWidth={3} />}
                      </motion.button>
                      <span
                        style={{
                          color: checked ? "var(--rose-dark)" : "var(--ink)",
                          fontWeight: checked ? 600 : 400,
                        }}
                      >
                        {promise}
                      </span>
                    </label>
                  );
                })}
              </div>

              <AnimatePresence>
                {allPromisesAccepted && (
                  <motion.div
                    key="ring-reveal"
                    className="glass-card"
                    initial={{ opacity: 0, scale: 0.82, y: 28 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.88, y: 18 }}
                    transition={SMOOTH_SPRING}
                    style={{
                      width: "min(480px, 100%)",
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      gap: 14,
                      background:
                        "radial-gradient(circle at 50% 25%, #fffef7 0%, #fff4cc 65%, #ffe4ea 100%)",
                      border: "2px solid rgba(217, 119, 6, 0.35)",
                      boxShadow: "0 24px 60px rgba(200, 55, 85, 0.22)",
                    }}
                  >
                    <motion.div
                      animate={
                        shouldReduceMotion
                          ? undefined
                          : { y: [0, -8, 0], rotate: [-2, 2, -2] }
                      }
                      transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut" }}
                    >
                      <EngagementRingSvg />
                    </motion.div>

                    <p
                      className="font-hand"
                      style={{ fontSize: "2.1rem", color: "var(--rose-dark)" }}
                    >
                      You accepted every promise…
                    </p>

                    <p style={{ color: "var(--ink)", fontWeight: 600, maxWidth: "30ch" }}>
                      Here is my forever promise to you, {GIFT_CONFIG.herName}. Will you stay mine forever? 💛
                    </p>

                    <motion.button
                      type="button"
                      className="btn-rose"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => {
                        setRingAccepted(true);
                        fireGrandFireworks();
                        releaseBalloons(12);
                      }}
                    >
                      {ringAccepted ? "Forever & Always! 💍💛" : "Yes, Forever! 💍✨"}
                    </motion.button>
                  </motion.div>
                )}
              </AnimatePresence>
            </section>

            {/* 7. Finale */}
            <section className="section-block">
              <h1 className="hero-title">Still you. Always you.</h1>
              <p className="font-hand" style={{ fontSize: "2.1rem", color: "var(--rose)" }}>
                With all my love, {GIFT_CONFIG.yourName}
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 14, justifyContent: "center" }}>
                <motion.button
                  type="button"
                  className="btn-rose"
                  onClick={fireGrandFireworks}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  transition={SMOOTH_SPRING}
                >
                  <Sparkles size={20} />
                  More fireworks 🎆
                </motion.button>
                <motion.button
                  type="button"
                  className="btn-soft"
                  onClick={() => releaseBalloons(10)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  transition={SMOOTH_SPRING}
                >
                  🎈 Launch Heart Balloons
                </motion.button>
              </div>
            </section>
          </motion.main>
        )}
      </AnimatePresence>

      {/* Floating Music Pill */}
      {opened && (
        <button
          type="button"
          className="music-pill"
          onClick={toggleMusic}
          aria-label={isPlaying ? "Pause music" : "Play music"}
        >
          <Music size={16} color="#c83755" />
          <span>{isPlaying ? "Our Song" : "Play Song"}</span>
          {isPlaying ? <Pause size={15} /> : <Play size={15} />}
        </button>
      )}

      {/* Smooth Shared-Element Photo Lightbox */}
      <AnimatePresence>
        {lightboxPhoto && (
          <motion.div
            className="lightbox-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxPhoto(null)}
          >
            <motion.div
              layoutId={`photo-card-${lightboxPhoto.src}`}
              transition={SMOOTH_SPRING}
              onClick={(e) => e.stopPropagation()}
              style={{
                position: "relative",
                background: "#fff",
                padding: 16,
                borderRadius: 16,
                maxWidth: 420,
                width: "100%",
                textAlign: "center",
                boxShadow: "var(--shadow-lg)",
              }}
            >
              <button
                type="button"
                onClick={() => setLightboxPhoto(null)}
                aria-label="Close photo"
                style={{
                  position: "absolute",
                  top: 10,
                  right: 10,
                  width: 34,
                  height: 34,
                  borderRadius: "50%",
                  background: "rgba(59, 29, 42, 0.8)",
                  color: "#fff",
                  display: "grid",
                  placeItems: "center",
                }}
              >
                <X size={18} />
              </button>
              <img
                src={lightboxPhoto.src}
                alt={lightboxPhoto.caption}
                style={{
                  width: "100%",
                  aspectRatio: "4 / 5",
                  objectFit: "cover",
                  borderRadius: 10,
                }}
              />
              <p
                className="font-hand"
                style={{ fontSize: "2rem", color: "var(--rose-dark)", marginTop: 10 }}
              >
                {lightboxPhoto.caption}
              </p>
              <p style={{ fontSize: "0.92rem", color: "var(--ink-muted)" }}>
                {lightboxPhoto.subtitle}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
