import { Loader2 } from "lucide-react";

export function LoadingScreen({ message = "Loading your queue status..." }: { message?: string }) {
  return (
    <div className="flex min-h-[50vh] flex-col items-center justify-center gap-4 px-4 text-center">
      <Loader2 className="h-10 w-10 animate-spin text-primary" />
      <p className="text-sm font-medium text-slate-600">{message}</p>
    </div>
  );
}
