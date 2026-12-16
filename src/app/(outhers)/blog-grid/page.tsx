import BlogGrid from "@/components/BlogGrid";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blog Grid — Elaf Technologies",
  description:
    "Browse engineering articles and product insights from Elaf Technologies.",
};

export default function Page() {
  return <BlogGrid />;
}

