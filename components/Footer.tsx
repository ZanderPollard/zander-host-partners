import Link from 'next/link';

export function Footer() {
  return (
    <footer className="mt-16 border-t border-brand-100 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-8 text-sm text-slate-700 sm:px-6 lg:px-8">
        <p className="font-semibold text-brand-900">Zander Pollard Co-Hosting · Austin, Texas</p>
        <p>
          Helping hosts on Airbnb, VRBO, Booking.com, and direct booking channels with reliable co-host support.
        </p>
        <div className="flex gap-4">
          <Link href="/contact" className="text-brand-700 hover:text-brand-900">
            Message me
          </Link>
          <a href="tel:+15125550123" className="text-brand-700 hover:text-brand-900">
            (512) 555-0123
          </a>
          <a href="mailto:hello@zandercohost.com" className="text-brand-700 hover:text-brand-900">
            hello@zandercohost.com
          </a>
        </div>
      </div>
    </footer>
  );
}
