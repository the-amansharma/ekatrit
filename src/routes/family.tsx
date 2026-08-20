import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { BadgeCheck, Plus } from "lucide-react";
import { AppShell, ScreenHeader, SheetBody, SheetPanel, SheetScrim } from "@/components/rk/AppShell";
import { Paper } from "@/components/rk/Surface";
import { notice } from "@/components/rk/Notice";
import { useLocale } from "@/lib/locale";
import { nominees as seed, relations, prototype, type Nominee } from "@/lib/mockData";

export const Route = createFileRoute("/family")({
  head: () => ({
    meta: [
      { title: "Family — EKATRIT" },
      {
        name: "description",
        content: "One verified nominee receives the full EKATRIT payout. The fund does not split it.",
      },
    ],
  }),
  component: Family,
});

function Family() {
  const { t } = useLocale();
  const [list, setList] = useState<Nominee[]>(seed);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ name: "", relation: relations[0]!, phone: "" });

  const receiver = list.find((n) => n.receivesPayout);
  const others = list.filter((n) => !n.receivesPayout);

  const makeReceiver = (id: string) => {
    const target = list.find((n) => n.id === id);
    if (!target?.verified) {
      notice(t("unverified"));
      return;
    }
    setList(list.map((n) => ({ ...n, receivesPayout: n.id === id })));
    notice(`${target.name} ${t("receiver").toLowerCase()}`);
  };

  const verify = (id: string) => {
    setList(list.map((n) => (n.id === id ? { ...n, verified: true } : n)));
    notice(t("verified"));
  };

  const add = () => {
    if (!form.name) return;
    const name = form.name;
    setList([
      ...list,
      {
        id: crypto.randomUUID(),
        name,
        relation: form.relation,
        phone: form.phone || "+91 —",
        initials: name.slice(0, 2).toUpperCase(),
        verified: false,
        receivesPayout: false,
      },
    ]);
    setForm({ name: "", relation: relations[0]!, phone: "" });
    setOpen(false);
    notice(name);
  };

  return (
    <AppShell>
      <ScreenHeader title={t("familyTitle")} subtitle={t("familySub")} />

      <SheetBody>
        <div className="space-y-4">
          {receiver && (
            <Paper tone="plaque">
              <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-gold">
                {t("receiver")}
              </p>
              <div className="mt-3 flex items-center gap-3">
                <span className="flex size-12 items-center justify-center rounded-[0.9rem] bg-gold/20 font-sans text-sm font-semibold text-gold">
                  {receiver.initials}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="flex items-center gap-1.5 font-display text-xl leading-snug">
                    {receiver.name}
                    <BadgeCheck className="size-4 text-gold" />
                  </p>
                  <p className="text-sm text-primary-foreground/75">
                    {receiver.relation} · {receiver.phone}
                  </p>
                </div>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-primary-foreground/75">{t("familySub")}</p>
            </Paper>
          )}

          <div>
            <p className="mb-2 text-sm font-medium">{t("household")}</p>
            <ul className="space-y-2">
              {others.map((n) => (
                <li key={n.id} className="flex items-center gap-3 rounded-[var(--radius)] bg-card p-4 shadow-soft">
                  <span className="flex size-11 items-center justify-center rounded-full bg-secondary font-sans text-sm font-semibold">
                    {n.initials}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium">{n.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {n.relation} · {n.verified ? t("verified") : t("unverified")}
                    </p>
                  </div>
                  <div className="flex flex-col items-end gap-1">
                    {!n.verified ? (
                      <button type="button" onClick={() => verify(n.id)} className="text-xs font-medium text-primary">
                        {t("verify")}
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => makeReceiver(n.id)}
                        className="text-xs font-medium text-primary"
                      >
                        {t("setReceiver")}
                      </button>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <motion.button
            whileTap={{ scale: 0.98 }}
            onClick={() => setOpen(true)}
            className="hit flex w-full items-center justify-center gap-2 rounded-md bg-secondary text-sm font-medium text-primary"
          >
            <Plus className="size-4" /> {t("addMember")}
          </motion.button>

          <Paper>
            <p className="text-sm font-medium">{t("familyCode")}</p>
            <p className="mt-1 font-mono text-lg tracking-widest">{prototype.familyCode}</p>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{t("familyCodeHint")}</p>
            <Link to="/family-portal" className="mt-3 inline-flex text-sm font-medium text-primary">
              {t("openPortal")}
            </Link>
          </Paper>

          <Link
            to="/claim"
            className="hit flex items-center justify-center rounded-md border border-border bg-card text-sm font-medium"
          >
            {t("claimTitle")}
          </Link>
        </div>
      </SheetBody>

      <AnimatePresence>
        {open && (
          <>
            <SheetScrim onClose={() => setOpen(false)} />
            <SheetPanel>
              <p className="mt-4 font-display text-xl">{t("addMember")}</p>
              <div className="mt-4 space-y-3">
                <input
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Name"
                  className="w-full rounded-md bg-secondary px-4 py-3 text-sm outline-none"
                />
                <select
                  value={form.relation}
                  onChange={(e) => setForm({ ...form, relation: e.target.value })}
                  className="w-full rounded-md bg-secondary px-4 py-3 text-sm outline-none"
                >
                  {relations.map((r) => (
                    <option key={r}>{r}</option>
                  ))}
                </select>
                <input
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="Phone"
                  inputMode="tel"
                  className="w-full rounded-md bg-secondary px-4 py-3 text-sm outline-none"
                />
              </div>
              <motion.button
                whileTap={{ scale: 0.98 }}
                onClick={add}
                className="hit mt-5 w-full rounded-md bg-primary text-sm font-semibold text-primary-foreground"
              >
                Save
              </motion.button>
            </SheetPanel>
          </>
        )}
      </AnimatePresence>
    </AppShell>
  );
}
