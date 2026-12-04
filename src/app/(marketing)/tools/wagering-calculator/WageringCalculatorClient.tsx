"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import {
  Calculator,
  Sparkles,
  AlertTriangle,
  TrendingUp,
  ArrowRight,
  Info,
  RotateCcw,
  Clock,
  Layers,
  Zap,
} from "lucide-react";

type WageringBasis = "bonus" | "deposit_plus_bonus";
type CurrencySymbol = "$" | "€" | "£";

interface BonusPreset {
  id: string;
  label: string;
  tag: string;
  deposit: number;
  bonusPercent: number;
  wageringMultiplier: number;
  basis: WageringBasis;
  contribution: number;
  rtp: number;
  betSize: number;
}

const PRESETS: BonusPreset[] = [
  {
    id: "standard",
    label: "Standard Slot Welcome",
    tag: "100% • 35x Bonus",
    deposit: 100,
    bonusPercent: 100,
    wageringMultiplier: 35,
    basis: "bonus",
    contribution: 100,
    rtp: 96.2,
    betSize: 2,
  },
  {
    id: "spinit",
    label: "Strict 40x Rollover",
    tag: "100% • 40x Bonus",
    deposit: 200,
    bonusPercent: 100,
    wageringMultiplier: 40,
    basis: "bonus",
    contribution: 100,
    rtp: 96.0,
    betSize: 2.5,
  },
  {
    id: "highroller",
    label: "High Roller Match",
    tag: "200% • 40x (D+B)",
    deposit: 500,
    bonusPercent: 200,
    wageringMultiplier: 40,
    basis: "deposit_plus_bonus",
    contribution: 100,
    rtp: 96.5,
    betSize: 5,
  },
  {
    id: "lowroll",
    label: "Player-Friendly +EV",
    tag: "50% • 15x Bonus",
    deposit: 100,
    bonusPercent: 50,
    wageringMultiplier: 15,
    basis: "bonus",
    contribution: 100,
    rtp: 97.2,
    betSize: 1.5,
  },
];

const GAME_OPTIONS = [
  { label: "Online Slots", pct: 100, sub: "100% counts" },
  { label: "Video Poker", pct: 20, sub: "20% counts" },
  { label: "Table / Live", pct: 10, sub: "10% counts" },
  { label: "Low-Edge", pct: 5, sub: "5% counts" },
];

export default function WageringCalculatorClient() {
  const [currency, setCurrency] = useState<CurrencySymbol>("$");
  const [activePreset, setActivePreset] = useState<string>("standard");
  const [deposit, setDeposit] = useState<number>(100);
  const [bonusPercent, setBonusPercent] = useState<number>(100);
  const [wageringMultiplier, setWageringMultiplier] = useState<number>(35);
  const [basis, setBasis] = useState<WageringBasis>("bonus");
  const [contribution, setContribution] = useState<number>(100);
  const [rtp, setRtp] = useState<number>(96.2);
  const [betSize, setBetSize] = useState<number>(2);

  const applyPreset = (preset: BonusPreset) => {
    setActivePreset(preset.id);
    setDeposit(preset.deposit);
    setBonusPercent(preset.bonusPercent);
    setWageringMultiplier(preset.wageringMultiplier);
    setBasis(preset.basis);
    setContribution(preset.contribution);
    setRtp(preset.rtp);
    setBetSize(preset.betSize);
  };

  const resetCalculator = () => applyPreset(PRESETS[0]);

  const results = useMemo(() => {
    const safeDeposit = Math.max(0, Number(deposit) || 0);
    const safeBonusPct = Math.max(0, Number(bonusPercent) || 0);
    const safeMultiplier = Math.max(0, Number(wageringMultiplier) || 0);
    const safeContribution = Math.max(1, Math.min(100, Number(contribution) || 100));
    const safeRtp = Math.max(50, Math.min(99.9, Number(rtp) || 96));
    const safeBet = Math.max(0.1, Number(betSize) || 1);

    const bonusAmount = (safeDeposit * safeBonusPct) / 100;
    const totalBankroll = safeDeposit + bonusAmount;

    const bonusOnlyWager =
      (bonusAmount * safeMultiplier) / (safeContribution / 100);
    const depositPlusBonusWager =
      ((safeDeposit + bonusAmount) * safeMultiplier) / (safeContribution / 100);

    const effectivePlaythrough =
      basis === "bonus" ? bonusOnlyWager : depositPlusBonusWager;

    const houseEdge = (100 - safeRtp) / 100;
    const expectedLoss = effectivePlaythrough * houseEdge;
    const expectedValue = bonusAmount - expectedLoss;
    const estimatedSpins = Math.ceil(effectivePlaythrough / safeBet);
    // Roughly 10 spins per minute at casual slot pace
    const estimatedMinutes = Math.max(1, Math.round(estimatedSpins / 10));

    // Ratio for visual gauge (0 to 100% of bonus consumed by house edge)
    const edgeToBonusRatio =
      bonusAmount > 0 ? Math.min(200, Math.round((expectedLoss / bonusAmount) * 100)) : 100;
    const retainedSharePct =
      bonusAmount > 0
        ? Math.max(0, Math.min(100, Math.round(((bonusAmount - expectedLoss) / bonusAmount) * 100)))
        : 0;

    let verdict: { label: string; color: string; bg: string; desc: string };
    if (expectedValue > 0) {
      verdict = {
        label: "Positive EV (+EV) Offer",
        color: "text-emerald-700",
        bg: "bg-emerald-50 border-emerald-200",
        desc: `Mathematically favorable! Expected return retains ~${retainedSharePct}% of bonus value after clearing.`,
      };
    } else if (expectedValue > -bonusAmount * 0.5) {
      verdict = {
        label: "Standard / Moderate Rollover",
        color: "text-amber-700",
        bg: "bg-amber-50 border-amber-200",
        desc: "Playable recreational bonus, though expected house edge slightly exceeds the bonus credit.",
      };
    } else {
      verdict = {
        label: "High Rollover (-EV)",
        color: "text-rose-700",
        bg: "bg-rose-50 border-rose-200",
        desc: "Steep playthrough requirement relative to bonus value. Look for lower multipliers or higher-RTP slots.",
      };
    }

    return {
      bonusAmount,
      totalBankroll,
      bonusOnlyWager,
      depositPlusBonusWager,
      effectivePlaythrough,
      expectedLoss,
      expectedValue,
      estimatedSpins,
      estimatedMinutes,
      edgeToBonusRatio,
      retainedSharePct,
      verdict,
    };
  }, [deposit, bonusPercent, wageringMultiplier, basis, contribution, rtp, betSize]);

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-8">
      {/* Header + Quick Preset Switcher */}
      <div className="rounded-3xl bg-gradient-to-br from-[#EEF4FF] via-[#F8FAFC] to-[#F0FDF4] border border-[#DBEAFE] p-6 sm:p-8 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-white border border-[#BFDBFE] px-3.5 py-1 text-[11px] font-bold uppercase text-[#1D4ED8]">
            <Calculator className="w-3.5 h-3.5" />
            <span>Interactive iGaming Bonus Tool &bull; 2026</span>
          </div>

          <div className="flex items-center gap-2">
            {/* Currency Switcher */}
            <div className="inline-flex rounded-xl bg-white border border-[#CBD5E1] p-1 text-xs font-bold">
              {(["$", "€", "£"] as CurrencySymbol[]).map((sym) => (
                <button
                  key={sym}
                  type="button"
                  onClick={() => setCurrency(sym)}
                  className={`px-2.5 py-1 rounded-lg transition cursor-pointer ${
                    currency === sym
                      ? "bg-[#2E68FB] text-white shadow-2xs"
                      : "text-[#475467] hover:text-[#0F172A]"
                  }`}
                >
                  {sym}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={resetCalculator}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white border border-[#CBD5E1] hover:border-[#2E68FB] text-xs font-bold text-[#334155] hover:text-[#2E68FB] transition cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          </div>
        </div>

        <div>
          <h1 className="font-poppins text-2xl sm:text-4xl font-extrabold text-[#0F172A] leading-tight mb-2">
            Casino Bonus Wagering &amp; Expected Value (EV) Calculator
          </h1>
          <p className="text-xs sm:text-sm text-[#475467] max-w-3xl leading-relaxed">
            Pick a real-world preset below or drag the sliders to calculate exact rollover playthrough, expected value (EV), and estimated play time before claiming any casino bonus.
          </p>
        </div>

        {/* Interactive Bonus Presets */}
        <div className="pt-1">
          <p className="text-[11px] font-bold uppercase tracking-wider text-[#64748B] mb-2 flex items-center gap-1.5">
            <Zap className="w-3.5 h-3.5 text-[#2E68FB]" />
            Try Popular Bonus Scenarios:
          </p>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5">
            {PRESETS.map((preset) => {
              const isSelected = activePreset === preset.id;
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => applyPreset(preset)}
                  className={`text-left p-3 rounded-xl border transition cursor-pointer ${
                    isSelected
                      ? "bg-white border-[#2E68FB] ring-2 ring-[#2E68FB]/20 shadow-xs"
                      : "bg-white/70 border-[#CBD5E1] hover:border-[#2E68FB] hover:bg-white"
                  }`}
                >
                  <p className="text-xs font-bold text-[#0F172A] truncate">
                    {preset.label}
                  </p>
                  <p className="text-[11px] font-semibold text-[#2E68FB] mt-0.5">
                    {preset.tag}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Interactive Calculator Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Interactive Sliders + Toggles */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-[#E2E8F0] p-6 shadow-xs space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="font-poppins text-lg font-bold text-[#0F172A] flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#2E68FB]" />
              Adjust Bonus &amp; Game Parameters
            </h2>
            <span className="text-[11px] font-semibold text-[#64748B]">
              Drag sliders or type exact numbers
            </span>
          </div>

          {/* Deposit Slider + Input */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-bold text-[#334155]">
              <span>Deposit Amount ({currency})</span>
              <input
                type="number"
                min={0}
                value={deposit}
                onChange={(e) => {
                  setActivePreset("custom");
                  setDeposit(Number(e.target.value));
                }}
                className="w-28 text-right px-2.5 py-1.5 rounded-lg border border-[#CBD5E1] font-bold text-[#0F172A] focus:outline-none focus:border-[#2E68FB]"
              />
            </div>
            <input
              type="range"
              min={10}
              max={2000}
              step={10}
              value={Math.min(2000, deposit)}
              onChange={(e) => {
                setActivePreset("custom");
                setDeposit(Number(e.target.value));
              }}
              className="w-full accent-[#2E68FB] cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-[#94A3B8] font-medium">
              <span>{currency}10</span>
              <span>{currency}500</span>
              <span>{currency}1,000</span>
              <span>{currency}2,000+</span>
            </div>
          </div>

          {/* Bonus Match & Multiplier Sliders */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs font-bold text-[#334155]">
                <span>Bonus Match (%)</span>
                <input
                  type="number"
                  min={0}
                  value={bonusPercent}
                  onChange={(e) => {
                    setActivePreset("custom");
                    setBonusPercent(Number(e.target.value));
                  }}
                  className="w-20 text-right px-2.5 py-1 rounded-lg border border-[#CBD5E1] font-bold text-[#0F172A] focus:outline-none focus:border-[#2E68FB]"
                />
              </div>
              <input
                type="range"
                min={10}
                max={300}
                step={5}
                value={Math.min(300, bonusPercent)}
                onChange={(e) => {
                  setActivePreset("custom");
                  setBonusPercent(Number(e.target.value));
                }}
                className="w-full accent-[#2E68FB] cursor-pointer"
              />
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs font-bold text-[#334155]">
                <span>Wagering Multiplier (x)</span>
                <input
                  type="number"
                  min={0}
                  value={wageringMultiplier}
                  onChange={(e) => {
                    setActivePreset("custom");
                    setWageringMultiplier(Number(e.target.value));
                  }}
                  className="w-20 text-right px-2.5 py-1 rounded-lg border border-[#CBD5E1] font-bold text-[#0F172A] focus:outline-none focus:border-[#2E68FB]"
                />
              </div>
              <input
                type="range"
                min={1}
                max={70}
                step={1}
                value={Math.min(70, wageringMultiplier)}
                onChange={(e) => {
                  setActivePreset("custom");
                  setWageringMultiplier(Number(e.target.value));
                }}
                className="w-full accent-[#2E68FB] cursor-pointer"
              />
            </div>
          </div>

          {/* Segmented Basis Toggle */}
          <div className="space-y-2">
            <label className="block text-xs font-bold text-[#334155]">
              Wagering Requirement Applies To:
            </label>
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => {
                  setActivePreset("custom");
                  setBasis("bonus");
                }}
                className={`p-3 rounded-xl border text-left transition cursor-pointer ${
                  basis === "bonus"
                    ? "bg-[#EEF4FF] border-[#2E68FB] text-[#1D4ED8]"
                    : "bg-[#F8FAFC] border-[#CBD5E1] text-[#475467] hover:border-[#2E68FB]"
                }`}
              >
                <p className="text-xs font-extrabold">Bonus Only</p>
                <p className="text-[11px] opacity-80 mt-0.5">
                  Lower rollover ({currency}
                  {results.bonusOnlyWager.toLocaleString(undefined, { maximumFractionDigits: 0 })})
                </p>
              </button>
              <button
                type="button"
                onClick={() => {
                  setActivePreset("custom");
                  setBasis("deposit_plus_bonus");
                }}
                className={`p-3 rounded-xl border text-left transition cursor-pointer ${
                  basis === "deposit_plus_bonus"
                    ? "bg-[#EEF4FF] border-[#2E68FB] text-[#1D4ED8]"
                    : "bg-[#F8FAFC] border-[#CBD5E1] text-[#475467] hover:border-[#2E68FB]"
                }`}
              >
                <p className="text-xs font-extrabold">Deposit + Bonus</p>
                <p className="text-[11px] opacity-80 mt-0.5">
                  Stricter rollover ({currency}
                  {results.depositPlusBonusWager.toLocaleString(undefined, {
                    maximumFractionDigits: 0,
                  })}
                  )
                </p>
              </button>
            </div>
          </div>

          {/* Interactive Game Contribution Cards */}
          <div className="space-y-2">
            <label className="block text-xs font-bold text-[#334155]">
              Game Type &amp; Wagering Contribution
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {GAME_OPTIONS.map((g) => (
                <button
                  key={g.label}
                  type="button"
                  onClick={() => {
                    setActivePreset("custom");
                    setContribution(g.pct);
                  }}
                  className={`p-2.5 rounded-xl border text-center transition cursor-pointer ${
                    contribution === g.pct
                      ? "bg-[#2E68FB] border-[#2E68FB] text-white shadow-xs"
                      : "bg-[#F8FAFC] border-[#CBD5E1] text-[#334155] hover:border-[#2E68FB]"
                  }`}
                >
                  <p className="text-xs font-bold">{g.label}</p>
                  <p
                    className={`text-[10.5px] font-semibold mt-0.5 ${
                      contribution === g.pct ? "text-blue-100" : "text-[#64748B]"
                    }`}
                  >
                    {g.sub}
                  </p>
                </button>
              ))}
            </div>
          </div>

          {/* RTP & Average Bet Size Sliders */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-1">
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs font-bold text-[#334155]">
                <span>Game RTP (%)</span>
                <input
                  type="number"
                  step="0.1"
                  min={50}
                  max={99.9}
                  value={rtp}
                  onChange={(e) => {
                    setActivePreset("custom");
                    setRtp(Number(e.target.value));
                  }}
                  className="w-20 text-right px-2.5 py-1 rounded-lg border border-[#CBD5E1] font-bold text-[#0F172A] focus:outline-none focus:border-[#2E68FB]"
                />
              </div>
              <input
                type="range"
                min={88}
                max={99.5}
                step={0.1}
                value={Math.max(88, Math.min(99.5, rtp))}
                onChange={(e) => {
                  setActivePreset("custom");
                  setRtp(Number(e.target.value));
                }}
                className="w-full accent-[#2E68FB] cursor-pointer"
              />
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs font-bold text-[#334155]">
                <span>Bet per Spin ({currency})</span>
                <input
                  type="number"
                  step="0.5"
                  min={0.1}
                  value={betSize}
                  onChange={(e) => {
                    setActivePreset("custom");
                    setBetSize(Number(e.target.value));
                  }}
                  className="w-20 text-right px-2.5 py-1 rounded-lg border border-[#CBD5E1] font-bold text-[#0F172A] focus:outline-none focus:border-[#2E68FB]"
                />
              </div>
              <input
                type="range"
                min={0.2}
                max={25}
                step={0.2}
                value={Math.max(0.2, Math.min(25, betSize))}
                onChange={(e) => {
                  setActivePreset("custom");
                  setBetSize(Number(e.target.value));
                }}
                className="w-full accent-[#2E68FB] cursor-pointer"
              />
            </div>
          </div>
        </div>

        {/* Right: Live Visual Dashboard */}
        <div className="lg:col-span-5 bg-white rounded-2xl border-2 border-[#2E68FB] p-6 shadow-md space-y-5 lg:sticky lg:top-6">
          <div className="flex items-center justify-between border-b border-[#F1F5F9] pb-3">
            <h2 className="font-poppins text-lg font-bold text-[#0F172A]">
              Live Rollover &amp; EV Result
            </h2>
            <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-[#EEF4FF] text-[#1D4ED8]">
              {contribution}% Weighting
            </span>
          </div>

          <div className="p-4 rounded-2xl bg-gradient-to-br from-[#EEF4FF] to-[#F8FAFC] border border-[#BFDBFE] text-center">
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#1D4ED8]">
              Total Playthrough Required
            </p>
            <p className="font-poppins text-3xl sm:text-4xl font-black text-[#0F172A] mt-1">
              {currency}
              {results.effectivePlaythrough.toLocaleString(undefined, {
                maximumFractionDigits: 0,
              })}
            </p>
            <div className="mt-2 inline-flex items-center gap-3 text-xs text-[#475467] font-medium">
              <span className="inline-flex items-center gap-1">
                <Layers className="w-3.5 h-3.5 text-[#2E68FB]" />~
                {results.estimatedSpins.toLocaleString()} spins
              </span>
              <span className="inline-flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-[#2E68FB]" />~
                {results.estimatedMinutes >= 60
                  ? `${(results.estimatedMinutes / 60).toFixed(1)} hrs`
                  : `${results.estimatedMinutes} mins`}
              </span>
            </div>
          </div>

          {/* Interactive EV Progress Meter */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-[11px] font-bold">
              <span className="text-[#475467]">Expected House Edge vs Bonus Value</span>
              <span
                className={
                  results.expectedValue >= 0 ? "text-emerald-600" : "text-rose-600"
                }
              >
                {results.expectedValue >= 0
                  ? `${results.retainedSharePct}% Bonus Retained`
                  : `${results.edgeToBonusRatio}% House Edge Cost`}
              </span>
            </div>
            <div className="h-3 w-full rounded-full bg-slate-100 overflow-hidden border border-slate-200">
              <div
                className={`h-full transition-all duration-300 ${
                  results.expectedValue >= 0
                    ? "bg-emerald-500"
                    : results.edgeToBonusRatio < 150
                    ? "bg-amber-500"
                    : "bg-rose-500"
                }`}
                style={{
                  width: `${
                    results.expectedValue >= 0
                      ? Math.max(12, results.retainedSharePct)
                      : Math.min(100, Math.max(15, results.edgeToBonusRatio / 2))
                  }%`,
                }}
              />
            </div>
          </div>

          <dl className="grid grid-cols-2 gap-3 text-xs">
            <div className="p-3 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]">
              <dt className="text-[#64748B] font-semibold">Bonus Credit</dt>
              <dd className="text-base font-extrabold text-[#0F172A] mt-0.5">
                {currency}
                {results.bonusAmount.toLocaleString(undefined, { maximumFractionDigits: 2 })}
              </dd>
            </div>
            <div className="p-3 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]">
              <dt className="text-[#64748B] font-semibold">Starting Bankroll</dt>
              <dd className="text-base font-extrabold text-[#0F172A] mt-0.5">
                {currency}
                {results.totalBankroll.toLocaleString(undefined, { maximumFractionDigits: 2 })}
              </dd>
            </div>
            <div className="p-3 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]">
              <dt className="text-[#64748B] font-semibold">Expected House Loss</dt>
              <dd className="text-base font-extrabold text-rose-600 mt-0.5">
                -{currency}
                {results.expectedLoss.toLocaleString(undefined, { maximumFractionDigits: 2 })}
              </dd>
            </div>
            <div className="p-3 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]">
              <dt className="text-[#64748B] font-semibold">Net Expected Value</dt>
              <dd
                className={`text-base font-extrabold mt-0.5 ${
                  results.expectedValue >= 0 ? "text-emerald-600" : "text-rose-600"
                }`}
              >
                {results.expectedValue >= 0 ? "+" : "-"}
                {currency}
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
              Audit real wagering terms, max bet limits, and withdrawal speeds across our top-reviewed brands:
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
    </div>
  );
}
