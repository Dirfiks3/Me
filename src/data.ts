export type Platform = "Linux" | "Android" | "Windows" | "Web";
export type LicenseKind = "foss" | "restricted" | "none";

export interface Project {
  id: string;
  name: string;
  tagline: string;
  description: string;
  features: string[];
  stack: string[];
  platforms: Platform[];
  version?: string;
  license: string;
  kind: LicenseKind;
  url: string;
  featured?: boolean;
}

const gh = "https://github.com/Dirfiks3/";

export const projects: Project[] = [
  {
    id: "voidvault",
    name: "VoidVault",
    tagline: "Пароли и 2FA без сети",
    description:
      "Локальный менеджер паролей и 2FA на Rust + Slint. Без сети, без WebView, без облака. Один код для десктопа и Android.",
    features: [
      "Argon2id (64 MiB, 6 итераций) + AES-256-GCM на каждое поле",
      "Ручные ASM-процедуры для затирания памяти и constant-time сравнения",
      "На Android нет разрешения INTERNET",
      "Паник-лок Ctrl+Shift+L, автоочистка буфера за 10 с",
    ],
    stack: ["Rust", "Slint", "ASM", "C"],
    platforms: ["Linux", "Android", "Windows"],
    version: "v1.0.0",
    license: "MIT",
    kind: "foss",
    url: gh + "VoidVault",
    featured: true,
  },
  {
    id: "voidcode",
    name: "VoidCode",
    tagline: "AI-кодинг на своей машине",
    description:
      "Десктопный форк OpenCode: Tauri v2 вместо Electron, CLI в комплекте, файлы остаются у тебя.",
    features: [
      "Не нужны Node.js и Bun на чистой системе",
      "AppImage, .deb и .rpm",
      "Privacy Shield блокирует сетевые вызовы фронтенда",
    ],
    stack: ["TypeScript", "Rust", "Tauri v2", "SolidJS"],
    platforms: ["Linux", "Windows"],
    version: "v2.2.4",
    license: "MIT",
    kind: "foss",
    url: gh + "voidcode",
    featured: true,
  },
  {
    id: "voidtrack",
    name: "VoidTrack",
    tagline: "Приватный трекер привычек",
    description: "Данные живут только на устройстве: без аккаунтов и серверов. AMOLED-чёрный интерфейс.",
    features: [
      "Серии, heatmap за 13 недель, достижения",
      "Свой текстовый формат бэкапа .track",
      "Напоминания на Android, Windows и Linux",
    ],
    stack: ["Rust", "Tauri v2", "React", "SQLite"],
    platforms: ["Linux", "Android", "Windows"],
    version: "v0.2.0",
    license: "нет LICENSE",
    kind: "none",
    url: gh + "Voidtrack",
  },
  {
    id: "voidbright",
    name: "VoidBright",
    tagline: "Digital Vibrance на Wayland",
    description: "GTK4/libadwaita-панель для nvibrant: насыщенность NVIDIA там, где nvidia-settings бессилен.",
    features: ["Слайдер насыщенности и пресеты", "Управление дизерингом и тёплым тоном", "RPM, DEB и AppImage"],
    stack: ["Rust", "GTK4", "libadwaita"],
    platforms: ["Linux"],
    version: "v0.3.0",
    license: "MIT",
    kind: "foss",
    url: gh + "VoidBright",
  },
  {
    id: "lfs-gentoo-tui",
    name: "lfs-gentoo-tui",
    tagline: "LFS и Gentoo прямо в браузере",
    description: "Симулятор ручной установки Linux на чистом JS: терминал, компиляция, выбор DE и свой оконный менеджер.",
    features: ["Без бэкенда и фреймворков", "KDE, GNOME, XFCE или i3wm после «сборки»", "fastfetch, htop, файловый менеджер"],
    stack: ["JavaScript", "CSS", "HTML"],
    platforms: ["Web"],
    license: "MIT в README",
    kind: "foss",
    url: gh + "lfs-gentoo-tui",
  },
  {
    id: "voidroid",
    name: "Voidroid",
    tagline: "Hardened-прошивка для Galaxy A51",
    description: "Деблоатнутая защищённая сборка на базе LineageOS 22.1 (Android 15) для SM-A515F. Статус: beta.",
    features: ["Харденинг ядра: ASLR, ptrace", "Антибутлуп: Recovery после 3 неудачных загрузок", "Своя утилита voidfetch"],
    stack: ["Shell", "Android 15"],
    platforms: ["Android"],
    version: "v1.0.0",
    license: "нет LICENSE",
    kind: "none",
    url: gh + "voidroid",
  },
  {
    id: "voidtweaker",
    name: "VoidTweaker",
    tagline: "Твикер для Windows 10/11",
    description: "Реестр, службы, сеть и питание — с бэкапом исходных значений до первого изменения. Без агента и телеметрии.",
    features: ["backup.json для отката", "Без фонового агента и облака", "Код открыт для чтения, но форки запрещены лицензией"],
    stack: ["Rust", "Tauri v2", "React"],
    platforms: ["Windows"],
    version: "v0.3.0",
    license: "source-available",
    kind: "restricted",
    url: gh + "VoidTweaker",
  },
];

// Байты кода из GitHub API по собственным репозиториям (форк voidcode не учитывается)
export const languages = [
  { name: "Rust", pct: 33.1 },
  { name: "TypeScript", pct: 22.5 },
  { name: "JavaScript", pct: 22.1 },
  { name: "CSS", pct: 10.0 },
  { name: "Slint", pct: 6.3 },
  { name: "HTML", pct: 2.4 },
  { name: "Assembly", pct: 0.8 },
  { name: "Other", pct: 2.8 },
];

export const links = {
  github: "https://github.com/Dirfiks3",
  telegram: "https://t.me/slasher_dev",
  distroscope: "https://distroscope.pages.dev",
};
