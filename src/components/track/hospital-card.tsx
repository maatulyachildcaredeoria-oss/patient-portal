import { Building2, Clock3, Mail, MapPin, Phone } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { HOSPITAL_DETAILS } from "@/lib/constants";
import { formatTimeRange } from "@/lib/utils";
import type { TrackingHospital } from "@/types/tracking";

export function HospitalCard({ hospital }: { hospital: TrackingHospital | null }) {
  const name = hospital?.name ?? HOSPITAL_DETAILS.name;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Building2 className="h-5 w-5 text-primary" />
          Hospital
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3 text-sm text-slate-600">
        <p className="text-lg font-bold text-slate-900">{name}</p>
        <div className="flex items-start gap-2">
          <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
          <span>{HOSPITAL_DETAILS.address}</span>
        </div>
        <div className="flex items-center gap-2">
          <Phone className="h-4 w-4 shrink-0 text-primary" />
          <a href={`tel:${HOSPITAL_DETAILS.phone.replace(/\s/g, "")}`} className="hover:text-primary">
            {HOSPITAL_DETAILS.phone}
          </a>
        </div>
        <div className="flex items-center gap-2">
          <Mail className="h-4 w-4 shrink-0 text-primary" />
          <a href={`mailto:${HOSPITAL_DETAILS.email}`} className="break-all hover:text-primary">
            {HOSPITAL_DETAILS.email}
          </a>
        </div>
        <div className="flex items-center gap-2">
          <Clock3 className="h-4 w-4 shrink-0 text-primary" />
          <span>
            {formatTimeRange(
              hospital?.openingTime ?? HOSPITAL_DETAILS.openingTime,
              hospital?.closingTime ?? HOSPITAL_DETAILS.closingTime,
            )}
          </span>
        </div>
      </CardContent>
    </Card>
  );
}
