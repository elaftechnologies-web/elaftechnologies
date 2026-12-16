"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export default function ThemeProvider() {
  const pathname = usePathname();

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", "five");

    return () => {
      document.documentElement.removeAttribute("data-theme");
    };
  }, [pathname]);

  return null;
}