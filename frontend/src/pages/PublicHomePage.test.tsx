import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Router } from "wouter";
import { memoryLocation } from "wouter/memory-location";
import { PublicHomePage } from "@/pages/PublicHomePage";

function renderHome() {
  const { hook } = memoryLocation({ path: "/" });
  return render(
    <Router hook={hook}>
      <PublicHomePage />
    </Router>,
  );
}

describe("PublicHomePage", () => {
  it("states Lemon's short-drama production positioning and entry actions", () => {
    renderHome();

    expect(screen.getByRole("main")).toHaveAttribute("data-testid", "public-home-page");
    expect(screen.getByRole("heading", { level: 1, name: /把故事变成可拍的 AI 短剧生产包/ })).toBeInTheDocument();
    expect(screen.getByText(/把故事和小说变成剧本、分镜、角色场景资产和视频生成任务/)).toBeInTheDocument();
    const startLinks = screen.getAllByRole("link", { name: "开始创作" });
    expect(startLinks.length).toBeGreaterThanOrEqual(2);
    for (const link of startLinks) {
      expect(link).toHaveAttribute("href", "/login?from=/app/projects");
    }
    for (const link of screen.getAllByRole("link", { name: "进入工作台" })) {
      expect(link).toHaveAttribute("href", "/app/projects");
    }
  });

  it("shows concrete product proof in the first viewport", () => {
    renderHome();

    expect(screen.getByText("原始故事")).toBeInTheDocument();
    expect(screen.getAllByText("剧本拆解").length).toBeGreaterThanOrEqual(1);
    expect(screen.getByText("分镜资产")).toBeInTheDocument();
    expect(screen.getAllByText("视频任务").length).toBeGreaterThanOrEqual(1);
  });

  it("uses an immersive sticky scroll stage with all Lemon production modules", () => {
    renderHome();

    expect(screen.getByTestId("public-home-page")).toHaveAttribute("data-motion", "dreamcore-inspired");
    expect(screen.getByTestId("public-home-scroll-stage")).toHaveClass("h-[480vh]");
    expect(screen.getByTestId("public-home-sticky-viewport")).toHaveClass("sticky");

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
});
