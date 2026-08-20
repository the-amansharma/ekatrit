import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Camera, Check, Loader2 } from "lucide-react";
import { LangToggle, PhoneFrame } from "@/components/rk/AppShell";
import { LogoWordmark } from "@/components/rk/Logo";
import { FieldLabel, Paper } from "@/components/rk/Surface";
import { motionUi } from "@/lib/motion";
import { idVerificationSteps, ranks, statePolice } from "@/lib/mockData";

export const Route = createFileRoute("/verify-id")({
  head: () => ({
    meta: [
      { title: "Police ID Verification — EKATRIT" },
      {
        name: "description",
        content: "Five-step officer identity authentication for EKATRIT membership.",
      },
    ],
  }),
  component: VerifyId,
});

function VerifyId() {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [working, setWorking] = useState(false);
  const [badge, setBadge] = useState("MH-PI-48213");
  const [state, setState] = useState(statePolice[0]!);
  const [rank, setRank] = useState(ranks[4]!);

  const current = idVerificationSteps[step]!;
  const last = step === idVerificationSteps.length - 1;

  useEffect(() => {
    if (!working) return;
    const t = setTimeout(() => {
      setWorking(false);
      if (last) navigate({ to: "/dashboard" });
      else setStep((s) => s + 1);
    }, 900);
    return () => clearTimeout(t);
  }, [working, last, navigate]);

  return (
    <PhoneFrame>
      <div className="px-[var(--page-pad)] pb-3 pt-[max(1.2rem,env(safe-area-inset-top))]">
        <div className="flex items-center justify-between">
          <LogoWordmark />
          <LangToggle />
        </div>
        <h1 className="mt-4 font-sans text-[1.45rem] font-semibold tracking-tight">Police ID</h1>
        <ol className="mt-5 space-y-1.5" aria-label="Verification steps">
          {idVerificationSteps.map((s, i) => (
            <li key={s.key} className="flex items-center gap-3">
              <span
                className={`flex size-6 items-center justify-center rounded-sm text-[11px] font-semibold ${
                  i < step
                    ? "bg-primary text-primary-foreground"
                    : i === step
                      ? "bg-primary text-primary-foreground"
                      : "bg-secondary text-muted-foreground"
                }`}
              >
                {i < step ? <Check className="size-3.5" /> : i + 1}
              </span>
              <span className={`text-sm ${i === step ? "font-medium text-foreground" : "text-muted-foreground"}`}>
                {s.title}
              </span>
            </li>
          ))}
        </ol>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto px-[var(--page-pad)] pb-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.key}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={motionUi}
          >
            <p className="text-sm leading-relaxed text-muted-foreground">{current.body}</p>

            <div className="mt-5 space-y-3">
              {step === 0 && (
                <>
                  <input
                    value={badge}
                    onChange={(e) => setBadge(e.target.value.toUpperCase())}
                    placeholder="Badge / service number"
                    className="w-full rounded-md bg-card px-4 py-3.5 text-base uppercase shadow-soft outline-none"
                  />
                  <FieldLabel>State Police</FieldLabel>
                  <select
                    value={state}
                    onChange={(e) => setState(e.target.value)}
                    className="w-full rounded-md bg-card px-4 py-3.5 text-base shadow-soft outline-none"
                  >
                    {statePolice.map((s) => (
                      <option key={s}>{s}</option>
                    ))}
                  </select>
                  <select
                    value={rank}
                    onChange={(e) => setRank(e.target.value)}
                    className="w-full rounded-md bg-card px-4 py-3.5 text-base shadow-soft outline-none"
                  >
                    {ranks.map((r) => (
                      <option key={r}>{r}</option>
                    ))}
                  </select>
                </>
              )}

              {step === 1 && (
                <Paper>
                  <ul className="space-y-3 text-sm">
                    {[
                      ["Service number", `${badge} · ${state}`],
                      ["Rank on roster", rank],
                      ["Employment", "Serving · Active"],
                    ].map(([k, v]) => (
                      <li key={k} className="flex items-start justify-between gap-4">
                        <span className="text-muted-foreground">{k}</span>
                        <span className="text-right font-medium">{v}</span>
                      </li>
                    ))}
                  </ul>
                </Paper>
              )}

              {step === 2 && (
                <div className="rounded-[var(--radius)] bg-card p-6 text-center shadow-soft">
                  <div className="mx-auto aspect-[1.6/1] max-w-[16rem] rounded-sm border-2 border-dashed border-primary/40" />
                  <Camera className="mx-auto mt-4 size-6 text-primary" />
                  <p className="mt-2 text-sm font-medium">Place the card in the frame</p>
                  <p className="mt-1 text-sm text-muted-foreground">Front of the departmental ID. Name, rank, PIS.</p>
                </div>
              )}

              {step === 3 && (
                <Paper className="flex flex-col items-center p-8">
                  <div className="size-28 rounded-full border-2 border-primary/35" />
                  <p className="mt-4 text-center text-sm leading-relaxed text-muted-foreground">
                    Hold still. Your face is matched to the service photograph. No animation needed.
                  </p>
                </Paper>
              )}

              {step === 4 && (
                <Paper>
                  <p className="text-sm font-medium">Nodal officer</p>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                    DySP A. Kulkarni · Colaba Division. Counter-approval is logged and auditable.
                  </p>
                  <ul className="mt-4 space-y-2 text-sm">
                    {["Identity authenticated", "Record matched with state HRMS", "Membership eligible"].map((line) => (
                      <li key={line} className="flex items-center gap-2">
                        <Check className="size-3.5 text-success" /> {line}
                      </li>
                    ))}
                  </ul>
                </Paper>
              )}
            </div>
          </motion.div>
        </AnimatePresence>

        <button
          type="button"
          disabled={working}
          onClick={() => setWorking(true)}
          className="hit mt-7 flex w-full items-center justify-center gap-2 rounded-md bg-primary text-sm font-semibold text-primary-foreground disabled:opacity-70"
        >
          {working ? (
            <>
              <Loader2 className="size-4 animate-spin" /> Verifying…
            </>
          ) : last ? (
            "Finish verification"
          ) : (
            "Continue"
          )}
        </button>

        {step > 0 && !working && (
          <button
            type="button"
            onClick={() => setStep((s) => s - 1)}
            className="mt-3 w-full text-center text-sm text-muted-foreground"
          >
            Back
          </button>
        )}
      </div>
    </PhoneFrame>
  );
}
