'use client';

import { FormEvent, useState } from 'react';

type FormState = {
  name: string;
  email: string;
  phone: string;
  area: string;
  message: string;
};

const initialState: FormState = {
  name: '',
  email: '',
  phone: '',
  area: '',
  message: ''
};

export function ContactForm() {
  const [form, setForm] = useState<FormState>(initialState);
  const [error, setError] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');

    if (!form.name.trim() || !form.email.trim() || !form.area.trim() || !form.message.trim()) {
      setError('Please fill out name, email, property area, and message.');
      return;
    }

    setStatus('submitting');

    const response = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form)
    });

    if (!response.ok) {
      setError('Something went wrong. Please try again or email me directly.');
      setStatus('idle');
      return;
    }

    setStatus('success');
    setForm(initialState);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 rounded-xl border border-brand-100 bg-white p-6" noValidate>
      <div>
        <label htmlFor="name" className="mb-1 block text-sm font-medium text-slate-900">
          Name *
        </label>
        <input
          id="name"
          type="text"
          value={form.name}
          onChange={(event) => setForm((prev) => ({ ...prev, name: event.target.value }))}
          className="w-full rounded-md border border-slate-300 px-3 py-2"
          required
        />
      </div>
      <div>
        <label htmlFor="email" className="mb-1 block text-sm font-medium text-slate-900">
          Email *
        </label>
        <input
          id="email"
          type="email"
          value={form.email}
          onChange={(event) => setForm((prev) => ({ ...prev, email: event.target.value }))}
          className="w-full rounded-md border border-slate-300 px-3 py-2"
          required
        />
      </div>
      <div>
        <label htmlFor="phone" className="mb-1 block text-sm font-medium text-slate-900">
          Phone (optional)
        </label>
        <input
          id="phone"
          type="tel"
          value={form.phone}
          onChange={(event) => setForm((prev) => ({ ...prev, phone: event.target.value }))}
          className="w-full rounded-md border border-slate-300 px-3 py-2"
        />
      </div>
      <div>
        <label htmlFor="area" className="mb-1 block text-sm font-medium text-slate-900">
          Property address/area *
        </label>
        <input
          id="area"
          type="text"
          value={form.area}
          onChange={(event) => setForm((prev) => ({ ...prev, area: event.target.value }))}
          className="w-full rounded-md border border-slate-300 px-3 py-2"
          required
        />
      </div>
      <div>
        <label htmlFor="message" className="mb-1 block text-sm font-medium text-slate-900">
          Message *
        </label>
        <textarea
          id="message"
          rows={4}
          value={form.message}
          onChange={(event) => setForm((prev) => ({ ...prev, message: event.target.value }))}
          className="w-full rounded-md border border-slate-300 px-3 py-2"
          required
        />
      </div>

      {error ? <p className="text-sm text-red-700">{error}</p> : null}
      {status === 'success' ? (
        <p className="text-sm font-medium text-brand-700">Thanks! I got your message and will follow up soon.</p>
      ) : null}

      <button
        type="submit"
        disabled={status === 'submitting'}
        className="rounded-md bg-brand-700 px-5 py-3 font-semibold text-white hover:bg-brand-900 disabled:opacity-60"
      >
        {status === 'submitting' ? 'Sending...' : 'Message me'}
      </button>
    </form>
  );
}
