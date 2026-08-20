import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { LangToggle, PhoneFrame } from "@/components/rk/AppShell";
import { LogoLockup } from "@/components/rk/Logo";
import { images } from "@/lib/images";
import { motionUi } from "@/lib/motion";
import { contributionModel } from "@/lib/mockData";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "EKATRIT — Police Welfare & Family Security" },
      {
        name: "description",
        content:
          "A mutual-aid corpus for Indian police officers. Monthly contribution varies. Families receive up to ₹50,00,000.",
      },
    ],
  }),
  component: Onboarding,
});

const slides = [
  {
    kicker: "The pact",
    title: "Every officer protects the nation.",
    highlight: "We protect their family.",
    body: null as string | null,
    photo: true,
  },
  {
    kicker: "This month",
    title: "No fixed fee.",
    highlight: `Your share is ₹${contributionModel.thisMonth}.`,
    body: "Because three families are in the fund. The rest of the force pays together.",
    photo: false,
  },
  {
    kicker: "Cover",
    title: "Up to ₹50,00,000",
    highlight: "paid to the verified nominee.",
    body: "EKATRIT does not split the amount among family.",
    photo: false,
  },
];

function Onboarding() {
  const [i, setI] = useState(0);
  const slide = slides[i]!;
  const last = i === slides.length - 1;

  return (
    <PhoneFrame>
      <div className="relative flex min-h-0 flex-1 flex-col bg-background">
        {slide.photo && (
          <>
            <img
              src={images.hero}
              alt="An Indian police officer standing with his family at dusk"
              width={1024}
              height={1280}
              className="absolute inset-0 size-full object-cover object-[50%_18%] opacity-70"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
          </>
        )}

        <div className="relative z-10 flex items-center justify-between gap-3 px-[var(--page-pad)] pt-[max(1.2rem,env(safe-area-inset-top))]">
          <LogoLockup className="h-14 max-w-[10rem]" />
          <div className="flex shrink-0 items-center gap-1">
            <LangToggle />
            <Link to="/login" className="px-2 text-sm font-medium text-primary">
              Skip
            </Link>
          </div>
        </div>

        <div className="relative z-10 mt-auto px-[var(--page-pad)] pb-[max(1.5rem,env(safe-area-inset-bottom))]">
          <div className="rounded-[1.35rem] bg-card/95 p-[clamp(1.2rem,4vw,1.6rem)] shadow-card ring-1 ring-gold/30 backdrop-blur-sm">
            <AnimatePresence mode="wait">
              <motion.div
                key={i}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={motionUi}
              >
                <p className="text-sm text-muted-foreground">{slide.kicker}</p>
                <h1 className="mt-2 font-display text-[clamp(1.65rem,6.6vw,2.15rem)] leading-[1.12]">
                  {slide.title}
                  <span className="mt-1 block text-primary">{slide.highlight}</span>
                </h1>
                {slide.body && <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">{slide.body}</p>}
              </motion.div>
            </AnimatePresence>

            <div className="mt-6 flex items-center gap-2">
              {slides.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setI(idx)}
                  aria-label={`Go to slide ${idx + 1}`}
                  className={`h-1 rounded-full ${idx === i ? "w-8 bg-primary" : "w-2 bg-border"}`}
                />
              ))}
            </div>

            <div className="mt-5">
              {last ? (
                <Link
                  to="/verify-id"
                  className="hit flex items-center justify-center rounded-[1.05rem] bg-primary text-sm font-semibold text-primary-foreground shadow-card"
                >
                  Verify Police ID
                </Link>
              ) : (
                <button
                  type="button"
                  onClick={() => setI(i + 1)}
                  className="hit w-full rounded-[1.05rem] bg-primary text-sm font-semibold text-primary-foreground shadow-card"
                >
                  Continue
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </PhoneFrame>
  );
}
