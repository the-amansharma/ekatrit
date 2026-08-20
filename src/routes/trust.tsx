import { createFileRoute, Link } from "@tanstack/react-router";
import { AppShell, ScreenHeader, SheetBody } from "@/components/rk/AppShell";
import { Paper } from "@/components/rk/Surface";
import { useLocale } from "@/lib/locale";
import {
  contributionModel,
  coverRules,
  escrowNote,
  faqs,
  fund,
  inr,
  prototype,
  trustees,
} from "@/lib/mockData";

export const Route = createFileRoute("/trust")({
  head: () => ({
    meta: [
      { title: "Trust — EKATRIT" },
      {
        name: "description",
        content: "How EKATRIT calculates the monthly share, who would hold the trust, and cover rules.",
      },
    ],
  }),
  component: Trust,
});

function Trust() {
  const { t } = useLocale();
  const share = contributionModel.thisMonth;

  return (
    <AppShell>
      <ScreenHeader title={t("trustTitle")} subtitle={t("trustSub")} />
      <SheetBody>
        <div className="space-y-5">
          <p className="text-sm leading-relaxed text-muted-foreground">{t("demo")}</p>

          <Paper>
            <p className="text-sm font-medium">{t("howShare")}</p>
            <p className="mt-3 font-display text-[1.65rem] leading-tight text-primary">{inr(share)}</p>
            <ol className="mt-4 space-y-3 text-sm leading-relaxed">
              <li>Three families are in the fund this month.</li>
              <li>Each family is due up to {inr(fund.payoutAmount)}.</li>
              <li>
                That total is divided among {contributionModel.verifiedMembers.toLocaleString("en-IN")}{" "}
                verified officers.
              </li>
            </ol>
            <p className="mt-4 text-sm text-muted-foreground">
              ({inr(contributionModel.payoutPerCase)} × {contributionModel.activeCases}) ÷{" "}
              {contributionModel.verifiedMembers.toLocaleString("en-IN")} members.
            </p>
            <p className="mt-2 text-xs text-muted-foreground">{t("illustrative")}</p>
          </Paper>

          <Paper>
            <p className="text-sm font-medium">Trustees</p>
            <ul className="mt-3 space-y-4">
              {trustees.map((person) => (
                <li key={person.role} className="border-b border-border pb-4 last:border-0 last:pb-0">
                  <p className="font-display text-lg">{person.name}</p>
                  <p className="mt-0.5 text-sm text-muted-foreground">{person.role}</p>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{person.note}</p>
                </li>
              ))}
            </ul>
          </Paper>

          <Paper>
            <p className="text-sm font-medium">Where money would sit</p>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{escrowNote}</p>
          </Paper>

          <Paper>
            <p className="text-sm font-medium">{t("missMonth")}</p>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Cover holds through the paid month plus {coverRules.graceDays} days. After that it pauses until the
              next contribution. There is no penalty fee in this model — only a pause.
            </p>
          </Paper>

          <Paper>
            <p className="text-sm font-medium">{t("fakeClaim")}</p>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              The unit must confirm line of duty. Trustees refuse unverified incidents. Payout goes only to the
              registered, verified nominee’s bank account.
            </p>
          </Paper>

          <Paper>
            <p className="text-sm font-medium">Questions officers ask</p>
            <ul className="mt-3 space-y-4">
              {faqs.map((item) => (
                <li key={item.q}>
                  <p className="text-sm font-medium">{item.q}</p>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{item.a}</p>
                </li>
              ))}
            </ul>
          </Paper>

          <Paper>
            <p className="text-sm font-medium">{t("helpline")}</p>
            <p className="mt-1 font-mono text-lg">{prototype.helpline}</p>
          </Paper>

          <Link to="/dashboard" className="inline-flex pb-2 text-sm font-medium text-primary">
            Home
          </Link>
        </div>
      </SheetBody>
    </AppShell>
  );
}
