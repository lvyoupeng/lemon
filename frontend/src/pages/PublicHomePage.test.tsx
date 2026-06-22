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
    expect(startLinks).toHaveLength(2);
    for (const link of startLinks) {
      expect(link).toHaveAttribute("href", "/login?from=/app/projects");
    }
    expect(screen.getByRole("link", { name: "进入工作台" })).toHaveAttribute("href", "/app/projects");
  });

  it("shows concrete product proof in the first viewport", () => {
    renderHome();

    expect(screen.getByText("原始故事")).toBeInTheDocument();
    expect(screen.getByText("剧本拆解")).toBeInTheDocument();
    expect(screen.getByText("分镜资产")).toBeInTheDocument();
    expect(screen.getByText("视频任务")).toBeInTheDocument();
  });
});
