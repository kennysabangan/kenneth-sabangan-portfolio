"use client";

import dynamic from "next/dynamic";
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

/* ---------- 3D scene, client only ---------- */

const HeroSceneLazy = dynamic(() => import("./three/HeroScene"), {
  ssr: false,
  loading: () => <SceneFallback />,
});

function SceneFallback() {
  return (
    <div className="grid h-full w-full place-items-center">
      <div className="size-48 animate-pulse rounded-full bg-[radial-gradient(circle_at_30%_30%,#7c5cff,#2b4cff_60%,transparent_70%)] blur-sm" />
    </div>
  );
}

export function HeroScene({ compact = false }: { compact?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "200px", once: true });
  return (
    <div ref={ref} className="h-full w-full">
      {inView ? <HeroSceneLazy compact={compact} /> : <SceneFallback />}
    </div>
  );
}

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
        className="pointer-events-none fixed top-0 left-0 z-[99] rounded-full border-2 border-ink mix-blend-difference"
        style={{ x: sx, y: sy, translateX: "-50%", translateY: "-50%" }}
        animate={{
          width: hover ? 64 : 34,
          height: hover ? 64 : 34,
          backgroundColor: hover ? "rgba(200,255,46,1)" : "rgba(200,255,46,0)",
          borderColor: hover ? "rgba(200,255,46,1)" : "rgba(10,10,10,1)",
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
      className="fixed inset-x-0 top-0 z-[60] h-1 origin-left bg-[linear-gradient(90deg,#2b4cff,#7c5cff,#ff4fa3,#ff7a1a,#c8ff2e)]"
      style={{ scaleX }}
    />
  );
}

/* ---------- Typing terminal ---------- */

const TERMINAL: { cmd: string; out: string[] }[] = [
  { cmd: "whoami", out: ["kenneth-sabangan // full-stack & ai developer"] },
  { cmd: "cat stack.txt", out: ["next.js  typescript  supabase  claude  openai  mcp  stripe"] },
  { cmd: "git log --oneline | wc -l", out: ["150+ public repos, shipping since 2020"] },
  { cmd: "./hire --now", out: ["✓ available for new projects"] },
];

const ALL_LINES = TERMINAL.flatMap((t) => [
  { text: t.cmd, kind: "cmd" as const },
  ...t.out.map((o) => ({ text: o, kind: "out" as const })),
]);

export function Terminal() {
  const reduce = useReducedMotion();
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
    <div className="overflow-hidden rounded-2xl border-2 border-ink bg-ink text-[13px] text-white shadow-[6px_6px_0_0_#c8ff2e] sm:text-sm">
      <div className="flex items-center gap-2 border-b border-white/10 px-4 py-2.5">
        <span className="size-3 rounded-full bg-[#ff5f57]" />
        <span className="size-3 rounded-full bg-[#febc2e]" />
        <span className="size-3 rounded-full bg-[#28c840]" />
        <span className="ml-2 truncate font-mono text-xs text-white/50">~/kenneth — zsh</span>
      </div>
      <div className="min-h-[13.5rem] space-y-1 p-4 font-mono leading-relaxed">
        {(reduce ? ALL_LINES : lines).map((l, i) =>
          l.kind === "cmd" ? (
            <p key={i} className="break-words">
              <span className="text-lime">➜</span> <span className="text-[#7cc7ff]">~</span> {l.text}
            </p>
          ) : (
            <p key={i} className="break-words text-white/70">
              {l.text}
            </p>
          ),
        )}
        <p className="break-words">
          <span className="text-lime">➜</span> <span className="text-[#7cc7ff]">~</span> {typing}
          <span className="ml-0.5 inline-block h-4 w-2 translate-y-0.5 animate-[blink_1s_steps(1)_infinite] bg-lime" />
        </p>
      </div>
    </div>
  );
}

/* ---------- Rotating 3D tech globe (CSS 3D) ---------- */

export function StackGlobe({ items }: { items: readonly string[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [radius, setRadius] = useState(150);
  const rot = useRef({ x: -0.2, y: 0, vx: 0.0025, vy: 0.006 });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setRadius(Math.min(e.contentRect.width, 460) / 2.6));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const nodes = Array.from(el.querySelectorAll<HTMLElement>("[data-tag]"));
    const n = nodes.length;
    const pts = nodes.map((_, i) => {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / n);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      return [Math.cos(theta) * Math.sin(phi), Math.sin(theta) * Math.sin(phi), Math.cos(phi)];
    });
    let raf = 0;
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      rot.current.vy = ((e.clientX - r.left) / r.width - 0.5) * 0.03;
      rot.current.vx = -((e.clientY - r.top) / r.height - 0.5) * 0.03;
    };
    el.addEventListener("pointermove", onMove);
    const tick = () => {
      const s = rot.current;
      if (!reduce) {
        s.x += s.vx;
        s.y += s.vy;
      }
      const cx = Math.cos(s.x),
        sx = Math.sin(s.x),
        cy = Math.cos(s.y),
        sy = Math.sin(s.y);
      nodes.forEach((node, i) => {
        const [x0, y0, z0] = pts[i];
        const x1 = x0 * cy + z0 * sy;
        const z1 = -x0 * sy + z0 * cy;
        const y2 = y0 * cx - z1 * sx;
        const z2 = y0 * sx + z1 * cx;
        const scale = (z2 + 2) / 3;
        node.style.transform = `translate(-50%, -50%) translate3d(${x1 * radius}px, ${y2 * radius}px, 0) scale(${scale})`;
        node.style.opacity = String(0.25 + ((z2 + 1) / 2) * 0.75);
        node.style.zIndex = String(Math.round(z2 * 100) + 100);
      });
      raf = requestAnimationFrame(tick);
    };
    tick();
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener("pointermove", onMove);
    };
  }, [radius, reduce, items]);

  const palette = ["bg-blue text-white", "bg-lime text-ink", "bg-pink text-white", "bg-orange text-ink", "bg-violet text-white", "bg-ink text-white"];
  return (
    <div ref={ref} className="relative mx-auto aspect-square w-full max-w-[460px] select-none" data-cursor>
      <div className="absolute inset-[12%] rounded-full border-2 border-dashed border-ink/15" />
      <div className="absolute inset-[30%] rounded-full bg-[radial-gradient(circle,#c8ff2e_0%,transparent_70%)] opacity-60 blur-2xl" />
      {items.map((t, i) => (
        <span
          key={t}
          data-tag
          className={`absolute top-1/2 left-1/2 rounded-full border-2 border-ink px-3 py-1 font-mono text-xs font-bold whitespace-nowrap will-change-transform sm:text-sm ${palette[i % palette.length]}`}
        >
          {t}
        </span>
      ))}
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
      className="inline-flex min-h-11 items-center gap-2 rounded-full border-2 border-ink bg-white px-5 py-2.5 font-mono text-sm font-bold text-ink shadow-[4px_4px_0_0_#0a0a0a] transition-transform hover:-translate-y-0.5 active:translate-y-0 active:shadow-none"
    >
      {copied ? "✓ copied!" : "copy email"}
    </button>
  );
}
