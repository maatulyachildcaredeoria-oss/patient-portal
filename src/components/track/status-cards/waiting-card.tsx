"use client";

import { motion } from "framer-motion";
import { Clock3, Users } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { formatWaitMinutes } from "@/lib/utils";

export function WaitingStatusCard({
  peopleBefore,
  estimatedWaitMinutes,
}: {
  peopleBefore: number;
  estimatedWaitMinutes: number;
}) {
  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
      <Card className="border-blue-200 bg-gradient-to-br from-blue-50 to-white">
        <CardContent className="grid gap-4 pt-6 sm:grid-cols-2">
          <div className="rounded-2xl bg-white/80 p-4">
            <div className="mb-2 flex items-center gap-2 text-blue-700">
              <Users className="h-5 w-5" />
              <span className="text-sm font-semibold uppercase tracking-wide">Patients Ahead</span>
            </div>
            <p className="text-4xl font-black text-blue-700">{peopleBefore}</p>
          </div>
          <div className="rounded-2xl bg-white/80 p-4">
            <div className="mb-2 flex items-center gap-2 text-blue-700">
              <Clock3 className="h-5 w-5" />
              <span className="text-sm font-semibold uppercase tracking-wide">Estimated Wait</span>
            </div>
            <p className="text-2xl font-bold text-blue-700">
              {formatWaitMinutes(estimatedWaitMinutes)}
            </p>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
