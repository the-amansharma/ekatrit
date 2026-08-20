import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowRight, BadgeCheck } from "lucide-react";
import { FieldLabel } from "@/components/rk/Surface";
import { LangToggle, PhoneFrame } from "@/components/rk/AppShell";
import { LogoWordmark } from "@/components/rk/Logo";
import { motionSnap, motionUi } from "@/lib/motion";
import { statePolice } from "@/lib/mockData";

export const Route = createFileRoute("/login")({
  head: () => ({
    meta: [
      { title: "Sign in — EKATRIT" },
      {
        name: "description",
        content: "Verify with your phone number or complete Police ID authentication to access EKATRIT.",
      },
      { property: "og:title", content: "Sign in — EKATRIT" },
      { property: "og:description", content: "Officer verification for the EKATRIT welfare fund." },
    ],
  }),
  component: Login,
});

function Login() {
  const navigate = useNavigate();
  const [mode, setMode] = useState<"phone" | "badge">("phone");
  const [step, setStep] = useState<"entry" | "otp">("entry");
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [seconds, setSeconds] = useState(30);
  const refs = useRef<Array<HTMLInputElement | null>>([]);

  useEffect(() => {
    if (step !== "otp") return;
    setSeconds(30);
    const t = setInterval(() => setSeconds((s) => (s > 0 ? s - 1 : 0)), 1000);
    refs.current[0]?.focus();
    return () => clearInterval(t);
  }, [step]);

  const setDigit = (idx: number, v: string) => {
    const d = v.replace(/\D/g, "").slice(-1);
    const next = [...otp];
    next[idx] = d;
    setOtp(next);
    if (d && idx < 5) refs.current[idx + 1]?.focus();
    if (next.every((x) => x)) setTimeout(() => navigate({ to: "/dashboard" }), 450);
  };

  return (
    <PhoneFrame>
      <div className="px-[var(--page-pad)] pb-4 pt-[max(1.2rem,env(safe-area-inset-top))]">
        <div className="flex items-center justify-between">
          <LogoWordmark />
          <LangToggle />
        </div>
        <h1 className="mt-4 font-sans text-[1.45rem] font-semibold tracking-tight">Sign in</h1>
        <p className="mt-2 text-sm text-muted-foreground">Officer access · Police ID required for new members</p>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto px-[var(--page-pad)] pb-8">
        <AnimatePresence mode="wait">
          {step === "entry" ? (
            <motion.div
              key="entry"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={motionUi}
            >
              <div className="mb-6 grid grid-cols-2 rounded-md bg-card p-1 shadow-soft">
                {(["phone", "badge"] as const).map((m) => (
                  <button
                    key={m}
                    onClick={() => setMode(m)}
                    className={`hit relative rounded-md text-xs font-medium ${mode === m ? "text-primary-foreground" : "text-muted-foreground"}`}
                  >
                    {mode === m && (
                      <motion.span layoutId="auth-tab" transition={motionSnap} className="absolute inset-0 rounded-md bg-primary" />
                    )}
                    <span className="relative">{m === "phone" ? "Phone number" : "Police ID"}</span>
                  </button>
                ))}
              </div>

              {mode === "phone" ? (
                <div>
                  <FieldLabel>Registered mobile number</FieldLabel>
                  <div className="mt-2 flex items-center rounded-md bg-card px-4 shadow-soft">
                    <span className="text-sm text-muted-foreground">+91</span>
                    <input
                      inputMode="numeric"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))}
                      placeholder="98204 41120"
                      className="w-full bg-transparent px-3 py-3.5 text-base outline-none"
                    />
                  </div>
                  <p className="mt-2 text-xs text-muted-foreground">A 6-digit verification code will be sent by SMS.</p>
                </div>
              ) : (
                <div className="space-y-4">
                  <div>
                    <FieldLabel>Badge / service number</FieldLabel>
                    <input
                      placeholder="MH-PI-48213"
                      className="mt-2 w-full rounded-md bg-card px-4 py-3.5 text-base uppercase shadow-soft outline-none"
                    />
                  </div>
                  <div>
                    <FieldLabel>State Police</FieldLabel>
                    <select className="mt-2 w-full rounded-md bg-card px-4 py-3.5 text-base shadow-soft outline-none">
                      <optgroup label="State Police">
                        {statePolice.map((s) => (
                          <option key={s}>{s}</option>
                        ))}
                      </optgroup>
                    </select>
                  </div>
                  <p className="flex items-center gap-2 text-xs text-success">
                    <BadgeCheck className="size-4" /> Verified against state police HRMS records
                  </p>
                </div>
              )}

              <motion.button
                whileTap={{ scale: 0.985 }}
                onClick={() => (mode === "badge" ? navigate({ to: "/verify-id" }) : setStep("otp"))}
                className="hit mt-7 flex w-full items-center justify-center gap-2 rounded-md bg-primary text-sm font-semibold text-primary-foreground"
              >
                {mode === "badge" ? "Start Police ID verification" : "Send verification code"}{" "}
                <ArrowRight className="size-4" />
              </motion.button>

              <button
                onClick={() => navigate({ to: "/verify-id" })}
                className="mt-4 w-full text-center text-sm text-muted-foreground"
              >
                New to EKATRIT? <span className="font-semibold text-primary">Authenticate your Police ID</span>
              </button>
            </motion.div>
          ) : (
            <motion.div
              key="otp"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={motionUi}
            >
              <h2 className="text-xl">Enter verification code</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Sent to +91 {phone || "98204 41120"} ·{" "}
                <button onClick={() => setStep("entry")} className="font-medium text-primary">
                  Change
                </button>
              </p>

              <div className="mt-6 flex gap-2">
                {otp.map((d, idx) => (
                  <input
                    key={idx}
                    ref={(el) => {
                      refs.current[idx] = el;
                    }}
                    value={d}
                    inputMode="numeric"
                    onChange={(e) => setDigit(idx, e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Backspace" && !otp[idx] && idx > 0) refs.current[idx - 1]?.focus();
                    }}
                    className="h-14 w-full rounded-md bg-card text-center font-sans text-xl shadow-soft outline-none"
                  />
                ))}
              </div>

              <p className="mt-4 text-xs text-muted-foreground">
                {seconds > 0
                  ? `Resend code in 00:${String(seconds).padStart(2, "0")}`
                  : "Didn't receive it? Resend code"}
              </p>

              <motion.button
                whileTap={{ scale: 0.985 }}
                onClick={() => navigate({ to: "/dashboard" })}
                className="hit mt-7 w-full rounded-md bg-primary text-sm font-semibold text-primary-foreground"
              >
                Verify & continue
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </PhoneFrame>
  );
}
