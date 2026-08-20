import { useState } from "react";
import { motion } from "motion/react";
import { Phone, RefreshCw } from "lucide-react";
import { officer, nominees } from "@/lib/mockData";
import { LogoMark } from "@/components/rk/Logo";
import { images } from "@/lib/images";

export function IdCard() {
  const [flipped, setFlipped] = useState(false);
  const receiver = nominees.find((n) => n.receivesPayout);

  return (
    <div className="[perspective:1600px]">
      <motion.button
        type="button"
        onClick={() => setFlipped((f) => !f)}
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="relative block h-[17.5rem] w-full text-left [transform-style:preserve-3d]"
        aria-label={flipped ? "Flip identity card to front" : "Flip identity card to see payout receiver"}
      >
        {/* Front */}
        <div className="absolute inset-0 flex flex-col overflow-hidden rounded-[var(--radius)] bg-card p-4 shadow-soft ring-1 ring-gold/25 [backface-visibility:hidden]">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <LogoMark className="h-10 w-auto max-w-[6.75rem]" />
              <p className="mt-1 text-[10px] font-medium tracking-wide text-muted-foreground">
                Member Identity Card
              </p>
            </div>
            <span className="inline-flex items-center gap-1 rounded-full bg-gold-soft px-2 py-1 text-[10px] font-medium text-primary">
              <RefreshCw className="size-3" /> Tap
            </span>
          </div>

          <div className="mt-3 flex min-h-0 flex-1 items-center gap-3">
            <img
              src={images.portrait}
              alt={officer.name}
              loading="lazy"
              width={640}
              height={640}
              className="size-[4.75rem] shrink-0 rounded-[0.85rem] object-cover ring-2 ring-gold/45"
            />
            <div className="min-w-0">
              <p className="font-display text-[1.2rem] leading-tight text-foreground">{officer.name}</p>
              <p className="mt-0.5 text-xs font-medium text-gold">{officer.rank}</p>
              <p className="mt-0.5 text-[11px] text-muted-foreground">{officer.department}</p>
            </div>
          </div>

          <div className="mt-auto flex items-end justify-between gap-3 border-t border-border/80 pt-3">
            <div className="min-w-0">
              <p className="text-[10px] font-medium uppercase tracking-widest text-muted-foreground">
                Service No.
              </p>
              <p className="mt-0.5 truncate font-mono text-sm font-medium text-foreground">{officer.badgeNo}</p>
            </div>
            <div
              aria-hidden
              className="grid size-11 shrink-0 grid-cols-4 gap-[2px] rounded-md bg-primary p-1.5"
            >
              {Array.from({ length: 16 }).map((_, i) => (
                <span
                  key={i}
                  className={i % 3 === 0 || i % 5 === 0 ? "rounded-[1px] bg-gold" : "rounded-[1px] bg-primary-deep"}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Back */}
        <div className="absolute inset-0 flex flex-col overflow-hidden rounded-[var(--radius)] bg-card p-4 shadow-soft ring-1 ring-gold/25 [backface-visibility:hidden] [transform:rotateY(180deg)]">
          <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-gold">Payout receiver</p>
          <p className="mt-2 font-display text-xl leading-snug">{receiver?.name}</p>
          <p className="mt-1 text-sm text-muted-foreground">Full amount · EKATRIT does not split</p>
          <div className="mt-4 flex-1 border-t border-border pt-3 text-sm">
            <p className="flex items-center gap-2 text-foreground">
              <Phone className="size-4 text-primary" /> {officer.emergencyContact}
            </p>
            <p className="mt-2 text-xs text-muted-foreground">
              Blood group {officer.bloodGroup} · Member since {officer.memberSince}
            </p>
          </div>
          <p className="mt-auto pt-2 text-[11px] text-muted-foreground">Cover up to ₹50,00,000 · Tap to flip</p>
        </div>
      </motion.button>
    </div>
  );
}
