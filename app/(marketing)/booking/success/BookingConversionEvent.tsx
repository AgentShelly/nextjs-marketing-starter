"use client";

import { useEffect } from "react";

export default function BookingConversionEvent({
  sessionId,
}: {
  sessionId?: string;
}) {
  useEffect(() => {
    if (typeof window !== "undefined" && typeof window.gtag === "function") {
      window.gtag("event", "purchase", {
        transaction_id: sessionId ?? "unknown",
        currency: "USD",
      });
    }
  }, [sessionId]);

  return null;
}
