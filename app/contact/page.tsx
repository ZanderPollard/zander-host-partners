import { ContactForm } from './ContactForm';
import { SectionHeading } from '@/components/SectionHeading';

const faq = [
  {
    q: 'Do you only work with Airbnb listings?',
    a: 'Nope. I can also support VRBO, Booking.com, and direct booking workflows.'
  },
  {
    q: 'Do you handle guest communication late at night?',
    a: 'I provide fast responses throughout the day and evening with clear coverage expectations set upfront.'
  },
  {
    q: 'Can you help if I already have a cleaner?',
    a: 'Yes, I can coordinate with your current cleaner or help you improve turnover systems.'
  },
  {
    q: 'Is there a minimum contract?',
    a: 'That depends on the tier and your setup. We can tailor a plan after a quick call.'
  },
  {
    q: 'Can I start with one property?',
    a: 'Absolutely. Most owners start with one listing and expand from there.'
  },
  {
    q: 'How quickly can we get started?',
    a: 'Usually within a few days once we align on access, goals, and communication preferences.'
  }
];

export const metadata = {
  title: 'Contact'
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
      <SectionHeading
        title="Let&apos;s talk about your property"
        subtitle="Tell me where you need support and I&apos;ll follow up with next steps."
      />

      <div className="mt-8 grid gap-8 lg:grid-cols-2">
        <div>
          <ContactForm />
          <div className="mt-4 rounded-xl border border-brand-100 bg-white p-4 text-sm text-slate-700">
            <p>
              Email: <a href="mailto:hello@zandercohost.com" className="text-brand-700">hello@zandercohost.com</a>
            </p>
            <p>
              Phone: <a href="tel:+15125550123" className="text-brand-700">(512) 555-0123</a>
            </p>
          </div>
        </div>

        <section aria-labelledby="faq-heading" className="rounded-xl border border-brand-100 bg-white p-6">
          <h2 id="faq-heading" className="text-xl font-semibold text-brand-900">
            FAQ
          </h2>
          <div className="mt-4 space-y-4">
            {faq.map((item) => (
              <details key={item.q} className="rounded-lg border border-brand-100 p-3">
                <summary className="cursor-pointer font-medium text-slate-900">{item.q}</summary>
                <p className="mt-2 text-slate-700">{item.a}</p>
              </details>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
