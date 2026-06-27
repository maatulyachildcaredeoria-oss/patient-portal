"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { Hero } from "@/components/landing/hero";
import { HospitalInfo } from "@/components/landing/hospital-info";
import {
  extractTokenFromScan,
  QrScannerModal,
} from "@/components/landing/qr-scanner-modal";
import { normalizeTokenInput } from "@/lib/utils";

export function HomePageClient() {
  const router = useRouter();
  const [scannerOpen, setScannerOpen] = useState(false);

  function handleScan(value: string) {
    const token = extractTokenFromScan(value);
    if (!token) return;
    router.push(`/track/${encodeURIComponent(normalizeTokenInput(token))}`);
  }

  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero onScanClick={() => setScannerOpen(true)} />
        <HospitalInfo />
      </main>
      <Footer />
      <QrScannerModal
        open={scannerOpen}
        onClose={() => setScannerOpen(false)}
        onDetected={handleScan}
      />
    </>
  );
}
