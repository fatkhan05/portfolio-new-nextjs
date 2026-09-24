import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Fatkhan Akbar | Software Engineer & Web Developer",
    short_name: "Fatkhan Akbar",
    description:
      "Official Portfolio Website of Fatkhan Akbar - Software Engineer specializing in Next.js, TypeScript, Laravel, and AI solutions.",
    start_url: "/",
    display: "standalone",
    background_color: "#070B17",
    theme_color: "#070B17",
    icons: [
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
    ],
  };
}
