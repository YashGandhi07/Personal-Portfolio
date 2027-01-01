import { CONTACT_EMAIL, GITHUB_URL, LINKEDIN_URL } from "@/lib/contact";
import EmailLink from "./EmailLink";
import ScrollLink from "./ScrollLink";
import { External } from "./ui";

const label = "mb-1 text-[13px] text-ice";
const value = "text-[17px] text-zinc-200";
const link = `${value} break-words underline decoration-transparent underline-offset-4 transition-colors duration-200 hover:text-white hover:decoration-ice`;

export default function Contact() {
  return (
    <>
      <section id="contact" className="relative overflow-hidden border-t border-line bg-[radial-gradient(ellipse_50%_75%_at_12%_8%,#1a2e3d,#0a1016_50%,transparent)] px-5 py-24 md:px-8 md:py-32">
        <div className="relative mx-auto grid max-w-[1250px] items-start gap-12 md:grid-cols-[1.4fr_1fr] md:gap-16">
          <div>
            <h2 data-split className="text-[clamp(1.6rem,2.4vw,2rem)] font-semibold leading-tight tracking-[-0.02em]">Contact</h2>
            <p data-reveal className="mt-3 max-w-lg text-[17px] leading-relaxed text-muted text-pretty">
              I&apos;m looking for a software engineering <span className="whitespace-nowrap">co-op</span> in 2027. Email is the best way to reach me.
            </p>
          </div>
          <dl className="space-y-7 md:pl-8">
            <div data-reveal>
              <dt className={label}>Email</dt>
              <dd><EmailLink className={link}>{CONTACT_EMAIL}</EmailLink></dd>
            </div>
            <div data-reveal>
              <dt className={label}>LinkedIn</dt>
              <dd><External href={LINKEDIN_URL} className={link}>linkedin.com/in/yash-gandhi-796ba9332</External></dd>
            </div>
            <div data-reveal>
              <dt className={label}>GitHub</dt>
              <dd><External href={GITHUB_URL} className={link}>github.com/YashGandhi07</External></dd>
            </div>
            <div data-reveal>
              <dt className={label}>Location</dt>
              <dd className={value}>Toronto, Canada</dd>
            </div>
          </dl>
        </div>
      </section>
      <footer className="border-t border-line px-5 py-6 md:px-8">
        <div className="mx-auto flex max-w-[1250px] flex-wrap items-center justify-between gap-3 text-sm text-[#8b8b94]">
          <p>© Yash Gandhi</p>
          <p>
            Skyline: <External href="https://commons.wikimedia.org/wiki/File:All_Lit_Up_(3030712069).jpg" className="underline decoration-white/20 underline-offset-4 hover:text-white">photo by Benson Kua</External>, extended and relit,{" "}
            <External href="https://creativecommons.org/licenses/by-sa/2.0/" className="underline decoration-white/20 underline-offset-4 hover:text-white">CC BY-SA 2.0</External>
          </p>
          <ScrollLink to="#top" className="py-1 transition-colors duration-200 hover:text-white">Back to top ↑</ScrollLink>
        </div>
      </footer>
    </>
  );
}
