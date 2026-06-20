import { useCallback, useState } from "react";

function readSessionFlag(key: string): boolean {
  if (typeof window === "undefined") return true;
  try {
    return window.sessionStorage.getItem(key) === "1";
  } catch {
    return false;
  }
}

function writeSessionFlag(key: string): void {
  if (typeof window === "undefined") return;
  try {
    window.sessionStorage.setItem(key, "1");
  } catch {
    // Private browsing or strict storage settings should not block navigation.
  }
}

export function useOncePerSession(key: string): {
  shouldRun: boolean;
  markRun: () => void;
} {
  const [hasRun, setHasRun] = useState(() => readSessionFlag(key));

  const markRun = useCallback(() => {
    writeSessionFlag(key);
    setHasRun(true);
  }, [key]);

  return { shouldRun: !hasRun, markRun };
}
