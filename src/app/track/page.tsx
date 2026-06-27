import type { Metadata } from "next";

import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { TokenSearch } from "@/components/landing/token-search";
import { TAGLINE } from "@/lib/constants";

export const metadata: Metadata = {
  title: `Track Token | ${TAGLINE}`,
  description: "Enter your queue token to track live status.",
};

export default function TrackPage() {
  return (
    <>
      <Navbar />
      <main className="flex flex-1 flex-col px-4 py-10 sm:px-6">
        <div className="mx-auto mb-8 max-w-2xl text-center">
          <h1 className="text-3xl font-black text-slate-900">Track Your Token</h1>
          <p className="mt-2 text-slate-600">
            Enter the token number from your reception slip.
          </p>
        </div>
        <TokenSearch />
      </main>
      <Footer />
    </>
  );
}
