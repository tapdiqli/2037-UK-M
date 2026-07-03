"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { PilotMark } from "./PilotMark";
import { routeMap } from "@/engine/config";

export function FlightHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-[color:var(--color-glass-line)] bg-[rgba(6,9,18,0.72)] backdrop-blur-xl">
      <div className="shell flex h-16 items-center justify-between">
        <Link href="/" aria-label="CasinoPilotUK home" className="shrink-0">
          <PilotMark className="h-9 w-auto" />
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {routeMap.map((r) => {
            const active = pathname === r.href;
            return (
              <Link
                key={r.href}
                href={r.href}
                className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                  active
                    ? "bg-[rgba(56,166,255,0.16)] text-frost"
                    : "text-[color:var(--color-haze)] hover:text-frost"
                }`}
              >
                {r.label}
              </Link>
            );
          })}
        </nav>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle navigation"
          aria-expanded={open}
          className="grid h-10 w-10 place-items-center rounded-xl glass lg:hidden"
        >
          <span className="relative flex h-4 w-5 flex-col justify-between">
            <span
              className={`h-0.5 w-full rounded bg-frost transition ${open ? "translate-y-[7px] rotate-45" : ""}`}
            />
            <span className={`h-0.5 w-full rounded bg-sky-400 transition ${open ? "opacity-0" : ""}`} />
            <span
              className={`h-0.5 w-full rounded bg-frost transition ${open ? "-translate-y-[7px] -rotate-45" : ""}`}
            />
          </span>
        </button>
      </div>

      {open && (
        <div className="lg:hidden">
          <nav className="shell grid gap-1 border-t border-[color:var(--color-glass-line)] py-4">
            {routeMap.map((r) => {
              const active = pathname === r.href;
              return (
                <Link
                  key={r.href}
                  href={r.href}
                  onClick={() => setOpen(false)}
                  className={`rounded-xl px-4 py-3 text-base font-medium transition ${
                    active
                      ? "bg-[rgba(56,166,255,0.16)] text-frost"
                      : "text-[color:var(--color-haze)] hover:bg-[rgba(19,30,54,0.6)] hover:text-frost"
                  }`}
                >
                  {r.label}
                </Link>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
