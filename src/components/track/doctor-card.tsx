import { Stethoscope } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { TrackingDoctor } from "@/types/tracking";

export function DoctorCard({ doctor }: { doctor: TrackingDoctor }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Stethoscope className="h-5 w-5 text-primary" />
          Doctor
        </CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-xl font-bold text-slate-900">{doctor.name}</p>
        <p className="mt-1 text-sm text-slate-500">
          {doctor.specialization ?? "Pediatric Consultation"}
        </p>
      </CardContent>
    </Card>
  );
}
