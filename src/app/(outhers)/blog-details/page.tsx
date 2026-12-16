import BlogDetails from "@/components/BlogDetails";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Article Details — Elaf Technologies Blog",
  description:
    "Read technical deep dives and software engineering insights from Elaf Technologies.",
};

export default function Page() {
  return <BlogDetails />;
}

