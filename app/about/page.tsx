import { CalloutCta } from '@/components/CalloutCta';
import { SectionHeading } from '@/components/SectionHeading';

export const metadata = {
  title: 'About'
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
      <SectionHeading title="Meet Zander" />
      <div className="mt-6 space-y-4 rounded-xl border border-brand-100 bg-white p-6 text-slate-700">
        <p>
          I&apos;m Zander Pollard, a 21-year-old UT Austin student and Dean&apos;s List scholar, building a co-hosting business that helps local property owners run smoother short-term rentals.
        </p>
        <p>
          I started this because I noticed how many hosts are stretched thin trying to keep up with guest messaging, cleaning logistics, and calendar management. My goal is to be the reliable partner who keeps everything moving.
        </p>
        <h2 className="pt-2 text-lg font-semibold text-brand-900">My values</h2>
        <ul className="list-disc space-y-2 pl-6">
          <li>
            <span className="font-medium text-brand-900">Communication:</span> quick updates, clear expectations, no ghosting.
          </li>
          <li>
            <span className="font-medium text-brand-900">Consistency:</span> repeatable systems so each guest gets a great stay.
          </li>
          <li>
            <span className="font-medium text-brand-900">Guest experience:</span> thoughtful touches that lead to stronger reviews.
          </li>
        </ul>
      </div>
      <CalloutCta />
    </div>
  );
}
