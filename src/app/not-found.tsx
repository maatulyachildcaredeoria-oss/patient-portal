import Link from "next/link";

import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { NotFoundState } from "@/components/shared/not-found-state";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main className="flex flex-1 flex-col items-center justify-center px-4 py-16">
        <NotFoundState
          title="Page Not Found"
          message="The page you are looking for doesn't exist. Try tracking your token from the home page."
        />
        <Button asChild className="mt-6">
          <Link href="/">Go Home</Link>
        </Button>
      </main>
      <Footer />
    </>
  );
}
