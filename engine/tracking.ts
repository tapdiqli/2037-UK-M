"use client";

import { useEffect, useState } from "react";

const STORAGE_KEY = "cpuk_click_id";

/**
 * Reads the click identifier from the current URL query (falling back to a
 * value stored earlier in the session) and returns only its value.
 *
 * The value is appended to the tail of a partner link whose final query
 * parameter is intentionally left open (e.g. `...&ref=`). Only the value is
 * appended — never a parameter name.
 */
export function useClickId(): string {
  const [clickId, setClickId] = useState("");

  useEffect(() => {
    if (typeof window === "undefined") return;

    const params = new URLSearchParams(window.location.search);
    const fromUrl = params.get("gclid");

    if (fromUrl) {
      setClickId(fromUrl);
      try {
        sessionStorage.setItem(STORAGE_KEY, fromUrl);
      } catch {
        /* ignore */
      }
      return;
    }

    try {
      const stored = sessionStorage.getItem(STORAGE_KEY);
      if (stored) setClickId(stored);
    } catch {
      /* ignore */
    }
  }, []);

  return clickId;
}

/** Append only the click-id value to the open tail of a partner URL. */
export function appendClickId(partnerUrl: string, clickId: string): string {
  if (!clickId) return partnerUrl;
  return `${partnerUrl}${clickId}`;
}
