import { createFileRoute, Link } from "@tanstack/react-router";
import { motion, AnimatePresence } from "motion/react";
import { ChevronDown, ShieldCheck, Check, ArrowUpRight } from "lucide-react";
import { AppShell, LangToggle } from "@/components/rk/AppShell";
import { LogoWordmark } from "@/components/rk/Logo";
import { Paper } from "@/components/rk/Surface";
import { CountUp } from "@/components/rk/CountUp";
import { GoldRule, SoftPulse, HandsMark, HonourFlame } from "@/components/rk/Ornaments";
import { fadeUp, fadeScale, motionPress, stagger } from "@/lib/motion";
import { images } from "@/lib/images";
import { officer, ledger, memoriam, contributionModel, activeCases } from "@/lib/mockData";
import { useLocale } from "@/lib/locale";
import { useMemo, useState } from "react";

export const Route = createFileRoute("/dashboard")({
  head: () => ({
    meta: [
      { title: "Home — EKATRIT" },
      {
        name: "description",
        content: "Cover status, this month’s share, and the families you stand with.",
      },
    ],
  }),
  component: Dashboard,
});

function greeting() {
  const h = new Date().getHours();
  if (h < 12) return "Good morning";
  if (h < 17) return "Good afternoon";
  return "Good evening";
}

function Dashboard() {
  const { t } = useLocale();
  const [why, setWhy] = useState(false);
  const hello = useMemo(() => greeting(), []);

  return (
    <AppShell>
      <motion.div
        variants={{ hidden: {}, show: { transition: stagger } }}
        initial="hidden"
        animate="show"
        className="relative z-[2] space-y-7 px-[var(--page-pad)] pb-6 pt-[max(1.1rem,env(safe-area-inset-top))]"
      >
        <motion.div variants={fadeUp} className="flex items-start gap-3">
          <div className="min-w-0 flex-1">
            <LogoWordmark />
            <p className="mt-3 font-display text-[1.05rem] italic leading-none text-primary/80">{hello}</p>
            <h1 className="mt-1.5 truncate font-sans text-[1.55rem] font-semibold leading-[1.1] tracking-tight">
              {officer.name}
            </h1>
            <p className="mt-1 text-sm text-muted-foreground">{officer.rank}</p>
          </div>
          <div className="flex flex-col items-end gap-3">
            <LangToggle />
            <motion.img
              src={images.portrait}
              alt={officer.name}
              whileHover={{ scale: 1.04 }}
              transition={motionPress}
              className="size-[3.65rem] rounded-[1.05rem] object-cover shadow-card ring-2 ring-gold/55 animate-float"
            />
          </div>
        </motion.div>

        <motion.div variants={fadeScale} className="relative">
          <div className="absolute -top-3 left-5 z-[3]">
            <span className="relative inline-flex items-center gap-1.5 rounded-full bg-success px-3 py-1 text-[12px] font-semibold text-success-foreground shadow-soft">
              <SoftPulse />
              <ShieldCheck className="relative size-3.5" />
              <span className="relative">{t("covered")}</span>
            </span>
          </div>
          <Paper tone="plaque" className="pt-8">
            <div className="flex items-start justify-between gap-3">
              <p className="text-[12px] font-medium uppercase tracking-[0.2em] text-gold">{t("thisMonth")}</p>
              <HandsMark className="h-5 w-8 opacity-80" />
            </div>
            <p className="mt-2 font-display text-[clamp(3rem,14vw,3.6rem)] leading-none tracking-tight">
              ₹<CountUp to={contributionModel.thisMonth} duration={1100} />
            </p>
            <GoldRule className="mt-4" delay={0.25} />
            <p className="mt-4 max-w-[18rem] text-[15px] leading-relaxed text-primary-foreground/85">
              {t("becauseCases")}
            </p>
            <button
              type="button"
              onClick={() => setWhy((w) => !w)}
              className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-gold"
              aria-expanded={why}
            >
              {t("whyAmount")}
              <motion.span animate={{ rotate: why ? 180 : 0 }} transition={{ duration: 0.25 }}>
                <ChevronDown className="size-4" />
              </motion.span>
            </button>
            <AnimatePresence>
              {why && (
                <motion.p
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="overflow-hidden text-sm leading-relaxed text-primary-foreground/70"
                >
                  <span className="mt-2 block">{t("whyBody")}</span>
                </motion.p>
              )}
            </AnimatePresence>
            <motion.div whileTap={{ scale: 0.98 }} transition={motionPress}>
              <Link
                to="/contributions"
                className="hit mt-6 flex w-full items-center justify-center gap-2 rounded-[1.05rem] bg-card text-sm font-semibold text-primary shadow-soft"
              >
                {t("payNow")}
                <ArrowUpRight className="size-4" />
              </Link>
            </motion.div>
          </Paper>
        </motion.div>

        <motion.section variants={fadeUp}>
          <div className="flex items-end justify-between gap-3">
            <h2 className="font-display text-[1.45rem] leading-snug">{t("standWith")}</h2>
            <HandsMark tone="navy" className="mb-1 h-4 w-7 opacity-50" />
          </div>
          <ul className="mt-4 space-y-3">
            {activeCases.map((c, i) => (
              <motion.li
                key={c.id}
                variants={fadeScale}
                whileHover={{ y: -2 }}
                transition={motionPress}
              >
                <Link
                  to="/claims"
                  className="flex items-center gap-3 rounded-[1.2rem] bg-card py-3.5 pl-3 pr-4 shadow-soft ring-1 ring-transparent transition-shadow hover:ring-gold/30"
                >
                  <span className="relative flex size-12 shrink-0 items-center justify-center rounded-[0.9rem] bg-gold-soft font-display text-lg text-primary">
                    {c.officer.split(" ").pop()?.slice(0, 1)}
                    <span className="absolute -bottom-0.5 -right-0.5 size-2.5 rounded-full bg-success ring-2 ring-card" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-display text-[1.2rem] leading-snug">{c.officer}</span>
                    <span className="mt-0.5 block text-sm text-muted-foreground">
                      {c.nominee.name} · {c.nominee.relation}
                    </span>
                  </span>
                  <span className="text-[11px] font-medium uppercase tracking-wider text-gold">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </Link>
              </motion.li>
            ))}
          </ul>
        </motion.section>

        <motion.section variants={fadeUp}>
          <h2 className="font-display text-xl">{t("ledgerTitle")}</h2>
          <ul className="mt-3 grid grid-cols-3 gap-2">
            {ledger.map((row, i) => (
              <motion.li
                key={row.month}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35 + i * 0.05, duration: 0.4 }}
                className={`rounded-[1rem] px-3 py-3 text-center ${
                  row.paid ? "bg-card shadow-soft" : "plaque"
                }`}
              >
                <p className="text-[11px] font-medium uppercase tracking-wider opacity-70">{row.month}</p>
                <p
                  className={`mt-1 inline-flex items-center justify-center gap-1 text-sm font-semibold ${
                    row.paid ? "text-success" : "text-primary-foreground"
                  }`}
                >
                  {row.paid && <Check className="size-3.5" strokeWidth={2.6} />}
                  {row.paid ? t("paid") : t("due")}
                </p>
              </motion.li>
            ))}
          </ul>
        </motion.section>

        <motion.section variants={fadeUp}>
          <Paper tone="memorial">
            <HonourFlame className="mb-2 h-8 w-6" />
            <p className="text-center text-[11px] font-medium uppercase tracking-[0.32em] text-gold">{t("memoriam")}</p>
            <GoldRule className="mx-auto mt-3 w-10" delay={0.4} />
            <ul className="mt-6 space-y-6">
              {memoriam.map((m, i) => (
                <motion.li
                  key={m.id}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.12 }}
                  className="text-center"
                >
                  <p className="font-display text-[1.45rem] leading-snug">{m.name}</p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {m.unit} · {m.year}
                  </p>
                  <p className="mt-1 text-sm italic text-primary/70">{t("memoriamHint")}</p>
                </motion.li>
              ))}
            </ul>
          </Paper>
        </motion.section>

        <motion.div variants={fadeUp} className="flex gap-6 pb-2 text-sm font-medium">
          <Link to="/trust" className="inline-flex items-center gap-1 text-primary">
            {t("theFund")} <ArrowUpRight className="size-3.5" />
          </Link>
          <Link to="/claim" className="inline-flex items-center gap-1 text-primary">
            {t("claimTitle")} <ArrowUpRight className="size-3.5" />
          </Link>
        </motion.div>
      </motion.div>
    </AppShell>
  );
}
