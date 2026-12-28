"use client";

import React, { useMemo, useState } from "react";
import {
  CheckCircle2,
  Eye,
  Lock,
  RotateCcw,
  ScanSearch,
  ShieldCheck,
  Sparkles,
  WifiOff,
  Wrench,
} from "lucide-react";

interface QaIssue {
  id: string;
  category: "WORDS" | "DATE" | "READABILITY" | "STYLE";
  title: string;
  detail: string;
  find?: string;
  replace?: string;
  field: "headline" | "subline" | "offer" | "dateLine" | "footer" | "malayalam";
  fixType: "text" | "fontSize";
  severity: number;
}

const DICTIONARY_FIXES: { find: string; replace: string; detail: string; field: QaIssue["field"]; category: QaIssue["category"] }[] = [
  { find: "Diwli", replace: "Diwali", detail: "Common festive spelling typo detected.", field: "headline", category: "WORDS" },
  { find: "of on all", replace: "off on all", detail: "Spelt right, wrong word for discount context.", field: "offer", category: "WORDS" },
  { find: "31 November", replace: "30 November", detail: "November has at most 30 days. Confirm the intended date.", field: "dateLine", category: "DATE" },
  { find: "ഉൽഘാടനം", replace: "ഉദ്ഘാടനം", detail: "A commonly misspelt Malayalam word.", field: "malayalam", category: "WORDS" },
  { find: "സമ്മാനങൾ", replace: "സമ്മാനങ്ങൾ", detail: "Missing conjunct 'ങ്ങ' in Malayalam.", field: "malayalam", category: "WORDS" },
  { find: "Recieve", replace: "Receive", detail: "Standard English spelling error.", field: "subline", category: "WORDS" },
];

export default function EaziQaPage() {
  const [headline, setHeadline] = useState("Happy Diwli");
  const [subline, setSubline] = useState("Grand Showroom Opening");
  const [malayalam, setMalayalam] = useState("ദീപാവലി ആശംസകൾ • ഷോറൂം ഉൽഘാടനം • ആകർഷകമായ സമ്മാനങൾ");
  const [offer, setOffer] = useState("Get 50% of on all sarees");
  const [dateLine, setDateLine] = useState("Offer valid till 31 November");
  const [footer, setFooter] = useState("Terms and conditions apply • www.bluefern.example");
  const [footerSizePx, setFooterSizePx] = useState(16);

  const [ignoredIds, setIgnoredIds] = useState<string[]>([]);
  const [allowedWords, setAllowedWords] = useState<string[]>([]);
  const [locatedField, setLocatedField] = useState<QaIssue["field"] | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const notify = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2600);
  };

  const issues = useMemo<QaIssue[]>(() => {
    const found: QaIssue[] = [];
    const fields = { headline, subline, offer, dateLine, footer, malayalam };

    DICTIONARY_FIXES.forEach((rule) => {
      if (allowedWords.includes(rule.find)) return;
      const val = fields[rule.field];
      if (val.includes(rule.find)) {
        const id = `rule-${rule.find}`;
        if (!ignoredIds.includes(id)) {
          found.push({
            id,
            category: rule.category,
            title: `${rule.find} → ${rule.replace}`,
            detail: rule.detail,
            find: rule.find,
            replace: rule.replace,
            field: rule.field,
            fixType: "text",
            severity: 1.6,
          });
        }
      }
    });

    if (footerSizePx < 24 && !ignoredIds.includes("font-footer")) {
      found.push({
        id: "font-footer",
        category: "READABILITY",
        title: `Text is too small (${footerSizePx} px)`,
        detail: "Terms and conditions apply is hard to read in print. Make it at least 24 px.",
        field: "footer",
        fixType: "fontSize",
        severity: 1.6,
      });
    }

    return found;
  }, [headline, subline, offer, dateLine, footer, malayalam, footerSizePx, ignoredIds, allowedWords]);

  const score = Math.max(2, Math.min(10, Math.round((10 - issues.reduce((s, i) => s + i.severity, 0)) * 2) / 2));

  const fixIssue = (issue: QaIssue) => {
    if (issue.fixType === "fontSize") {
      setFooterSizePx(24);
      notify("Fixed footer font size to 24px!");
      return;
    }
    if (!issue.find || !issue.replace) return;
    if (issue.field === "headline") setHeadline((v) => v.replace(issue.find!, issue.replace!));
    if (issue.field === "subline") setSubline((v) => v.replace(issue.find!, issue.replace!));
    if (issue.field === "offer") setOffer((v) => v.replace(issue.find!, issue.replace!));
    if (issue.field === "dateLine") setDateLine((v) => v.replace(issue.find!, issue.replace!));
    if (issue.field === "malayalam") setMalayalam((v) => v.replace(issue.find!, issue.replace!));
    if (issue.field === "footer") setFooter((v) => v.replace(issue.find!, issue.replace!));
    setLocatedField(issue.field);
    notify(`Fixed "${issue.find}" → "${issue.replace}"`);
  };

  const resetDemo = () => {
    setHeadline("Happy Diwli");
    setSubline("Grand Showroom Opening");
    setMalayalam("ദീപാവലി ആശംസകൾ • ഷോറൂം ഉൽഘാടനം • ആകർഷകമായ സമ്മാനങൾ");
    setOffer("Get 50% of on all sarees");
    setDateLine("Offer valid till 31 November");
    setFooterSizePx(16);
    setIgnoredIds([]);
    setAllowedWords([]);
    setLocatedField(null);
    notify("Reset sample festive poster");
  };

  // Gauge angle: 2/10 -> left, 10/10 -> right
  const gaugeAngle = -90 + ((score - 0) / 10) * 180;

  return (
    <div className="min-h-screen bg-[#E3EBF0] pb-12">
      <header className="sticky top-0 z-30 bg-[#0B5374] text-white shadow-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#EAB308] text-[#0B5374]">
              <ScanSearch className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-base font-extrabold">EaziQA — Creative Doctor</h1>
              <p className="text-[11px] text-[#99DBE5]">
                Offline English + Malayalam Poster &amp; Print Pre-Flight Doctor
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="hidden items-center gap-1 rounded-full bg-white/10 px-3 py-1 text-[11px] font-bold text-[#99DBE5] sm:inline-flex">
              <WifiOff className="h-3.5 w-3.5" /> 100% Offline Safe
            </span>
            <button
              onClick={resetDemo}
              className="inline-flex items-center gap-1 rounded-full bg-[#EAB308] px-3.5 py-1.5 text-xs font-extrabold text-[#0B5374]"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Reset Sample
            </button>
          </div>
        </div>
      </header>

      {toast && (
        <div className="fixed left-1/2 top-16 z-50 -translate-x-1/2 rounded-full bg-[#0B5374] px-5 py-2 text-xs font-bold text-white shadow-xl ring-2 ring-[#EAB308]">
          {toast}
        </div>
      )}

      <main className="mx-auto grid max-w-6xl gap-6 px-4 pt-6 lg:grid-cols-12">
        {/* LEFT: Live Poster Canvas */}
        <div className="lg:col-span-7 space-y-4">
          <div className="relative overflow-hidden rounded-[2rem] border-4 border-white bg-gradient-to-br from-[#0B5374] via-[#0B5374] to-[#5CB2C7] p-8 text-center text-white shadow-2xl">
            <p className="text-xs font-extrabold uppercase tracking-[0.25em] text-[#99DBE5]">BLUEFERN SHOWROOM</p>

            <h2
              className={`mt-4 text-4xl font-black tracking-tight sm:text-5xl transition ${
                locatedField === "headline" ? "rounded-2xl bg-[#EAB308]/25 p-2 ring-4 ring-[#EAB308]" : ""
              }`}
            >
              {headline}
            </h2>

            <p className="mt-2 text-sm font-semibold text-[#99DBE5]">{subline}</p>

            <p
              className={`mt-5 rounded-2xl bg-white/10 px-4 py-3 text-base font-bold leading-relaxed transition ${
                locatedField === "malayalam" ? "ring-4 ring-[#EAB308]" : ""
              }`}
            >
              {malayalam}
            </p>

            <div
              className={`mx-auto mt-6 inline-block rounded-full bg-[#EAB308] px-7 py-3 text-lg font-black text-[#0B5374] shadow-lg transition ${
                locatedField === "offer" ? "scale-105 ring-4 ring-white" : ""
              }`}
            >
              {offer}
            </div>

            <p
              className={`mt-4 font-mono text-sm font-bold text-[#99DBE5] transition ${
                locatedField === "dateLine" ? "inline-block rounded-lg bg-[#EAB308]/30 px-3 py-1 ring-2 ring-[#EAB308]" : ""
              }`}
            >
              {dateLine}
            </p>

            <p
              style={{ fontSize: `${Math.max(11, Math.round(footerSizePx * 0.72))}px` }}
              className={`mt-8 border-t border-white/20 pt-3 text-white/80 transition ${
                locatedField === "footer" ? "rounded-lg bg-[#EAB308]/30 p-2 ring-2 ring-[#EAB308]" : ""
              }`}
            >
              {footer} ({footerSizePx} px)
            </p>
          </div>

          {/* Privacy Guarantee Pill */}
          <div className="flex items-center justify-between rounded-2xl bg-white px-5 py-3 text-xs font-bold text-[#0B5374] shadow-sm">
            <span className="flex items-center gap-2">
              <Lock className="h-4 w-4 text-[#5CB2C7]" /> Your design never leaves this device.
            </span>
            <span className="flex items-center gap-1 text-[#5CB2C7]">
              <ShieldCheck className="h-4 w-4" /> Zero cloud uploads
            </span>
          </div>
        </div>

        {/* RIGHT: Creative Doctor Score Gauge & Issue Cards */}
        <div className="lg:col-span-5 space-y-4">
          <div className="rounded-3xl bg-white p-6 text-center shadow-sm">
            <p className="text-xs font-extrabold uppercase tracking-wider text-[#5CB2C7]">Design Health Score</p>

            {/* SVG Semi-circle Gauge */}
            <svg viewBox="0 0 200 115" className="mx-auto mt-2 w-56">
              <path d="M 20 100 A 80 80 0 0 1 73 25" fill="none" stroke="#EF4444" strokeWidth="18" strokeLinecap="round" />
              <path d="M 79 23 A 80 80 0 0 1 121 23" fill="none" stroke="#EAB308" strokeWidth="18" strokeLinecap="round" />
              <path d="M 127 25 A 80 80 0 0 1 180 100" fill="none" stroke="#5CB2C7" strokeWidth="18" strokeLinecap="round" />
              <g transform={`translate(100,100) rotate(${gaugeAngle})`}>
                <line x1="0" y1="0" x2="0" y2="-62" stroke="#0B5374" strokeWidth="5" strokeLinecap="round" />
                <circle cx="0" cy="0" r="8" fill="#0B5374" />
              </g>
            </svg>

            <div className="-mt-3 flex items-baseline justify-center gap-1">
              <span className="font-mono text-4xl font-black text-[#0B5374]">{score}</span>
              <span className="font-mono text-lg font-bold text-[#5CB2C7]">/10</span>
            </div>
            <p className="mt-1 text-xs font-semibold text-[#0B5374]/65">
              {issues.length === 0 ? "Print-ready perfection! Send to press." : `${issues.length} thing(s) to fix before printing`}
            </p>
          </div>

          <div className="space-y-3">
            {issues.length === 0 ? (
              <div className="rounded-3xl bg-[#0B5374] p-6 text-center text-white shadow-lg">
                <CheckCircle2 className="mx-auto h-10 w-10 text-[#EAB308]" />
                <h3 className="mt-2 text-lg font-black">10/10 — Ready to Print!</h3>
                <p className="mt-1 text-xs text-[#99DBE5]">No spelling, date, Malayalam, or readability issues found.</p>
              </div>
            ) : (
              issues.map((issue) => (
                <div key={issue.id} className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-[#99DBE5]/60">
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-[#99DBE5]/50 px-2.5 py-0.5 text-[10px] font-extrabold text-[#0B5374]">
                      {issue.category}
                    </span>
                    <Sparkles className="h-4 w-4 text-[#EAB308]" />
                  </div>
                  <h4 className="mt-2 text-sm font-black text-[#0B5374]">{issue.title}</h4>
                  <p className="mt-1 text-xs text-[#0B5374]/70">{issue.detail}</p>

                  <div className="mt-3 flex flex-wrap gap-2">
                    <button
                      onClick={() => fixIssue(issue)}
                      className="inline-flex items-center gap-1 rounded-xl bg-[#EAB308] px-3.5 py-1.5 text-xs font-extrabold text-[#0B5374]"
                    >
                      <Wrench className="h-3.5 w-3.5" /> Fix
                    </button>
                    <button
                      onClick={() => setLocatedField(issue.field)}
                      className="inline-flex items-center gap-1 rounded-xl bg-[#0B5374] px-3 py-1.5 text-xs font-bold text-white"
                    >
                      <Eye className="h-3.5 w-3.5" /> Locate
                    </button>
                    <button
                      onClick={() => setIgnoredIds((p) => [...p, issue.id])}
                      className="rounded-xl bg-[#E3EBF0] px-3 py-1.5 text-xs font-bold text-[#0B5374]"
                    >
                      Ignore
                    </button>
                    {issue.find && (
                      <button
                        onClick={() => setAllowedWords((p) => [...p, issue.find!])}
                        className="rounded-xl bg-[#E3EBF0] px-3 py-1.5 text-xs font-semibold text-[#0B5374]/70"
                      >
                        Allow word
                      </button>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
