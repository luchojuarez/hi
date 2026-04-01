import type { SideProject } from "../types/portfolio";

export const sideProjects: SideProject[] = [
  {
    title: "BLE Controller",
    summary:
      "Browser-only BLE POC for a Shell Motorsport QCAR-style car: static Chromium page, Web Bluetooth GATT writes, 16-byte AES-128-ECB CTL frames matching shell-car-remote—no server. TypeScript + esbuild; WASD, gamepad, optional tilt steer.",
    bannerImage: "side-projects/ble-controller.png",
    githubUrl: "https://github.com/luchojuarez/web-shell-car-remote",
    demoUrl: "https://luchojuarez.github.io/web-shell-car-remote/",
    tech: ["TypeScript", "Web Bluetooth", "BLE"],
  },
  {
    title: "C stack overflow mini-lab",
    summary:
      "Educational C stack overflow playground: compile with/without protections (canaries, PIE, NX), find target addresses with objdump/nm, then walk GDB—breakpoints, x/32gx $rsp, payloads in Python—to see how return addresses overwrite. README cheatsheet; not for real exploitation.",
    bannerImage: "side-projects/bufferoverflow.png",
    githubUrl: "https://github.com/luchojuarez/bufferoverflow",
    tech: ["C", "GDB", "Security"],
  },
];
