"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import {
  ArrowRight,
  Clock3,
  Columns2,
  Github,
  Layers,
  Sparkles,
  Target,
  Wand2,
  Zap,
} from "lucide-react";

import { CustomCursor } from "@/components/CustomCursor";
import { ScrollProgress } from "@/components/ScrollProgress";
import { LoadingScreen } from "@/components/LoadingScreen";
import { HistoryPanel } from "@/components/HistoryPanel";
import { ModeSelector } from "@/components/ModeSelector";
import { PromptInput } from "@/components/PromptInput";
import { PromptOutput } from "@/components/PromptOutput";
import { usePromptStore } from "@/lib/store";
import type {
  PromptMode,
  PromptStyle,
  StreamEvent,
  TransformResponse,
  VariantKey,
} from "@/lib/types";

const WELCOME_KEY = "promptforge:welcome-complete";

const FEATURES = [
  {
    icon: Wand2,
    title: "Instant Transform",
    desc: "Paste rough ideas and receive structured, production‑ready AI prompts in seconds.",
  },
  {
    icon: Layers,
    title: "Variant Comparison",
    desc: "Generate Simple, Advanced, and Max Pro variants to compare and iterate side‑by‑side.",
  },
  {
    icon: Target,
    title: "Quality Scoring",
    desc: "Animated score breakdown for clarity, specificity, constraints, and structure.",
  },
  {
    icon: Zap,
    title: "Streaming Pipeline",
    desc: "Watch your prompt transform in real‑time through sanitize, classify, compose stages.",
  },
  {
    icon: Clock3,
    title: "History & Recall",
    desc: "Full session history with instant restore, so you never lose a great prompt.",
  },
  {
    icon: Columns2,
    title: "Split‑Pane View",
    desc: "Before/after comparison with side‑by‑side diff to see exactly what changed.",
  },
];

export default function Home() {
  const {
    compareView,
    error,
    historyOpen,
    inputText,
    isStreaming,
    mode,
    result,
    selectedVariant,
    showExplain,
    streamPrompt,
    style,
    clearError,
    hydrateHistory,
    setCompareView,
    setError,
    setHistoryOpen,
    setInputText,
    setIsStreaming,
    setMode,
    setResult,
    setSelectedVariant,
    setShowExplain,
    setStreamPrompt,
    setStyle,
  } = usePromptStore();

  const [activeStage, setActiveStage] = useState<string>("idle");
  const [isHydrated, setIsHydrated] = useState(false);
  const [showLoading, setShowLoading] = useState(true);
  const [navScrolled, setNavScrolled] = useState(false);
  const heroRef = useRef<HTMLDivElement>(null);
  const studioRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    hydrateHistory();
  }, [hydrateHistory]);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  // Check if user has seen loading screen
  useEffect(() => {
    if (typeof window === "undefined") return;
    const seen = window.localStorage.getItem(WELCOME_KEY) === "1";
    if (seen) setShowLoading(false);
  }, []);

  // Nav scroll detection
  useEffect(() => {
    const onScroll = () => {
      setNavScrolled(window.scrollY > 100);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Hero text word-by-word reveal with IntersectionObserver
  useEffect(() => {
    if (!heroRef.current) return;
    const words = heroRef.current.querySelectorAll(".word");
    if (!words.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            words.forEach((word, i) => {
              setTimeout(() => {
                (word as HTMLElement).style.transform = "translateY(0)";
                (word as HTMLElement).style.opacity = "1";
              }, i * 80);
            });
            observer.disconnect();
          }
        });
      },
      { threshold: 0.3 },
    );
    observer.observe(heroRef.current);

    return () => observer.disconnect();
  }, [isHydrated, showLoading]);

  const handleLoadingComplete = useCallback(() => {
    if (typeof window !== "undefined") {
      window.localStorage.setItem(WELCOME_KEY, "1");
    }
    setShowLoading(false);
  }, []);

  const scrollToStudio = useCallback(() => {
    studioRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  const selectedPrompt = (() => {
    if (!result) return "";
    const variant = result.variants[selectedVariant] ?? result.prompt;
    return variant || result.prompt;
  })();

  const onTransform = useCallback(async () => {
    if (isStreaming || inputText.trim().length < 4) return;

    clearError();
    setIsStreaming(true);
    setActiveStage("starting");
    setStreamPrompt("");
    setResult(null);

    try {
      const response = await fetch("/api/transform", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: inputText, mode, style }),
      });

      if (!response.ok) {
        const payload = (await response.json().catch(() => null)) as {
          error?: { message?: string };
        } | null;
        throw new Error(payload?.error?.message ?? "Transform failed.");
      }

      if (!response.body) {
        throw new Error("No stream received from server.");
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";

      while (true) {
        const { done, value } = await reader.read();
        buffer += decoder.decode(value, { stream: !done });

        const lines = buffer.split("\n");
        buffer = lines.pop() ?? "";

        for (const line of lines) {
          if (!line.trim()) continue;

          const event = JSON.parse(line) as StreamEvent;

          if (event.event === "stage") {
            setActiveStage(event.stage);
            continue;
          }

          if (event.event === "result") {
            const payload = event.data as TransformResponse;
            setResult(payload, inputText);
            setSelectedVariant("balanced");
            setActiveStage("done");
            continue;
          }

          if (event.event === "error") {
            throw new Error(event.message);
          }
        }

        if (done) break;
      }
    } catch (requestError) {
      const message =
        requestError instanceof Error ? requestError.message : "Unknown error.";
      setError(message);
      setActiveStage("error");
    } finally {
      setIsStreaming(false);
    }
  }, [
    clearError,
    inputText,
    isStreaming,
    mode,
    setError,
    setIsStreaming,
    setResult,
    setSelectedVariant,
    setStreamPrompt,
    style,
  ]);

  const onModeChange = useCallback(
    (nextMode: PromptMode) => setMode(nextMode),
    [setMode],
  );

  const onStyleChange = useCallback(
    (nextStyle: PromptStyle) => setStyle(nextStyle),
    [setStyle],
  );

  const onVariantChange = useCallback(
    (key: VariantKey) => setSelectedVariant(key),
    [setSelectedVariant],
  );

  if (!isHydrated) return null;

  // Split hero text into words for animation
  const heroWords = "Craft prompts like\na studio, not\na script.".split(/(\s+)/);

  return (
    <>
      {/* ── Custom cursor ── */}
      <CustomCursor />

      {/* ── Scroll progress bar ── */}
      <ScrollProgress />

      {/* ── Loading screen ── */}
      <AnimatePresence>
        {showLoading ? (
          <LoadingScreen onComplete={handleLoadingComplete} />
        ) : null}
      </AnimatePresence>

      {/* ── Main app ── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: showLoading ? 0 : 1 }}
        transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
      >
        {/* ═══════ NAVIGATION ═══════ */}
        <header
          className={`nav-glass fixed inset-x-0 top-0 z-40 ${navScrolled ? "scrolled" : ""}`}
          style={{ paddingTop: "env(safe-area-inset-top)" }}
        >
          <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-4 sm:h-18 sm:px-6 lg:h-20 lg:px-8">
            {/* Logo */}
            <button
              type="button"
              className="magnetic group inline-flex items-center gap-2.5"
              id="nav-logo"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent/10 ring-1 ring-accent/20 transition-all duration-300 group-hover:bg-accent/20 group-hover:ring-accent/40">
                <Sparkles className="h-4 w-4 text-accent" />
              </span>
              <span className="text-lg font-bold tracking-tight text-text">
                Prompt<span className="text-accent">Forge</span>
              </span>
            </button>

            {/* Nav actions */}
            <div className="flex items-center gap-2 sm:gap-3">
              <button
                type="button"
                onClick={() => setCompareView(!compareView)}
                id="nav-compare"
                className={`btn-ghost btn-liquid magnetic inline-flex h-10 items-center gap-2 rounded-xl px-4 text-xs font-medium uppercase tracking-widest transition duration-200 ${
                  compareView
                    ? "!border-accent/40 !bg-accent/10 !text-accent"
                    : ""
                }`}
              >
                <Columns2 className="h-4 w-4" />
                <span className="hidden sm:inline">Compare</span>
              </button>

              <ModeSelector mode={mode} onChange={onModeChange} />

              <Link
                href="/admin"
                id="nav-admin"
                className="btn-ghost btn-liquid magnetic inline-flex h-10 items-center rounded-xl px-4 text-xs font-medium uppercase tracking-widest transition duration-200"
              >
                Admin
              </Link>

              <button
                type="button"
                onClick={() => setHistoryOpen(!historyOpen)}
                aria-label="Open history"
                id="nav-history"
                className="btn-ghost btn-liquid magnetic inline-flex h-10 w-10 items-center justify-center rounded-xl transition duration-200"
              >
                <Clock3 className="h-4 w-4" />
              </button>
            </div>
          </div>
        </header>

        {/* ═══════ HERO SECTION ═══════ */}
        <main
          className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8"
          style={{ paddingBottom: "calc(4rem + env(safe-area-inset-bottom))" }}
        >
          <div className="pt-32 sm:pt-36 lg:pt-44">
            {/* Hero headline — word by word reveal */}
            <div className="mb-6 max-w-4xl" ref={heroRef}>
              {/* Tagline pill */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8, duration: 0.6 }}
                className="mb-8"
              >
                <span className="hero-tagline">
                  <span className="dot" />
                  Cinematic Prompt Studio
                </span>
              </motion.div>

              <h1 className="text-hero leading-[0.95]">
                {heroWords.map((word, i) =>
                  word === "\n" ? (
                    <br key={`br-${i}`} />
                  ) : word.trim() === "" ? (
                    <span key={`space-${i}`}> </span>
                  ) : (
                    <span key={`word-${i}`} className="inline-block overflow-hidden">
                      <span
                        className="word inline-block"
                        style={{
                          transform: "translateY(100%)",
                          opacity: 0,
                          transition: `transform 0.7s cubic-bezier(0.25, 0.46, 0.45, 0.94), opacity 0.7s cubic-bezier(0.25, 0.46, 0.45, 0.94)`,
                        }}
                      >
                        {word}
                      </span>
                    </span>
                  ),
                )}
              </h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.2, duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
                className="mt-8 max-w-2xl text-subheading text-text-secondary"
              >
                PromptForge is a cinematic prompt workspace for creators who want
                clarity, speed, and output that feels intentional.
              </motion.p>

              {/* CTA Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.5, duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
                className="mt-10 flex flex-wrap items-center gap-4"
              >
                <button
                  type="button"
                  onClick={scrollToStudio}
                  className="btn-liquid btn-primary magnetic group inline-flex h-14 items-center gap-3 rounded-xl px-8 text-sm font-semibold tracking-wide"
                  id="hero-cta-launch"
                >
                  Launch PromptForge
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </button>
                <a
                  href="https://github.com/Hamzzzaaa0011/prompt-forge"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-ghost btn-liquid magnetic inline-flex h-14 items-center gap-3 rounded-xl px-8 text-sm font-medium tracking-wide"
                  id="hero-cta-github"
                >
                  <Github className="h-4 w-4" />
                  View on GitHub
                </a>
              </motion.div>
            </div>

            {/* ═══════ FEATURES GRID ═══════ */}
            <motion.section
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.8, duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="mb-24 mt-20"
              id="features"
            >
              <div className="mb-10 max-w-xl">
                <h2 className="text-heading text-text">Why PromptForge exists</h2>
                <p className="mt-4 text-body text-text-secondary">
                  Prompt engineering should feel structured, elegant, and fast — not like pasting into a chatbox.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {FEATURES.map((feature, i) => {
                  const Icon = feature.icon;
                  return (
                    <motion.div
                      key={feature.title}
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "-50px" }}
                      transition={{
                        delay: i * 0.08,
                        duration: 0.5,
                        ease: [0.25, 0.46, 0.45, 0.94],
                      }}
                      className="card-3d group relative overflow-hidden p-6"
                    >
                      <div className="card-shine" />
                      <div className="relative z-10">
                        <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-accent/10 ring-1 ring-accent/20 transition-all duration-300 group-hover:bg-accent/15 group-hover:ring-accent/30">
                          <Icon className="h-4.5 w-4.5 text-accent" />
                        </div>
                        <h3 className="text-sm font-semibold tracking-tight text-text">
                          {feature.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                          {feature.desc}
                        </p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </motion.section>

            {/* ═══════ PROMPT STUDIO ═══════ */}
            <div ref={studioRef} className="scroll-mt-24">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="mb-10 max-w-xl"
              >
                <div className="hero-tagline mb-4">
                  <span className="dot" />
                  Prompt Studio
                </div>
                <h2 className="text-heading text-text">Forge your prompt</h2>
                <p className="mt-3 text-body text-text-secondary">
                  Paste any text below and transform it into a structured, high‑quality AI prompt.
                </p>
              </motion.div>

              {/* ═══════ WORKSPACE GRID ═══════ */}
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-10 lg:gap-8">
                {/* Input card */}
                <motion.section
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.8,
                    ease: [0.25, 0.46, 0.45, 0.94],
                  }}
                  className="lg:col-span-4"
                >
                  <PromptInput
                    value={inputText}
                    style={style}
                    onChange={setInputText}
                    onStyleChange={onStyleChange}
                    onTransform={onTransform}
                    isStreaming={isStreaming}
                    activeStage={activeStage}
                  />
                </motion.section>

                {/* Output card */}
                <motion.section
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.8,
                    delay: 0.1,
                    ease: [0.25, 0.46, 0.45, 0.94],
                  }}
                  className="lg:col-span-6"
                >
                  <PromptOutput
                    inputText={inputText}
                    result={result}
                    selectedPrompt={selectedPrompt}
                    selectedVariant={selectedVariant}
                    compareView={compareView}
                    streamPrompt={streamPrompt}
                    isStreaming={isStreaming}
                    error={error}
                    showExplain={showExplain}
                    onVariantChange={onVariantChange}
                    onToggleExplain={() => setShowExplain(!showExplain)}
                  />
                </motion.section>
              </div>
            </div>

            {/* ═══════ FOOTER ═══════ */}
            <motion.footer
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="mt-32 border-t border-border pb-12 pt-10"
            >
              <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
                <div className="inline-flex items-center gap-2.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent/10">
                    <Sparkles className="h-3.5 w-3.5 text-accent" />
                  </span>
                  <span className="text-sm font-semibold text-text">
                    Prompt<span className="text-accent">Forge</span>
                  </span>
                </div>

                <p className="text-xs text-text-secondary">
                  Crafting prompts with the precision of product design.
                </p>

                <div className="flex items-center gap-4">
                  <a
                    href="https://github.com/Hamzzzaaa0011/prompt-forge"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-text-secondary transition-colors duration-200 hover:text-text"
                    aria-label="GitHub"
                  >
                    <Github className="h-4 w-4" />
                  </a>
                </div>
              </div>

              <p className="mt-8 text-center text-[11px] text-text-muted">
                Built by Hamza Malik × Team Skyle · A Skyle Project
              </p>
            </motion.footer>
          </div>
        </main>

        <HistoryPanel />
      </motion.div>
    </>
  );
}
