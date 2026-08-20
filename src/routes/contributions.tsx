import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Check, Loader2, Sparkles } from "lucide-react";
import { AppShell, ScreenHeader, SheetBody, SheetPanel, SheetScrim } from "@/components/rk/AppShell";
import { Paper } from "@/components/rk/Surface";
import { CountUp } from "@/components/rk/CountUp";
import { GoldRule, HandsMark } from "@/components/rk/Ornaments";
import { notice } from "@/components/rk/Notice";
import { useLocale } from "@/lib/locale";
import { fadeUp, motionPress, motionUi, stagger } from "@/lib/motion";
import { activeCases, contributionModel, inr, payments } from "@/lib/mockData";

export const Route = createFileRoute("/contributions")({
  head: () => ({
    meta: [
      { title: "Pay — EKATRIT" },
      {
        name: "description",
        content: "Pay this month’s share for the families in the EKATRIT fund.",
      },
    ],
  }),
  component: Contributions,
});

const banks = ["HDFC Bank ****4412", "SBI ****9087", "PhonePe UPI", "Google Pay UPI"];

function Contributions() {
  const { t } = useLocale();
  const [autoDebit, setAutoDebit] = useState(true);
  const [sheet, setSheet] = useState(false);
  const [phase, setPhase] = useState<"select" | "auth" | "done">("select");
  const families = activeCases;

  const openSheet = () => {
    setPhase("select");
    setSheet(true);
  };

  const pay = () => {
    setPhase("auth");
    setTimeout(() => setPhase("done"), 1100);
  };

  return (
    <AppShell>
      <ScreenHeader title={t("payTitle")} subtitle={t("paySub")} />

      <SheetBody>
        <motion.div
          variants={{ hidden: {}, show: { transition: stagger } }}
          initial="hidden"
          animate="show"
          className="space-y-5"
        >
          <motion.div variants={fadeUp}>
            <Paper tone="plaque">
              <div className="flex items-start justify-between">
                <p className="text-[12px] font-medium uppercase tracking-[0.2em] text-gold">{t("thisMonth")}</p>
                <HandsMark className="h-5 w-8 opacity-80" />
              </div>
              <p className="mt-2 font-display text-[2.75rem] leading-none">
                ₹<CountUp to={contributionModel.thisMonth} duration={1000} />
              </p>
              <GoldRule className="mt-4" delay={0.2} />
              <ul className="mt-5 space-y-4">
                {families.map((c, i) => (
                  <motion.li
                    key={c.id}
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 + i * 0.08 }}
                  >
                    <p className="font-display text-xl leading-snug">{c.officer}</p>
                    <p className="text-sm text-primary-foreground/75">
                      {c.nominee.name} · {c.unit}
                    </p>
                  </motion.li>
                ))}
              </ul>
              <motion.button
                type="button"
                whileTap={{ scale: 0.98 }}
                transition={motionPress}
                onClick={openSheet}
                className="hit mt-6 w-full rounded-[1.05rem] bg-card text-sm font-semibold text-primary"
              >
                {t("payNow")}
              </motion.button>
            </Paper>
          </motion.div>

          <motion.button
            variants={fadeUp}
            type="button"
            whileTap={{ scale: 0.98 }}
            onClick={() => setAutoDebit((a) => !a)}
            className="flex w-full items-center justify-between rounded-[var(--radius)] bg-card px-4 py-3.5 text-left shadow-soft"
          >
            <span>
              <span className="block text-sm font-medium">Auto-debit</span>
              <span className="block text-sm text-muted-foreground">Pay on the 2nd of each month</span>
            </span>
            <span
              className={`flex h-6 w-11 items-center rounded-full p-0.5 transition-colors ${autoDebit ? "bg-primary" : "bg-border"}`}
            >
              <motion.span
                layout
                className={`size-5 rounded-full bg-card shadow-soft ${autoDebit ? "ml-auto" : ""}`}
              />
            </span>
          </motion.button>

          <motion.div variants={fadeUp}>
            <Link to="/trust" className="inline-flex text-sm font-medium text-primary">
              {t("whyAmount")}
            </Link>
          </motion.div>

          <motion.section variants={fadeUp}>
            <h2 className="font-display text-xl">{t("ledgerTitle")}</h2>
            <ul className="mt-3 space-y-1">
              {payments.map((p, i) => (
                <motion.li
                  key={p.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 + i * 0.04 }}
                  className="flex items-center gap-3 border-b border-border py-3 last:border-0"
                >
                  <span className="flex size-8 items-center justify-center rounded-full bg-success/12">
                    <Check className="size-4 text-success" strokeWidth={2.5} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium">{p.month}</p>
                    <p className="text-sm text-muted-foreground">{p.method}</p>
                  </div>
                  <p className="text-sm font-medium tabular-nums">{inr(p.amount)}</p>
                </motion.li>
              ))}
            </ul>
          </motion.section>
        </motion.div>
      </SheetBody>

      <AnimatePresence>
        {sheet && (
          <>
            <SheetScrim onClose={() => setSheet(false)} />
            <SheetPanel>
              {phase === "select" && (
                <div className="mt-4">
                  <p className="font-display text-2xl">Pay {inr(contributionModel.thisMonth)}</p>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    For {families.map((c) => c.officer.replace(/^(HC|SI|Const\.)\s/, "")).join(", ")}.
                  </p>
                  <ul className="mt-4 space-y-2">
                    {banks.map((b, i) => (
                      <li key={b}>
                        <motion.button
                          type="button"
                          whileTap={{ scale: 0.98 }}
                          onClick={pay}
                          className={`hit flex w-full items-center justify-between rounded-[1rem] border px-4 text-sm ${
                            i === 0 ? "border-primary bg-secondary" : "border-border"
                          }`}
                        >
                          <span>{b}</span>
                          {i === 0 && <span className="text-xs text-primary">Preferred</span>}
                        </motion.button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {phase === "auth" && (
                <div className="flex flex-col items-center py-12">
                  <motion.span
                    animate={{ rotate: 360 }}
                    transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                    className="flex size-14 items-center justify-center rounded-full bg-gold-soft"
                  >
                    <Loader2 className="size-7 text-primary" />
                  </motion.span>
                  <p className="mt-5 text-sm text-muted-foreground">Confirming with your bank…</p>
                </div>
              )}
              {phase === "done" && (
                <div className="relative py-6 text-center">
                  {[...Array(6)].map((_, i) => (
                    <motion.span
                      key={i}
                      aria-hidden
                      className="absolute left-1/2 top-8 size-2 rounded-full bg-gold"
                      initial={{ opacity: 1, x: 0, y: 0, scale: 1 }}
                      animate={{
                        opacity: 0,
                        x: Math.cos((i / 6) * Math.PI * 2) * 48,
                        y: Math.sin((i / 6) * Math.PI * 2) * 36,
                        scale: 0.4,
                      }}
                      transition={{ duration: 0.85, ease: "easeOut" }}
                    />
                  ))}
                  <motion.span
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: "spring", stiffness: 380, damping: 18 }}
                    className="mx-auto flex size-16 items-center justify-center rounded-full bg-success/15"
                  >
                    <Check className="size-8 text-success" strokeWidth={2.6} />
                  </motion.span>
                  <p className="mt-5 font-display text-2xl">{t("alreadyPaid")}</p>
                  <p className="mt-2 inline-flex items-center gap-1.5 text-sm leading-relaxed text-muted-foreground">
                    <Sparkles className="size-3.5 text-gold" />
                    {inr(contributionModel.thisMonth)} · three families this month.
                  </p>
                  <motion.button
                    whileTap={{ scale: 0.98 }}
                    transition={motionUi}
                    type="button"
                    onClick={() => {
                      setSheet(false);
                      notice("Thank you. Your family remains covered.");
                    }}
                    className="hit mt-6 w-full rounded-[1.05rem] bg-primary text-sm font-semibold text-primary-foreground"
                  >
                    Done
                  </motion.button>
                </div>
              )}
            </SheetPanel>
          </>
        )}
      </AnimatePresence>
    </AppShell>
  );
}
