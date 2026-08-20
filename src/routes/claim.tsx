import { createFileRoute, Link } from "@tanstack/react-router";
import { Phone } from "lucide-react";
import { AppShell, ScreenHeader, SheetBody } from "@/components/rk/AppShell";
import { Paper } from "@/components/rk/Surface";
import { useLocale } from "@/lib/locale";
import { coverRules, nominees, officer, prototype } from "@/lib/mockData";

export const Route = createFileRoute("/claim")({
  head: () => ({
    meta: [{ title: "If something happens — EKATRIT" }],
  }),
  component: ClaimGuide,
});

function ClaimGuide() {
  const { t } = useLocale();
  const receiver = nominees.find((n) => n.receivesPayout)!;

  const steps = [
    {
      n: "1",
      title: receiver.name,
      body: "Must be the verified receiver on the officer’s record. Household members do not each get a share from EKATRIT.",
    },
    {
      n: "2",
      title: "Unit confirms",
      body: `The station nodal officer confirms the incident within ${coverRules.trusteeDays} working days.`,
    },
    {
      n: "3",
      title: "Trustees approve",
      body: `Board sits within ${coverRules.trusteeDays} days. Transfer within ${coverRules.settleDays} days.`,
    },
    {
      n: "4",
      title: "One account",
      body: "The full approved amount is transferred to that nominee. How the family uses it is theirs.",
    },
  ];

  return (
    <AppShell>
      <ScreenHeader title={t("claimTitle")} subtitle={t("claimSub")} />
      <SheetBody>
        <div className="space-y-5">
          <Paper>
            <p className="text-sm text-muted-foreground">
              {officer.rank} {officer.name}
            </p>
            <p className="mt-2 font-display text-[1.65rem] leading-tight">{receiver.name}</p>
            <p className="mt-1 text-[17px] text-muted-foreground">
              {receiver.relation} · {t("receiver")}
            </p>
          </Paper>

          <ol className="space-y-4">
            {steps.map((s) => (
              <li key={s.n} className="flex gap-3">
                <span className="flex size-7 shrink-0 items-center justify-center rounded-sm bg-secondary text-sm font-semibold">
                  {s.n}
                </span>
                <div>
                  <p className="font-medium">{s.title}</p>
                  <p className="mt-1 text-[15px] leading-relaxed text-muted-foreground">{s.body}</p>
                </div>
              </li>
            ))}
          </ol>

          <Paper>
            <p className="flex items-center gap-2 text-sm font-medium">
              <Phone className="size-4" /> {t("helpline")}
            </p>
            <p className="mt-1 font-mono text-xl">{prototype.helpline}</p>
            <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">{t("docs")}</p>
          </Paper>

          <Link
            to="/family-portal"
            className="hit flex items-center justify-center rounded-md bg-primary text-base font-semibold text-primary-foreground"
          >
            {t("openPortal")}
          </Link>
        </div>
      </SheetBody>
    </AppShell>
  );
}
