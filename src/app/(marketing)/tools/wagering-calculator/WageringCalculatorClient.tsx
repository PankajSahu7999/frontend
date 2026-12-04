"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import {
  Calculator,
  Sparkles,
  Check,
  Copy,
  AlertTriangle,
  TrendingUp,
  ArrowRight,
  Info,
  Code2,
} from "lucide-react";

type WageringBasis = "bonus" | "deposit_plus_bonus";

export default function WageringCalculatorClient() {
  const [deposit, setDeposit] = useState<number>(100);
  const [bonusPercent, setBonusPercent] = useState<number>(100);
  const [wageringMultiplier, setWageringMultiplier] = useState<number>(35);
  const [basis, setBasis] = useState<WageringBasis>("bonus");
  const [contribution, setContribution] = useState<number>(100);
  const [rtp, setRtp] = useState<number>(96.2);
  const [betSize, setBetSize] = useState<number>(2);
  const [copiedEmbed, setCopiedEmbed] = useState(false);

  const results = useMemo(() => {
    const safeDeposit = Math.max(0, Number(deposit) || 0);
    const safeBonusPct = Math.max(0, Number(bonusPercent) || 0);
    const safeMultiplier = Math.max(0, Number(wageringMultiplier) || 0);
    const safeContribution = Math.max(1, Math.min(100, Number(contribution) || 100));
    const safeRtp = Math.max(50, Math.min(99.9, Number(rtp) || 96));
    const safeBet = Math.max(0.1, Number(betSize) || 1);

    const bonusAmount = (safeDeposit * safeBonusPct) / 100;
    const totalBankroll = safeDeposit + bonusAmount;
    const wageringBase = basis === "bonus" ? bonusAmount : safeDeposit + bonusAmount;
    const effectivePlaythrough = (wageringBase * safeMultiplier) / (safeContribution / 100);
    const houseEdge = (100 - safeRtp) / 100;
    const expectedLoss = effectivePlaythrough * houseEdge;
    const expectedValue = bonusAmount - expectedLoss;
    const estimatedSpins = Math.ceil(effectivePlaythrough / safeBet);

    let verdict: { label: string; color: string; bg: string; desc: string };
    if (expectedValue > 0) {
      verdict = {
        label: "Positive EV (+EV) Offer",
        color: "text-emerald-700",
        bg: "bg-emerald-50 border-emerald-200",
        desc: "Statistically favorable bonus terms on high-RTP slots.",
      };
    } else if (expectedValue > -bonusAmount * 0.5) {
      verdict = {
        label: "Standard / Moderate Rollover",
        color: "text-amber-700",
        bg: "bg-amber-50 border-amber-200",
        desc: "Playable bonus, though expected house edge slightly exceeds bonus credit.",
      };
    } else {
      verdict = {
        label: "High Rollover (-EV)",
        color: "text-rose-700",
        bg: "bg-rose-50 border-rose-200",
        desc: "Very high playthrough requirement relative to bonus value. Check max-bet rules.",
      };
    }

    return {
      bonusAmount,
      totalBankroll,
      effectivePlaythrough,
      expectedLoss,
      expectedValue,
      estimatedSpins,
      verdict,
    };
  }, [deposit, bonusPercent, wageringMultiplier, basis, contribution, rtp, betSize]);

  const embedSnippet = `<a href="https://casinoreviewsbook.com/tools/wagering-calculator" target="_blank" rel="noopener">Casino Bonus Wagering &amp; EV Calculator by Casino Reviews Book</a>`;

  const handleCopyEmbed = async () => {
    try {
      await navigator.clipboard.writeText(embedSnippet);
      setCopiedEmbed(true);
      setTimeout(() => setCopiedEmbed(false), 2500);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-10 space-y-10">
      {/* Header */}
      <div className="rounded-3xl bg-gradient-to-br from-[#EEF4FF] via-[#F8FAFC] to-[#F0FDF4] border border-[#DBEAFE] p-6 sm:p-10">
        <div className="inline-flex items-center gap-1.5 rounded-full bg-white border border-[#BFDBFE] px-3.5 py-1 text-[11px] font-bold uppercase text-[#1D4ED8] mb-4">
          <Calculator className="w-3.5 h-3.5" />
          <span>Free iGaming Player Tool &bull; Updated 2026</span>
        </div>
        <h1 className="font-poppins text-3xl sm:text-4xl font-extrabold text-[#0F172A] leading-tight mb-3">
          Casino Bonus Wagering &amp; Expected Value (EV) Calculator
        </h1>
        <p className="text-sm sm:text-base text-[#475467] max-w-3xl leading-relaxed">
          Calculate exact rollover playthrough requirements, expected statistical return (EV), and estimated spins needed before claiming any online casino welcome bonus or free spins package.
        </p>
      </div>

      {/* Interactive Calculator Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Inputs */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-[#E2E8F0] p-6 shadow-xs space-y-5">
          <h2 className="font-poppins text-lg font-bold text-[#0F172A] flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-[#2E68FB]" />
            Enter Bonus &amp; Game Parameters
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-[#334155] mb-1.5">
                Deposit Amount ($)
              </label>
              <input
                type="number"
                min={0}
                value={deposit}
                onChange={(e) => setDeposit(Number(e.target.value))}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] text-sm font-semibold text-[#0F172A] focus:outline-none focus:border-[#2E68FB]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#334155] mb-1.5">
                Bonus Match (%)
              </label>
              <input
                type="number"
                min={0}
                value={bonusPercent}
                onChange={(e) => setBonusPercent(Number(e.target.value))}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] text-sm font-semibold text-[#0F172A] focus:outline-none focus:border-[#2E68FB]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#334155] mb-1.5">
                Wagering Multiplier (x)
              </label>
              <input
                type="number"
                min={0}
                value={wageringMultiplier}
                onChange={(e) => setWageringMultiplier(Number(e.target.value))}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] text-sm font-semibold text-[#0F172A] focus:outline-none focus:border-[#2E68FB]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#334155] mb-1.5">
                Wagering Applies To
              </label>
              <select
                value={basis}
                onChange={(e) => setBasis(e.target.value as WageringBasis)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] text-sm font-semibold text-[#0F172A] bg-white focus:outline-none focus:border-[#2E68FB]"
              >
                <option value="bonus">Bonus Only (B &times; Rollover)</option>
                <option value="deposit_plus_bonus">
                  Deposit + Bonus ((D + B) &times; Rollover)
                </option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#334155] mb-1.5">
                Game Weighting / Contribution (%)
              </label>
              <select
                value={contribution}
                onChange={(e) => setContribution(Number(e.target.value))}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] text-sm font-semibold text-[#0F172A] bg-white focus:outline-none focus:border-[#2E68FB]"
              >
                <option value={100}>100% — Online Slots</option>
                <option value={20}>20% — Video Poker</option>
                <option value={10}>10% — Blackjack / Roulette / Live</option>
                <option value={5}>5% — Low-Edge Table Games</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#334155] mb-1.5">
                Game RTP (%)
              </label>
              <input
                type="number"
                step="0.1"
                min={50}
                max={99.9}
                value={rtp}
                onChange={(e) => setRtp(Number(e.target.value))}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] text-sm font-semibold text-[#0F172A] focus:outline-none focus:border-[#2E68FB]"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-bold text-[#334155] mb-1.5">
                Average Bet Size per Spin ($)
              </label>
              <input
                type="number"
                step="0.5"
                min={0.1}
                value={betSize}
                onChange={(e) => setBetSize(Number(e.target.value))}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] text-sm font-semibold text-[#0F172A] focus:outline-none focus:border-[#2E68FB]"
              />
            </div>
          </div>
        </div>

        {/* Right: Live Results */}
        <div className="lg:col-span-5 bg-white rounded-2xl border-2 border-[#2E68FB] p-6 shadow-md space-y-5">
          <div className="flex items-center justify-between border-b border-[#F1F5F9] pb-3">
            <h2 className="font-poppins text-lg font-bold text-[#0F172A]">
              Rollover &amp; EV Breakdown
            </h2>
            <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-[#EEF4FF] text-[#1D4ED8]">
              Live Calculation
            </span>
          </div>

          <div className="p-4 rounded-2xl bg-[#EEF4FF] border border-[#BFDBFE] text-center">
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#1D4ED8]">
              Total Wager / Playthrough Needed
            </p>
            <p className="font-poppins text-3xl sm:text-4xl font-black text-[#0F172A] mt-1">
              ${results.effectivePlaythrough.toLocaleString(undefined, { maximumFractionDigits: 0 })}
            </p>
            <p className="text-xs text-[#475467] mt-1">
              ~{results.estimatedSpins.toLocaleString()} spins at ${betSize.toFixed(2)}/spin
            </p>
          </div>

          <dl className="grid grid-cols-2 gap-3 text-xs">
            <div className="p-3 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]">
              <dt className="text-[#64748B] font-semibold">Bonus Credit</dt>
              <dd className="text-base font-extrabold text-[#0F172A] mt-0.5">
                ${results.bonusAmount.toLocaleString(undefined, { maximumFractionDigits: 2 })}
              </dd>
            </div>
            <div className="p-3 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]">
              <dt className="text-[#64748B] font-semibold">Starting Bankroll</dt>
              <dd className="text-base font-extrabold text-[#0F172A] mt-0.5">
                ${results.totalBankroll.toLocaleString(undefined, { maximumFractionDigits: 2 })}
              </dd>
            </div>
            <div className="p-3 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]">
              <dt className="text-[#64748B] font-semibold">Expected House Loss</dt>
              <dd className="text-base font-extrabold text-rose-600 mt-0.5">
                -${results.expectedLoss.toLocaleString(undefined, { maximumFractionDigits: 2 })}
              </dd>
            </div>
            <div className="p-3 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]">
              <dt className="text-[#64748B] font-semibold">Net Expected Value (EV)</dt>
              <dd
                className={`text-base font-extrabold mt-0.5 ${
                  results.expectedValue >= 0 ? "text-emerald-600" : "text-rose-600"
                }`}
              >
                {results.expectedValue >= 0 ? "+" : "-"}$
                {Math.abs(results.expectedValue).toLocaleString(undefined, {
                  maximumFractionDigits: 2,
                })}
              </dd>
            </div>
          </dl>

          <div className={`p-3.5 rounded-xl border ${results.verdict.bg} flex items-start gap-2.5`}>
            {results.expectedValue >= 0 ? (
              <TrendingUp className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
            ) : (
              <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
            )}
            <div>
              <p className={`text-xs font-extrabold ${results.verdict.color}`}>
                {results.verdict.label}
              </p>
              <p className="text-[11.5px] text-[#475467] mt-0.5">{results.verdict.desc}</p>
            </div>
          </div>

          <p className="text-[11px] text-[#64748B] flex items-start gap-1.5 leading-relaxed">
            <Info className="w-3.5 h-3.5 shrink-0 mt-0.5 text-[#2E68FB]" />
            <span>
              Formula: Playthrough = (Wagering Base &times; Multiplier) &divide; Game Contribution %. EV = Bonus &minus; (Playthrough &times; House Edge).
            </span>
          </p>
        </div>
      </div>

      {/* Recommended Top Reviewed Casinos to Compare Terms */}
      <div className="bg-white rounded-2xl border border-[#E2E8F0] p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="font-poppins text-xl font-bold text-[#0F172A]">
              Compare Verified Casino Bonus Terms
            </h2>
            <p className="text-xs text-[#475467]">
              Audit real wagering terms, max bet limits, and withdrawal speeds across our most-searched reviews:
            </p>
          </div>
          <Link
            href="/bonuses"
            className="text-xs font-bold text-[#2E68FB] hover:underline inline-flex items-center gap-1"
          >
            <span>All Verified Bonuses</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
          {[
            { name: "iNetBet Casino", slug: "inetbet-casino", note: "100% Welcome Bonus • 24-48h payouts" },
            { name: "777 Casino", slug: "777-casino", note: "UKGC & MGA Licensed • 100% Match" },
            { name: "Spinit Casino", slug: "spinit-casino", note: "100% up to €500 + 200 FS (35x–40x)" },
            { name: "1Red Casino", slug: "1red-casino", note: "225% up to €11,500 • 0-24h cashouts" },
          ].map((c) => (
            <Link
              key={c.slug}
              href={`/casino/${c.slug}`}
              className="p-3.5 rounded-xl border border-[#E2E8F0] hover:border-[#2E68FB] bg-[#F8FAFC] hover:bg-[#EEF4FF]/50 transition group"
            >
              <p className="font-bold text-[#0F172A] group-hover:text-[#2E68FB] flex items-center justify-between">
                <span>{c.name}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </p>
              <p className="text-[11px] text-[#64748B] mt-1">{c.note}</p>
            </Link>
          ))}
        </div>
      </div>

      {/* Publisher / Researcher Citation & Embed Box (Drives Natural Referring Domains) */}
      <div className="rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] p-6 space-y-3">
        <div className="flex items-center gap-2 text-sm font-bold text-[#0F172A]">
          <Code2 className="w-4 h-4 text-[#2E68FB]" />
          <span>Share or Cite This Wagering Calculator</span>
        </div>
        <p className="text-xs text-[#475467]">
          Writing an iGaming guide, forum post, or bonus breakdown? Reference or link our free calculator using the snippet below:
        </p>
        <div className="flex flex-col sm:flex-row gap-2">
          <code className="flex-1 text-[11px] bg-white border border-[#CBD5E1] rounded-xl p-3 text-[#334155] overflow-x-auto">
            {embedSnippet}
          </code>
          <button
            type="button"
            onClick={handleCopyEmbed}
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#2E68FB] hover:bg-[#1D4ED8] text-white text-xs font-bold shrink-0 cursor-pointer transition"
          >
            {copiedEmbed ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copiedEmbed ? "Copied!" : "Copy Link Code"}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
