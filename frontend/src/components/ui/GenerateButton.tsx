import { Sparkles, Loader2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

// ---------------------------------------------------------------------------
// GenerateButton — neutral workspace CTA.
// ---------------------------------------------------------------------------

interface GenerateButtonProps {
  onClick: () => void;
  loading?: boolean;
  label?: string;
  className?: string;
  disabled?: boolean;
  layoutId?: string;
}

const ACTIVE_BG = "oklch(1 0 0)";
const LOADING_BG = "oklch(0.955 0 0)";
const ACTIVE_SHADOW =
  "inset 0 1px 0 oklch(1 0 0 / 0.75), 0 8px 18px -16px oklch(0 0 0 / 0.28), 0 0 0 1px var(--color-hairline-strong)";

export function GenerateButton({
  onClick,
  loading = false,
  label = "生成",
  className,
  disabled = false,
  layoutId,
}: GenerateButtonProps) {
  const isDisabled = disabled || loading;

  return (
    <motion.button
      type="button"
      layout
      layoutId={layoutId}
      onClick={onClick}
      disabled={isDisabled}
      className={`focus-ring inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-[12.5px] font-medium transition-transform ${
        isDisabled ? "cursor-not-allowed opacity-60" : ""
      } ${className ?? ""}`}
      style={{
        color: "var(--color-text)",
        background: loading ? LOADING_BG : ACTIVE_BG,
        boxShadow: ACTIVE_SHADOW,
      }}
      animate={
        loading
          ? { opacity: [0.75, 1, 0.75] }
          : { opacity: isDisabled ? 0.6 : 1 }
      }
      whileHover={isDisabled ? undefined : { y: -1 }}
      transition={
        loading
          ? { duration: 1.5, repeat: Infinity, ease: "easeInOut" }
          : { duration: 0.3 }
      }
    >
      <AnimatePresence mode="wait" initial={false}>
        {loading ? (
          <motion.span
            key="loader"
            initial={{ opacity: 0, rotate: -90 }}
            animate={{ opacity: 1, rotate: 0 }}
            exit={{ opacity: 0, rotate: 90 }}
            transition={{ duration: 0.2 }}
          >
            <Loader2 className="h-4 w-4 animate-spin" />
          </motion.span>
        ) : (
          <motion.span
            key="sparkles"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5 }}
            transition={{ duration: 0.2 }}
          >
            <Sparkles className="h-4 w-4" />
          </motion.span>
        )}
      </AnimatePresence>
      <span>{loading ? "生成中..." : label}</span>
    </motion.button>
  );
}
