import type { Project } from "../types/portfolio";

export const projects: Project[] = [
  {
    title: "shell-car-remote",
    description:
      "Linux-only Bluetooth controller for toy cars based on reverse engineering.",
    tech: ["Go", "Linux", "Bluetooth"],
    githubUrl: "https://github.com/luchojuarez/shell-car-remote",
  },
  {
    title: "web-shell-car-remote",
    description:
      "Web interface version of the shell car remote project.",
    tech: ["TypeScript", "Web"],
    githubUrl: "https://github.com/luchojuarez/web-shell-car-remote",
  },
  {
    title: "goTelegramBot",
    description:
      "Telegram Bot API framework in Go (forked from go-telegram/bot).",
    tech: ["Go", "Telegram Bot API"],
    githubUrl: "https://github.com/luchojuarez/goTelegramBot",
  },
  {
    title: "bufferoverflow",
    description:
      "Experiment project to test buffer overflow scenarios.",
    tech: ["C", "Security", "Low-level"],
    githubUrl: "https://github.com/luchojuarez/bufferoverflow",
  },
  {
    title: "issue-assigner",
    description:
      "Simple tool to assign issues and pull requests on GitHub.",
    tech: ["Go", "GitHub API", "Automation"],
    githubUrl: "https://github.com/luchojuarez/issue-assigner",
  },
  {
    title: "account-transaction-summary",
    description:
      "Service for summarizing account transactions.",
    tech: ["Go", "Backend"],
    githubUrl: "https://github.com/luchojuarez/account-transaction-summary",
  },
];
