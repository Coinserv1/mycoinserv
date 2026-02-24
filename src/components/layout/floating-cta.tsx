"use client";

import Link from "next/link";
import { Phone } from "lucide-react";
import { company } from "@/data/company";

export function FloatingCTA() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <div className="mx-auto flex max-w-7xl items-center gap-2 px-3 py-2 sm:px-6 lg:px-8">
        <a
          href={`tel:${company.phoneRaw}`}
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-md border px-3 py-2 text-sm font-semibold text-foreground hover:bg-muted"
        >
          <Phone className="h-4 w-4" />
          Call Sales
        </a>
        <Link
          href="/contact"
          className="inline-flex flex-1 items-center justify-center rounded-md bg-teal px-3 py-2 text-sm font-semibold text-white hover:bg-teal-dark"
        >
          Request Quote
        </Link>
      </div>
    </div>
  );
}
