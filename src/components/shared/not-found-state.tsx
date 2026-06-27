"use client";

import Link from "next/link";
import { SearchX } from "lucide-react";
import { motion } from "framer-motion";

import { Button } from "@/components/ui/button";

export function NotFoundState({
  title = "Token Not Found",
  message = "We couldn't find a queue token with that number. Please check and try again.",
}: {
  title?: string;
  message?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      className="mx-auto flex min-h-[50vh] max-w-lg flex-col items-center justify-center gap-5 px-4 text-center"
    >
      <div className="relative flex h-28 w-28 items-center justify-center rounded-[2rem] bg-gradient-to-br from-primary/10 to-blue-100">
        <SearchX className="h-12 w-12 text-primary" />
      </div>
      <div>
        <h2 className="text-2xl font-bold text-slate-900">{title}</h2>
        <p className="mt-2 text-sm leading-6 text-slate-600">{message}</p>
      </div>
      <div className="flex gap-3">
        <Button asChild>
          <Link href="/track">Try Another Token</Link>
        </Button>
        <Button asChild variant="outline">
          <Link href="/">Back Home</Link>
        </Button>
      </div>
    </motion.div>
  );
}
