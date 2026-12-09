import Image from "next/image";
import Link from "next/link";

export function Footer() {
  return (
    <footer>
      <div className=" mx-auto py-[26px] pt-[54px] px-4 sm:px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-8 lg:gap-[80px]">
          {/* Column 1 */}
          <div className="flex flex-col gap-5">
            {/* Logo Section */}
            <div>
              <Link
                href="/"
                className="inline-flex items-center justify-center w-full max-w-[340px]"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  /* Tight viewBox scaled for narrow width + 3-line text */
                  viewBox="250 200 660 260"
                  className="w-full h-auto max-h-[100px] block"
                  role="img"
                  aria-label="Casino Reviews Book Logo"
                >
                  <defs>
                    <linearGradient
                      id="vectorGradient"
                      x1="0%"
                      y1="0%"
                      x2="100%"
                      y2="100%"
                    >
                      <stop offset="0%" stopColor="#3165CD" />
                      <stop offset="45%" stopColor="#4A7BD1" />
                      <stop offset="75%" stopColor="#B88094" />
                      <stop offset="100%" stopColor="#D98A6C" />
                    </linearGradient>

                    <filter
                      id="subtleShadow"
                      x="-20%"
                      y="-20%"
                      width="140%"
                      height="140%"
                    >
                      <feDropShadow
                        dx="0"
                        dy="4"
                        stdDeviation="8"
                        floodColor="#000000"
                        floodOpacity="0.08"
                      />
                    </filter>
                  </defs>

                  {/* Larger Icon Background */}
                  <rect
                    x="260"
                    y="210"
                    width="240"
                    height="240"
                    rx="60"
                    fill="#FFFFFF"
                    stroke="#E2E8F0"
                    strokeWidth="2"
                    filter="url(#subtleShadow)"
                  />

                  {/* Scaled Star */}
                  <path
                    d="M 380 248 
           C 384 297, 395 317, 451 330 
           C 395 343, 384 363, 380 412 
           C 376 363, 365 343, 309 330 
           C 365 317, 376 297, 380 248 Z"
                    fill="url(#vectorGradient)"
                  />

                  {/* Circle */}
                  <circle
                    cx="426"
                    cy="276"
                    r="18"
                    fill="url(#vectorGradient)"
                  />

                  {/* 3-Line Text (Larger font, fits narrow widths easily) */}
                  <text
                    x="530"
                    y="272"
                    fontFamily="'Plus Jakarta Sans', 'Outfit', -apple-system, sans-serif"
                    fontSize="58"
                    letterSpacing="1.5"
                  >
                    <tspan
                      x="540"
                      dy="0"
                      fill="#2563EB"
                      fontWeight="500"
                    >
                      CASINO 
                    </tspan>

                    <tspan
                      x="540"
                      dy="66"
                      fill="#1E293B"
                      fontWeight="800"
                    >
                      REVIEWS
                    </tspan>

                    <tspan
                      x="540"
                      dy="66"
                      fill="#1E293B"
                      fontWeight="800"
                    >
                      BOOK
                    </tspan>
                  </text>
                </svg>
              </Link>
            </div>

            {/* Responsible Gambling Section */}
            <div className="border-t border-gray-200/80 pt-4">
              <div className="flex items-center gap-3">
                {/* 21+ Badge */}
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-red-50">
                  <span className="text-xs font-bold text-red-600">21+</span>
                </div>

                {/* Text Group */}
                <div className="flex flex-col gap-0.5">
                  <p className="text-sm font-semibold leading-none text-[#0F172A]">
                    Play Responsibly
                  </p>
                  <p className="text-xs text-[#64748B] leading-tight">
                    Support and responsible gambling resources
                  </p>
                </div>
              </div>
            </div>
          </div>
          {/* Column 6 - Responsible Gambling */}
          <div className="w-full">
            <h3 className="mb-4 text-[18px] font-bold text-black">
              Responsible Gambling
            </h3>

            <ul className="space-y-3 text-[15px] text-[#333333]">
              <li>
                <a
                  href="https://www.gpwa.org"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-[#2E68FB]"
                >
                  GPWA
                </a>
              </li>

              <li>
                <a
                  href="https://www.begambleaware.org"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-[#2E68FB]"
                >
                  GambleAware
                </a>
              </li>

              <li>
                <a
                  href="https://www.gamcare.org.uk"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-[#2E68FB]"
                >
                  GamCare
                </a>
              </li>

              <li>
                <a
                  href="https://www.gamblingtherapy.org"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-[#2E68FB]"
                >
                  Gambling Therapy
                </a>
              </li>

              <li>
                <a
                  href="https://www.gamban.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-[#2E68FB]"
                >
                  GamBan
                </a>
              </li>

              <li>
                <a
                  href="https://www.betblocker.org"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-[#2E68FB]"
                >
                  BetBlocker
                </a>
              </li>
            </ul>
          </div>
          {/* Column 2 */}
          <div className="w-full sm:w-[162px]">
            <h3 className="text-[18px] font-bold text-black mb-4">
              Casinos
            </h3>

            <ul className="space-y-2 text-[16px] text-[#333333]">
              <li><Link href="/casinos/online-casino">Online Casinos</Link></li>
              <li><Link href="/casinos/real-money-casinos">Real Money Casinos</Link></li>
              <li><Link href="/casinos/crypto-casinos">Best Crypto Casinos</Link></li>
              <li><Link href="/casinos/fast-withdrawal-casinos">Fast Withdrawal</Link></li>
              <li><Link href="/casinos-by-country">Casinos by Country</Link></li>
              <li><Link href="/casinos/mobile-casinos">Mobile Casinos</Link></li>
            </ul>
          </div>

          {/* Column 3 */}
          <div className="w-full sm:w-[162px]">
            <h3 className="text-[18px] font-bold text-black mb-4">
              Bonuses
            </h3>

            <ul className="space-y-2 text-[16px] text-[#333333]">
              <li><Link href="/bonuses">All Casino Bonuses</Link></li>
              <li><Link href="/bonuses/casino-bonuses">Featured Bonuses</Link></li>
              <li><Link href="/bonuses/welcome-bonuses">Welcome Bonuses</Link></li>
              <li><Link href="/bonuses/no-deposit-bonuses">No Deposit Bonuses</Link></li>
              <li><Link href="/bonuses/free-spins-bonuses">Free Spins</Link></li>
              <li><Link href="/bonuses/cashback-bonuses">Cashback Bonuses</Link></li>
              <li><Link href="/bonuses/exclusive-bonuses">Exclusive Bonuses</Link></li>
              <li><Link href="/tools/wagering-calculator">Wagering Calculator</Link></li>
            </ul>
          </div>
          {/* Column 4 */}
          <div className="w-full sm:w-[162px]">
            <h3 className="text-[18px] font-bold text-black mb-4">
              Casino Reviews
            </h3>

            <ul className="space-y-2 text-[16px] text-[#333333]">
              <li><Link href="/about-us">About Us</Link></li>
              <li><Link href="/compare-casinos">Compare Casinos</Link></li>
              <li><Link href="/news">Casino News</Link></li>
              <li><Link href="/awards">Awards</Link></li>
              <li><Link href="/guides">Guides & Strategy</Link></li>
              <li><Link href="/contact-us">Submit a Complaint</Link></li>
            </ul>
          </div>

          {/* Column 5 */}
          <div className="w-full sm:w-[162px] flex flex-col justify-between">
            <div>
              <h3 className="text-[18px] font-bold text-black mb-4">
                Terms
              </h3>

              <ul className="space-y-2 text-[16px] text-[#333333]">
                <li><Link href="/terms-and-services">Terms & Services</Link></li>
                <li><Link href="/privacy-policy">Privacy Policy</Link></li>
                <li><Link href="/cookie-policy">Cookie Policy</Link></li>
                <li><Link href="/provably-fair">Provably fair</Link></li>
              </ul>
              <div className="flex gap-5 mt-8">
                <a href="https://t.me/casinoreviewsbook" target="_blank" rel="noopener noreferrer" aria-label="Join our Telegram community">
                  <Image
                    src="/icons/discord.png"
                    alt="Casino Reviews Book Discord Community"
                    width={24}
                    height={24}
                    loading="lazy"
                  />
                </a>

                <a href="https://www.instagram.com/casinoreviewsbook/" target="_blank" rel="noopener noreferrer" aria-label="Follow us on Instagram">
                  <Image
                    src="/icons/instagram.png"
                    alt="Casino Reviews Book Instagram Profile"
                    width={24}
                    height={24}
                    loading="lazy"
                  />
                </a>

                <a href="https://twitter.com/casinoreviewsbook" target="_blank" rel="noopener noreferrer" aria-label="Follow us on Twitter">
                  <Image
                    src="/icons/twitter.png"
                    alt="Casino Reviews Book Twitter Account"
                    width={24}
                    height={24}
                    loading="lazy"
                  />
                </a>

                <a href="https://www.youtube.com/channel/UCASAFCinUIg0WegacWo-62g" target="_blank" rel="noopener noreferrer" aria-label="Subscribe on YouTube">
                  <svg viewBox="0 0 24 24" className="w-6 h-6 text-[#FF0000] hover:opacity-80 transition-opacity" fill="currentColor" role="img" aria-label="Casino Reviews Book YouTube Channel">
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                  </svg>
                </a>
              </div>
            </div>

            {/* Social Icons */}

          </div>
        </div>
        {/* Footer Bottom Bar with Responsible Gaming Logos & Legal Links */}
        <div className="mt-12 border-t border-slate-200/90 pt-6 pb-2">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-4 text-center lg:text-left">
            {/* Left: Copyright */}
            <div className="text-xs text-slate-600 font-medium">
              <span>© {new Date().getFullYear()} Casino Reviews Book. All rights reserved.</span>
            </div>

            {/* Right: Responsible Gambling & Authority Trust Badges */}
            <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 pt-2 lg:pt-0">
              {/* GambleAware */}
              <a
                href="https://www.begambleaware.org"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-0.5 px-2 py-1 rounded-md bg-white/80 border border-slate-200/90 hover:border-amber-400 hover:shadow-2xs transition-all"
                title="BeGambleAware.org"
              >
                <span className="font-black text-slate-800 text-xs tracking-tight">Gamble</span>
                <span className="font-black text-[#EA580C] text-xs tracking-tight">Aware</span>
              </a>

              {/* 18+ Badge */}
              <div
                className="inline-flex items-center justify-center w-7 h-7 rounded-full border-2 border-slate-400/90 bg-white shadow-2xs text-[11px] font-black text-slate-800 select-none shrink-0"
                title="18+ Only - Please Play Responsibly"
              >
                18+
              </div>

              {/* GamCare */}
              <a
                href="https://www.gamcare.org.uk"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white/80 border border-slate-200/90 hover:border-blue-400 hover:shadow-2xs transition-all text-slate-700"
                title="GamCare - Gambling Support"
              >
                <svg viewBox="0 0 32 32" className="w-3.5 h-3.5 text-slate-700 shrink-0" fill="currentColor" role="img" aria-label="GamCare Logo">
                  <path d="M16 4C9.37 4 4 9.37 4 16c0 6.63 5.37 12 12 12 5.08 0 9.42-3.16 11.16-7.66l-3.34-1.25C22.61 22.25 19.53 24.5 16 24.5 11.31 24.5 7.5 20.69 7.5 16S11.31 7.5 16 7.5c2.97 0 5.6 1.54 7.12 3.88L20 14h10V4l-3.15 3.15C24.47 4.54 20.5 4 16 4z"/>
                </svg>
                <span className="text-[10px] font-black tracking-wider text-slate-800 uppercase">GAMCARE</span>
              </a>

              {/* GAMSTOP */}
              <a
                href="https://www.gamstop.co.uk"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center rounded overflow-hidden border border-slate-300 shadow-2xs hover:opacity-90 transition-opacity"
                title="GAMSTOP - National Online Self-Exclusion Scheme"
              >
                <span className="bg-[#009FE3] text-white px-1.5 py-0.5 text-[10px] font-black tracking-tight uppercase">GAM</span>
                <span className="bg-[#1E293B] text-white px-1.5 py-0.5 text-[10px] font-black tracking-tight uppercase">STOP</span>
              </a>

              {/* Gambling Commission */}
              <a
                href="https://www.gamblingcommission.gov.uk"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-2 py-0.5 rounded-md border border-slate-200/90 bg-white/80 hover:border-slate-400 hover:shadow-2xs transition-all text-slate-700"
                title="Gambling Commission"
              >
                <div className="flex flex-col text-left leading-[1.05]">
                  <span className="text-[9px] font-black tracking-wider text-slate-800 uppercase">GAMBLING</span>
                  <span className="text-[8px] font-bold tracking-widest text-slate-700 uppercase">COMMISSION</span>
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}