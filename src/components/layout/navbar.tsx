import Link from "next/link";
import { HeartPulse } from "lucide-react";

import { APP_NAME, HOSPITAL_NAME } from "@/lib/constants";

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/60 bg-white/70 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-primary/10 text-primary">
            <HeartPulse className="h-5 w-5" />
          </div>
          <div>
            <p className="text-sm font-bold text-slate-900">{HOSPITAL_NAME}</p>
            <p className="text-xs text-slate-500">{APP_NAME}</p>
          </div>
        </Link>
        <nav className="flex items-center gap-2">
          <Link
            href="/track"
            className="rounded-xl px-4 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
          >
            Track Token
          </Link>
        </nav>
      </div>
    </header>
  );
}
