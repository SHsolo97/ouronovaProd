"use client";

import Script from "next/script";
import { useEffect } from "react";

type TrackingWindow = Window & {
  fbq?: (...args: unknown[]) => void;
};

/** Loads Meta Pixel and reports each Amazon click with the button's placement. */
export function Analytics({ pixelId }: { pixelId: string }) {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const link = (event.target as Element).closest<HTMLElement>("[data-amazon-cta]");
      if (!link) return;
      (window as TrackingWindow).fbq?.("trackCustom", "AmazonClick", {
        placement: link.dataset.amazonCta,
      });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return (
    <Script id="meta-pixel" strategy="afterInteractive">
      {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init',${JSON.stringify(pixelId)});fbq('track','PageView');`}
    </Script>
  );
}
