import { ArrowRight, Clapperboard, Film, Layers3, LogIn, Sparkles } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Link } from "wouter";
import { BRAND } from "@/branding";

const loginReturnToProjects = "/login?from=/app/projects";

export function PublicHomePage() {
  const { t } = useTranslation("marketing");

  const pipeline = [
    { key: "story", icon: Layers3, label: t("public_home.pipeline.story") },
    { key: "script", icon: Clapperboard, label: t("public_home.pipeline.script") },
    { key: "storyboard", icon: Film, label: t("public_home.pipeline.storyboard") },
    { key: "video", icon: Sparkles, label: t("public_home.pipeline.video") },
  ];

  return (
    <main
      data-testid="public-home-page"
      className="min-h-screen overflow-hidden bg-[#f8f6ea] text-[#14150c]"
      style={{ colorScheme: "light" }}
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-1/2 top-[-22rem] h-[42rem] w-[42rem] -translate-x-1/2 rounded-full bg-[#d9ff45]/35 blur-3xl" />
        <div className="absolute right-[-12rem] top-[18rem] h-[28rem] w-[28rem] rounded-full bg-[#0f2418]/10 blur-3xl" />
      </div>

      <header className="relative z-10 mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-5 sm:px-8">
        <Link href="/" className="inline-flex items-center gap-2 rounded-md focus-ring">
          <img src={BRAND.logoSrc} alt="" className="h-8 w-8" />
          <span className="text-[18px] font-black tracking-[-0.03em]">{BRAND.name}</span>
        </Link>

        <nav aria-label="Lemon public navigation" className="hidden items-center gap-6 text-[13px] font-medium md:flex">
          <a href="#product" className="rounded px-1 py-1 text-[#494b36] transition hover:text-[#14150c] focus-ring">
            {t("public_home.nav.product")}
          </a>
          <a href="#workflow" className="rounded px-1 py-1 text-[#494b36] transition hover:text-[#14150c] focus-ring">
            {t("public_home.nav.workflow")}
          </a>
          <a href="#showcase" className="rounded px-1 py-1 text-[#494b36] transition hover:text-[#14150c] focus-ring">
            {t("public_home.nav.showcase")}
          </a>
          <a href="#pricing" className="rounded px-1 py-1 text-[#494b36] transition hover:text-[#14150c] focus-ring">
            {t("public_home.nav.pricing")}
          </a>
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/login"
            className="hidden rounded-full px-4 py-2 text-[13px] font-semibold text-[#34351f] transition hover:bg-[#ece9d8] focus-ring sm:inline-flex"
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

      <section id="product" className="relative z-10 mx-auto grid max-w-7xl gap-10 px-5 pb-16 pt-10 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:pb-24 lg:pt-16">
        <div className="max-w-3xl">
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

        <div className="relative" aria-label={t("public_home.proof_label")}>
          <div className="absolute inset-6 rounded-[2rem] bg-[#d9ff45]/40 blur-3xl" />
          <div className="relative rounded-[1.75rem] border border-[#d7d1b8] bg-[#11150c] p-3 text-[#f8f6ea] shadow-[0_30px_70px_-38px_#111307]">
            <div className="rounded-[1.35rem] border border-white/10 bg-[linear-gradient(135deg,#1a2112,#090b07)] p-5 sm:p-6">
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
                </article>

                <div className="grid gap-3">
                  {pipeline.map((item) => {
                    const Icon = item.icon;
                    return (
                      <article
                        key={item.key}
                        className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.075] p-3"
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
      </section>
    </main>
  );
}
