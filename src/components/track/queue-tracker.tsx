"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, Radio } from "lucide-react";

import { Button } from "@/components/ui/button";
import { ErrorScreen } from "@/components/shared/error-screen";
import { LoadingScreen } from "@/components/shared/loading-screen";
import { NotFoundState } from "@/components/shared/not-found-state";
import { DoctorCard } from "@/components/track/doctor-card";
import { HospitalCard } from "@/components/track/hospital-card";
import { QueueCard } from "@/components/track/queue-card";
import { CancelledStatusCard } from "@/components/track/status-cards/cancelled-card";
import { CompletedStatusCard } from "@/components/track/status-cards/completed-card";
import { RunningStatusCard } from "@/components/track/status-cards/running-card";
import { SkippedStatusCard } from "@/components/track/status-cards/skipped-card";
import { WaitingStatusCard } from "@/components/track/status-cards/waiting-card";
import { useQueueTracking } from "@/hooks/use-queue-tracking";
import type { TrackingInfo } from "@/types/tracking";

interface QueueTrackerProps {
  token: string;
  initialData?: TrackingInfo | null;
  initialError?: string | null;
  initialStatus?: number;
}

export function QueueTracker({
  token,
  initialData = null,
  initialError = null,
  initialStatus,
}: QueueTrackerProps) {
  const { data, error, isRefreshing } = useQueueTracking(initialData, token);
  const displayError = error ?? initialError;

  if (initialStatus === 404 || displayError?.includes("not found")) {
    return <NotFoundState />;
  }

  if (displayError && !data) {
    return (
      <ErrorScreen
        title={initialStatus === 410 ? "Token Expired" : "Unable to Track"}
        message={displayError}
      />
    );
  }

  if (!data && isRefreshing) {
    return <LoadingScreen />;
  }

  if (!data) {
    return <NotFoundState />;
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <Button asChild variant="ghost" className="px-0">
          <Link href="/">
            <ArrowLeft className="h-4 w-4" />
            Back
          </Link>
        </Button>
        <div className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
          <Radio className="h-3.5 w-3.5" />
          Live · No refresh needed
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]"
      >
        <div className="space-y-6">
          <QueueCard data={data} />
          <StatusSection data={data} />
        </div>
        <div className="space-y-6">
          <DoctorCard doctor={data.doctor} />
          <HospitalCard hospital={data.hospital} />
        </div>
      </motion.div>
    </div>
  );
}

function StatusSection({ data }: { data: TrackingInfo }) {
  switch (data.token.status) {
    case "waiting":
      return (
        <WaitingStatusCard
          peopleBefore={data.token.peopleBefore}
          estimatedWaitMinutes={data.token.estimatedWaitMinutes}
        />
      );
    case "running":
      return <RunningStatusCard />;
    case "completed":
      return <CompletedStatusCard />;
    case "skipped":
      return <SkippedStatusCard />;
    case "cancelled":
      return <CancelledStatusCard />;
    default:
      return null;
  }
}
