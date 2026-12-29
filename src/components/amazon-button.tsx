import { site } from "@/lib/site";

export function AmazonButton({
  placement,
  children = "Buy on Amazon",
  className = "",
}: {
  /** Where on the page the button sits; sent with the click event. */
  placement: string;
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <a
      href={site.amazonUrl}
      target="_blank"
      rel="noopener"
      data-amazon-cta={placement}
      className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-leaf-deep px-8 py-3 font-bold text-white transition-colors hover:bg-forest focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-leaf ${className}`}
    >
      {children}
      <svg aria-hidden="true" viewBox="0 0 20 20" className="size-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 10h12M11 5l5 5-5 5" />
      </svg>
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}
