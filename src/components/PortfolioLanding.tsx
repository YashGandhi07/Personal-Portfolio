import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { RESUME_PATH, bio } from "@/lib/portfolio-content";
import { NeuralNetBackground } from "./hud-effects";
import { mono } from "./ide/shared";
import Workspace from "./workspace/Workspace";

const pill =
  "inline-flex items-center gap-1.5 rounded-full bg-white font-semibold text-black transition-all duration-200 ease-out hover:-translate-y-0.5 hover:bg-neutral-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white";

export default function PortfolioLanding() {
  return (
    <div
      className="relative flex min-h-dvh flex-col text-[#f5f2ec]"
      style={{ fontFamily: "var(--font-display), Inter, system-ui, sans-serif" }}
    >
      <NeuralNetBackground />

      <header className="relative flex items-center justify-between p-6 sm:px-8 sm:pt-8">
        <Link href="/" className={`${pill} px-5 py-2 text-sm`}>
          <ArrowLeft size={14} strokeWidth={2.5} /> Back
        </Link>
        <a href={RESUME_PATH} target="_blank" rel="noopener noreferrer" className={`${pill} px-5 py-2 text-sm`}>
          View Resume <ArrowUpRight size={14} strokeWidth={2.5} />
        </a>
      </header>

      <main className="relative mx-auto flex w-full max-w-[96rem] flex-1 flex-col gap-10 px-4 pb-8 pt-2 sm:px-8 xl:flex-row xl:items-center xl:justify-center xl:gap-12 xl:px-16 xl:pb-20">
        <div className="reveal shrink-0 px-2 sm:px-0 xl:w-[23rem]">
          <h1 className="whitespace-nowrap text-5xl font-bold leading-[1.05] tracking-[-0.04em] sm:text-6xl">
            Yash Gandhi
          </h1>
          <p className="mt-5 text-lg uppercase tracking-wide sm:text-xl" style={{ fontFamily: mono }}>
            Software Engineer
          </p>
          <p className="mt-3 text-sm tracking-[0.1em] text-[#7d8783]" style={{ fontFamily: mono }}>
            <span className="mr-2 inline-block h-2 w-2 animate-pulse rounded-full bg-[#7fd8ae] align-middle" />
            <span className="align-middle">system.ready()</span>
            <span className="cursor-blink align-middle">_</span>
          </p>
          <p className="mt-7 max-w-xl whitespace-pre-line text-lg leading-relaxed text-[#a8b0ac]">{bio}</p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href="/about" className={`${pill} px-7 py-3 text-base`}>
              View Page
            </a>
            <a href="/connect?from=home" className={`${pill} px-7 py-3 text-base`}>
              Get in touch
            </a>
          </div>
        </div>

        <div
          className="reveal flex h-[min(38rem,calc(100dvh-2rem))] w-full min-w-0 flex-col xl:h-[clamp(28rem,60dvh,36rem)] xl:max-w-[54rem] xl:flex-1 [&>section]:flex-1"
          style={{ animationDelay: "120ms" }}
        >
          <Workspace />
        </div>
      </main>
    </div>
  );
}
