import { Activity, Hash, UserRound } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StatusBadge } from "@/components/shared/status-badge";
import type { TrackingInfo } from "@/types/tracking";

export function QueueCard({ data }: { data: TrackingInfo }) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-start justify-between gap-4">
        <div>
          <CardTitle>Your Queue Token</CardTitle>
          <p className="text-sm text-slate-500">Live updates enabled</p>
        </div>
        <StatusBadge status={data.token.status} />
      </CardHeader>
      <CardContent className="space-y-5">
        <div className="rounded-[1.75rem] bg-gradient-to-br from-primary/10 to-blue-50 px-6 py-8 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">Token Number</p>
          <p className="mt-2 text-5xl font-black tracking-tight text-primary sm:text-6xl">
            {data.token.displayToken}
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-2xl bg-slate-50 p-4">
            <div className="mb-1 flex items-center gap-2 text-slate-500">
              <UserRound className="h-4 w-4" />
              <span className="text-xs font-semibold uppercase tracking-wide">Patient</span>
            </div>
            <p className="font-semibold text-slate-900">{data.patient?.name ?? "Patient"}</p>
          </div>
          <div className="rounded-2xl bg-slate-50 p-4">
            <div className="mb-1 flex items-center gap-2 text-slate-500">
              <Activity className="h-4 w-4" />
              <span className="text-xs font-semibold uppercase tracking-wide">Current Running</span>
            </div>
            <p className="font-semibold text-slate-900">
              {data.currentToken?.displayToken ?? "—"}
            </p>
          </div>
        </div>

        <div className="rounded-2xl border border-dashed border-slate-200 p-4 text-sm text-slate-600">
          <div className="flex items-center gap-2 font-medium text-slate-900">
            <Hash className="h-4 w-4 text-primary" />
            Department
          </div>
          <p className="mt-2">{data.doctor?.specialization ?? "Pediatric Consultation"}</p>
        </div>
      </CardContent>
    </Card>
  );
}
