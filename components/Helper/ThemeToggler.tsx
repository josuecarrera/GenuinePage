"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { BiSun, BiMoon } from "react-icons/bi";

export default function ThemeToggler() {
  const { theme, setTheme, systemTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  // Solución oficial para evitar hydration mismatch
  useEffect(() => {
    setMounted(true);
  }, []);

  // 1. This prevents the Hydration Mismatch error
  // by forcing the component to wait for the client to load.
  if (!mounted) {
    return null;
    // Or return a skeleton/empty button to avoid layout shift:
    // return <div className="w-10 h-10" />; 
  }

  const currentTheme = theme === "system" ? systemTheme : theme;

  return (
    <button
      onClick={() =>
        setTheme(currentTheme === "dark" ? "light" : "dark")
      }
      className="p-2 transition w-10 h-10 bg-blue-950 dark:bg-white rounded-full flex flex-col items-center justify-center"
    >
      {/* Solo renderizamos el icono cuando el cliente ya montó */}
      {mounted && currentTheme === "dark" ? (
        <BiSun className="text-white dark:text-black w-7 h-7 cursor-pointer" />
      ) : (
        mounted && (
          <BiMoon className="text-white dark:text-black w-7 h-7 cursor-pointer" />
        )
      )}
    </button>
  );
}
