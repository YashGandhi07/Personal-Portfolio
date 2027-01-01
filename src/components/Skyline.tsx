"use client";

import { useEffect, useRef, useState } from "react";
import { Icon } from "./ui";
import { reducedMotion, useOnScreen } from "@/lib/motion";

/** The photo's own size, and the most the canvas draws. */
const [WIDTH, HEIGHT] = [3840, 2156];
/** Ice blue, white, red and deep blue, ten seconds each including the change. */
const COLOURS = [[0.45, 0.74, 1], [1, 0.98, 0.95], [1, 0.13, 0.1], [0.1, 0.26, 1]];
const NAMES = ["Ice blue", "White", "Red", "Deep blue"];
const EACH = 10;
const CHANGE = 2.6;
/** Where the water begins, and how many ripples it can hold at once. */
const WATERLINE = 0.783;
const RIPPLES = 10;
const RIPPLE_LIFE = 3;

const VERTEX = `attribute vec2 p; varying vec2 at;
void main() { at = vec2(p.x, 1.0 - p.y); gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0); }`;

// The mask marks the tower and its reflection. Only there the photo keeps its brightness and takes
// a new colour, so both always change together.
const FRAGMENT = `precision highp float; varying vec2 at;
uniform sampler2D photo, mask; uniform vec3 from, to; uniform float turn, scan, time;
uniform vec3 ripples[${RIPPLES}]; // position and age
float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + 1.0), f.x), f.y);
}
float bright(vec2 p) { return dot(texture2D(photo, p).rgb, vec3(0.333)); }
// How sharply the photo changes here (Sobel): the outlines of the buildings.
float outline(vec2 p) {
  vec2 s = 1.2 / vec2(${WIDTH}.0, ${HEIGHT}.0);
  float a = bright(p - s), b = bright(p + vec2(0.0, -s.y)), c = bright(p + vec2(s.x, -s.y)), d = bright(p + vec2(-s.x, 0.0));
  float e = bright(p + vec2(s.x, 0.0)), f = bright(p + vec2(-s.x, s.y)), g = bright(p + vec2(0.0, s.y)), h = bright(p + s);
  return length(vec2(c + 2.0 * e + h - a - 2.0 * d - f, f + 2.0 * g + h - a - 2.0 * b - c));
}
void main() {
  // Ripples bend the reflections. They are flat ellipses, and smaller further away.
  vec2 spot = at;
  float crest = 0.0, glint = 1.0;
  if (at.y > ${WATERLINE}) {
    float near = mix(0.3, 1.0, (at.y - ${WATERLINE}) / ${1 - WATERLINE});
    for (int i = 0; i < ${RIPPLES}; i++) {
      vec3 r = ripples[i];
      if (r.z > ${RIPPLE_LIFE}.0) continue;
      vec2 d = (at - r.xy) * vec2(1.781, 3.4) / near;
      float gap = length(d) - r.z * 0.13;
      float wave = sin(gap * 85.0) * exp(-gap * gap * 420.0) * exp(-r.z * 1.5) * smoothstep(0.0, 0.12, r.z);
      spot += normalize(d + 0.0001) * vec2(0.65, 0.45) * wave * 0.024 * near;
      crest += max(wave, 0.0);
    }
    // Waves, wide and flat, and finer towards the shore. Only their faces catch the city's light.
    float deep = (spot.y - ${WATERLINE}) / ${1 - WATERLINE};
    float far = 1.0 / (deep + 0.22);
    vec2 wave = vec2((spot.x - 0.72) * far * 20.0, far * 21.0);
    float swell = noise(wave + vec2(time * 0.22, time * 0.75));
    float chop = noise(wave * vec2(2.3, 2.1) + vec2(-time * 0.4, time * 1.1));
    float face = swell * 0.6 + chop * 0.4;
    spot.x += (face - 0.5) * 0.033 * near;
    glint = (0.05 + 1.5 * smoothstep(0.5, 0.74, face)) * mix(1.0, 0.3, deep) * smoothstep(1.0, 0.8, deep);
    glint = mix(1.0, glint, smoothstep(0.0, 0.06, deep));
    spot.y = max(spot.y, ${WATERLINE});
  }
  float touched = texture2D(mask, spot).r;
  if (at.y > ${WATERLINE}) glint *= 1.0 + 0.9 * touched;
  vec3 c = min(texture2D(photo, spot).rgb * glint, 1.0);
  float l = max(c.r, max(c.g, c.b));
  // A new colour starts at the waterline and climbs the tower while it crosses the water.
  float away = at.y < ${WATERLINE} ? (${WATERLINE} - at.y) / 0.66 : (at.y - ${WATERLINE}) / ${1 - WATERLINE};
  vec3 light = mix(from, to, smoothstep(0.0, 0.45, turn * 1.45 - away));
  vec3 lit = l * mix(light, vec3(1.0), 0.45 * smoothstep(0.7, 1.0, l));
  vec3 colour = mix(c, lit, touched) + light * crest * 0.2;
  // The blueprint: outlines only, drawn from left to right behind a bright line.
  float behind = scan * 1.04 - 0.02 - at.x;
  if (scan > 0.0 && behind > 0.0) {
    vec3 ink = mix(vec3(0.42, 0.58, 0.78), light, touched);
    colour = colour * 0.07 + ink * (smoothstep(0.25, 1.3, outline(spot)) * 0.95 + crest * 0.8);
  }
  if (scan > 0.0 && scan < 1.0) colour += vec3(0.58, 0.77, 0.99) * exp(-abs(behind) * 260.0) * 0.8;
  gl_FragColor = vec4(colour, 1.0);
}`;

function lightAt(seconds: number) {
  const turn = seconds / EACH;
  const i = Math.floor(turn) % COLOURS.length;
  const t = Math.max(0, ((turn % 1) * EACH - (EACH - CHANGE)) / CHANGE);
  return { from: COLOURS[i], to: COLOURS[(i + 1) % COLOURS.length], turn: t * t * (3 - 2 * t) };
}

function setup(canvas: HTMLCanvasElement, photo: HTMLImageElement, mask: HTMLImageElement) {
  const gl = canvas.getContext("webgl2", { alpha: false, antialias: false });
  if (!gl) return null;
  const program = gl.createProgram();
  for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);
  gl.viewport(0, 0, canvas.width, canvas.height);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(gl.getAttribLocation(program, "p"), 2, gl.FLOAT, false, 0, 0);
  Object.entries({ photo, mask }).forEach(([name, image], i) => {
    gl.activeTexture(gl.TEXTURE0 + i);
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.uniform1i(gl.getUniformLocation(program, name), i);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, image);
    // Keeps small windows from shimmering on screens with fewer pixels than the photo.
    gl.generateMipmap(gl.TEXTURE_2D);
  });
  const [from, to, turn, water, sweep, clock] = ["from", "to", "turn", "ripples", "scan", "time"].map((name) => gl.getUniformLocation(program, name));
  return (seconds: number, ripples: Float32Array, scan: number) => {
    const light = lightAt(seconds);
    gl.uniform3fv(from, light.from);
    gl.uniform3fv(to, light.to);
    gl.uniform1f(turn, light.turn);
    gl.uniform3fv(water, ripples);
    gl.uniform1f(sweep, scan * scan * (3 - 2 * scan));
    gl.uniform1f(clock, seconds % 60);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  };
}

/** What the blueprint says about this moment. Every value is read from the running code. */
function reading(seconds: number, ripples: Float32Array, fps: number, pixels: number) {
  const i = Math.floor(seconds / EACH) % COLOURS.length;
  const wait = Math.ceil(EACH - CHANGE - (seconds % EACH));
  return {
    light: wait > 0 ? `${NAMES[i]}, changes in ${wait} s` : `${NAMES[i]} to ${NAMES[(i + 1) % NAMES.length].toLowerCase()}`,
    ripples: `${ripples.filter((age, n) => n % 3 === 2 && age < RIPPLE_LIFE).length} of ${RIPPLES} ripples`,
    fps: `${fps} frames per second`,
    pixels: `${(pixels / 1e6).toFixed(1)} million pixels`,
  };
}

/** A photo of Toronto, relit. The cursor disturbs the water, and a click on the tower brings its next colour. A still picture stays in place until it is ready, or instead of it. The button draws it as a blueprint with live readings. */
export default function Skyline() {
  const box = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const visible = useOnScreen(box);
  const [playing, setPlaying] = useState(false);
  const draw = useRef<ReturnType<typeof setup>>(null);
  const seconds = useRef(0);
  const [open, setOpen] = useState(false);
  const blueprint = useRef(false);
  const scan = useRef(0);
  const [live, setLive] = useState({ light: "", ripples: "", fps: "", pixels: "" });
  const [ripples] = useState(() => new Float32Array(RIPPLES * 3).fill(99));

  useEffect(() => {
    if (!visible || reducedMotion()) return;
    let frame = 0;
    let last = performance.now();
    let stopped = false;
    let [frames, since] = [0, last];

    function paint(now: number) {
      frame = requestAnimationFrame(paint);
      const passed = Math.min(0.1, Math.max(0, now - last) / 1000);
      seconds.current += passed;
      for (let i = 2; i < ripples.length; i += 3) ripples[i] += passed;
      last = now;
      scan.current = Math.min(1, Math.max(0, scan.current + (blueprint.current ? passed : -passed) / 1.3));
      draw.current!(seconds.current, ripples, scan.current);
      frames++;
      if (now - since > 400) {
        if (blueprint.current) setLive(reading(seconds.current, ripples, Math.round((frames * 1000) / (now - since)), canvas.current!.width * canvas.current!.height));
        [frames, since] = [0, now];
      }
      setPlaying(true);
    }

    async function start() {
      if (!draw.current) {
        // As sharp as this screen can show, and no more work than that.
        const el = canvas.current!;
        el.width = Math.min(WIDTH, Math.round(el.clientWidth * Math.min(devicePixelRatio, 2)));
        el.height = Math.round((el.width * HEIGHT) / WIDTH);
        const [photo, mask] = [el.width > 1920 ? "toronto-base" : "toronto-base-1920", "tower-light"].map((name) => Object.assign(new Image(), { src: `/skyline/${name}.webp` }));
        await Promise.all([photo.decode(), mask.decode()]);
        draw.current ??= setup(el, photo, mask);
      }
      if (!draw.current || stopped) return;
      last = performance.now();
      frame = requestAnimationFrame(paint);
    }
    // A failed download leaves the still picture.
    start().catch(() => {});

    const hero = box.current!.closest("section")!;
    let next = 0;
    let previous = { x: -1, y: -1 };
    function touch(e: PointerEvent) {
      const r = canvas.current!.getBoundingClientRect();
      const [x, y] = [(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height];
      const free = !(e.target as Element).closest("a, li, button");
      const tower = free && Math.abs(x - 0.7205) < 0.023 && y > 0.1 && y < 0.77;
      hero.style.cursor = tower ? "pointer" : "";
      const pressed = e.type === "pointerdown";
      if (pressed && tower) {
        // Skips the wait before the next change, unless one is already running.
        const change = Math.floor(seconds.current / EACH) * EACH + EACH - CHANGE;
        seconds.current = Math.max(seconds.current, change);
      }
      if (x < 0 || x > 1 || y < WATERLINE || y > 1) return;
      if (!pressed && Math.hypot(x - previous.x, y - previous.y) < 0.035) return;
      previous = { x, y };
      ripples.set([x, y, 0], next * 3);
      next = (next + 1) % RIPPLES;
    }
    hero.addEventListener("pointermove", touch);
    hero.addEventListener("pointerdown", touch);

    return () => {
      hero.removeEventListener("pointermove", touch);
      hero.removeEventListener("pointerdown", touch);
      stopped = true;
      cancelAnimationFrame(frame);
    };
  }, [visible, ripples]);

  function toggle() {
    blueprint.current = !open;
    setOpen(!open);
  }

  const notes = [
    { at: "note-light", title: live.light, text: "A mask keeps the colour on the tower and its reflection." },
    { at: "note-frames", title: live.fps, text: `One shader works out ${live.pixels} for each frame.` },
    { at: "note-water", title: live.ripples, text: "Move over the water. Each ripple bends the light behind it." },
  ];

  return (
    <>
      <div ref={box} className="skyline">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/skyline/toronto.webp" srcSet="/skyline/toronto-1920.webp 1920w, /skyline/toronto.webp 3840w" sizes="(max-width: 767px) 154vw, max(100vw, 177.8svh)" alt="" fetchPriority="high" />
        <canvas ref={canvas} aria-hidden="true" className={`transition-opacity duration-700 ${playing ? "" : "opacity-0"}`} />
        <ul className={`pointer-events-none transition-[opacity,visibility] duration-500 ${open ? "delay-700" : "invisible opacity-0"}`}>
          {notes.map((n) => (
            <li key={n.at} className={`note ${n.at}`}>
              <p className="font-medium tabular-nums text-white">{n.title}</p>
              <p className="mt-1 text-pretty text-zinc-300 max-md:hidden">{n.text}</p>
            </li>
          ))}
        </ul>
      </div>
      {/* Without the live picture (reduced motion, no WebGL) there is nothing to show. */}
      {playing && (
        <button type="button" onClick={toggle} className="blueprint-button inline-flex h-10 items-center gap-2 rounded-full border border-white/30 bg-black/60 px-4 text-sm font-medium text-zinc-100 transition-colors hover:border-white/70">
          <Icon name={open ? "close" : "plus"} /> {open ? "Back to the skyline" : "See how it works"}
        </button>
      )}
    </>
  );
}
