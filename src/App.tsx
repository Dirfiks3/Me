import { useEffect, useState } from "react";
import DotAvatar from "./components/DotAvatar";
import Glyph from "./components/Glyph";
import Terminal from "./components/Terminal";
import { languages, links, Platform, Project, projects } from "./data";

const FILTERS: ("Все" | Platform)[] = ["Все", "Linux", "Android", "Windows", "Web"];

function Clock() {
  const [now, setNow] = useState(new Date());
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="card flex flex-col justify-between">
      <span className="label">{now.toLocaleDateString("ru-RU", { weekday: "short", day: "numeric", month: "long" })}</span>
      <div className="font-dot text-5xl font-black sm:text-6xl">
        {now.toTimeString().slice(0, 2)}
        <span className="blink text-red">:</span>
        {now.toTimeString().slice(3, 5)}
      </div>
    </div>
  );
}

function ProjectCard({ p, onEnter }: { p: Project; onEnter: () => void }) {
  return (
    <article
      onMouseEnter={onEnter}
      className={`card group flex flex-col gap-4 transition hover:-translate-y-1 hover:border-fg ${p.featured ? "lg:col-span-3" : "lg:col-span-2"}`}
    >
      <div className="flex items-center justify-between gap-3">
        <span className="label">{p.platforms.join(" / ")}</span>
        <span
          className={`rounded-full border px-3 py-1 text-[11px] uppercase ${
            p.kind === "foss" ? "border-line" : "border-red text-red"
          }`}
        >
          {p.license}
        </span>
      </div>
      <div>
        <h3 className={`font-dot font-black break-words ${p.featured ? "text-4xl sm:text-5xl" : "text-3xl"}`}>{p.name}</h3>
        <p className="mt-1 font-bold">{p.tagline}</p>
      </div>
      <p className="text-sm leading-relaxed text-muted">{p.description}</p>
      <ul className="space-y-1.5 text-sm">
        {p.features.map((f) => (
          <li key={f} className="flex gap-2">
            <span className="text-red">•</span>
            {f}
          </li>
        ))}
      </ul>
      <div className="mt-auto flex flex-wrap items-end justify-between gap-3 pt-2">
        <div className="flex flex-wrap gap-1.5">
          {p.stack.map((s) => (
            <span key={s} className="rounded-full bg-soft px-2.5 py-1 text-[11px]">
              {s}
            </span>
          ))}
        </div>
        <a href={p.url} target="_blank" rel="noreferrer" className="pill group-hover:!border-fg group-hover:bg-fg group-hover:text-bg">
          {p.version ?? "код"} ↗<span className="sr-only"> — {p.name} на GitHub</span>
        </a>
      </div>
    </article>
  );
}

function SectionTitle({ n, children }: { n: string; children: string }) {
  return (
    <div className="mb-8 flex items-end gap-4">
      <h2 className="font-dot text-4xl font-black uppercase sm:text-6xl">{children}</h2>
      <span className="label mb-2">({n})</span>
    </div>
  );
}

export default function App() {
  const [dark, setDark] = useState(() => {
    try {
      return localStorage.getItem("theme") !== "light";
    } catch {
      return true;
    }
  });
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("Все");
  const [pulse, setPulse] = useState(0);

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? "dark" : "light";
    try {
      localStorage.setItem("theme", dark ? "dark" : "light");
    } catch {
      /* приватный режим */
    }
  }, [dark]);

  const glyph = () => setPulse((p) => p + 1);
  const list = projects.filter((p) => filter === "Все" || p.platforms.includes(filter));

  return (
    <div className="dots min-h-screen">
      <header className="sticky top-0 z-20 border-b border-line bg-bg/85 backdrop-blur">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <a href="#top" className="font-dot text-xl font-black">
            SLASHER<span className="text-red">.</span>
          </a>
          <div className="flex items-center gap-4 text-xs uppercase">
            <a href="#projects" className="hidden hover:text-red sm:block">Проекты</a>
            <a href="#setup" className="hidden hover:text-red sm:block">Сетап</a>
            <a href="#foss" className="hidden hover:text-red sm:block">Манифест</a>
            <button className="pill" onClick={() => setDark(!dark)} aria-label="Сменить тему">
              {dark ? "○ light" : "● dark"}
            </button>
          </div>
        </nav>
      </header>

      <main id="top" className="mx-auto max-w-6xl space-y-24 px-4 py-8">
        <section className="grid gap-4 lg:grid-cols-12">
          <div className="card flex flex-col justify-between gap-10 lg:col-span-8 lg:!p-10">
            <div className="flex items-start justify-between gap-4">
              <span className="label flex items-center gap-2">
                <span className="blink h-2 w-2 rounded-full bg-red" /> @Dirfiks3 · SlasherCorp
              </span>
              <div className="w-24 shrink-0 sm:w-40">
                <DotAvatar dark={dark} />
              </div>
            </div>
            <div>
              <h1 className="font-dot text-[17vw] leading-[0.9] font-black sm:text-8xl lg:text-9xl">SLASHER</h1>
              <p className="mt-6 max-w-xl text-base leading-relaxed sm:text-lg">
                Пишу системный и <b>local-first</b> софт: локальные инструменты и десктоп-приложения с кодом, который можно
                прочитать и проверить.
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                <a className="pill pill-red" href={links.github} target="_blank" rel="noreferrer">GitHub ↗</a>
                <a className="pill" href={links.telegram} target="_blank" rel="noreferrer">Telegram devlog ↗</a>
                <a className="pill" href={links.distroscope} target="_blank" rel="noreferrer">distroscope ↗</a>
              </div>
            </div>
          </div>
          <div className="card flex items-center justify-center lg:col-span-4">
            <Glyph pulse={pulse} />
          </div>
          <div className="grid gap-4 sm:grid-cols-3 lg:col-span-12">
            <Clock />
            <div className="card !border-red !bg-red text-white">
              <span className="text-xs uppercase">motto</span>
              <div className="mt-4 font-dot text-3xl font-black sm:text-4xl">#FckCSRC</div>
            </div>
            <div className="card">
              <span className="label">приложения без облака</span>
              <div className="mt-2 font-dot text-6xl font-black">0</div>
              <p className="text-xs text-muted">аккаунтов нужно для VoidVault и VoidTrack</p>
            </div>
          </div>
        </section>

        <section id="projects" className="scroll-mt-20">
          <SectionTitle n={String(list.length).padStart(2, "0")}>Projects</SectionTitle>
          <div className="mb-6 flex flex-wrap gap-2">
            {FILTERS.map((f) => (
              <button key={f} aria-pressed={filter === f} onClick={() => setFilter(f)} className={`pill ${filter === f ? "pill-on" : ""}`}>
                {f}
              </button>
            ))}
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-6">
            {list.map((p) => (
              <ProjectCard key={p.id} p={p} onEnter={glyph} />
            ))}
          </div>
        </section>

        <section id="setup" className="scroll-mt-20">
          <SectionTitle n="02">Setup</SectionTitle>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="card">
              <span className="label">desktop</span>
              <div className="mt-3 font-dot text-5xl font-black">Fedora</div>
              <p className="mt-2 text-muted">Workstation 45 — основная система.</p>
              <code className="mt-6 block rounded-xl bg-soft p-3 text-xs">$ sudo dnf upgrade --refresh</code>
            </div>
            <div className="card">
              <span className="label">phone</span>
              <div className="mt-3 font-dot text-5xl font-black">Phone (3a)</div>
              <p className="mt-2 text-muted">Nothing + crDroid вместо стоковой прошивки.</p>
              <div className="mt-6 flex gap-2">
                <span className="pill">crDroid</span>
                <span className="pill">Android custom ROM</span>
              </div>
            </div>
            <Terminal onGlyph={glyph} onTheme={() => setDark((d) => !d)} />
            <div className="card flex flex-col">
              <span className="label">языки в своих репозиториях</span>
              <div className="my-auto space-y-3 py-6">
                {languages.map((l) => (
                  <div key={l.name} className="grid grid-cols-[6.5rem_1fr_3rem] items-center gap-3 text-xs">
                    <span>{l.name}</span>
                    <div className="flex justify-between" aria-hidden>
                      {Array.from({ length: 20 }, (_, i) => (
                        <span
                          key={i}
                          className={`h-2 w-2 rounded-full ${i < Math.max(1, Math.round(l.pct / 5)) ? (l.name === "Rust" ? "bg-red" : "bg-fg") : "bg-soft"}`}
                        />
                      ))}
                    </div>
                    <span className="text-right text-muted">{l.pct}%</span>
                  </div>
                ))}
              </div>
              <p className="text-[11px] text-muted">По байтам кода, GitHub API. Форк voidcode не учтён.</p>
            </div>
          </div>
        </section>

        <section id="foss" className="scroll-mt-20">
          <SectionTitle n="03">Manifest</SectionTitle>
          <div className="grid gap-4 md:grid-cols-3">
            {[
              ["Читай код", "Если программу нельзя прочитать — ей нельзя доверять. Closed source — нет."],
              ["Local-first", "Данные живут на твоём устройстве. Сеть — по желанию, а не по умолчанию."],
              ["Своё железо", "Своя ОС на ноутбуке и своя прошивка на телефоне. Устройство принадлежит владельцу."],
            ].map(([t, d], i) => (
              <div key={t} className="card">
                <span className="font-dot text-5xl font-black text-red">0{i + 1}</span>
                <h3 className="mt-6 text-lg font-bold">{t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{d}</p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-8 text-xs text-muted sm:flex-row sm:justify-between">
          <span>Без трекеров, cookies и внешних запросов. Шрифты Doto и JetBrains Mono (OFL).</span>
          <span>Не связано с Nothing Technology.</span>
        </div>
      </footer>
    </div>
  );
}
