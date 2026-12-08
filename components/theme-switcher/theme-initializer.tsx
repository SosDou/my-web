"use client";

import { useServerInsertedHTML } from "next/navigation";
import { useRef } from "react";

const themeInitializationScript = `
  (() => {
    let savedTheme;
    try {
      savedTheme = window.localStorage.getItem("theme");
    } catch {
      // Use the system preference when local storage is unavailable.
    }

    const systemTheme = () => window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
    document.documentElement.dataset.theme = savedTheme === "light" || savedTheme === "dark"
      ? savedTheme
      : systemTheme();
  })();
`;

export default function ThemeInitializer() {
  const inserted = useRef(false);

  // Insert the script once into the server-rendered head, before the first paint.
  useServerInsertedHTML(() => {
    if (inserted.current) return null;
    inserted.current = true;

    return <script id="theme-initialization" dangerouslySetInnerHTML={{ __html: themeInitializationScript }} />;
  });

  return null;
}
