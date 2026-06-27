"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, QrCode, Search } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { HOSPITAL_NAME, TAGLINE } from "@/lib/constants";
import { normalizeTokenInput } from "@/lib/utils";

interface HeroProps {
  onScanClick?: () => void;
}

export function Hero({ onScanClick }: HeroProps) {
  const router = useRouter();
  const [token, setToken] = useState("");

  function handleTrack() {
    const normalized = normalizeTokenInput(token);
    if (!normalized) return;
    router.push(`/track/${encodeURIComponent(normalized)}`);
  }

  return (
    <section className="relative overflow-hidden px-4 pb-16 pt-10 sm:px-6 sm:pt-16">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(37,99,235,0.14),transparent_55%)]" />
      <div className="relative mx-auto max-w-4xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-[1.75rem] bg-white shadow-xl shadow-primary/10 ring-1 ring-primary/10"
        >
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-blue-600 text-2xl font-black text-white">
            M
          </div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="text-sm font-semibold uppercase tracking-[0.2em] text-primary"
        >
          {HOSPITAL_NAME}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mt-4 text-4xl font-black tracking-tight text-slate-900 sm:text-5xl"
        >
          {TAGLINE}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="mx-auto mt-4 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg"
        >
          No need to wait at reception. Enter your token or scan QR to see your live queue
          position, estimated wait, and when it&apos;s your turn.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mx-auto mt-10 max-w-2xl rounded-[2rem] border border-white/70 bg-white/80 p-4 shadow-[0_30px_80px_-40px_rgba(37,99,235,0.45)] backdrop-blur-xl sm:p-6"
        >
          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
              <Input
                value={token}
                onChange={(event) => setToken(event.target.value.toUpperCase())}
                onKeyDown={(event) => event.key === "Enter" && handleTrack()}
                placeholder="Enter Token (Example A010)"
                className="pl-12"
                aria-label="Token number"
              />
            </div>
            <Button size="lg" onClick={handleTrack} className="sm:min-w-[150px]">
              Track
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>

          <div className="my-5 flex items-center gap-4">
            <div className="h-px flex-1 bg-slate-200" />
            <span className="text-xs font-semibold uppercase tracking-widest text-slate-400">
              OR
            </span>
            <div className="h-px flex-1 bg-slate-200" />
          </div>

          <Button
            type="button"
            variant="outline"
            size="lg"
            className="w-full"
            onClick={onScanClick}
          >
            <QrCode className="h-5 w-5" />
            Scan QR Code
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
