import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Quill — AI code tutor",
    short_name: "Quill",
    description: "An AI assistant that teaches data structures and algorithms and corrects your code.",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#f3ecdf",
    theme_color: "#1c1712",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
