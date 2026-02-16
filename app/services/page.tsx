import { CalloutCta } from '@/components/CalloutCta';
import { SectionHeading } from '@/components/SectionHeading';

const services = [
  {
    title: 'Co-Hosting (Full Service)',
    copy: 'For owners who want complete support. I manage guest communication, cleaner coordination, check-in flow, and day-to-day hosting tasks so your operation stays consistent.'
  },
  {
    title: 'Guest Messaging & Support',
    copy: 'Fast, professional responses to inquiries and active guests. I keep communication clear and friendly so guests feel supported without overpromising “instant 24/7”.'
  },
  {
    title: 'Turnover / Cleaning Coordination',
    copy: 'I coordinate cleaners and prep between reservations so your place is guest-ready and issues are handled quickly.'
  },
  {
    title: 'Listing Optimization',
    copy: 'I review your photos checklist, title, and description to help your listing stand out and convert more views into bookings.'
  },
  {
    title: 'Pricing Suggestions',
    copy: 'Need a second set of eyes on rates? I offer practical pricing guidance based on seasonality, events, and booking pace.'
  },
  {
    title: 'Multi-Platform Support',
    copy: 'Need help beyond Airbnb? I can also support listings on VRBO, Booking.com, and direct booking channels.'
  }
];

export const metadata = {
  title: 'Services'
};

export default function ServicesPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
      <SectionHeading
        title="Services built for busy Austin hosts"
        subtitle="Pick the level of support that fits your property goals and schedule."
      />
      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {services.map((service) => (
          <article key={service.title} className="rounded-xl border border-brand-100 bg-white p-6">
            <h2 className="text-xl font-semibold text-brand-900">{service.title}</h2>
            <p className="mt-3 text-slate-700">{service.copy}</p>
          </article>
        ))}
      </div>
      <CalloutCta />
    </div>
  );
}
