import {
  CONTACT_OUTPUT,
  EXPLORER_FILES,
  EXPLORER_GROUPS,
  EXPLORER_ORDER,
  blue,
  coral,
  dim,
  findFile,
  gold,
  ink,
  mint,
  muted,
  seg,
  type FileKey,
  type Segment,
} from "@/lib/ide-files";
import { bio, experience, projects } from "@/lib/portfolio-content";

export type TerminalContext = {
  open: (key: FileKey) => void;
  ask: (question: string) => void;
  goto: (path: string) => void;
  clear: () => void;
  history: string[];
};

const PAGES = ["about", "about-me", "projects", "experience", "skills", "connect"];

const HELP: [string, string][] = [
  ["ls", "list files"],
  ["open <file>", "open a file in the editor"],
  ["cat <file>", "print a file here"],
  ["./contact.sh", "print contact details"],
  ["projects", "list projects"],
  ["experience", "list roles"],
  ["ask <question>", "ask the assistant"],
  ["goto <page>", PAGES.join(", ")],
  ["whoami", "short intro"],
  ["history", "previous commands"],
  ["clear", "clear the terminal"],
];

const COMMANDS = [
  "ask", "cat", "clear", "echo", "experience", "goto", "help", "history", "ls", "open", "projects", "pwd", "whoami", "./contact.sh",
];

const error = (text: string): Segment[][] => [[seg(text, coral)]];

export function runCommand(raw: string, ctx: TerminalContext): Segment[][] {
  const [command = "", ...rest] = raw.trim().split(/\s+/);
  const arg = rest.join(" ");

  switch (command.toLowerCase()) {
    case "":
      return [];
    case "help":
      return HELP.map(([name, text]) => [seg(name.padEnd(17), mint), seg(text, muted)]);
    case "ls":
      return EXPLORER_GROUPS.map((g) => [
        seg(`${g.label}/  `.padEnd(12), blue),
        seg(g.files.map((k) => EXPLORER_FILES[k].name).join("  "), ink),
      ]);
    case "pwd":
      return [[seg("/home/yash/portfolio", muted)]];
    case "whoami":
      return [[seg("Yash Gandhi", ink)], ...bio.split("\n").map((l) => [seg(l, muted)])];
    case "echo":
      return [[seg(arg, ink)]];
    case "open":
    case "code":
    case "cat": {
      if (!arg) return error(`usage: ${command} <file>`);
      const key = findFile(arg);
      if (!key) return error(`${command}: ${arg}: no such file (try ls)`);
      if (command.toLowerCase() === "cat") {
        if (key === "resume") return error("cat: resume.pdf: binary file (try open resume.pdf)");
        return EXPLORER_FILES[key].lines.map((l) => l.segments);
      }
      ctx.open(key);
      return [[seg(`opened ${EXPLORER_FILES[key].name}`, dim)]];
    }
    case "./contact.sh":
    case "contact":
      return CONTACT_OUTPUT;
    case "projects":
      return projects.map((p) => [
        seg(p.name.padEnd(28), p.repo ? `${mint} underline` : ink, p.repo),
        seg(p.tags.join(", "), dim),
      ]);
    case "experience":
      return [...experience].reverse().map((e) => [
        seg(`${e.dates}  `.padEnd(22), gold),
        seg(`${e.title}, ${e.company}`, ink),
      ]);
    case "ask":
      if (!arg) return error("usage: ask <question>");
      ctx.ask(arg);
      return [[seg("sent to the assistant panel", dim)]];
    case "goto": {
      const page = arg.replace(/^\//, "").toLowerCase();
      if (!PAGES.includes(page)) return error(`goto: choose one of ${PAGES.join(", ")}`);
      ctx.goto(`/${page}`);
      return [[seg(`opening /${page}`, dim)]];
    }
    case "history":
      return ctx.history.map((h, i) => [seg(`${String(i + 1).padStart(3)}  `, dim), seg(h, muted)]);
    case "clear":
      ctx.clear();
      return [];
    case "sudo":
      return [[seg("yash is not in the sudoers file, but is open to opportunities.", gold)]];
    default:
      return error(`command not found: ${command} (try help)`);
  }
}

/** Tab completion: extends the input to the longest unambiguous match. */
export function complete(input: string): string {
  const match = /^(\S+)\s+(.*)$/.exec(input);
  let head = "";
  let word = input;
  let options = COMMANDS;
  if (match) {
    head = `${match[1]} `;
    word = match[2];
    if (/^(open|cat|code)$/i.test(match[1])) options = EXPLORER_ORDER.map((k) => EXPLORER_FILES[k].name);
    else if (/^goto$/i.test(match[1])) options = PAGES;
    else return input;
  }
  if (!word && !head) return input;
  const hits = options.filter((o) => o.toLowerCase().startsWith(word.toLowerCase()));
  if (hits.length === 0) return input;
  let common = hits[0];
  for (const hit of hits) {
    while (!hit.toLowerCase().startsWith(common.toLowerCase())) common = common.slice(0, -1);
  }
  return head + common;
}
