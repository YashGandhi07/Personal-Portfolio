import { RESUME_PATH } from "@/lib/contact";
import { jobs } from "@/lib/content";
import { External, Heading, Icon } from "./ui";

/** Across on large screens, with the details above and below the line in turn. Downwards on small ones. */
export default function Experience() {
  return (
    <section id="experience" className="px-5 py-24 md:px-8 md:py-28">
      <div className="mx-auto max-w-[1250px]">
        <Heading label="Experience" title="Where I&apos;ve worked." text="My experience across software development, AI and technology." />
        <ol data-timeline className="mt-14 lg:mt-20 lg:grid lg:grid-cols-5 lg:grid-rows-[auto_2rem_auto_auto]">
          {jobs.map((job, i) => {
            const last = i === jobs.length - 1;
            return (
              <li key={job.company} className="relative pb-11 pl-9 last:pb-0 lg:row-span-4 lg:grid lg:grid-rows-subgrid lg:p-0 lg:text-center">
                <div aria-hidden="true" className="absolute inset-y-0 left-0 w-3.5 lg:relative lg:row-start-2 lg:flex lg:w-auto lg:items-center lg:justify-center">
                  <span className={`absolute left-1/2 top-3 -bottom-3 w-px bg-white/15 lg:inset-x-0 lg:bottom-auto lg:top-1/2 lg:h-px lg:w-auto ${last ? "max-lg:hidden" : ""}`} />
                  <span data-segment className={`absolute left-1/2 top-3 -bottom-3 w-px origin-top bg-white/70 lg:left-0 lg:bottom-auto lg:top-1/2 lg:h-px lg:origin-left ${last ? "max-lg:hidden lg:w-1/2" : "lg:w-full"}`} />
                  {job.current ? <span className="pulse-ring absolute -left-2 -top-0.5 size-[30px] rounded-full border border-white/50 lg:left-[calc(50%-15px)] lg:top-px" /> : null}
                  <span data-dot className={`relative mt-1.5 block size-3.5 rounded-full border-2 border-white lg:mt-0 ${job.current ? "bg-black" : "bg-white"}`} />
                </div>
                <div data-detail className={`lg:px-2 ${i % 2 ? "lg:row-start-4 lg:pt-6" : "lg:row-start-1 lg:self-end lg:pb-6"}`}>
                  <h3 className="text-[17px] font-semibold leading-snug">{job.company}</h3>
                  <p className="mt-1 text-[15px] leading-snug text-zinc-300 text-balance">{job.role}</p>
                  <p className="mt-1.5 font-mono text-[13px] leading-[1.15rem] text-[#b4b4bd] text-balance">{job.focus}</p>
                  <p className="mt-1.5 font-mono text-[13px] leading-[1.15rem] text-[#b4b4bd]">{job.dates}</p>
                </div>
                <p data-detail className="mt-2.5 font-mono text-[12px] uppercase leading-4 tracking-[0.1em] text-[#b4b4bd] lg:row-start-3 lg:mt-2">{job.industry}</p>
              </li>
            );
          })}
        </ol>
        <div data-reveal className="mt-14 flex justify-center lg:mt-16">
          <External href={RESUME_PATH} magnet className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/5 px-7 py-3 text-sm font-medium text-zinc-200 transition-colors duration-200 hover:border-white/40 hover:text-white">
            View Résumé <Icon name="arrow" />
          </External>
        </div>
      </div>
    </section>
  );
}
