"use client";

import { ErrorScreen } from "@/components/shared/error-screen";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-background">
        <ErrorScreen
          title="Application Error"
          message="Something unexpected happened while loading the patient portal."
          onRetry={reset}
        />
      </body>
    </html>
  );
}
