"use client";

import { useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Home, RefreshCw } from "lucide-react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <html>
      <head>
        <title>Error - Atharva Honkhambe</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body className="flex min-h-screen flex-col items-center justify-center gap-6 p-4 bg-background text-foreground">
        <div className="text-center">
          <h1 className="font-serif text-4xl sm:text-5xl tracking-tight text-foreground">
            Application Error
          </h1>
          <p className="mt-4 text-muted-foreground max-w-md mx-auto">
            A critical error occurred. The application cannot recover automatically.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
            <Button onClick={reset}>
              <RefreshCw className="h-4 w-4 mr-2" />
              Try to recover
            </Button>
            <Button variant="outline" asChild>
              <Link href="/">
                <Home className="h-4 w-4 mr-2" />
                Go home
              </Link>
            </Button>
          </div>
        </div>
      </body>
    </html>
  );
}