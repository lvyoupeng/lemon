import { useTranslation } from "react-i18next";
import { PHASE_ORDER } from "@/types";

interface PhaseStepperProps {
  currentPhase: string | undefined;
}

/**
 * 顶栏阶段步进器：Apple 式浅色胶囊，避免顶部文字被深色背景压住。
 */
export function PhaseStepper({ currentPhase }: PhaseStepperProps) {
  const { t } = useTranslation("dashboard");
  const currentIdx = PHASE_ORDER.findIndex((p) => p === currentPhase);

  return (
    <nav aria-label={t("workflow_phases")}>
      <div
        className="inline-flex items-center gap-px rounded-full p-[3px]"
        style={{
          background: "oklch(1 0 0)",
          border: "1px solid var(--color-hairline)",
          boxShadow: "0 8px 20px -18px oklch(0 0 0 / 0.22)",
        }}
      >
        {PHASE_ORDER.map((phase, idx) => {
          const isActive = currentIdx === idx;
          const isPastOrActive = currentIdx >= 0 && currentIdx >= idx;
          const nextIsActive = currentIdx === idx + 1;
          return (
            <div key={phase} className="flex items-center">
              <div
                aria-current={isActive ? "step" : undefined}
                className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium transition-colors"
                style={
                  isActive
                    ? {
                        color: "var(--color-text)",
                        background: "oklch(0.935 0 0)",
                        boxShadow: "0 0 0 1px var(--color-hairline-strong)",
                      }
                    : { color: "var(--color-text-3)", background: "transparent" }
                }
              >
                <span
                  className="num inline-grid h-[15px] w-[15px] place-items-center rounded-full text-[10px] font-bold"
                  style={
                    isActive
                      ? {
                          background: "oklch(1 0 0)",
                          color: "var(--color-text)",
                          border: "1px solid var(--color-hairline-strong)",
                          boxShadow: "none",
                        }
                      : {
                          background: "oklch(0.88 0 0)",
                          color: "var(--color-text-3)",
                        }
                  }
                >
                  {idx + 1}
                </span>
                <span className="whitespace-nowrap">{t(`phase_${phase}`)}</span>
              </div>
              {idx < PHASE_ORDER.length - 1 && (
                <div
                  aria-hidden="true"
                  className="mx-0.5 h-px w-1.5"
                  style={{
                    background:
                      isPastOrActive || nextIsActive
                        ? "oklch(0.70 0 0)"
                        : "var(--color-hairline-soft)",
                  }}
                />
              )}
            </div>
          );
        })}
      </div>
    </nav>
  );
}
