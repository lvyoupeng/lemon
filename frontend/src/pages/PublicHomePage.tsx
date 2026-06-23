// Motion structure adapted from Open Design Dreamcore Landing (CC-BY-4.0); visual content and palette are Lemon-specific.
import { ArrowRight, Clapperboard, Film, Layers3, LogIn, MonitorPlay, Sparkles } from "lucide-react";
import { useEffect, useMemo, useRef, useState, type RefObject } from "react";
import { useTranslation } from "react-i18next";
import { Link } from "wouter";
import { BRAND } from "@/branding";

const loginReturnToProjects = "/login?from=/app/projects";

function clamp(value: number, min = 0, max = 1): number {
  return Math.min(max, Math.max(min, value));
}

function lerp(start: number, end: number, progress: number): number {
  return start + (end - start) * progress;
}

function easeInOut(progress: number): number {
  return progress < 0.5 ? 2 * progress * progress : -1 + (4 - 2 * progress) * progress;
}

function useReducedMotion(): boolean {
  const [reducedMotion, setReducedMotion] = useState(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") return false;
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  });

  useEffect(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") return;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const handleChange = () => setReducedMotion(media.matches);
    media.addEventListener("change", handleChange);
    return () => media.removeEventListener("change", handleChange);
  }, []);

  return reducedMotion;
}

function useViewportWidth(): number {
  const [width, setWidth] = useState(() => (typeof window === "undefined" ? 1280 : window.innerWidth));

  useEffect(() => {
    const sync = () => setWidth(window.innerWidth);
    sync();
    window.addEventListener("resize", sync);
    return () => window.removeEventListener("resize", sync);
  }, []);

  return width;
}

function useScrollProgress(stageRef: RefObject<HTMLElement | null>, disabled: boolean): number {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (disabled) return;

    let frame = 0;
    const sync = () => {
      frame = 0;
      const stage = stageRef.current;
      if (!stage) return;
      const max = Math.max(stage.offsetHeight - window.innerHeight, 1);
      const next = clamp((window.scrollY - stage.offsetTop) / max);
      setProgress(next);
    };
    const requestSync = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(sync);
    };

    sync();
    window.addEventListener("scroll", requestSync, { passive: true });
    window.addEventListener("resize", requestSync);
    return () => {
      window.removeEventListener("scroll", requestSync);
      window.removeEventListener("resize", requestSync);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [disabled, stageRef]);

  return disabled ? 0 : progress;
}

function useMouseParallax(disabled: boolean): { x: number; y: number } {
  const [mouse, setMouse] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (disabled) return;

    let frame = 0;
    let target = { x: 0, y: 0 };
    let current = { x: 0, y: 0 };

    const tick = () => {
      current = {
        x: lerp(current.x, target.x, 0.07),
        y: lerp(current.y, target.y, 0.07),
      };
      setMouse(current);
      frame = window.requestAnimationFrame(tick);
    };

    const handleMove = (event: MouseEvent) => {
      target = {
        x: (event.clientX / window.innerWidth - 0.5) * 2,
        y: (event.clientY / window.innerHeight - 0.5) * 2,
      };
    };

    window.addEventListener("mousemove", handleMove);
    frame = window.requestAnimationFrame(tick);
    return () => {
      window.removeEventListener("mousemove", handleMove);
      window.cancelAnimationFrame(frame);
    };
  }, [disabled]);

  return disabled ? { x: 0, y: 0 } : mouse;
}

type ProductModule = {
  key: string;
  title: string;
  desc: string;
  color: string;
};

function ArcModuleCard({
  index,
  module,
  progress,
  isMobile,
}: {
  index: number;
  module: ProductModule;
  progress: number;
  isMobile: boolean;
}) {
  const cardSpacingDeg = isMobile ? 13 : 9;
  const centerIndex = 4;
  const arcRadius = isMobile ? 660 : 1040;
  const cardWidth = isMobile ? 158 : 218;
  const cardHeight = isMobile ? 174 : 230;
  const rotationOffset = lerp(0, 74, clamp((progress - 0.7) / 0.3));
  const baseDeg = (index - centerIndex) * cardSpacingDeg;
  const deg = baseDeg - rotationOffset + centerIndex * cardSpacingDeg;
  const rad = (deg * Math.PI) / 180;
  const x = Math.sin(rad) * arcRadius;
  const y = arcRadius - Math.cos(rad) * arcRadius;
  const bottomAnchor = isMobile ? 122 : 180;

  return (
    <article
      className="absolute grid content-between rounded-[22px] border border-[#16210c]/20 p-4 shadow-[0_22px_52px_-28px_rgba(21,23,11,0.5)] md:rounded-[26px] md:p-5"
      style={{
        width: cardWidth,
        height: cardHeight,
        left: `calc(50% + ${x}px - ${cardWidth / 2}px)`,
        bottom: -y + bottomAnchor,
        transform: `rotate(${deg}deg)`,
        transformOrigin: `${cardWidth / 2}px ${arcRadius}px`,
        background: module.color,
      }}
    >
      <span className="grid h-7 w-7 place-items-center rounded-full border border-[#263016]/25 font-mono text-[10px] text-[#263016]/70">
        {String(index + 1).padStart(2, "0")}
      </span>
      <div>
        <h3 className="text-[22px] font-black leading-none tracking-[-0.06em] text-[#202311] md:text-[30px]">
          {module.title}
        </h3>
        <p className="mt-3 text-[12px] leading-5 text-[#263016]/68 md:text-[15px] md:leading-6">{module.desc}</p>
      </div>
    </article>
  );
}

export function PublicHomePage() {
  const { t } = useTranslation("marketing");
  const stageRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  const viewportWidth = useViewportWidth();
  const isMobile = viewportWidth < 768;
  const scrollProgress = useScrollProgress(stageRef, reducedMotion);
  const mouse = useMouseParallax(reducedMotion || isMobile);
  const [curtainsOpen, setCurtainsOpen] = useState(reducedMotion);
  const [uiVisible, setUiVisible] = useState(reducedMotion);
  const [entranceDone, setEntranceDone] = useState(reducedMotion);

  useEffect(() => {
    if (reducedMotion) return;
    const openTimer = window.setTimeout(() => setCurtainsOpen(true), 100);
    const uiTimer = window.setTimeout(() => setUiVisible(true), 560);
    const doneTimer = window.setTimeout(() => setEntranceDone(true), 2100);
    return () => {
      window.clearTimeout(openTimer);
      window.clearTimeout(uiTimer);
      window.clearTimeout(doneTimer);
    };
  }, [reducedMotion]);

  const pipeline = useMemo(
    () => [
      { key: "story", icon: Layers3, label: t("public_home.pipeline.story") },
      { key: "script", icon: Clapperboard, label: t("public_home.pipeline.script") },
      { key: "storyboard", icon: Film, label: t("public_home.pipeline.storyboard") },
      { key: "video", icon: Sparkles, label: t("public_home.pipeline.video") },
    ],
    [t],
  );

  const productModules: ProductModule[] = useMemo(
    () => [
      { key: "story", title: t("public_home.modules.story.title"), desc: t("public_home.modules.story.desc"), color: "#f2f7cb" },
      { key: "script", title: t("public_home.modules.script.title"), desc: t("public_home.modules.script.desc"), color: "#dff4bd" },
      { key: "storyboard", title: t("public_home.modules.storyboard.title"), desc: t("public_home.modules.storyboard.desc"), color: "#d9f0ef" },
      { key: "character", title: t("public_home.modules.character.title"), desc: t("public_home.modules.character.desc"), color: "#e6e2ff" },
      { key: "scene", title: t("public_home.modules.scene.title"), desc: t("public_home.modules.scene.desc"), color: "#f5e6bd" },
      { key: "prop", title: t("public_home.modules.prop.title"), desc: t("public_home.modules.prop.desc"), color: "#e4f6cf" },
      { key: "video", title: t("public_home.modules.video.title"), desc: t("public_home.modules.video.desc"), color: "#d7f3c0" },
      { key: "review", title: t("public_home.modules.review.title"), desc: t("public_home.modules.review.desc"), color: "#f0e7cc" },
      { key: "export", title: t("public_home.modules.export.title"), desc: t("public_home.modules.export.desc"), color: "#d8ead4" },
    ],
    [t],
  );

  const eased = easeInOut(scrollProgress);
  const sceneOneOpacity = reducedMotion ? 1 : clamp(1 - scrollProgress / 0.24);
  const sceneTwoOpacity = reducedMotion ? 1 : clamp((scrollProgress - 0.62) / 0.18);
  const consoleOpacity = reducedMotion ? 1 : scrollProgress < 0.68 ? 1 : clamp(1 - (scrollProgress - 0.68) / 0.18);
  const consoleScale = reducedMotion ? 1 : lerp(1, 1.34, eased);
  const consoleTranslateY = reducedMotion ? 0 : lerp(0, -18, eased);
  const leftPanelX = curtainsOpen ? -62 - lerp(0, 76, eased) : 0;
  const rightPanelX = curtainsOpen ? 62 + lerp(0, 76, eased) : 0;
  const parallaxX = mouse.x * 10;
  const parallaxY = mouse.y * 7;

  return (
    <main
      data-testid="public-home-page"
      data-motion="dreamcore-inspired"
      className="min-h-screen overflow-x-clip bg-[#f8f6ea] text-[#14150c]"
      style={{ colorScheme: "light" }}
    >
      <section ref={stageRef} data-testid="public-home-scroll-stage" className="relative h-[480vh]">
        <div
          data-testid="public-home-sticky-viewport"
          className="sticky top-0 h-screen overflow-hidden bg-[#f8f6ea]"
        >
          <div
            aria-hidden
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(circle at 50% 26%, rgba(217,255,69,0.48), transparent 34%), radial-gradient(circle at 12% 78%, rgba(24,44,20,0.16), transparent 28%), linear-gradient(180deg, #fbfaef 0%, #eef5d3 58%, #dfeabf 100%)",
              transform: `translate3d(${parallaxX * -0.35}px, ${parallaxY * -0.3}px, 0) scale(${lerp(1, 1.1, eased)})`,
            }}
          />
          <div
            aria-hidden
            className="absolute inset-0 opacity-55 mix-blend-multiply"
            style={{
              backgroundImage:
                "linear-gradient(rgba(21, 23, 11, 0.055) 1px, transparent 1px), linear-gradient(90deg, rgba(21, 23, 11, 0.045) 1px, transparent 1px)",
              backgroundSize: "44px 44px",
              transform: `translate3d(${parallaxX * -0.9}px, ${parallaxY * -0.55}px, 0)`,
            }}
          />

          <header className="absolute left-0 right-0 top-0 z-50 mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-5 sm:px-8 lg:px-10">
            <Link href="/" className="inline-flex items-center gap-2 rounded-md focus-ring">
              <img src={BRAND.logoSrc} alt="" className="h-8 w-8" />
              <span className="text-[18px] font-black tracking-[-0.03em]">{BRAND.name}</span>
            </Link>

            <nav
              aria-label="Lemon public navigation"
              className="hidden items-center gap-6 text-[13px] font-semibold md:flex"
            >
              <a href="#product" className="rounded px-1 py-1 text-[#3d4425] transition hover:text-[#14150c] focus-ring">
                {t("public_home.nav.product")}
              </a>
              <a href="#workflow" className="rounded px-1 py-1 text-[#3d4425] transition hover:text-[#14150c] focus-ring">
                {t("public_home.nav.workflow")}
              </a>
              <a href="#showcase" className="rounded px-1 py-1 text-[#3d4425] transition hover:text-[#14150c] focus-ring">
                {t("public_home.nav.showcase")}
              </a>
              <a href="#pricing" className="rounded px-1 py-1 text-[#3d4425] transition hover:text-[#14150c] focus-ring">
                {t("public_home.nav.pricing")}
              </a>
            </nav>

            <div className="flex items-center gap-2">
              <Link
                href="/login"
                className="hidden rounded-full px-4 py-2 text-[13px] font-semibold text-[#34351f] transition hover:bg-white/55 focus-ring sm:inline-flex"
              >
                {t("public_home.nav.login")}
              </Link>
              <Link
                href={loginReturnToProjects}
                className="inline-flex items-center gap-2 rounded-full bg-[#15170b] px-4 py-2 text-[13px] font-bold text-[#f8f6ea] shadow-[0_14px_28px_-18px_#15170b] transition hover:-translate-y-0.5 hover:bg-[#24300e] focus-ring"
              >
                {t("public_home.nav.start")}
                <ArrowRight aria-hidden className="h-4 w-4" />
              </Link>
            </div>
          </header>

          <section
            id="product"
            className="absolute inset-0 z-20 mx-auto grid max-w-7xl items-center gap-8 px-5 pt-20 sm:px-8 lg:grid-cols-[0.88fr_1.12fr] lg:px-10"
            style={{
              opacity: sceneOneOpacity,
              transform: `translateY(${lerp(20, -40, clamp(scrollProgress / 0.32))}px)`,
              pointerEvents: sceneOneOpacity > 0.2 ? "auto" : "none",
            }}
          >
            <div
              className="relative z-20 max-w-3xl"
              style={{
                opacity: uiVisible ? 1 : 0,
                transform: `translateY(${uiVisible ? 0 : 24}px)`,
                transition: reducedMotion ? "none" : "opacity 900ms ease, transform 900ms ease",
              }}
            >
              <p className="mb-5 inline-flex rounded-full border border-[#d4d0b8] bg-white/65 px-3 py-1 text-[12px] font-bold uppercase tracking-[0.14em] text-[#5a6123] shadow-sm">
                {t("public_home.eyebrow")}
              </p>
              <h1 className="max-w-[12ch] text-[clamp(3rem,7vw,6.8rem)] font-black leading-[0.88] tracking-[-0.075em] text-[#101207]">
                {t("public_home.title")}
              </h1>
              <p className="mt-7 max-w-2xl text-[18px] leading-8 text-[#4a4c35] sm:text-[20px]">
                {t("public_home.subtitle")}
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link
                  href={loginReturnToProjects}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#d9ff45] px-6 py-3 text-[15px] font-black text-[#111307] shadow-[0_16px_32px_-20px_#111307] transition hover:-translate-y-0.5 hover:bg-[#cfff2f] focus-ring"
                >
                  {t("public_home.primary_cta")}
                  <ArrowRight aria-hidden className="h-4 w-4" />
                </Link>
                <Link
                  href="/app/projects"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[#cfcbb4] bg-white/70 px-6 py-3 text-[15px] font-bold text-[#202211] transition hover:-translate-y-0.5 hover:bg-white focus-ring"
                >
                  <LogIn aria-hidden className="h-4 w-4" />
                  {t("public_home.secondary_cta")}
                </Link>
              </div>

              <div className="mt-10 grid gap-3 text-[13px] text-[#5d6044] sm:grid-cols-2">
                <div className="rounded-xl border border-[#ded9c0] bg-white/55 p-4">{t("public_home.trust.models")}</div>
                <div className="rounded-xl border border-[#ded9c0] bg-white/55 p-4">{t("public_home.trust.export")}</div>
              </div>
            </div>

            <div className="relative z-10 min-h-[520px]" aria-label={t("public_home.proof_label")}>
              <div
                aria-hidden
                className="absolute left-1/2 top-1/2 h-[30rem] w-[30rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#d9ff45]/35 blur-3xl"
                style={{ transform: `translate(-50%, -50%) scale(${lerp(1, 1.32, eased)})` }}
              />
              <div
                className="absolute left-1/2 top-1/2 w-[min(92vw,720px)] -translate-x-1/2 -translate-y-1/2"
                style={{
                  opacity: consoleOpacity,
                  transform: `translate(calc(-50% + ${parallaxX}px), calc(-50% + ${consoleTranslateY + parallaxY}px)) scale(${consoleScale})`,
                }}
              >
                <div className="relative overflow-hidden rounded-[2rem] border border-[#d7d1b8] bg-[#11150c] p-3 text-[#f8f6ea] shadow-[0_34px_80px_-40px_#111307]">
                  <div className="absolute inset-0 bg-[linear-gradient(110deg,transparent,rgba(217,255,69,0.12),transparent)] opacity-70" />
                  <div className="relative rounded-[1.45rem] border border-white/10 bg-[linear-gradient(135deg,#1a2112,#090b07)] p-5 sm:p-6">
                    <div className="mb-5 flex items-center justify-between gap-3">
                      <div>
                        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#d9ff45]">
                          {t("public_home.proof_label")}
                        </p>
                        <h2 className="mt-2 text-xl font-black tracking-tight text-white">
                          {t("public_home.preview.output_title")}
                        </h2>
                      </div>
                      <span className="rounded-full border border-[#d9ff45]/35 px-3 py-1 font-mono text-[11px] text-[#d9ff45]">
                        04 tasks
                      </span>
                    </div>

                    <div className="grid gap-3 sm:grid-cols-[0.9fr_1.1fr]">
                      <article className="rounded-2xl border border-white/10 bg-white/[0.06] p-4">
                        <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-white/45">
                          {t("public_home.preview.input_title")}
                        </p>
                        <p className="mt-3 text-[15px] leading-7 text-white/82">
                          {t("public_home.preview.input_body")}
                        </p>
                        <div className="mt-4 grid grid-cols-4 gap-1" aria-hidden>
                          {Array.from({ length: 12 }).map((_, index) => (
                            <span
                              key={index}
                              className="h-2 rounded-full bg-[#d9ff45]/25"
                              style={{ opacity: 0.3 + (index % 4) * 0.15 }}
                            />
                          ))}
                        </div>
                      </article>

                      <div className="grid gap-3">
                        {pipeline.map((item, index) => {
                          const Icon = item.icon;
                          return (
                            <article
                              key={item.key}
                              className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.075] p-3"
                              style={{
                                transform: `translateX(${uiVisible ? 0 : 18}px)`,
                                transition: reducedMotion ? "none" : `transform 700ms ease ${index * 90}ms`,
                              }}
                            >
                              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#d9ff45] text-[#101207]">
                                <Icon aria-hidden className="h-4 w-4" />
                              </span>
                              <div>
                                <h3 className="text-[15px] font-black text-white">{item.label}</h3>
                                <p className="mt-0.5 text-[12px] text-white/48">
                                  {item.key === "story" && t("public_home.preview.script")}
                                  {item.key === "script" && t("public_home.preview.frames")}
                                  {item.key === "storyboard" && t("public_home.preview.assets")}
                                  {item.key === "video" && t("public_home.preview.queue")}
                                </p>
                              </div>
                            </article>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <div
            aria-hidden
            className="absolute inset-y-0 left-0 z-30 w-[42vw] bg-[#10140a] shadow-[20px_0_90px_rgba(16,20,10,0.28)]"
            style={{
              transform: `translateX(${leftPanelX}%) scale(${lerp(1, 1.18, eased)})`,
              transformOrigin: "left center",
              transition: entranceDone || reducedMotion ? "none" : "transform 1800ms cubic-bezier(0.16, 1, 0.3, 1)",
            }}
          >
            <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(217,255,69,0.18),transparent_32%),repeating-linear-gradient(0deg,rgba(255,255,255,0.10)_0_1px,transparent_1px_58px)]" />
            <div className="absolute right-6 top-1/2 flex -translate-y-1/2 flex-col gap-4">
              {Array.from({ length: 6 }).map((_, index) => (
                <span key={index} className="h-20 w-14 rounded-lg border border-[#d9ff45]/20 bg-[#d9ff45]/10" />
              ))}
            </div>
          </div>
          <div
            aria-hidden
            className="absolute inset-y-0 right-0 z-30 w-[42vw] bg-[#10140a] shadow-[-20px_0_90px_rgba(16,20,10,0.28)]"
            style={{
              transform: `translateX(${rightPanelX}%) scale(${lerp(1, 1.18, eased)})`,
              transformOrigin: "right center",
              transition: entranceDone || reducedMotion ? "none" : "transform 1800ms cubic-bezier(0.16, 1, 0.3, 1)",
            }}
          >
            <div className="absolute inset-0 bg-[linear-gradient(270deg,rgba(217,255,69,0.18),transparent_32%),repeating-linear-gradient(0deg,rgba(255,255,255,0.10)_0_1px,transparent_1px_58px)]" />
            <div className="absolute left-6 top-1/2 flex -translate-y-1/2 flex-col gap-4">
              {Array.from({ length: 6 }).map((_, index) => (
                <span key={index} className="h-20 w-14 rounded-lg border border-[#d9ff45]/20 bg-[#d9ff45]/10" />
              ))}
            </div>
          </div>

          <section
            id="workflow"
            className="absolute inset-0 z-40 flex flex-col items-center overflow-hidden px-5 pt-[12vh] text-center"
            style={{ opacity: sceneTwoOpacity, pointerEvents: sceneTwoOpacity > 0.2 ? "auto" : "none" }}
          >
            <div
              className="max-w-3xl"
              style={{ transform: `translateY(${lerp(28, 0, sceneTwoOpacity)}px)` }}
            >
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.24em] text-[#607018]">
                {t("public_home.modules.eyebrow")}
              </p>
              <h2 className="mt-4 text-[clamp(2.4rem,7vw,5rem)] font-black leading-[0.95] tracking-[-0.075em] text-[#111307]">
                {t("public_home.modules.title")}
              </h2>
              <p className="mx-auto mt-5 max-w-xl text-[16px] leading-7 text-[#4a4c35] sm:text-[19px] sm:leading-8">
                {t("public_home.modules.subtitle")}
              </p>
            </div>

            <div className="relative mt-8 h-[270px] w-full md:h-[370px]" aria-label={t("public_home.modules.title")}>
              {productModules.map((module, index) => (
                <ArcModuleCard
                  key={module.key}
                  index={index}
                  module={module}
                  progress={reducedMotion ? 1 : scrollProgress}
                  isMobile={isMobile}
                />
              ))}
            </div>

            <div className="mt-3 flex flex-col gap-3 sm:flex-row">
              <Link
                href={loginReturnToProjects}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#15170b] px-6 py-3 text-[15px] font-black text-[#f8f6ea] shadow-[0_16px_32px_-20px_#111307] transition hover:-translate-y-0.5 hover:bg-[#24300e] focus-ring"
              >
                {t("public_home.primary_cta")}
                <ArrowRight aria-hidden className="h-4 w-4" />
              </Link>
              <Link
                href="/app/projects"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#cfcbb4] bg-white/70 px-6 py-3 text-[15px] font-bold text-[#202211] transition hover:-translate-y-0.5 hover:bg-white focus-ring"
              >
                <MonitorPlay aria-hidden className="h-4 w-4" />
                {t("public_home.secondary_cta")}
              </Link>
            </div>
          </section>

          <div
            aria-hidden
            className="absolute bottom-0 left-0 right-0 z-[45] h-[34vh] bg-[linear-gradient(to_top,rgba(248,246,234,0.95),rgba(248,246,234,0))]"
          />
        </div>
      </section>
    </main>
  );
}
