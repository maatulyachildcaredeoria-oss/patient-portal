import type { Metadata } from "next";

import { HomePageClient } from "@/components/landing/home-page-client";
import { APP_NAME, HOSPITAL_NAME, TAGLINE } from "@/lib/constants";

export const metadata: Metadata = {
  title: `${TAGLINE} | ${HOSPITAL_NAME}`,
  description:
    "Track your live queue status at Maatulya Child Care. Enter your token or scan QR — no login required.",
  keywords: [
    "Maatulya Child Care",
    "queue tracking",
    "hospital queue",
    APP_NAME,
  ],
  openGraph: {
    title: `${TAGLINE} | ${HOSPITAL_NAME}`,
    description: "Live queue tracking for Maatulya Child Care patients.",
    type: "website",
  },
};

export default function HomePage() {
  return <HomePageClient />;
}
