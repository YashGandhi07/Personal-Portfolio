"use client";

import { useEffect, useRef, useState } from "react";
import { projects, type Project } from "@/lib/content";
import { reducedMotion, scroller, useOnScreen } from "@/lib/motion";
import { External, Heading, Icon } from "./ui";

const Badges = ({ project }: { project: Project }) => (
  <ul className="flex flex-wrap gap-1.5 font-mono text-[12px] leading-4" style={{ color: project.accent }}>
    {project.badges.map((b) => <li key={b} className="rounded-full border border-current/20 bg-current/[0.07] px-2.5 py-1">{b}</li>)}
  </ul>
);

/** Fades out at the bottom, so the picture runs into the card. */
const Picture = ({ project, sizes }: { project: Project; sizes: string }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img
    src={`/projects/${project.id}.webp`}
    srcSet={`/projects/${project.id}-800.webp 800w, /projects/${project.id}.webp 1600w`}
    sizes={sizes}
    width={1600}
    height={900}
    alt={project.image}
    loading="lazy"
    decoding="async"
    className="size-full object-cover mask-b-from-82% mask-b-to-100%"
  />
);

/** The same picture with a little movement. Only plays on screen; until then, or if it can't play, the picture stays. */
function Loop({ id }: { id: string }) {
  const video = useRef<HTMLVideoElement>(null);
  const visible = useOnScreen(video, "100px");
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!visible || reducedMotion()) return;
    const v = video.current!;
    // Browsers may refuse, for example in low power mode.
    v.play().catch(() => {});
    return () => v.pause();
  }, [visible]);

  return <video ref={video} src={`/projects/${id}.mp4`} muted loop playsInline preload="none" aria-hidden="true" onPlaying={() => setPlaying(true)} className={`absolute inset-0 size-full object-cover transition-opacity duration-700 ${playing ? "" : "opacity-0"}`} />;
}

function Card({ project, onOpen }: { project: Project; onOpen: () => void }) {
  return (
    <article id={project.id} data-reveal className="group relative flex scroll-mt-16 flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-card transition-colors duration-300 focus-within:border-white/25 hover:border-white/20">
      <div className="relative aspect-video overflow-hidden">
        <div className="relative size-full transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100">
          <Picture project={project} sizes="(min-width: 1290px) 615px, (min-width: 768px) 50vw, 100vw" />
          {project.still ? null : <Loop id={project.id} />}
        </div>
        {/* The same fade for the video, laid over it. */}
        <div aria-hidden="true" className="absolute inset-x-0 -bottom-px h-[18%] bg-linear-to-t from-card to-transparent" />
      </div>
      <div className="flex flex-1 flex-col px-5 pb-6 pt-3 lg:px-7 lg:pb-7">
        <h3 className="text-2xl font-semibold leading-tight tracking-[-0.03em]">
          {/* The link covers the whole card. */}
          <External href={project.repo} className="outline-none after:absolute after:inset-0">{project.name}</External>
        </h3>
        <p className="mt-1.5 text-[15px] leading-snug text-zinc-200">{project.tagline}</p>
        <p className="mb-5 mt-3 text-[15px] leading-relaxed text-muted text-pretty">{project.description}</p>
        <div className="mb-6 mt-auto border-t border-white/10 pt-4">
          <p className="text-[22px] font-semibold leading-tight tabular-nums tracking-[-0.02em]">{project.highlight.value}</p>
          <p className="mt-1 text-[15px] leading-snug text-zinc-300 text-pretty">{project.highlight.text}</p>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3">
          <Badges project={project} />
          <button type="button" aria-haspopup="dialog" aria-label={`See how ${project.name} works`} onClick={onOpen} className="relative z-1 -my-2 py-2 text-[13px] text-zinc-300 underline decoration-white/25 underline-offset-4 transition-colors duration-200 hover:text-white hover:decoration-white">
            See how it works
          </button>
        </div>
      </div>
    </article>
  );
}

function Modal({ project, onClose }: { project: Project; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    dialog.current!.showModal();
    dialog.current!.scrollTop = 0;
    scroller.current?.stop();
    document.documentElement.style.overflow = "hidden";
    return () => {
      scroller.current?.start();
      document.documentElement.style.overflow = "";
    };
  }, []);

  const close = () => dialog.current!.close();

  return (
    <dialog
      ref={dialog}
      aria-labelledby="project-title"
      onClose={onClose}
      onClick={(e) => e.target === e.currentTarget && close()}
      data-lenis-prevent
      className="m-auto max-h-[min(94svh,60rem)] w-[min(1080px,calc(100vw-1.5rem))] max-w-none overflow-y-auto overscroll-contain rounded-lg border border-line bg-card text-white outline-none"
    >
      <div>
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-line bg-card/90 px-5 py-3 backdrop-blur md:px-7">
          <h3 id="project-title" className="text-xl font-semibold tracking-[-0.02em]">{project.name}</h3>
          <button type="button" aria-label="Close" onClick={close} className="grid size-10 place-items-center rounded-full border border-line transition-colors hover:border-white/40 hover:bg-white/5">
            <Icon name="close" className="size-5" />
          </button>
        </div>

        <div className="h-[min(15rem,40svh)] md:h-[min(26rem,50svh)]">
          <Picture project={project} sizes="(min-width: 1104px) 1080px, 100vw" />
        </div>

        <div className="space-y-11 px-5 py-8 md:px-7">
          <div className="flex flex-wrap items-start justify-between gap-5">
            <div className="max-w-2xl">
              <p className="mb-4 text-[17px] leading-relaxed text-zinc-200 text-pretty">{project.description}</p>
              <Badges project={project} />
            </div>
            <External href={project.repo} className="inline-flex h-11 items-center gap-2 rounded-full bg-white px-5 text-[15px] font-semibold text-black transition-colors hover:bg-[#dbeafe]">
              View on GitHub <Icon name="arrow" />
            </External>
          </div>

          <section>
            <h4 className="text-lg font-semibold">Architecture</h4>
            <ol className="mt-4 grid gap-5 md:grid-cols-4 md:gap-0">
              {project.architecture.map((s) => (
                <li key={s.name} className="relative border-l border-ice/40 pl-5 md:border-l-0 md:border-t md:pl-0 md:pr-6 md:pt-5">
                  <span aria-hidden="true" className="absolute -left-[5px] top-1.5 size-[9px] rounded-full bg-ice md:-top-[5px] md:left-0" />
                  <p className="font-medium">{s.name}</p>
                  <p className="mt-1 text-[15px] leading-relaxed text-muted text-pretty">{s.text}</p>
                </li>
              ))}
            </ol>
          </section>

          <section>
            <h4 className="text-lg font-semibold">Measured results</h4>
            <dl className="mt-4 grid gap-x-8 gap-y-5 sm:grid-cols-2">
              {project.metrics.map((m) => (
                <div key={m.text} className="grid grid-cols-[7.5rem_1fr] items-baseline gap-4 border-t border-line pt-4">
                  <dt className="text-xl font-semibold tabular-nums tracking-[-0.02em]">{m.value}</dt>
                  <dd className="text-[15px] leading-relaxed text-muted text-pretty">{m.text}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section>
            <h4 className="text-lg font-semibold">Engineering decisions</h4>
            <ul className="mt-4 grid gap-x-8 gap-y-6 sm:grid-cols-2">
              {project.decisions.map((d) => (
                <li key={d.title}>
                  <p className="font-medium">{d.title}</p>
                  <p className="mt-1 text-[15px] leading-relaxed text-muted text-pretty">{d.text}</p>
                </li>
              ))}
            </ul>
          </section>
          <p className="border-t border-line pt-5 text-sm text-[#b4b4bd]">{project.note}</p>
        </div>
      </div>
    </dialog>
  );
}

export default function Projects() {
  const [open, setOpen] = useState<Project | null>(null);
  return (
    <section id="projects" className="px-5 py-24 md:px-8 md:py-28">
      <div className="mx-auto max-w-[1250px]">
        <Heading label="Technical projects" title="What I&apos;ve built." text="Software engineering, artificial intelligence and distributed systems." />
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {projects.map((p) => <Card key={p.id} project={p} onOpen={() => setOpen(p)} />)}
        </div>
      </div>
      {open ? <Modal project={open} onClose={() => setOpen(null)} /> : null}
    </section>
  );
}
