import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { PhoneFrame, LangToggle } from "@/components/rk/AppShell";
import { LogoWordmark } from "@/components/rk/Logo";
import { Paper } from "@/components/rk/Surface";
import { notice } from "@/components/rk/Notice";
import { useLocale } from "@/lib/locale";
import { nominees, officer, prototype } from "@/lib/mockData";

export const Route = createFileRoute("/family-portal")({
  head: () => ({
    meta: [{ title: "Family portal — EKATRIT" }],
  }),
  component: FamilyPortal,
});

function FamilyPortal() {
  const { t, lang, setLang } = useLocale();
  const receiver = nominees.find((n) => n.receivesPayout)!;
  const [code, setCode] = useState(prototype.familyCode);
  const [in_, setIn] = useState(false);

  useEffect(() => {
    setLang("hi");
  }, [setLang]);

  const enter = () => {
    if (code.trim().toUpperCase() !== prototype.familyCode) {
      notice(lang === "hi" ? "कोड मेल नहीं खाता (डेमो)।" : "Code does not match (demo).");
      return;
    }
    setIn(true);
  };

  return (
    <PhoneFrame>
      <div className="relative z-[2] flex min-h-0 flex-1 flex-col overflow-y-auto px-[var(--page-pad)] pb-10 pt-[max(1.2rem,env(safe-area-inset-top))]">
        <div className="flex items-center justify-between">
          <LogoWordmark />
          <LangToggle />
        </div>

        <h1 className="mt-10 font-display text-[2.15rem] leading-[1.08]">{t("portalTitle")}</h1>
        <div className="gold-rule mt-4" />
        <p className="mt-4 text-[17px] leading-relaxed text-muted-foreground">{t("portalSub")}</p>

        {!in_ ? (
          <div className="mt-10 space-y-5">
            <label className="block">
              <span className="text-sm text-muted-foreground">{t("familyCode")}</span>
              <input
                value={code}
                onChange={(e) => setCode(e.target.value.toUpperCase())}
                className="mt-2 w-full rounded-[1.05rem] bg-card px-4 py-4 font-mono text-base shadow-card outline-none ring-1 ring-gold/25"
                aria-label={t("familyCode")}
              />
            </label>
            <p className="text-[17px] text-muted-foreground">{receiver.phone}</p>
            <button
              type="button"
              onClick={enter}
              className="hit w-full rounded-[1.05rem] bg-primary text-base font-semibold text-primary-foreground shadow-card"
            >
              {t("continue")}
            </button>
            <Link to="/family" className="block pt-2 text-center text-sm text-muted-foreground">
              {t("officerView")}
            </Link>
          </div>
        ) : (
          <div className="mt-8 space-y-6">
            <Paper tone="plaque">
              <p className="text-[12px] uppercase tracking-[0.18em] text-gold">
                {officer.rank} {officer.name}
              </p>
              <p className="mt-3 font-display text-[2rem] leading-[1.1]">{receiver.name}</p>
              <p className="mt-2 text-[17px] text-primary-foreground/80">{receiver.relation}</p>
            </Paper>

            <Paper tone="memorial">
              <p className="text-sm text-muted-foreground">{t("status")}</p>
              <p className="mt-2 font-display text-[1.55rem] leading-snug">{t("noClaim")}</p>
            </Paper>

            <button
              type="button"
              onClick={() =>
                notice(
                  lang === "hi"
                    ? "दावा इस प्रोटोटाइप में सिम्युलेटेड है।"
                    : "Claim intake is simulated in this prototype.",
                )
              }
              className="hit w-full rounded-[1.05rem] bg-primary text-base font-semibold text-primary-foreground shadow-card"
            >
              {t("startClaim")}
            </button>

            <Paper>
              <p className="text-[17px] leading-relaxed">{t("docs")}</p>
              <p className="mt-4 text-sm text-muted-foreground">{t("helpline")}</p>
              <a href={`tel:${prototype.helpline}`} className="mt-1 block font-mono text-xl text-primary">
                {prototype.helpline}
              </a>
            </Paper>
          </div>
        )}
      </div>
    </PhoneFrame>
  );
}
