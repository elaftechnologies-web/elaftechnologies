import Blog from "@/components/Blog";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Engineering Blog — Elaf Technologies",
  description:
    "Engineering articles on PostgreSQL architecture, React Native offline-first mobile apps, Python AI automation, Next.js SaaS, and custom storefronts.",
};

export default function Page() {
  return <Blog />;
}

