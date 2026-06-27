import { APP_NAME } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-slate-200/80 bg-white/60 py-8 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-2 px-4 text-center sm:px-6">
        <p className="text-sm font-medium text-slate-700">
          Powered by <span className="text-primary">{APP_NAME.split(" ")[0]}</span>
        </p>
        <p className="text-xs text-slate-500">
          Real-time queue updates · No login required · Secure & private
        </p>
      </div>
    </footer>
  );
}
