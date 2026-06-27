"use client";

import { motion } from "framer-motion";
import { Ban } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";

export function CancelledStatusCard() {
  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
      <Card className="border-red-200 bg-gradient-to-br from-red-50 to-white">
        <CardContent className="flex flex-col items-center gap-4 py-10 text-center">
          <Ban className="h-14 w-14 text-danger" />
          <div>
            <h2 className="text-2xl font-black text-slate-900">Token Cancelled</h2>
            <p className="mt-2 text-slate-600">
              This token is no longer active. Please contact reception if you need help.
            </p>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
