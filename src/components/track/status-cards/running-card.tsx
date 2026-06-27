"use client";

import { motion } from "framer-motion";
import { BellRing } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";

export function RunningStatusCard() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ type: "spring", stiffness: 220, damping: 18 }}
    >
      <Card className="border-emerald-200 bg-gradient-to-br from-emerald-500 to-green-600 text-white shadow-xl shadow-emerald-500/30">
        <CardContent className="flex flex-col items-center gap-4 py-10 text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white/20">
            <BellRing className="h-8 w-8" />
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-50">
              Your Turn
            </p>
            <h2 className="mt-2 text-3xl font-black sm:text-4xl">Please proceed to Doctor Cabin</h2>
            <p className="mt-3 text-sm text-emerald-50/90">
              Your token is now being served. Please enter the consultation room.
            </p>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
