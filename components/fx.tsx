"use client";

import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";

/* ---------- Reveal on scroll ---------- */

export function Reveal({
  children,
  delay = 0,
  y = 40,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y, filter: "blur(8px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}

/** Splits text into letters that pop in one by one. */
export function LetterReveal({ text, className = "", delay = 0 }: { text: string; className?: string; delay?: number }) {
  const reduce = useReducedMotion();
  return (
    <span className={className} aria-label={text}>
      {text.split("").map((ch, i) => (
        <motion.span
          key={i}
          aria-hidden="true"
          className="inline-block"
          initial={reduce ? false : { y: "110%", rotate: 12, opacity: 0 }}
          animate={{ y: 0, rotate: 0, opacity: 1 }}
          transition={{ delay: delay + i * 0.035, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          {ch === " " ? " " : ch}
        </motion.span>
      ))}
    </span>
  );
}

/* ---------- Count up ---------- */

export function CountUp({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const c = animate(0, to, { duration: 1.8, ease: [0.16, 1, 0.3, 1], onUpdate: (v) => setVal(Math.round(v)) });
    return () => c.stop();
  }, [inView, to]);
  return (
    <span ref={ref} className="tabular-nums">
      {val}
      {suffix}
    </span>
  );
}

/* ---------- 3D tilt card ---------- */

export function Tilt({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const rx = useSpring(0, { stiffness: 200, damping: 18 });
  const ry = useSpring(0, { stiffness: 200, damping: 18 });
  const gx = useMotionValue(50);
  const gy = useMotionValue(50);
  const glare = useTransform(
    [gx, gy],
    ([x, y]) => `radial-gradient(circle at ${x}% ${y}%, rgba(255,255,255,0.55), transparent 55%)`,
  );

  function onMove(e: React.PointerEvent) {
    if (reduce || e.pointerType !== "mouse" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    ry.set((px - 0.5) * 14);
    rx.set(-(py - 0.5) * 14);
    gx.set(px * 100);
    gy.set(py * 100);
  }
  function onLeave() {
    rx.set(0);
    ry.set(0);
  }

  return (
    <div className="[perspective:1200px]">
      <motion.div
        ref={ref}
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}
        className={`relative ${className}`}
      >
        {children}
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 mix-blend-soft-light transition-opacity duration-300 group-hover:opacity-100"
          style={{ background: glare }}
        />
      </motion.div>
    </div>
  );
}

/* ---------- Magnetic wrapper ---------- */

export function Magnetic({ children, strength = 0.35 }: { children: ReactNode; strength?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const x = useSpring(0, { stiffness: 250, damping: 15 });
  const y = useSpring(0, { stiffness: 250, damping: 15 });
  return (
    <motion.span
      ref={ref}
      className="inline-flex"
      style={{ x, y }}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse" || !ref.current) return;
        const r = ref.current.getBoundingClientRect();
        x.set((e.clientX - (r.left + r.width / 2)) * strength);
        y.set((e.clientY - (r.top + r.height / 2)) * strength);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </motion.span>
  );
}

/* ---------- Custom cursor (fine pointers only) ---------- */

const CURSOR_MQ = "(pointer: fine) and (prefers-reduced-motion: no-preference)";

function subscribeMq(cb: () => void) {
  const mq = window.matchMedia(CURSOR_MQ);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}

export function Cursor() {
  const enabled = useSyncExternalStore(
    subscribeMq,
    () => window.matchMedia(CURSOR_MQ).matches,
    () => false,
  );
  const [hover, setHover] = useState(false);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 400, damping: 30 });
  const sy = useSpring(y, { stiffness: 400, damping: 30 });

  useEffect(() => {
    if (!enabled) return;
    const move = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      const t = e.target as HTMLElement | null;
      setHover(!!t?.closest("a,button,[data-cursor]"));
    };
    window.addEventListener("pointermove", move);
    document.documentElement.classList.add("has-cursor");
    return () => {
      window.removeEventListener("pointermove", move);
      document.documentElement.classList.remove("has-cursor");
    };
  }, [enabled, x, y]);

  if (!enabled) return null;
  return (
    <>
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[100] size-2 rounded-full bg-ink"
        style={{ x, y, translateX: "-50%", translateY: "-50%" }}
      />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[99] rounded-full border border-ink/40"
        style={{ x: sx, y: sy, translateX: "-50%", translateY: "-50%" }}
        animate={{
          width: hover ? 64 : 34,
          height: hover ? 64 : 34,
          backgroundColor: hover ? "rgba(24,24,27,0.06)" : "rgba(24,24,27,0)",
          borderColor: hover ? "rgba(24,24,27,0.25)" : "rgba(24,24,27,0.4)",
        }}
        transition={{ type: "spring", stiffness: 300, damping: 22 }}
      />
    </>
  );
}

/* ---------- Scroll progress ---------- */

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 25 });
  return (
    <motion.div
      aria-hidden="true"
      className="fixed inset-x-0 top-0 z-[60] h-0.5 origin-left bg-ink"
      style={{ scaleX }}
    />
  );
}

/* ---------- Typing terminal ---------- */

const TERMINAL: { cmd: string; out: string[] }[] = [
  { cmd: "whoami", out: ["kenneth-sabangan // full-stack & ai developer"] },
  { cmd: "cat stack.txt", out: ["next.js  typescript  supabase  claude  openai  mcp  stripe"] },
  { cmd: "git log --oneline | wc -l", out: ["shipping code since 2020"] },
  { cmd: "./hire --now", out: ["✓ available for new projects"] },
];

const ALL_LINES = TERMINAL.flatMap((t) => [
  { text: t.cmd, kind: "cmd" as const },
  ...t.out.map((o) => ({ text: o, kind: "out" as const })),
]);

const noopSubscribe = () => () => {};

export function Terminal() {
  const reduce = useReducedMotion();
  // false during SSR and hydration, so the reduced-motion transcript can't cause a hydration mismatch
  const hydrated = useSyncExternalStore(noopSubscribe, () => true, () => false);
  const [lines, setLines] = useState<{ text: string; kind: "cmd" | "out" }[]>([]);
  const [typing, setTyping] = useState("");

  useEffect(() => {
    if (reduce) return;
    let cancelled = false;
    const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
    (async () => {
      await sleep(900);
      for (const t of TERMINAL) {
        for (let i = 1; i <= t.cmd.length; i++) {
          if (cancelled) return;
          setTyping(t.cmd.slice(0, i));
          await sleep(45 + Math.random() * 50);
        }
        await sleep(250);
        if (cancelled) return;
        setTyping("");
        setLines((l) => [...l, { text: t.cmd, kind: "cmd" }, ...t.out.map((o) => ({ text: o, kind: "out" as const }))]);
        await sleep(450);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [reduce]);

  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-white text-[13px] text-ink shadow-soft sm:text-sm">
      <div className="flex items-center gap-2 border-b border-line bg-paper px-4 py-2.5">
        <span className="size-2.5 shrink-0 rounded-full bg-[#d4d4d8]" />
        <span className="size-2.5 shrink-0 rounded-full bg-[#d4d4d8]" />
        <span className="size-2.5 shrink-0 rounded-full bg-[#d4d4d8]" />
        <span className="ml-2 min-w-0 truncate font-mono text-xs text-muted">~/kenneth — zsh</span>
      </div>
      <div className="min-h-[13.5rem] space-y-1 p-4 font-mono leading-relaxed">
        {(reduce && hydrated ? ALL_LINES : lines).map((l, i) =>
          l.kind === "cmd" ? (
            <p key={i} className="break-words">
              <span className="font-bold text-slate">➜</span> <span className="text-muted">~</span> {l.text}
            </p>
          ) : (
            <p key={i} className="break-words text-ink/65">
              {l.text}
            </p>
          ),
        )}
        <p className="break-words">
          <span className="font-bold text-slate">➜</span> <span className="text-muted">~</span> {typing}
          <span className="ml-0.5 inline-block h-4 w-2 translate-y-0.5 animate-[blink_1s_steps(1)_infinite] bg-ink/70" />
        </p>
      </div>
    </div>
  );
}

/* ---------- Text scramble on hover ---------- */

const GLYPHS = "!<>-_\\/[]{}=+*^?#01";

export function Scramble({ text, className = "" }: { text: string; className?: string }) {
  const [out, setOut] = useState(text);
  const frame = useRef(0);
  function run() {
    let i = 0;
    cancelAnimationFrame(frame.current);
    const step = () => {
      i += 0.5;
      setOut(
        text
          .split("")
          .map((c, idx) => (idx < i || c === " " ? c : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]))
          .join(""),
      );
      if (i < text.length) frame.current = requestAnimationFrame(step);
    };
    step();
  }
  return (
    <span className={className} onPointerEnter={run} aria-label={text}>
      <span aria-hidden="true">{out}</span>
    </span>
  );
}

/* ---------- Copy email button ---------- */

export function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(email);
          setCopied(true);
          setTimeout(() => setCopied(false), 1800);
        } catch {
          window.location.href = `mailto:${email}`;
        }
      }}
      className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line bg-white px-5 py-2.5 text-sm font-medium text-ink shadow-soft transition-colors hover:border-[#d4d4d8] hover:bg-paper"
    >
      {copied ? "✓ copied!" : "copy email"}
    </button>
  );
}
