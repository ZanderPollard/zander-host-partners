import Link from 'next/link';

const links = [
  { href: '/', label: 'Home' },
  { href: '/services', label: 'Services' },
  { href: '/about', label: 'About' },
  { href: '/pricing', label: 'Pricing' },
  { href: '/contact', label: 'Contact' }
];

export function NavBar() {
  return (
    <header className="sticky top-0 z-40 border-b border-brand-100 bg-white/95 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8" aria-label="Main navigation">
        <Link href="/" className="text-lg font-semibold text-brand-900">
          Zander Pollard Co-Hosting
        </Link>
        <ul className="flex flex-wrap items-center gap-4 text-sm font-medium text-slate-700">
          {links.map((link) => (
            <li key={link.href}>
              <Link className="rounded px-2 py-1 hover:text-brand-700" href={link.href}>
                {link.label}
              </Link>
            </li>
          ))}
          <li>
            <a
              href="https://cal.com"
              className="rounded-md bg-brand-700 px-3 py-2 text-white transition hover:bg-brand-900"
              target="_blank"
              rel="noreferrer"
            >
              Book a Call
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}
