import { createContext, useContext, useMemo, useState, type ReactNode } from "react";

export type Lang = "en" | "hi";

const copy = {
  en: {
    demo: "Prototype — figures and payments are illustrative, not live.",
    lang: "हिंदी",
    navHome: "Home",
    navPay: "Pay",
    navFamily: "Family",
    navYou: "You",
    covered: "Your family is covered",
    coveredHint: "Cover holds while this month is paid, then 15 days’ grace. After that it pauses until the next contribution.",
    whyAmount: "Why this amount",
    whyBody:
      "Not a fixed fee. ₹50,00,000 for each family in the fund this month, divided among verified members.",
    thisMonth: "This month",
    becauseCases: "because three families are in the fund.",
    payNow: "Pay now",
    alreadyPaid: "Already paid",
    standWith: "This month you stand with",
    theFund: "The fund",
    ledgerTitle: "Your ledger",
    paid: "Paid",
    due: "Due",
    memoriam: "In memoriam",
    memoriamHint: "The nominee was paid.",
    familyTitle: "Your family",
    familySub: "One verified person receives the full amount. EKATRIT does not split it.",
    receiver: "Receives the payout",
    household: "Family — not a payout split",
    setReceiver: "Make receiver",
    verify: "Verify (demo)",
    verified: "Verified",
    unverified: "Not verified yet",
    addMember: "Add family member",
    familyCode: "Family access code",
    familyCodeHint: "Share only with the receiver. They open the family portal with this code and their phone.",
    openPortal: "Open family portal",
    claimTitle: "If something happens",
    claimSub: "How the verified receiver claims. EKATRIT pays them directly.",
    helpline: "Nodal desk (demo)",
    illustrative: "Illustrative for this prototype",
    portalTitle: "Family portal",
    portalSub: "For the registered receiver only.",
    noClaim: "There is no open claim for this officer.",
    startClaim: "Start a claim",
    docs: "Usually already on file: nominee ID and bank. The unit confirms the incident. Trustees transfer to this account only.",
    status: "Status",
    officerView: "Officer view",
    continue: "Continue",
    trustTitle: "Trust",
    trustSub: "Who holds the pact, how ₹x is calculated, where money would sit.",
    howShare: "How this month’s share is made",
    missMonth: "If you miss a month",
    fakeClaim: "If a claim is not genuine",
    payTitle: "Pay",
    paySub: "Your share goes to the families in the fund this month.",
    casesTitle: "This month’s families",
    contributionFor: "Contribution is for",
    nomineePaid: "Nominee received the cover amount.",
  },
  hi: {
    demo: "प्रोटोटाइप — आँकड़े और भुगतान उदाहरण हैं, लाइव नहीं।",
    lang: "EN",
    navHome: "होम",
    navPay: "भुगतान",
    navFamily: "परिवार",
    navYou: "आप",
    covered: "आपका परिवार सुरक्षित है",
    coveredHint: "इस महीने के भुगतान तक कवर रहता है, फिर 15 दिन की छूट। उसके बाद अगले योगदान तक रुक जाता है।",
    whyAmount: "यह राशि क्यों",
    whyBody: "कोई तय शुल्क नहीं। इस महीने निधि में प्रत्येक परिवार के लिए ₹50,00,000, सत्यापित सदस्यों में बाँटा जाता है।",
    thisMonth: "इस महीने",
    becauseCases: "क्योंकि तीन परिवार निधि में हैं।",
    payNow: "अभी भुगतान करें",
    alreadyPaid: "भुगतान हो चुका",
    standWith: "इस महीने आप इनके साथ खड़े हैं",
    theFund: "निधि",
    ledgerTitle: "आपकी पंजी",
    paid: "भुगतान",
    due: "बकाया",
    memoriam: "स्मरण",
    memoriamHint: "नामांकित व्यक्ति को राशि मिली।",
    familyTitle: "आपका परिवार",
    familySub: "एक सत्यापित व्यक्ति को पूरी राशि मिलती है। एकत्रित इसे बाँटता नहीं।",
    receiver: "भुगतान इन्हीं को",
    household: "परिवार — राशि का बँटवारा नहीं",
    setReceiver: "इन्हें प्राप्तकर्ता बनाएँ",
    verify: "सत्यापित करें (डेमो)",
    verified: "सत्यापित",
    unverified: "अभी सत्यापित नहीं",
    addMember: "सदस्य जोड़ें",
    familyCode: "पारिवारिक कोड",
    familyCodeHint: "केवल प्राप्तकर्ता के साथ बाँटें। वे इसी कोड और फ़ोन से पोर्टल खोलेंगे।",
    openPortal: "पारिवारिक पोर्टल",
    claimTitle: "यदि कुछ हो जाए",
    claimSub: "सत्यापित प्राप्तकर्ता दावा कैसे करे। राशि सीधे उन्हीं के खाते में जाती है।",
    helpline: "नोडल डेस्क (डेमो)",
    illustrative: "इस प्रोटोटाइप के लिए उदाहरण",
    portalTitle: "पारिवारिक पोर्टल",
    portalSub: "केवल पंजीकृत प्राप्तकर्ता के लिए।",
    noClaim: "इस अधिकारी का कोई खुला दावा नहीं है।",
    startClaim: "दावा शुरू करें",
    docs: "आमतौर पर पहले से फ़ाइल पर: पहचान और बैंक। इकाई घटना की पुष्टि करती है। ट्रस्टी केवल इसी खाते में भेजते हैं।",
    status: "स्थिति",
    officerView: "अधिकारी दृश्य",
    continue: "आगे बढ़ें",
    trustTitle: "विश्वास",
    trustSub: "पैक्ट कौन संभालता है, ₹x कैसे बनता है, धन कहाँ रहेगा।",
    howShare: "इस महीने का हिस्सा कैसे बनता है",
    missMonth: "यदि एक महीना छूट जाए",
    fakeClaim: "यदि दावा सत्य नहीं",
    payTitle: "भुगतान",
    paySub: "आपका हिस्सा इस महीने निधि में परिवारों के लिए है।",
    casesTitle: "इस महीने के परिवार",
    contributionFor: "योगदान इनके लिए",
    nomineePaid: "नामांकित व्यक्ति को कवर राशि मिली।",
  },
} as const;

type Key = keyof typeof copy.en;

const Ctx = createContext<{
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (k: Key) => string;
} | null>(null);

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>("en");
  const value = useMemo(
    () => ({
      lang,
      setLang,
      t: (k: Key) => copy[lang][k],
    }),
    [lang],
  );
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useLocale() {
  const ctx = useContext(Ctx);
  if (!ctx) {
    return {
      lang: "en" as Lang,
      setLang: (_l: Lang) => {},
      t: (k: Key) => copy.en[k],
    };
  }
  return ctx;
}
