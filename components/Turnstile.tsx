"use client";

import { useEffect, useRef } from "react";
import { TURNSTILE_SCRIPT, TURNSTILE_SITE_KEY } from "@/lib/turnstile";

/**
 * The Turnstile widget, rendered explicitly.
 *
 * Explicit rather than automatic because the automatic mode scans the
 * document for `.cf-turnstile` on load, which misses a form React has
 * not mounted yet and double-renders one it remounts. Rendering by
 * hand means the widget's lifetime is this component's.
 *
 * The token goes to the parent through `onToken` rather than through a
 * hidden input, so the form holds it in the same place as every other
 * field and the submit path has one shape.
 *
 * Everything here fails quietly. A blocked script, an ad blocker, a
 * network that will not reach Cloudflare: the callback never fires,
 * the token stays null, and the form submits without one. The function
 * then decides, and it is written to let an unverified submission
 * through rather than lose a reader's correction.
 */

interface TurnstileApi {
  render: (
    el: HTMLElement,
    options: {
      sitekey: string;
      callback: (token: string) => void;
      "expired-callback"?: () => void;
      "error-callback"?: () => void;
      theme?: "auto" | "light" | "dark";
      size?: "normal" | "flexible" | "compact";
    },
  ) => string;
  remove: (id: string) => void;
}

declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

let loading: Promise<void> | null = null;

/** One script tag for the page, however many widgets ask for it. */
function load(): Promise<void> {
  if (typeof window === "undefined") return Promise.resolve();
  if (window.turnstile) return Promise.resolve();
  if (loading) return loading;
  loading = new Promise<void>((resolve, reject) => {
    const tag = document.createElement("script");
    tag.src = TURNSTILE_SCRIPT;
    tag.async = true;
    tag.defer = true;
    tag.onload = () => resolve();
    tag.onerror = () => reject(new Error("turnstile"));
    document.head.appendChild(tag);
  });
  return loading;
}

export function Turnstile({ onToken }: { onToken: (token: string | null) => void }) {
  const host = useRef<HTMLDivElement>(null);
  /* The callback changes identity on every parent render; holding it in
     a ref keeps the widget from being torn down and rebuilt each time,
     which would make it flicker and lose its token. */
  const sink = useRef(onToken);
  sink.current = onToken;

  useEffect(() => {
    let cancelled = false;
    let id: string | null = null;

    load()
      .then(() => {
        if (cancelled || !host.current || !window.turnstile) return;
        id = window.turnstile.render(host.current, {
          sitekey: TURNSTILE_SITE_KEY,
          callback: (token) => sink.current(token),
          "expired-callback": () => sink.current(null),
          "error-callback": () => sink.current(null),
          theme: "auto",
          size: "flexible",
        });
      })
      .catch(() => {
        /* No widget. The form carries on without a token. */
      });

    return () => {
      cancelled = true;
      if (id && window.turnstile) {
        try {
          window.turnstile.remove(id);
        } catch {
          /* Already gone. */
        }
      }
    };
  }, []);

  return <div ref={host} className="mt-6 max-w-[20rem]" />;
}
