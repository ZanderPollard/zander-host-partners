import Link from 'next/link';

export function CalloutCta() {
  return (
    <section className="mx-auto mt-12 max-w-6xl rounded-2xl bg-brand-900 px-6 py-10 text-white sm:px-10">
      <h2 className="text-2xl font-semibold">Ready to take hosting off your plate?</h2>
      <p className="mt-3 max-w-2xl text-brand-100">
        I help Austin hosts stay responsive, organized, and guest-focused so you can spend less time stressing and more time earning.
      </p>
      <div className="mt-6 flex flex-wrap gap-3">
        <Link href="/contact" className="rounded-md bg-accent px-4 py-2 font-semibold text-brand-900 hover:opacity-90">
          Request Co-Host Help
        </Link>
        <a href="https://cal.com" target="_blank" rel="noreferrer" className="rounded-md border border-white px-4 py-2 font-semibold hover:bg-white hover:text-brand-900">
          Book a quick call
        </a>
      </div>
    </section>
  );
}
