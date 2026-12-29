import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";
import { AmazonButton } from "./amazon-button";

const links = [
  { href: "/#how-it-works", label: "How it works" },
  { href: "/#features", label: "Features" },
  { href: "/#specs", label: "Specs" },
  { href: "/#faq", label: "FAQ" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-black/5 bg-white">
      <div className="wrap flex h-18 items-center justify-between gap-6">
        <Link href="/" aria-label="Ouronova home">
          <Image src="/images/ouro-nova.png" alt="Ouronova" width={139} height={126} className="h-14 w-auto" loading="eager" />
        </Link>
        <nav aria-label="Main" className="hidden gap-8 text-[0.95rem] md:flex">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="py-2 hover:text-leaf-deep">{l.label}</Link>
          ))}
        </nav>
        <AmazonButton placement="header" className="min-h-11! px-5! py-2! text-sm max-md:hidden" />
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer id="contact" className="bg-forest text-white/80">
      <div className="wrap grid gap-10 py-14 md:grid-cols-[1.3fr_1fr_1.3fr]">
        <div>
          <Image src="/images/ouro-nova.png" alt="" width={139} height={126} className="size-20 rounded-full bg-white object-contain p-1" />
          <p className="mt-4 font-display text-lg text-white">Turning waste into a beneficial product</p>
        </div>
        <nav aria-label="Footer" className="flex flex-col items-start">
          <h2 className="mb-2 text-lg text-white">Pages</h2>
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="py-1.5 hover:text-white">{l.label}</Link>
          ))}
          <Link href="/#about" className="py-1.5 hover:text-white">About us</Link>
        </nav>
        <div>
          <h2 className="mb-2 text-lg text-white">Customer support</h2>
          <p><a href={site.phoneHref} className="inline-block py-1.5 hover:text-white">{site.phone}</a></p>
          <p><a href={`mailto:${site.email}`} className="inline-block py-1.5 hover:text-white">{site.email}</a></p>
          <address className="mt-3 text-sm leading-relaxed not-italic">
            {site.company}<br />{site.address}
          </address>
        </div>
      </div>
      <div className="wrap flex flex-wrap gap-x-6 gap-y-2 border-t border-white/10 py-6 text-sm">
        <span>© 2026 Ouronova</span>
        <Link href="/privacy" className="hover:text-white">Privacy policy</Link>
      </div>
    </footer>
  );
}
