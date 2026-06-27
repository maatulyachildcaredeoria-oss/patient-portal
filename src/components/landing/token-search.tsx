"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { ArrowRight, Search } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { normalizeTokenInput } from "@/lib/utils";

export function TokenSearch() {
  const router = useRouter();
  const [token, setToken] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    const normalized = normalizeTokenInput(token);
    if (!normalized) {
      setError("Please enter your token number.");
      return;
    }
    setError("");
    router.push(`/track/${encodeURIComponent(normalized)}`);
  }

  return (
    <Card className="mx-auto max-w-2xl">
      <CardHeader>
        <CardTitle>Track by Token</CardTitle>
        <CardDescription>
          Enter the token printed on your slip, for example A010.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
            <Input
              value={token}
              onChange={(event) => setToken(event.target.value.toUpperCase())}
              placeholder="Enter Token (Example A010)"
              className="pl-12"
            />
          </div>
          <Button type="submit" size="lg">
            Track
            <ArrowRight className="h-4 w-4" />
          </Button>
        </form>
        {error ? <p className="mt-3 text-sm text-danger">{error}</p> : null}
      </CardContent>
    </Card>
  );
}
