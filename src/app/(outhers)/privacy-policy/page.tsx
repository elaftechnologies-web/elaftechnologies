import PrivacyPolicy from "@/components/PrivacyPolicy";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy — Elaf Technologies",
  description:
    "Read the Privacy Policy of Elaf Technologies covering data collection, client confidentiality, security practices, and your privacy rights.",
};

export default function Page() {
  return <PrivacyPolicy />;
}

