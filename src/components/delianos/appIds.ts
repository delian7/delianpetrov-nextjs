/* Lightweight app-id list — kept separate from DelianOS.tsx so HomeShell
   can validate ?open= deep links without pulling the whole desktop
   (windows, content, Pipey) into the initial bundle. */
export type AppId =
  | "about" | "projects" | "sideprojects" | "resume" | "testimonials"
  | "pipey" | "mail" | "terminal" | "trash";

export const APP_IDS: AppId[] = [
  "about", "projects", "sideprojects", "resume", "testimonials",
  "pipey", "mail", "terminal", "trash",
];
