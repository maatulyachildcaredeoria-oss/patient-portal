import { Clock3, Mail, MapPin, Phone } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { HOSPITAL_DETAILS, HOSPITAL_NAME } from "@/lib/constants";
import { formatTimeRange } from "@/lib/utils";

export function HospitalInfo() {
  return (
    <section className="mx-auto grid max-w-6xl gap-6 px-4 pb-16 sm:px-6 lg:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>Hospital Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 text-sm text-slate-600">
          <div className="flex items-start gap-3">
            <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
            <div>
              <p className="font-semibold text-slate-900">{HOSPITAL_NAME}</p>
              <p className="mt-1 leading-6">{HOSPITAL_DETAILS.address}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Phone className="h-5 w-5 shrink-0 text-primary" />
            <a
              href={`tel:${HOSPITAL_DETAILS.phone.replace(/\s/g, "")}`}
              className="font-medium text-slate-900 hover:text-primary"
            >
              {HOSPITAL_DETAILS.phone}
            </a>
          </div>
          <div className="flex items-center gap-3">
            <Mail className="h-5 w-5 shrink-0 text-primary" />
            <a
              href={`mailto:${HOSPITAL_DETAILS.email}`}
              className="break-all font-medium text-slate-900 hover:text-primary"
            >
              {HOSPITAL_DETAILS.email}
            </a>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Doctor Timing</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 text-sm text-slate-600">
          <div className="flex items-start gap-3">
            <Clock3 className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
            <div>
              <p className="font-semibold text-slate-900">Consultation Hours</p>
              <p>
                {formatTimeRange(HOSPITAL_DETAILS.openingTime, HOSPITAL_DETAILS.closingTime)}
              </p>
              <p className="mt-2 text-slate-500">
                Queue updates automatically. Please arrive a few minutes before your turn.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </section>
  );
}
