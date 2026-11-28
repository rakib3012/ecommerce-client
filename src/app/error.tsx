"use client";

import { Button } from "@/components/ui/button";

interface RootErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function RootError({ reset }: RootErrorProps) {
  return (
    <main className="flex min-h-[60vh] flex-col items-center justify-center px-4 py-12 text-center">
      <div className="max-w-md space-y-4">
        <h1 className="text-2xl font-semibold tracking-tight text-foreground">
          Something went wrong
        </h1>
        <p className="text-sm text-muted-foreground">
          We encountered an unexpected error while loading this page. Please try
          again.
        </p>
        <Button type="button" onClick={reset} className="min-h-11 px-6">
          Try again
        </Button>
      </div>
    </main>
  );
}
