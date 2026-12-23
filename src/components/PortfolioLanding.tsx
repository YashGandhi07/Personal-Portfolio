import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { RESUME_PATH, bio } from "@/lib/portfolio-content";
import { NeuralNetBackground } from "./hud-effects";
import { mono } from "./ide/shared";
import Workspace from "./workspace/Workspace";

const secondary =
  "inline-flex items-center gap-1.5 rounded-lg border border-white/15 px-4 py-2 text-sm font-medium text-[#f5f2ec] transition-colors duration-200 hover:border-[#7fd8ae]/60 hover:bg-white/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7fd8ae]";

export default function PortfolioLanding() {
  return (
    <div
      className="relative text-[#f5f2ec]"
      style={{ fontFamily: "var(--font-display), Inter, system-ui, sans-serif" }}
    >
      <NeuralNetBackground />

      <main className="relative mx-auto flex w-full max-w-[110rem] flex-col gap-5 p-4 sm:p-6 lg:h-dvh lg:min-h-[42rem]">
        <header className="reveal flex shrink-0 flex-col gap-5 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
          <div className="min-w-0">
            <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
              <h1 className="text-4xl font-bold leading-tight tracking-[-0.035em]">Yash Gandhi</h1>
              <p className="text-sm text-[#7fd8ae]" style={{ fontFamily: mono }}>
                Software Engineer
              </p>
            </div>
            <p className="mt-2 max-w-3xl whitespace-pre-line text-[15px] leading-relaxed text-[#a8b0ac]">{bio}</p>
          </div>

          <nav aria-label="Main" className="flex shrink-0 flex-wrap items-center gap-2">
            <a href="/" className={secondary}>
              <ArrowLeft size={14} /> Back
            </a>
            <a href="/about" className={secondary}>
              View Page
            </a>
            <a href={RESUME_PATH} target="_blank" rel="noopener noreferrer" className={secondary}>
              View Resume <ArrowUpRight size={14} />
            </a>
            <a
              href="/connect?from=home"
              className="inline-flex items-center rounded-lg border border-[#7fd8ae] bg-[#7fd8ae] px-4 py-2 text-sm font-semibold text-[#06100b] transition-colors duration-200 hover:bg-[#a6ecca] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Get in touch
            </a>
          </nav>
        </header>

        <div className="reveal flex h-[calc(100dvh-2rem)] min-h-[28rem] flex-col lg:h-auto lg:min-h-0 lg:flex-1 [&>section]:flex-1" style={{ animationDelay: "120ms" }}>
          <Workspace />
        </div>
      </main>
    </div>
  );
}
