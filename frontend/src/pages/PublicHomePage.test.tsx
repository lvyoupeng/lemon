import { fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Router } from "wouter";
import { memoryLocation } from "wouter/memory-location";
import { PublicHomePage } from "@/pages/PublicHomePage";

const originalRequestAnimationFrame = window.requestAnimationFrame;
const originalCancelAnimationFrame = window.cancelAnimationFrame;

function renderHome() {
  const { hook } = memoryLocation({ path: "/" });
  return render(
    <Router hook={hook}>
      <PublicHomePage />
    </Router>,
  );
}

describe("PublicHomePage", () => {
  afterEach(() => {
    vi.restoreAllMocks();
    vi.useRealTimers();
    Object.defineProperty(window, "requestAnimationFrame", {
      configurable: true,
      value: originalRequestAnimationFrame,
    });
    Object.defineProperty(window, "cancelAnimationFrame", {
      configurable: true,
      value: originalCancelAnimationFrame,
    });
  });

  it("states Lemon's short-drama production positioning and entry actions", () => {
    renderHome();

    expect(screen.getByRole("main")).toHaveAttribute("data-testid", "public-home-page");
    expect(screen.getByRole("heading", { level: 1, name: /把故事变成可拍的 AI 短剧生产包/ })).toBeInTheDocument();
    expect(screen.getByText(/把故事和小说变成剧本、分镜、角色场景资产和视频生成任务/)).toBeInTheDocument();
    expect(screen.getByTestId("public-home-nav-start")).toHaveAttribute("type", "button");
    expect(screen.getByTestId("public-home-hero-start")).toHaveAttribute("type", "button");
    expect(screen.getByTestId("public-home-workflow-start")).toHaveAttribute("href", "/login?from=/app/projects");
    for (const link of screen.getAllByRole("link", { name: "进入工作台" })) {
      expect(link).toHaveAttribute("href", "/app/projects");
    }
  });

  it("shows the lemon grove gate scene with lightweight proof in the first viewport", () => {
    renderHome();

    expect(screen.getByTestId("public-home-hero-scene")).toHaveStyle({
      backgroundImage: expect.stringContaining("lemon-grove-gate-hero.png"),
      transformOrigin: "68% 50%",
    });
    expect(screen.getByTestId("public-home-gate-focus")).toHaveClass("left-[68%]", "top-[50%]");
    expect(screen.queryByLabelText("首个项目预览")).not.toBeInTheDocument();
    expect(screen.queryByText("32")).not.toBeInTheDocument();
    expect(screen.queryByText("shots in production")).not.toBeInTheDocument();
    expect(screen.queryByText(/生成可审阅、可修改、可导出的制作材料/)).not.toBeInTheDocument();
    expect(screen.queryByTestId("public-home-bottom-fade")).not.toBeInTheDocument();
    expect(screen.getByTestId("public-home-rain-layer")).toHaveClass("pointer-events-none");
    expect(screen.getByTestId("public-home-rain-layer")).toHaveAttribute("aria-hidden", "true");
    expect(screen.getByTestId("public-home-rain-layer").getAttribute("style")).toContain("radial-gradient");
    expect(screen.getByTestId("public-home-rain-layer").getAttribute("style")).not.toContain("104deg");
  });

  it("uses restrained handwritten typography for the first viewport copy", () => {
    renderHome();

    expect(screen.getByTestId("public-home-hero-copy")).toHaveClass("max-w-md");
    expect(screen.getByTestId("public-home-title").getAttribute("style")).toContain("Kaiti SC");
    expect(screen.getByTestId("public-home-title")).toHaveClass("font-normal");
  });

  it("animates through the gate from first wheel, hero start click, and a single return wheel", () => {
    const scrollTo = vi.fn();
    let frame = 0;
    const requestAnimationFrame = vi.fn((callback: FrameRequestCallback) => {
      frame += 120;
      callback(frame);
      return frame;
    });
    Object.defineProperty(window, "requestAnimationFrame", { configurable: true, value: requestAnimationFrame });
    Object.defineProperty(window, "cancelAnimationFrame", { configurable: true, value: vi.fn() });
    Object.defineProperty(window, "scrollTo", { configurable: true, value: scrollTo });
    Object.defineProperty(window, "scrollY", { configurable: true, value: 0 });
    Object.defineProperty(window, "innerWidth", { configurable: true, value: 500 });
    renderHome();

    const stage = screen.getByTestId("public-home-scroll-stage");
    Object.defineProperty(stage, "offsetTop", { configurable: true, value: 0 });
    Object.defineProperty(stage, "offsetHeight", { configurable: true, value: 4800 });
    Object.defineProperty(window, "innerHeight", { configurable: true, value: 1000 });

    fireEvent.wheel(window, { deltaY: 120 });
    expect(requestAnimationFrame).toHaveBeenCalled();
    expect(scrollTo).toHaveBeenCalledWith({ top: 2736, behavior: "auto" });

    scrollTo.mockClear();
    fireEvent.click(screen.getByTestId("public-home-hero-start"));
    expect(scrollTo).toHaveBeenCalledWith({ top: 2736, behavior: "auto" });

    scrollTo.mockClear();
    Object.defineProperty(window, "scrollY", { configurable: true, value: 2736 });
    fireEvent.wheel(window, { deltaY: -120 });
    expect(scrollTo).toHaveBeenCalledWith({ top: 0, behavior: "auto" });
  });

  it("uses an immersive sticky scroll stage with all Lemon production modules", () => {
    renderHome();

    expect(screen.getByTestId("public-home-page")).toHaveAttribute("data-motion", "dreamcore-inspired");
    expect(screen.getByTestId("public-home-scroll-stage")).toHaveClass("h-[480vh]");
    expect(screen.getByTestId("public-home-sticky-viewport")).toHaveClass("sticky");
    expect(screen.getByTestId("public-home-hero-scene")).toHaveStyle({
      backgroundImage: expect.stringContaining("lemon-grove-gate-hero.png"),
      transformOrigin: "68% 50%",
    });
    expect(screen.getByTestId("public-home-workflow-scene")).toHaveStyle({
      backgroundImage: expect.stringContaining("lemon-grove-workflow-bg.png"),
      transformOrigin: "68% 50%",
    });
    expect(screen.getByTestId("public-home-workflow-scene").getAttribute("style")).toContain("saturate(1.22)");
    expect(screen.getByTestId("public-home-workflow-veil")).toHaveClass("pointer-events-none");
    expect(screen.getByTestId("public-home-gate-focus")).toHaveClass("left-[68%]", "top-[50%]");
    expect(screen.getByTestId("public-home-module-rail")).toHaveClass("flex", "overflow-x-auto", "snap-x");
    expect(screen.queryByText(/每张卡都是短剧创作者能检查的真实制作材料/)).not.toBeInTheDocument();

    const modules = [
      "故事导入",
      "剧本拆解",
      "分镜生成",
      "角色资产",
      "场景资产",
      "道具资产",
      "视频任务",
      "审阅修改",
      "导出交付",
    ];
    for (const module of modules) {
      expect(screen.getAllByText(module).length).toBeGreaterThanOrEqual(1);
    }
  });

  it("lets the production module rail move horizontally with mouse wheel", () => {
    renderHome();

    const rail = screen.getByTestId("public-home-module-rail");
    rail.scrollLeft = 0;

    fireEvent.wheel(rail, { deltaY: 180 });

    expect(rail.scrollLeft).toBe(180);
  });
});
