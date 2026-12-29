"use client";

import { useEffect, useState } from "react";
import { AmazonButton } from "./amazon-button";

/** Mobile buy bar. Shows only while no other in-page buy button is on screen. */
export function StickyCta() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const visible = new Set<Element>();
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) visible.add(entry.target);
        else visible.delete(entry.target);
      }
      setShow(visible.size === 0);
    });
    document
      .querySelectorAll("main [data-amazon-cta], footer")
      .forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div
      inert={!show}
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-black/10 bg-white px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] transition-transform duration-200 motion-reduce:transition-none md:hidden ${show ? "translate-y-0" : "translate-y-full"}`}
    >
      <AmazonButton placement="sticky-mobile" className="w-full" />
    </div>
  );
}
