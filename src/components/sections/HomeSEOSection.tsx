import Link from "next/link";
import {
  BookOpen,
  Dices,
  FileText,
  Sparkles,
  BadgeCheck,
  ChevronRight,
  ArrowRight,
} from "lucide-react";

export function HomeSEOSection() {
  const guideCards = [
    {
      icon: BookOpen,
      title: "2027 Game Strategy Guides",
      badge: "Blackjack & Poker",
      badgeColor: "bg-blue-100 text-[#2E68FB] border-blue-200",
      description:
        "Master basic blackjack charts, poker pot odds, and bankroll sizing to reduce casino house edge to ~0.5%.",
      cta: "Read Blackjack Strategy",
      href: "/guides/basic-blackjack-strategy",
    },
    {
      icon: Dices,
      title: "Best RTP Slots (2027)",
      badge: "Payout Audits",
      badgeColor: "bg-amber-100 text-amber-800 border-amber-200",
      description:
        "Compare 97%–99% RTP slots, spot multi-RTP operator traps, and match slot volatility to your session budget.",
      cta: "View Best RTP Slots",
      href: "/guides/best-rtp-slots",
    },
    {
      icon: FileText,
      title: "New Year Bonus Wagering",
      badge: "EV Calculator",
      badgeColor: "bg-emerald-100 text-emerald-800 border-emerald-200",
      description:
        "Calculate real 35x–40x playthrough requirements, max-bet rules, and expected value on 2027 welcome offers.",
      cta: "Open Wagering Calculator",
      href: "/tools/wagering-calculator",
    },
    {
      icon: Sparkles,
      title: "Crypto & Provably Fair",
      badge: "Web3 Gaming",
      badgeColor: "bg-purple-100 text-purple-800 border-purple-200",
      description:
        "Step-by-step guidance on Bitcoin & USDT deposits, verifying SHA-256 seed hashes, and fast withdrawals.",
      cta: "View Crypto Guide",
      href: "/guides/crypto-gambling-101",
    },
  ];

  return (
    <section className="w-full py-8">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <div className="inline-flex rounded-full bg-[radial-gradient(circle_at_center,#B8CEFF_0%,#2E68FB_100%)] p-[1px]">
            <div className="flex items-center gap-1.5 rounded-full bg-[#E6EDFF] px-4 py-1">
              <BadgeCheck className="w-3.5 h-3.5 text-[#2E68FB]" />
              <span className="font-poppins text-[10px] font-bold uppercase text-[#2E68FB]">
                Casino Guides & Player Education
              </span>
            </div>
          </div>
          <h2 className="font-poppins text-[26px] sm:text-[34px] font-bold leading-tight text-[#16171D] mt-3 mb-2">
            2027 Casino Bonuses, Guides &amp; Fair-Play Research
          </h2>
          <p className="text-xs sm:text-sm text-[#475467] max-w-2xl leading-relaxed">
            Start New Year 2027 informed: explore verified bonus terms, slot RTP audits, table strategy charts, and fast payout benchmarks in one place.
          </p>
        </div>

        <Link
          href="/guides"
          className="inline-flex items-center gap-2 h-11 px-5 rounded-xl font-bold text-xs text-white shadow-xs shrink-0 transition active:scale-95"
          style={{
            background: "linear-gradient(180deg, #CDDCFB 0%, #588CF3 100%)",
            boxShadow: "0px 2px 0px 0px #2E68FB",
          }}
        >
          <span>Explore All Casino Guides</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {/* 4 Themed Guide Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {guideCards.map((card, idx) => {
          const Icon = card.icon;
          return (
            <div
              key={idx}
              className="card-animated-border rounded-[22px] p-[2px] flex flex-col h-full"
            >
              <div
                className="rounded-[20px] p-5 flex flex-col justify-between h-full"
                style={{
                  background:
                    "linear-gradient(231.79deg, #D5EDFF 32.55%, #EEECFF 43.54%, #F9F3FF 53.23%, #F5FCFF 66.16%, #E9F5FF 79.08%)",
                }}
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div className="w-10 h-10 rounded-xl bg-white border border-[#2E68FB20] text-[#2E68FB] flex items-center justify-center shadow-xs">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span
                      className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full border ${card.badgeColor}`}
                    >
                      {card.badge}
                    </span>
                  </div>

                  <h3 className="font-poppins text-base font-bold text-[#16171D] mb-2 leading-tight">
                    {card.title}
                  </h3>

                  <p className="text-xs text-[#475467] leading-relaxed mb-4">
                    {card.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#2E68FB20]">
                  <Link
                    href={card.href}
                    className="inline-flex items-center justify-between w-full text-xs font-bold text-[#2E68FB] hover:underline group"
                  >
                    <span>{card.cta}</span>
                    <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                  </Link>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* 2027 New Year Casino Bonuses & Audit Overview (SEO Editorial Context) */}
      <div className="mt-8 rounded-2xl border border-slate-200/80 bg-white/80 p-6 sm:p-8 shadow-xs">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-10">
          <div className="space-y-3">
            <h2 className="font-poppins text-xl sm:text-2xl font-bold text-[#16171D]">
              What Makes a 2027 New Year Casino Bonus Worth Claiming?
            </h2>
            <p className="text-xs sm:text-sm text-[#475467] leading-relaxed">
              New Year casino promotions often advertise headline 100% to 200% match packages and hundreds of free spins, yet true player value always depends on wagering mechanics. Two 2027 welcome offers can carry wildly different real-money costs depending on whether 35x rollover applies solely to bonus funds or to deposit plus bonus combined, whether max-bet caps sit at $5 per spin, and whether high-RTP video slots contribute 100% toward playthrough.
            </p>
            <p className="text-xs sm:text-sm text-[#475467] leading-relaxed">
              Before claiming any seasonal promotion in our{" "}
              <Link href="/bonuses/welcome-bonuses" className="font-semibold text-[#2E68FB] hover:underline">
                verified welcome bonuses directory
              </Link>{" "}
              or{" "}
              <Link href="/bonuses/free-spins-bonuses" className="font-semibold text-[#2E68FB] hover:underline">
                free spins offers hub
              </Link>
              , test exact expected value and spin volume inside our free{" "}
              <Link href="/tools/wagering-calculator" className="font-semibold text-[#2E68FB] hover:underline">
                Casino Bonus Wagering Calculator
              </Link>
              .
            </p>
          </div>

          <div className="space-y-3">
            <h3 className="font-poppins text-xl sm:text-2xl font-bold text-[#16171D]">
              How We Verify 2027 Licensing, Crypto Banking &amp; Payout Speeds
            </h3>
            <p className="text-xs sm:text-sm text-[#475467] leading-relaxed">
              Every operator listed on Casino Reviews Book undergoes structured verification across regulatory licensing (UKGC, MGA, Curacao, Anjouan), KYC documentation clarity, and actual withdrawal speed ranges. Whether you prefer traditional cards and instant e-wallets or{" "}
              <Link href="/casinos/crypto-casinos" className="font-semibold text-[#2E68FB] hover:underline">
                verified Bitcoin &amp; USDT casinos
              </Link>
              , completing identity verification early helps unlock smooth settlements.
            </p>
            <p className="text-xs sm:text-sm text-[#475467] leading-relaxed">
              Compare high-limit VIP options in our{" "}
              <Link href="/casinos/high-roller-casinos" className="font-semibold text-[#2E68FB] hover:underline">
                high roller casinos index
              </Link>{" "}
              or filter operators offering same-day payouts inside{" "}
              <Link href="/casinos/fast-withdrawal-casinos" className="font-semibold text-[#2E68FB] hover:underline">
                fast withdrawal casinos
              </Link>{" "}
              before opening a real-money account.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
