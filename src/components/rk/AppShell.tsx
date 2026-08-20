import { Link, useRouterState } from "@tanstack/react-router";
import { Home, IndianRupee, Users, UserRound } from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { LayoutGroup, motion } from "motion/react";
import { NoticeHost } from "@/components/rk/Notice";
import { LogoWordmark } from "@/components/rk/Logo";
import { AmbientOrbs } from "@/components/rk/Ornaments";
import { useLocale } from "@/lib/locale";
import { dockIn, motionPress, motionSnap, motionUi } from "@/lib/motion";
import { cn } from "@/lib/utils";

export function LangToggle({ className }: { className?: string }) {
  const { lang, setLang, t } = useLocale();
  return (
    <motion.button
      type="button"
      whileTap={{ scale: 0.94 }}
      transition={motionPress}
      onClick={() => setLang(lang === "en" ? "hi" : "en")}
      className={cn(
        "hit inline-flex items-center rounded-full bg-gold-soft px-3 text-[13px] font-medium text-primary shadow-soft ring-1 ring-gold/35",
        className,
      )}
    >
      {t("lang")}
    </motion.button>
  );
}

export function AppStage({ children }: { children: ReactNode }) {
  return (
    <div className="h-dvh bg-background">
      <div
        data-app-frame
        className="relative mx-auto flex h-dvh w-full max-w-[430px] flex-col overflow-hidden"
      >
        <AmbientOrbs />
        <NoticeHost />
        {children}
      </div>
    </div>
  );
}

export function PhoneFrame({ children }: { children: ReactNode }) {
  return (
    <AppStage>
      <div className="relative z-10 flex min-h-0 flex-1 flex-col overflow-hidden">{children}</div>
    </AppStage>
  );
}

function useAppFrame() {
  const [node, setNode] = useState<Element | null>(null);
  useEffect(() => {
    setNode(document.querySelector("[data-app-frame]"));
  }, []);
  return node;
}

export function SheetScrim({ onClose }: { onClose: () => void }) {
  const frame = useAppFrame();
  const layer = (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={motionUi}
      onClick={onClose}
      className="absolute inset-0 z-30 bg-primary/25 backdrop-blur-[3px]"
    />
  );
  return frame ? createPortal(layer, frame) : layer;
}

export function SheetPanel({ children }: { children: ReactNode }) {
  const frame = useAppFrame();
  const layer = (
    <motion.div
      initial={{ y: "28%", opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      exit={{ y: "12%", opacity: 0 }}
      transition={motionUi}
      className="absolute inset-x-0 bottom-0 z-40 max-h-[88%] overflow-y-auto rounded-t-[1.75rem] bg-card p-[var(--page-pad)] pb-[max(1.75rem,env(safe-area-inset-bottom))] shadow-card ring-1 ring-gold/25"
    >
      <div className="mx-auto h-1.5 w-12 rounded-full bg-gold/40" />
      {children}
    </motion.div>
  );
  return frame ? createPortal(layer, frame) : layer;
}

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const { t } = useLocale();
  const items = [
    { to: "/dashboard", label: t("navHome"), icon: Home },
    { to: "/contributions", label: t("navPay"), icon: IndianRupee },
    { to: "/family", label: t("navFamily"), icon: Users },
    { to: "/profile", label: t("navYou"), icon: UserRound },
  ] as const;

  return (
    <AppStage>
      <div className="relative z-10 flex min-h-0 flex-1 flex-col overflow-hidden">
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain pb-28">{children}</div>
        <nav
          aria-label="Main"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-30 px-4 pb-[max(0.85rem,env(safe-area-inset-bottom))]"
        >
          <LayoutGroup>
            <motion.ul
              variants={dockIn}
              initial="hidden"
              animate="show"
              className="pointer-events-auto mx-auto grid max-w-[24rem] grid-cols-4 rounded-full bg-card/95 px-1.5 py-1.5 shadow-card ring-1 ring-gold/35 backdrop-blur-xl"
            >
              {items.map((item) => {
                const active = pathname.startsWith(item.to);
                const Icon = item.icon;
                return (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      className="hit relative flex flex-col items-center justify-center gap-0.5 rounded-full"
                    >
                      {active && (
                        <motion.span
                          layoutId="tab-pill"
                          className="absolute inset-0.5 rounded-full bg-gold-soft shadow-soft"
                          transition={motionSnap}
                        />
                      )}
                      <motion.span
                        animate={active ? { y: [0, -2, 0], scale: 1.08 } : { y: 0, scale: 1 }}
                        transition={active ? { duration: 0.45, ease: "easeOut" } : motionSnap}
                        className="relative"
                      >
                        <Icon
                          className={cn("size-5", active ? "text-primary" : "text-primary/65")}
                          strokeWidth={active ? 2.5 : 2}
                        />
                      </motion.span>
                      <span
                        className={cn(
                          "relative text-[11px] font-semibold",
                          active ? "text-primary" : "text-primary/65",
                        )}
                      >
                        {item.label}
                      </span>
                    </Link>
                  </li>
                );
              })}
            </motion.ul>
          </LayoutGroup>
        </nav>
      </div>
    </AppStage>
  );
}

export function ScreenHeader({
  title,
  subtitle,
  action,
}: {
  title: string;
  subtitle?: string;
  action?: ReactNode;
}) {
  return (
    <header className="relative z-[2] px-[var(--page-pad)] pb-3 pt-[max(1.15rem,env(safe-area-inset-top))]">
      <div className="flex items-center justify-between gap-3">
        <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} transition={motionUi}>
          <LogoWordmark />
        </motion.div>
        {action ?? <LangToggle />}
      </div>
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ ...motionUi, delay: 0.08 }}
        className="mt-3"
      >
        <h1 className="font-display text-[clamp(1.85rem,7.2vw,2.25rem)] leading-[1.08] text-foreground">{title}</h1>
        {subtitle && (
          <p className="mt-1.5 max-w-[22rem] text-[15px] leading-relaxed text-muted-foreground">{subtitle}</p>
        )}
      </motion.div>
    </header>
  );
}

export function SheetBody({ children }: { children: ReactNode }) {
  return <div className="relative z-[2] px-[var(--page-pad)] pb-2 pt-1">{children}</div>;
}
