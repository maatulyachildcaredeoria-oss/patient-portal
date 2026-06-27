import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { QueueTracker } from "@/components/track/queue-tracker";
import { getInitialTrackingState } from "@/lib/tracking.server";
import { HOSPITAL_NAME } from "@/lib/constants";
import { normalizeTokenInput } from "@/lib/utils";

interface TrackTokenPageProps {
  params: Promise<{ token: string }>;
}

export async function generateMetadata({ params }: TrackTokenPageProps): Promise<Metadata> {
  const { token } = await params;
  const normalized = normalizeTokenInput(token);

  return {
    title: `Track ${normalized} | ${HOSPITAL_NAME}`,
    description: `Live queue status for token ${normalized} at ${HOSPITAL_NAME}.`,
    robots: {
      index: false,
      follow: false,
    },
  };
}

export default async function TrackTokenPage({ params }: TrackTokenPageProps) {
  const { token } = await params;
  const normalized = normalizeTokenInput(decodeURIComponent(token));

  if (!normalized) {
    notFound();
  }

  const initial = await getInitialTrackingState(normalized);

  return (
    <>
      <Navbar />
      <main className="flex-1">
        <QueueTracker
          token={normalized}
          initialData={initial.data}
          initialError={initial.error}
          initialStatus={initial.status}
        />
      </main>
      <Footer />
    </>
  );
}
