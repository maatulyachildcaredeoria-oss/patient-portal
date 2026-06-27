"use client";

import { motion } from "framer-motion";
import { SkipForward } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";

export function SkippedStatusCard() {
  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
      <Card className="border-amber-200 bg-gradient-to-br from-amber-50 to-white">
        <CardContent className="flex flex-col items-center gap-4 py-10 text-center">
          <SkipForward className="h-14 w-14 text-warning" />
          <div>
            <h2 className="text-2xl font-black text-slate-900">Token Skipped</h2>
            <p className="mt-2 text-slate-600">
              Your turn was skipped. Please visit reception for assistance.
            </p>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
