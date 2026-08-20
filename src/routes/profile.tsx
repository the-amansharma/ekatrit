import { createFileRoute, Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";
import { AppShell, ScreenHeader, SheetBody } from "@/components/rk/AppShell";
import { IdCard } from "@/components/rk/IdCard";
import { Paper } from "@/components/rk/Surface";
import { useLocale } from "@/lib/locale";
import { officer, prototype } from "@/lib/mockData";

export const Route = createFileRoute("/profile")({
  head: () => ({
    meta: [
      { title: "Profile & Digital ID — EKATRIT" },
      {
        name: "description",
        content: "Your EKATRIT membership card, service record and how to reach the nodal desk.",
      },
    ],
  }),
  component: Profile,
});

function Profile() {
  const { t } = useLocale();

  const links = [
    { to: "/trust", label: t("trustTitle"), note: t("trustSub") },
    { to: "/claim", label: t("claimTitle"), note: t("claimSub") },
    { to: "/family-portal", label: t("portalTitle"), note: t("openPortal") },
  ] as const;

  return (
    <AppShell>
      <ScreenHeader title="You" subtitle="Membership card · tap to see the receiver" />

      <SheetBody>
        <div className="space-y-5">
          <p className="text-sm leading-relaxed text-muted-foreground">{t("demo")}</p>

          <IdCard />

          <Paper>
            <h2 className="font-sans text-base font-semibold tracking-tight">Service record</h2>
            <dl className="mt-3 space-y-2.5 text-sm">
              {[
                ["Rank", officer.rank],
                ["Service number", officer.badgeNo],
                ["Department", officer.department],
                ["Posting", officer.station],
                ["Member since", officer.memberSince],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between gap-6">
                  <dt className="text-muted-foreground">{k}</dt>
                  <dd className="text-right font-medium">{v}</dd>
                </div>
              ))}
            </dl>
          </Paper>

          <Paper>
            <p className="text-sm font-medium">Cover this month</p>
            <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{t("coveredHint")}</p>
          </Paper>

          <Paper>
            <p className="text-sm font-medium">{t("helpline")}</p>
            <p className="mt-1 font-mono text-lg">{prototype.helpline}</p>
          </Paper>

          <ul className="overflow-hidden rounded-[var(--radius)] bg-card shadow-soft">
            {links.map((l) => (
              <li key={l.to} className="border-b border-border last:border-0">
                <Link to={l.to} className="flex items-center gap-3 p-4">
                  <span className="flex-1">
                    <span className="block text-sm font-medium">{l.label}</span>
                    <span className="mt-0.5 block text-sm text-muted-foreground">{l.note}</span>
                  </span>
                  <ChevronRight className="size-4 shrink-0 text-muted-foreground" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </SheetBody>
    </AppShell>
  );
}
