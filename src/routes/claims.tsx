import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { BadgeCheck, Lock } from "lucide-react";
import { AppShell, ScreenHeader, SheetBody } from "@/components/rk/AppShell";
import { Paper } from "@/components/rk/Surface";
import { useLocale } from "@/lib/locale";
import { activeCases, inr } from "@/lib/mockData";

export const Route = createFileRoute("/claims")({
  head: () => ({
    meta: [
      { title: "This month’s families — EKATRIT" },
      {
        name: "description",
        content: "Who this month’s contribution is for, and the verified nominee who receives the payout.",
      },
    ],
  }),
  component: Claims,
});

const statusLabel: Record<string, string> = {
  Collecting: "Collecting",
  Approved: "Approved",
  Disbursed: "Paid to nominee",
};

function Claims() {
  const { t } = useLocale();
  const [selected, setSelected] = useState(activeCases[0]!.id);
  const active = activeCases.find((c) => c.id === selected)!;

  return (
    <AppShell>
      <ScreenHeader title={t("casesTitle")} subtitle={t("paySub")} />

      <SheetBody>
        <div className="space-y-4">
          <ul className="space-y-2">
            {activeCases.map((c) => (
              <li key={c.id}>
                <button
                  type="button"
                  onClick={() => setSelected(c.id)}
                  className={`w-full rounded-[var(--radius)] px-4 py-3 text-left ${
                    c.id === selected ? "bg-primary text-primary-foreground" : "bg-card shadow-soft"
                  }`}
                >
                  <p className="font-display text-lg leading-snug">{c.officer}</p>
                  <p className={`mt-0.5 text-sm ${c.id === selected ? "text-primary-foreground/80" : "text-muted-foreground"}`}>
                    {c.nominee.name}
                  </p>
                </button>
              </li>
            ))}
          </ul>

          <Paper tone="plaque">
            <p className="text-sm text-gold/90">{t("contributionFor")}</p>
            <p className="mt-2 font-display text-2xl leading-snug">{active.officer}</p>
            <p className="mt-1 text-sm text-primary-foreground/75">
              {active.rank} · {active.unit}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-primary-foreground/70">
              {active.incident} · {active.date}
            </p>
            <div className="mt-4 flex justify-between border-t border-gold/25 pt-4">
              <div>
                <p className="text-sm text-primary-foreground/70">Cover</p>
                <p className="font-display text-xl">{inr(active.amount)}</p>
              </div>
              <div className="text-right">
                <p className="text-sm text-primary-foreground/70">Your share</p>
                <p className="font-display text-xl">{inr(active.perMemberShare)}</p>
              </div>
            </div>
          </Paper>

          <Paper>
            <div className="flex items-center justify-between gap-3">
              <h2 className="font-sans text-base font-semibold tracking-tight">{t("receiver")}</h2>
              <span className="text-sm text-muted-foreground">{statusLabel[active.status]}</span>
            </div>
            <p className="mt-3 flex items-center gap-1.5 font-display text-xl">
              {active.nominee.name}
              <BadgeCheck className="size-4 text-success" />
            </p>
            <p className="text-sm text-muted-foreground">
              {active.nominee.relation} · {active.nominee.phone}
            </p>
            <dl className="mt-4 space-y-2 border-t border-border pt-4 text-sm">
              {[
                ["Aadhaar", active.nominee.idMasked],
                ["Bank", active.nominee.bank],
                ["Account", active.nominee.accountMasked],
                ["IFSC", active.nominee.ifscMasked],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between gap-6">
                  <dt className="text-muted-foreground">{k}</dt>
                  <dd className="tabular-nums">{v}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 flex items-start gap-2 text-sm leading-relaxed text-muted-foreground">
              <Lock className="mt-0.5 size-3.5 shrink-0" />
              Full bank details stay with the trustees and the bank. EKATRIT pays this nominee only — it does not
              split the amount in the family.
            </p>
          </Paper>
        </div>
      </SheetBody>
    </AppShell>
  );
}
