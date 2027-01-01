import { FormEvent, useEffect, useRef, useState } from "react";
import { links, projects } from "../data";

const fetchOut = `slasher@fedora
--------------
OS      : Fedora Workstation 45
Phone   : Nothing Phone (3a)
ROM     : crDroid
Stack   : Rust · C · ASM · TS · Slint · Tauri v2
Motto   : #FckCSRC
Focus   : systems & local-first software`;

const COMMANDS = ["help", "fastfetch", "ls", "cat", "tg", "gh", "glyph", "theme", "sudo", "clear"];

export default function Terminal({ onGlyph, onTheme }: { onGlyph: () => void; onTheme: () => void }) {
  const [log, setLog] = useState<{ cmd?: string; out: string }[]>([{ cmd: "fastfetch", out: fetchOut }]);
  const [value, setValue] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [hi, setHi] = useState(0);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    box.current?.scrollTo({ top: box.current.scrollHeight });
  }, [log]);

  const run = (raw: string) => {
    const [cmd, ...args] = raw.trim().split(/\s+/);
    let out = "";
    if (!cmd) return;
    setHistory((h) => [...h, raw]);
    setHi(history.length + 1);
    switch (cmd) {
      case "help":
        out = "fastfetch · ls · cat <проект> · gh · tg · glyph · theme · clear";
        break;
      case "fastfetch":
        out = fetchOut;
        break;
      case "ls":
        out = projects.map((p) => p.id).join("  ");
        break;
      case "cat": {
        const p = projects.find((x) => x.id === args[0]?.toLowerCase().replace(/\/$/, ""));
        out = p
          ? `${p.name} — ${p.tagline}\n${p.description}\nlicense: ${p.license}\n${p.url}`
          : `cat: ${args[0] ?? ""}: нет такого проекта (см. ls)`;
        break;
      }
      case "gh":
      case "tg": {
        const url = cmd === "gh" ? links.github : links.telegram;
        window.open(url, "_blank", "noopener");
        out = "→ " + url;
        break;
      }
      case "glyph":
        onGlyph();
        out = "glyph: 36 сегментов зажжены ✦";
        break;
      case "theme":
        onTheme();
        out = "тема переключена";
        break;
      case "sudo":
        out = "slasher is not in the sudoers file. This incident will be reported.";
        break;
      case "clear":
        setLog([]);
        return;
      default:
        out = `bash: ${cmd}: command not found`;
    }
    setLog((l) => [...l, { cmd: raw, out }]);
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    run(value);
    setValue("");
  };

  return (
    <div className="card overflow-hidden !p-0 font-mono text-[13px]">
      <div className="flex items-center justify-between border-b border-line px-5 py-3 text-muted">
        <span>slasher@fedora: ~</span>
        <span className="h-2.5 w-2.5 rounded-full bg-red" />
      </div>
      <div ref={box} className="h-72 overflow-y-auto px-5 py-4" aria-live="polite">
        {log.map((l, i) => (
          <div key={i} className="mb-3">
            <div>
              <span className="text-red">❯</span> {l.cmd}
            </div>
            <pre className="whitespace-pre-wrap break-words font-mono text-muted">{l.out}</pre>
          </div>
        ))}
        <form onSubmit={submit} className="flex gap-2">
          <span className="text-red">❯</span>
          <input
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "ArrowUp" || e.key === "ArrowDown") {
                e.preventDefault();
                const n = Math.max(0, Math.min(history.length, hi + (e.key === "ArrowUp" ? -1 : 1)));
                setHi(n);
                setValue(history[n] ?? "");
              }
              if (e.key === "Tab" && value) {
                const pool = value.startsWith("cat ") ? projects.map((p) => "cat " + p.id) : COMMANDS;
                const m = pool.find((c) => c.startsWith(value));
                if (m && m !== value) {
                  e.preventDefault();
                  setValue(m);
                }
              }
            }}
            className="min-w-0 flex-1 bg-transparent outline-none placeholder:text-muted"
            placeholder="help"
            aria-label="Команда терминала"
            autoComplete="off"
            autoCapitalize="off"
            spellCheck={false}
          />
        </form>
      </div>
      <div className="flex flex-wrap gap-2 border-t border-line px-5 py-3">
        {["fastfetch", "ls", "cat voidvault", "glyph", "clear"].map((c) => (
          <button key={c} className="pill" onClick={() => run(c)}>
            {c}
          </button>
        ))}
      </div>
    </div>
  );
}
