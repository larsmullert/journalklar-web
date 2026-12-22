"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { getConsent, CONSENT_GEMT } from "@/lib/consent";

/* Holder grafikkens animation på første billede, til der er svaret på cookieboksen,
   og grafikken er rullet ind på skærmen. Derefter afspilles den én gang (DESIGN.md § Motion). */
export default function StartNaarSynlig({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let observer: IntersectionObserver | undefined;

    const holdOeje = () => {
      if (observer) return;
      observer = new IntersectionObserver(
        ([entry]) => {
          if (!entry.isIntersecting) return;
          el.classList.remove("jk-g-vent");
          observer?.disconnect();
        },
        { threshold: 0.4 },
      );
      observer.observe(el);
    };

    if (getConsent()) holdOeje();
    else window.addEventListener(CONSENT_GEMT, holdOeje, { once: true });

    return () => {
      window.removeEventListener(CONSENT_GEMT, holdOeje);
      observer?.disconnect();
    };
  }, []);

  return (
    <div ref={ref} className={`jk-g-vent ${className}`}>
      {children}
    </div>
  );
}
