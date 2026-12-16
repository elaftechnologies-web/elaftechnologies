import Projects from "@/components/Projects";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Software Hub — Elaf Technologies",
  description:
    "Explore custom web applications, mobile platforms, and enterprise software engineered by Elaf Technologies.",
};

export default function Page() {
  return <Projects />;
}

