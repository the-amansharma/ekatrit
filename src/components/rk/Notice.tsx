import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { motionUi } from "@/lib/motion";

const EVENT = "ekatrit-notice";

export function notice(message: string) {
  window.dispatchEvent(new CustomEvent(EVENT, { detail: message }));
}

export function NoticeHost() {
  const [msg, setMsg] = useState<string | null>(null);

  useEffect(() => {
    const onNotice = (e: Event) => {
      const text = (e as CustomEvent<string>).detail;
      setMsg(text);
      window.setTimeout(() => setMsg(null), 2800);
    };
    window.addEventListener(EVENT, onNotice);
    return () => window.removeEventListener(EVENT, onNotice);
  }, []);

  return (
    <AnimatePresence>
      {msg && (
        <motion.p
          role="status"
          initial={{ opacity: 0, y: -16, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -10, scale: 0.98 }}
          transition={motionUi}
          className="pointer-events-none absolute inset-x-6 top-[max(0.85rem,env(safe-area-inset-top))] z-50 rounded-[1.05rem] bg-primary px-4 py-3 text-center text-sm font-medium text-primary-foreground shadow-card ring-1 ring-gold/40"
        >
          {msg}
        </motion.p>
      )}
    </AnimatePresence>
  );
}
