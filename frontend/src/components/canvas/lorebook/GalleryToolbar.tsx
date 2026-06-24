import { useTranslation } from "react-i18next";
import { Plus, Package } from "lucide-react";

interface Props {
  title: string;
  count: number;
  onAdd: () => void;
  /** 未提供时隐藏「从资产库选择」入口（如不入全局库的资产类型）。 */
  onPickFromLibrary?: () => void;
}

/**
 * GalleryToolbar — v3 视觉：玻璃栏 + display-serif 标题 + accent CTA。
 */
export function GalleryToolbar({ title, count, onAdd, onPickFromLibrary }: Props) {
  const { t } = useTranslation(["dashboard", "assets"]);
  return (
    <div
      className="sticky top-0 z-10 flex items-center gap-3 px-5 py-3"
      style={{
        background:
          "oklch(1 0 0 / 0.96)",
        backdropFilter: "none",
        WebkitBackdropFilter: "none",
        borderBottom: "1px solid var(--color-hairline-soft)",
      }}
    >
      {/* Tiny accent dash before the title — establishes editorial rhythm */}
      <span
        aria-hidden
        className="h-3 w-[3px] rounded-full"
        style={{
          background: "var(--color-text)",
          boxShadow: "none",
        }}
      />
      <h2
        className="display-serif text-[15px] font-semibold tracking-tight"
        style={{ color: "var(--color-text)" }}
      >
        {title}
      </h2>
      <span
        className="num inline-flex items-center justify-center rounded-md px-1.5 py-[2px] text-[10.5px]"
        style={{
          color: "var(--color-text-3)",
          background: "oklch(1 0 0)",
          border: "1px solid var(--color-hairline)",
          minWidth: 22,
        }}
      >
        {String(count).padStart(2, "0")}
      </span>
      <div className="flex-1" />
      {onPickFromLibrary && (
      <button
        type="button"
        onClick={onPickFromLibrary}
        className="focus-ring inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-[11.5px] transition-colors"
        style={{
          color: "var(--color-text-2)",
          border: "1px solid var(--color-hairline)",
          background: "oklch(1 0 0 / 0.82)",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.background = "oklch(0.955 0.006 95)";
          e.currentTarget.style.color = "var(--color-text)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.background = "oklch(1 0 0 / 0.82)";
          e.currentTarget.style.color = "var(--color-text-2)";
        }}
      >
        <Package className="h-3.5 w-3.5" />
        {t("assets:from_library")}
      </button>
      )}
      <button
        type="button"
        onClick={onAdd}
        className="focus-ring inline-flex items-center gap-1.5 rounded-md px-3 py-1 text-[11.5px] font-medium transition-transform"
        style={{
          color: "var(--color-text)",
          background: "oklch(1 0 0)",
          border: "1px solid var(--color-hairline-strong)",
          boxShadow:
            "inset 0 1px 0 oklch(1 0 0 / 0.75), 0 8px 18px -16px oklch(0 0 0 / 0.28)",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = "translateY(-1px)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = "translateY(0)";
        }}
      >
        <Plus className="h-3.5 w-3.5" />
        {title}
      </button>
    </div>
  );
}
