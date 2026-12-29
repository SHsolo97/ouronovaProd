import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy policy",
  description: "How ouronova.in handles your information.",
};

export default function Privacy() {
  return (
    <main id="main" className="wrap max-w-3xl! space-y-5 py-14 leading-relaxed [&_h2]:pt-4 [&_h2]:text-2xl">
      <h1 className="section-title">Privacy policy</h1>
      <p>This website presents the Ouronova ON-MINI-1A. It has no accounts, no checkout and no forms, so we do not ask you for personal information here.</p>
      <h2>Buying on Amazon</h2>
      <p>Our buy buttons take you to Amazon. Your order, payment and delivery details are handled by Amazon under its own privacy notice.</p>
      <h2>Measurement</h2>
      {site.metaPixelId ? (
        <p>We use Meta Pixel to measure visits and clicks on our buy buttons. Meta may set cookies and receive information about your visit, such as your IP address and browser, and may use it to show and measure ads.</p>
      ) : (
        <p>We do not run advertising or analytics trackers on this website. Our hosting provider may keep standard server logs, such as IP addresses, for security.</p>
      )}
      <h2>Contacting us</h2>
      <p>If you call or email us, we use the details you share to answer you. To ask about your information or have it deleted, write to <a className="text-leaf-deep underline" href={`mailto:${site.email}`}>{site.email}</a>.</p>
      <p>{site.company}, {site.address}</p>
    </main>
  );
}
