"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import { motion, AnimatePresence, LayoutGroup, useMotionValue, useTransform, useSpring } from "motion/react";
import Image from "next/image";

type Screen = "gift" | "valentine" | "yes";

const GALLERY_IMAGES = [
  "/Images/IMG-20251102-WA0282%20(1).jpg",
  "/Images/IMG-20250618-WA0001.jpg",
  "/Images/IMG-20250618-WA0002.jpg",
  // "/Images/IMG-20251101-WA0062.jpg",
  "/Images/IMG-20251101-WA0068.jpg",
  // "/Images/IMG-20251102-WA0148.jpg",
  "/Images/IMG-20251102-WA0263.jpg", 
];

const ROMANTIC_TEXTS = [
  {
    tag: "Peace",
    title: "With you at Tungnath, everything felt complete.",
    description: "You are the reason my heart smiles every day. In every photo, in every memory, I see the love we share — a love that grows stronger with each passing moment.",
    end: "Thank you for being you. Thank you for choosing me. I love you, today and forever. ❤"
  },
  {
    tag: "Close",
    title: "In this little frame, I see my whole world.",
    description: "When we’re this close, everything else disappears. Your smile, your eyes, your warmth — they remind me how lucky I am to call you mine.",
    end: "If love had a picture, it would look exactly like this — us, together, forever. ❤"
  },
  {
    tag: "Vibe",
    title: "A little drunk, a lot in love.",
    description: "That night wasn’t about the drinks, the music, or the lights — it was about us laughing, holding on to each other, and living the moment like nothing else mattered.",
    end: "If every crazy night ends with you beside me, I’m already the luckiest guy. ❤"
  },
  {
    tag: "Smile",
    title: "Sometimes love is just standing this close.",
    description: "My hand on your waist, your smile next to mine — simple things, but they say more than words ever could.",
    end: "I don’t need perfect days, I just need you beside me. ❤"
  },
  {
    tag: "Clouds",
    title: "Above the clouds, it was just us.",
    description: "Chandershila gave the view, but being wrapped around each other made the moment unforgettable.",
    end: "Let’s keep creating memories like this, together. ❤"
  },  
  
  // { tag: "Forever", title: "Every moment with you feels like magic" },
  // { tag: "Ours", title: "Our story, written in smiles and love" },
  // { tag: "Together", title: "Side by side, heart to heart" },
  // { tag: "Cherish", title: "I cherish every second with you" },
  // { tag: "Love", title: "You make my world beautiful" },
  // { tag: "Destiny", title: "Meant to be, destined to love" },
  // { tag: "Adore", title: "I fall in love with you every day" },
];

const SCROLL_QUOTES = [
  "You are my today and all my tomorrows.",
  "In you, I've found the love of my life.",
  "Every love story is beautiful, but ours is my favorite.",
  "Being with you is my favorite place to be.",
  "I choose you. And I'll choose you over and over.",
  "You complete me in ways I never knew I was incomplete.",
  "Home is wherever I'm with you.",
  "I love you more than I have ever found a way to say to you.",
];

const SCROLL_TEXT_LINES = [
  { text: "Happy Valentine's Day", reverse: false },
  { text: "❤️", reverse: true },
  { text: "You + Me", reverse: false },
  { text: "Always", reverse: true },
];

const FLOATING_EMOJIS = ["❤️", "💕", "💖", "💗", "💝", "💘", "🥰", "😍", "✨", "🌸", "💫", "⭐", "🌹", "💌"];

function FloatingEmojis({ isActive }: { isActive: boolean }) {
  const emojis = FLOATING_EMOJIS.flatMap((emoji) =>
    Array.from({ length: 3 }, (_, i) => ({ id: `${emoji}-${i}`, emoji }))
  );

  if (!isActive) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-30 overflow-hidden">
      {emojis.map(({ id, emoji }, i) => (
        <motion.span
          key={id}
          className="absolute text-2xl md:text-3xl"
          style={{
            left: `${(i * 17 + 5) % 92}%`,
            bottom: 0,
          }}
          initial={{ opacity: 0, y: 0, scale: 0.5 }}
          animate={{
            opacity: [0, 0.9, 0.9, 0],
            y: [0, -1200],
            x: [0, (i % 5 - 2) * 40],
            scale: [0.5, 1.2, 1, 0.8],
          }}
          transition={{
            duration: 5 + (i % 3) * 2,
            delay: (i * 0.35) % 2.5,
            repeat: Infinity,
            repeatDelay: 0.5,
          }}
        >
          {emoji}
        </motion.span>
      ))}
    </div>
  );
}

function ScrollTextLines() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const scrollProgress = useMotionValue(0);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const updateProgress = () => {
      const rect = section.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      const sectionHeight = rect.height;
      const progressStart = viewportHeight;
      const progressEnd = -sectionHeight;
      const rawProgress = (progressStart - rect.top) / (progressStart - progressEnd);
      scrollProgress.set(Math.max(0, Math.min(1, rawProgress)));
    };

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);
    const ro = new ResizeObserver(updateProgress);
    ro.observe(section);

    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
      ro.disconnect();
    };
  }, [scrollProgress]);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[80vh] overflow-hidden bg-gradient-to-b from-pink-50 via-rose-50 to-pink-100 py-12 md:py-16"
    >
      {SCROLL_TEXT_LINES.map((line, index) => (
        <ScrollTickerLine
          key={line.text}
          text={line.text}
          progress={scrollProgress}
          reverse={line.reverse}
          index={index}
        />
      ))}
    </section>
  );
}

function ScrollTickerLine({
  text,
  progress,
  reverse,
  index,
}: {
  text: string;
  progress: ReturnType<typeof useMotionValue<number>>;
  reverse: boolean;
  index: number;
}) {
  const distance = 800 + index * 100;
  const x = useTransform(progress, [0, 1], [0, reverse ? -distance : distance]);

  const items = [
    <span key="solid" className="text-solid script-font shrink-0 text-2xl font-bold uppercase tracking-tighter text-rose-600 md:text-4xl lg:text-6xl">
      {text}
    </span>,
    <span
      key="outline"
      className="text-outline script-font shrink-0 text-2xl font-bold uppercase tracking-tighter text-transparent md:text-4xl lg:text-6xl"
      style={{ WebkitTextStroke: "1px rgba(190, 18, 60, 0.5)" }}
    >
      {text}
    </span>,
  ];

  return (
    <div className={`ticker-line ticker-${index} flex w-full overflow-hidden py-2 md:py-4`}>
      <motion.div
        className="flex shrink-0 items-center gap-12 whitespace-nowrap md:gap-20"
        style={{ x, width: "max-content" }}
      >
        {[0, 1, 2].map((copy) => (
          <span key={copy} className="flex shrink-0 items-center gap-12 md:gap-20">
            {items.map((item, i) => (
              <span key={i} className="shrink-0">
                {item}
              </span>
            ))}
          </span>
        ))}
      </motion.div>
    </div>
  );
}

const ZOOM_IMAGES = [
  { src: "/Images/Img/IMG_20260207_205328.jpg", compliment: "Your smile lights up my world" },
  { src: "/Images/Img/IMG_20260207_205358.jpg", compliment: "Beautiful inside and out" },
  { src: "/Images/Img/IMG_20260207_205440.jpg", compliment: "You make every moment magical" },
  { src: "/Images/Img/IMG_20260207_205624.jpg", compliment: "My heart belongs to you" },
  { src: "/Images/Img/IMG_20260207_205735.jpg", compliment: "Stunning in every way" },
  { src: "/Images/Img/IMG_20260207_205821.jpg", compliment: "You take my breath away" },
  { src: "/Images/Img/IMG_20260207_205847.jpg", compliment: "Forever and always yours" },
  { src: "/Images/Img/IMG_20260207_205911.jpg", compliment: "My favorite person, my greatest love" },
];

function ScrollZoomHero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollProgress = useMotionValue(0);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const updateProgress = () => {
      const rect = container.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      const containerHeight = rect.height;

      const progressStart = viewportHeight;
      const progressEnd = -containerHeight;
      const progressRange = progressStart - progressEnd;

      const rawProgress = (progressStart - rect.top) / progressRange;
      const clampedProgress = Math.max(0, Math.min(1, rawProgress));
      scrollProgress.set(clampedProgress);
    };

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);
    const ro = new ResizeObserver(updateProgress);
    ro.observe(container);

    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
      ro.disconnect();
    };
  }, [scrollProgress]);

  return (
    <div className="mt-12 w-full">
      <p className="script-font mb-8 text-center text-xl text-rose-600">
        Scroll for zoom magic ✨
      </p>
      <div
        ref={containerRef}
        className="relative w-full"
        style={{ height: `${ZOOM_IMAGES.length * 100}vh` }}
      >
        {ZOOM_IMAGES.map((image, i) => (
          <ZoomSection
            key={image.src}
            image={image}
            index={i}
            containerProgress={scrollProgress}
          />
        ))}
      </div>
    </div>
  );
}

function ZoomSection({
  image,
  index,
  containerProgress,
}: {
  image: (typeof ZOOM_IMAGES)[0];
  index: number;
  containerProgress: ReturnType<typeof useMotionValue<number>>;
}) {
  const sectionCount = ZOOM_IMAGES.length;
  const sectionStart = index / sectionCount;
  const sectionEnd = (index + 1) / sectionCount;

  const sectionProgress = useTransform(containerProgress, (v) => {
    if (v <= sectionStart) return 0;
    if (v >= sectionEnd) return 1;
    return (v - sectionStart) / (sectionEnd - sectionStart);
  });

  const scale = useTransform(sectionProgress, [0, 1], [1, 1.7]);
  const opacity = useTransform(sectionProgress, [0, 0.02, 0.85, 1], [1, 1, 1, 0]);
  const textOpacity = useTransform(sectionProgress, [0, 0.05, 0.5, 0.9, 1], [0, 1, 1, 1, 0]);
  const visibility = useTransform(sectionProgress, (v) => (v >= 1 ? "hidden" : "visible"));
  const smoothScale = useSpring(scale, { stiffness: 120, damping: 25 });
  const smoothTextOpacity = useSpring(textOpacity, { stiffness: 120, damping: 25 });
  return (
    <section
      className="relative"
      style={{ height: "100vh" }}
    >
      <motion.div
        className="sticky top-0 h-dvh w-full flex items-center justify-center overflow-hidden"
        style={{ zIndex: index, visibility }}
      >
        <motion.div
          style={{
            scale: smoothScale,
            opacity,
          }}
          className="absolute inset-0"
        >
          <Image
            src={image.src}
            alt={image.compliment}
            fill
            sizes="100vw"
            className="object-cover"
          />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/40" />
        <motion.p
          style={{ opacity: smoothTextOpacity }}
          className="relative z-10 script-font text-center text-3xl font-bold text-white drop-shadow-2xl md:text-5xl"
        >
          {image.compliment}
        </motion.p>
      </motion.div>
    </section>
  );
}

export default function Home() {
  const [screen, setScreen] = useState<Screen>("gift");
  const [noButtonPos, setNoButtonPos] = useState({ x: 0, y: 0 });
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [atScrollEnd, setAtScrollEnd] = useState(false);
  const noButtonRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const lastMoveRef = useRef(0);
  const noButtonPosRef = useRef(noButtonPos);
  noButtonPosRef.current = noButtonPos;

  const PROXIMITY_THRESHOLD = 120;

  const moveNoButtonAwayFromCursor = useCallback(
    (mouseX: number, mouseY: number) => {
      const container = noButtonRef.current;
      if (!container) return;

      const rect = container.getBoundingClientRect();
      const buttonWidth = 100;
      const buttonHeight = 44;
      const padding = 8;

      const buttonCenterX = rect.width / 2 + noButtonPos.x;
      const buttonCenterY = rect.height / 2 + noButtonPos.y;

      const dx = buttonCenterX - mouseX;
      const dy = buttonCenterY - mouseY;
      const dist = Math.hypot(dx, dy) || 1;

      const moveDistance = 100;
      const moveX = (dx / dist) * moveDistance;
      const moveY = (dy / dist) * moveDistance;

      const maxX = Math.max(0, rect.width - buttonWidth - padding) / 2;
      const maxY = Math.max(0, rect.height - buttonHeight - padding) / 2;

      const newX = Math.max(-maxX, Math.min(maxX, noButtonPos.x + moveX));
      const newY = Math.max(-maxY, Math.min(maxY, noButtonPos.y + moveY));

      setNoButtonPos({ x: newX, y: newY });
    },
    [noButtonPos]
  );

  const handleNoZoneMouseMove = useCallback(
    (e: React.MouseEvent) => {
      const container = noButtonRef.current;
      if (!container) return;

      const rect = container.getBoundingClientRect();
      const mouseX = e.clientX - rect.left;
      const mouseY = e.clientY - rect.top;
      const buttonCenterX = rect.width / 2 + noButtonPos.x;
      const buttonCenterY = rect.height / 2 + noButtonPos.y;
      const distance = Math.hypot(
        mouseX - buttonCenterX,
        mouseY - buttonCenterY
      );

      if (
        distance < PROXIMITY_THRESHOLD &&
        Date.now() - lastMoveRef.current > 60
      ) {
        lastMoveRef.current = Date.now();
        moveNoButtonAwayFromCursor(mouseX, mouseY);
      }
    },
    [noButtonPos, moveNoButtonAwayFromCursor]
  );

  const getPointerPosition = (e: {
    clientX?: number;
    clientY?: number;
    touches?: { clientX: number; clientY: number }[];
    changedTouches?: { clientX: number; clientY: number }[];
  }) => {
    if (e.touches?.length) {
      return { x: e.touches[0].clientX, y: e.touches[0].clientY };
    }
    if (e.changedTouches?.length) {
      return { x: e.changedTouches[0].clientX, y: e.changedTouches[0].clientY };
    }
    return { x: e.clientX ?? 0, y: e.clientY ?? 0 };
  };

  const handleNoZonePointer = useCallback(
    (e: { clientX: number; clientY: number }) => {
      const container = noButtonRef.current;
      if (!container) return;
      const pos = getPointerPosition(e);
      const rect = container.getBoundingClientRect();
      const mouseX = pos.x - rect.left;
      const mouseY = pos.y - rect.top;
      moveNoButtonAwayFromCursor(mouseX, mouseY);
    },
    [moveNoButtonAwayFromCursor]
  );

  const handleNoZoneTouch = useCallback(
    (e: React.TouchEvent) => {
      const container = noButtonRef.current;
      if (!container || e.touches.length === 0) return;
      const touch = e.touches[0];
      const rect = container.getBoundingClientRect();
      const touchX = touch.clientX - rect.left;
      const touchY = touch.clientY - rect.top;
      const buttonCenterX = rect.width / 2 + noButtonPos.x;
      const buttonCenterY = rect.height / 2 + noButtonPos.y;
      const distance = Math.hypot(
        touchX - buttonCenterX,
        touchY - buttonCenterY
      );
      const isNearNoButton = distance < PROXIMITY_THRESHOLD;

      if (isNearNoButton) {
        e.preventDefault();
        lastMoveRef.current = Date.now();
        moveNoButtonAwayFromCursor(touchX, touchY);
      }
    },
    [noButtonPos, moveNoButtonAwayFromCursor]
  );

  const preventNoClick = useCallback((e: React.PointerEvent | React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
  }, []);

  useEffect(() => {
    if (screen !== "valentine") return;
    const container = noButtonRef.current;
    if (!container) return;

    const handleTouchStart = (e: TouchEvent) => {
      if (e.touches.length === 0) return;
      const touch = e.touches[0];
      const rect = container.getBoundingClientRect();
      const pos = noButtonPosRef.current;
      const touchX = touch.clientX - rect.left;
      const touchY = touch.clientY - rect.top;
      const buttonCenterX = rect.width / 2 + pos.x;
      const buttonCenterY = rect.height / 2 + pos.y;
      const distance = Math.hypot(
        touchX - buttonCenterX,
        touchY - buttonCenterY
      );
      if (distance < PROXIMITY_THRESHOLD) {
        e.preventDefault();
      }
    };

    container.addEventListener("touchstart", handleTouchStart, {
      passive: false,
      capture: true,
    });
    return () =>
      container.removeEventListener("touchstart", handleTouchStart, { capture: true });
  }, [screen]);

  useEffect(() => {
    if (screen !== "yes") return;

    const checkScrollEnd = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
      const threshold = 150;
      setAtScrollEnd(scrollHeight > 0 && scrollTop >= scrollHeight - threshold);
    };

    checkScrollEnd();
    window.addEventListener("scroll", checkScrollEnd, { passive: true });
    window.addEventListener("resize", checkScrollEnd);
    return () => {
      window.removeEventListener("scroll", checkScrollEnd);
      window.removeEventListener("resize", checkScrollEnd);
    };
  }, [screen]);

  return (
    <div
        ref={scrollRef}
        className={`relative flex w-full flex-col items-center bg-gradient-to-b from-pink-100 via-pink-50 to-rose-100 px-0 py-12 sm:px-4 md:px-6 ${screen === "yes" ? "min-h-0 justify-start" : "min-h-dvh justify-center overflow-hidden"}`}
      >
      {/* Glitter/hearts background */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-pink-200/30 via-transparent to-transparent" />
        <div className="absolute inset-0 opacity-20">
          {[...Array(20)].map((_, i) => (
            <span
              key={i}
              className="absolute text-pink-400"
              style={{
                left: `${((i * 7 + 13) % 97) + 1}%`,
                top: `${((i * 11 + 17) % 93) + 2}%`,
                fontSize: `${14 + (i % 5) * 3}px`,
                opacity: 0.5 + (i % 4) * 0.12,
              }}
            >
              ❤
            </span>
          ))}
        </div>
      </div>

      <main className="relative z-10 flex w-full max-w-md flex-col items-center">
        {screen === "gift" && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center gap-8"
          >
            <p className="script-font text-2xl text-rose-600">
              Tap to open your surprise
            </p>
            <motion.div
              className="cursor-pointer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setScreen("valentine")}
            >
              <div className="relative drop-shadow-lg">
                <svg
                  viewBox="0 0 120 120"
                  className="h-24 w-24 sm:h-28 sm:w-28"
                  fill="none"
                >
                  {/* Gift box base */}
                  <rect
                    x="20"
                    y="45"
                    width="80"
                    height="55"
                    rx="4"
                    fill="url(#gift-gradient)"
                  />
                  {/* Vertical ribbon */}
                  <rect
                    x="54"
                    y="45"
                    width="12"
                    height="55"
                    fill="#f59e0b"
                  />
                  {/* Horizontal ribbon */}
                  <rect
                    x="20"
                    y="68"
                    width="80"
                    height="8"
                    fill="#f59e0b"
                  />
                  {/* Bow left loop */}
                  <ellipse
                    cx="45"
                    cy="38"
                    rx="22"
                    ry="12"
                    fill="#fbbf24"
                  />
                  {/* Bow right loop */}
                  <ellipse
                    cx="75"
                    cy="38"
                    rx="22"
                    ry="12"
                    fill="#fbbf24"
                  />
                  {/* Bow center */}
                  <circle
                    cx="60"
                    cy="38"
                    r="8"
                    fill="#d97706"
                  />
                  {/* Heart accent */}
                  <g transform="translate(42,8) scale(1.5)">
                    <path
                      d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
                      fill="#ec4899"
                      opacity="0.95"
                    />
                  </g>
                  <defs>
                    <linearGradient id="gift-gradient" x1="60" y1="45" x2="60" y2="100" gradientUnits="userSpaceOnUse">
                      <stop stopColor="#f472b6" />
                      <stop offset="1" stopColor="#f43f5e" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>
            </motion.div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setScreen("valentine")}
              className="rounded-full bg-gradient-to-r from-pink-400 to-rose-500 px-8 py-3 script-font text-xl font-semibold text-white shadow-lg"
            >
              Tap to open
            </motion.button>
          </motion.div>
        )}

        {screen === "valentine" && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center gap-10"
          >
            <p className="text-center script-font text-3xl text-rose-700">
              Will you be my Valentine? ❤
            </p>

            <div
              className="flex w-full items-center justify-center gap-4 rounded-2xl border border-white/50 bg-white/40 p-4 backdrop-blur-md"
              onMouseMove={handleNoZoneMouseMove}
              onTouchMove={handleNoZoneTouch}
              onTouchStart={handleNoZoneTouch}
            >
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setScreen("yes")}
                className="flex items-center gap-2 rounded-full bg-gradient-to-r from-pink-400 to-rose-500 px-6 py-3 font-semibold text-white shadow-lg"
              >
                Yes <span className="text-lg">❤</span>
              </motion.button>

              <motion.div
                ref={noButtonRef}
                className="relative min-h-32 min-w-48 flex-1 touch-none select-none"
                onHoverStart={handleNoZonePointer}
                onPointerEnter={handleNoZonePointer}
                onPointerDown={(e) => {
                  handleNoZonePointer(e);
                  if (e && typeof e.preventDefault === "function") e.preventDefault();
                  if (e && typeof e.stopPropagation === "function") e.stopPropagation();
                }}
                onTouchStart={handleNoZoneTouch}
                onTouchMove={handleNoZoneTouch}
              >
                <motion.button
                  type="button"
                  animate={{ x: noButtonPos.x, y: noButtonPos.y }}
                  transition={{ type: "spring", stiffness: 500, damping: 25 }}
                  onClick={(e) => {
                    handleNoZonePointer(e);
                    preventNoClick(e);
                  }}
                  className="absolute left-1/2 top-1/2 flex h-11 min-w-[90px] -translate-x-1/2 -translate-y-1/2 cursor-default select-none touch-none items-center justify-center gap-1 rounded-full border border-pink-200 bg-white/80 px-4 py-2 font-medium text-gray-700 shadow transition-colors hover:bg-white"
                >
                  No <span className="text-base">😅</span>
                </motion.button>
              </motion.div>
            </div>
          </motion.div>
        )}

        {screen === "yes" && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 200, damping: 20 }}
            className="flex w-full max-w-md flex-col gap-6 pb-12 pt-4"
          >
            <div className="text-center">
              <p className="script-font text-3xl text-rose-700">
                Yay! I love you! ❤
              </p>
              <p className="script-font text-xl text-rose-600">
                My life is magical because of you...
              </p>
              <p className="font-serif text-lg font-bold text-rose-700">
                I LOVE YOU, my darling ❤
              </p>
            </div>

            <p className="script-font text-center text-lg text-rose-600">
              Tap on a memory to see it bigger
            </p>

            <LayoutGroup>
            <div className="grid grid-cols-2 gap-3">
              {GALLERY_IMAGES.map((src, index) => {
                const text = ROMANTIC_TEXTS[index] ?? { tag: "Love", title: "A precious memory" };
                return (
                  <motion.button
                    key={src}
                    layoutId={selectedImage === src ? undefined : `gallery-${index}`}
                    onClick={() => setSelectedImage(src)}
                    className="relative aspect-square overflow-hidden rounded-2xl bg-gray-900/80 shadow-lg ring-1 ring-white/10"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Image
                      src={src}
                      alt={`Memory ${index + 1}`}
                      fill
                      sizes="(max-width: 768px) 50vw, 200px"
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    <div className="absolute left-0 top-0 right-0 p-3 text-left">
                      <p className="text-xs font-medium text-white/90">{text.tag}</p>
                      <p className="mt-0.5 line-clamp-2 text-sm font-bold leading-tight text-white drop-shadow-lg">
                        {text.title}
                      </p>
                    </div>
                  </motion.button>
                );
              })}
            </div>
            <AnimatePresence>
              {selectedImage && (
                <>
                  <motion.div
                    key="overlay"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    onClick={() => setSelectedImage(null)}
                    className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm"
                  />
                  <motion.div
                    key="modal"
                    layoutId={`gallery-${GALLERY_IMAGES.indexOf(selectedImage)}`}
                    className="fixed inset-4 z-50 flex flex-col overflow-hidden rounded-3xl bg-gray-900 shadow-2xl md:inset-16 md:left-1/2 md:right-auto md:top-16 md:bottom-16 md:w-full md:max-w-2xl md:-translate-x-1/2"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  >
                    <div className="relative flex-1 min-h-[50vh]">
                      <Image
                        src={selectedImage}
                        alt="Expanded memory"
                        fill
                        sizes="100vw"
                        className="object-cover"
                        priority
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent/60" />
                      <div className="absolute left-5 top-5 right-14">
                        <p className="text-sm font-medium text-white/90">
                          {ROMANTIC_TEXTS[GALLERY_IMAGES.indexOf(selectedImage)]?.tag ?? "Love"}
                        </p>
                        <p className="mt-1 text-xl font-bold text-white drop-shadow-lg">
                          {ROMANTIC_TEXTS[GALLERY_IMAGES.indexOf(selectedImage)]?.title ?? "Every moment with you is precious"}
                        </p>
                      </div>
                      <button
                        onClick={() => setSelectedImage(null)}
                        className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-black/40 text-white backdrop-blur-sm transition-colors hover:bg-black/60"
                        aria-label="Close"
                      >
                        ✕
                      </button>
                    </div>
                    <div
                      className="cursor-pointer space-y-3 bg-gray-900 p-5 text-left"
                      onClick={() => setSelectedImage(null)}
                    >
                      <p className="text-sm leading-relaxed text-white/90">
                      {ROMANTIC_TEXTS[GALLERY_IMAGES.indexOf(selectedImage)]?.description ?? "You are the reason my heart smiles every day. In every photo, in every memory, I see the love we share—a love that grows stronger with each passing moment."} 
                      </p>
                      <p className="text-sm leading-relaxed text-white/90">
                      {ROMANTIC_TEXTS[GALLERY_IMAGES.indexOf(selectedImage)]?.end ?? "Thank you for being you. Thank you for choosing me. I love you, today and forever. ❤"}
                      </p>
                    </div>
                  </motion.div>
                </>
              )}
            </AnimatePresence>
            </LayoutGroup>

            <div className="mt-12 w-full space-y-8">
              <p className="script-font text-center text-xl text-rose-600">
                Scroll for more love ❤
              </p>
              {SCROLL_QUOTES.map((quote, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.5, delay: i * 0.05 }}
                  className="rounded-2xl bg-white/60 px-6 py-5 shadow-lg backdrop-blur-sm"
                >
                  <p className="script-font text-center text-lg text-rose-700">
                    {quote}
                  </p>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ type: "spring", stiffness: 100 }}
                className="py-8 text-center"
              >
                <p className="script-font text-2xl text-rose-700">
                  Forever yours ❤
                </p>
              </motion.div>
            </div>

            <div className="relative left-1/2 w-screen -translate-x-1/2">
              <ScrollZoomHero />
            </div>

            <div className="relative left-1/2 w-screen -translate-x-1/2">
              <ScrollTextLines />
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="flex min-h-[30vh] w-full items-center justify-center px-6 py-16"
            >
              <p className="script-font text-center text-6xl font-bold tracking-tight text-rose-600 drop-shadow-lg md:text-8xl">
                Indu <span className="text-red-600 drop-shadow-md">❤</span>
              </p>
            </motion.div>
          </motion.div>
        )}
      </main>

      {screen === "yes" && <FloatingEmojis isActive={atScrollEnd} />}
    </div>
  );
}
