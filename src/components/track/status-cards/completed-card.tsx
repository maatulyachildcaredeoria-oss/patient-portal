"use client";

import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";

export function CompletedStatusCard() {
  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
      <Card className="border-emerald-200 bg-gradient-to-br from-emerald-50 to-white">
        <CardContent className="flex flex-col items-center gap-4 py-10 text-center">
          <CheckCircle2 className="h-14 w-14 text-success" />
          <div>
            <h2 className="text-2xl font-black text-slate-900">Consultation Completed</h2>
            <p className="mt-2 text-slate-600">Thank you for visiting Maatulya Child Care.</p>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
