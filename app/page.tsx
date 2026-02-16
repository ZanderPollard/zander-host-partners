import Image from 'next/image';
import Link from 'next/link';
import { SectionHeading } from '@/components/SectionHeading';
import { CalloutCta } from '@/components/CalloutCta';

const benefits = [
  'Fast guest communication',
  'Smooth check-ins',
  'Cleaner coordination',
  'Higher ratings'
];

const steps = [
  {
    title: '1) Quick strategy call',
    detail: 'We review your property, current setup, and where you need the most support.'
  },
  {
    title: '2) I plug into your workflow',
    detail: 'I set up messaging, cleaning coordination, and listing improvements right away.'
  },
  {
    title: '3) Ongoing support + updates',
    detail: 'You get consistent communication and regular check-ins so nothing slips.'
  }
];

const testimonials = [
  '“Zander helped me go from stressed and behind to fully on top of guest communication.” — Austin Host',
  '“Our check-ins are smoother and our reviews started climbing within the first month.” — 2-Unit Owner',
  '“Reliable, friendly, and super easy to work with.” — East Austin Investor'
];

export default function HomePage() {
  return (
    <>
      <section className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div className="space-y-6">
          <p className="inline-flex rounded-full bg-brand-100 px-3 py-1 text-sm font-medium text-brand-900">
            Austin Co-Hosting Support for Airbnb + STR Owners
          </p>
          <h1 className="text-4xl font-bold tracking-tight text-brand-900 sm:text-5xl">
            Friendly, reliable co-hosting that keeps guests happy and your calendar full.
          </h1>
          <p className="text-lg text-slate-700">
            I&apos;m Zander, and I help Austin hosts respond faster, run smoother turnovers, and deliver better guest experiences across Airbnb, VRBO, Booking.com, and direct bookings.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/contact" className="rounded-md bg-brand-700 px-5 py-3 font-semibold text-white hover:bg-brand-900">
              Request Co-Host Help
            </Link>
            <a href="https://cal.com" target="_blank" rel="noreferrer" className="rounded-md border border-brand-700 px-5 py-3 font-semibold text-brand-700 hover:bg-white">
              Book a Call
            </a>
          </div>
        </div>
        <div className="rounded-2xl border border-brand-100 bg-white p-6 shadow-sm">
          <Image
            src="/austin-hosting-placeholder.svg"
            width={1200}
            height={800}
            alt="Illustration style placeholder showing a short-term rental hosting dashboard"
            className="mb-4 h-auto w-full rounded-xl border border-brand-100"
            priority
          />
          <h2 className="text-xl font-semibold text-brand-900">Quick benefits</h2>
          <ul className="mt-4 space-y-3">
            {benefits.map((benefit) => (
              <li key={benefit} className="rounded-lg bg-brand-50 px-4 py-3 text-slate-800">
                {benefit}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <SectionHeading title="How it works" subtitle="Simple process. Clear communication. Better guest experiences." />
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {steps.map((step) => (
            <article key={step.title} className="rounded-xl border border-brand-100 bg-white p-5">
              <h3 className="font-semibold text-brand-900">{step.title}</h3>
              <p className="mt-2 text-slate-700">{step.detail}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <SectionHeading title="Hosts I support say this" />
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {testimonials.map((testimonial) => (
            <blockquote key={testimonial} className="rounded-xl border border-brand-100 bg-white p-5 text-slate-700">
              {testimonial}
            </blockquote>
          ))}
        </div>
      </section>

      <CalloutCta />
    </>
  );
}
