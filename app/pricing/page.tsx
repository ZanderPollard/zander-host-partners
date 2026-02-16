import Link from 'next/link';
import { SectionHeading } from '@/components/SectionHeading';

const tiers = [
  {
    name: 'Starter',
    price: "Let's talk",
    features: ['Guest inbox support', 'Basic check-in coordination', 'Weekly host summary'],
    cta: 'Request pricing'
  },
  {
    name: 'Standard',
    price: "Let's talk",
    features: ['Everything in Starter', 'Cleaner/turnover coordination', 'Listing optimization check-ins'],
    cta: 'Request pricing'
  },
  {
    name: 'Premium',
    price: "Let's talk",
    features: ['Everything in Standard', 'Multi-platform support', 'Priority communication + strategic planning'],
    cta: 'Book a quick call'
  }
];

export const metadata = {
  title: 'Pricing'
};

export default function PricingPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
      <SectionHeading
        title="Simple pricing tiers"
        subtitle="Every property is different, so pricing is tailored after a quick call."
      />
      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {tiers.map((tier) => (
          <article key={tier.name} className="flex flex-col rounded-xl border border-brand-100 bg-white p-6">
            <h2 className="text-xl font-semibold text-brand-900">{tier.name}</h2>
            <p className="mt-2 text-2xl font-bold text-slate-900">{tier.price}</p>
            <ul className="mt-4 flex-1 space-y-2 text-slate-700">
              {tier.features.map((feature) => (
                <li key={feature}>• {feature}</li>
              ))}
            </ul>
            <Link
              href="/contact"
              className="mt-6 rounded-md bg-brand-700 px-4 py-2 text-center font-semibold text-white hover:bg-brand-900"
            >
              {tier.cta}
            </Link>
          </article>
        ))}
      </div>
    </div>
  );
}
