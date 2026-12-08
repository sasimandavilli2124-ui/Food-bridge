import React, { useState } from 'react';
import { CheckCircle2, Mail, MapPin, Phone } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const ContactPage: React.FC = () => {
  const { t, submitContact } = useApp();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!name.trim() || !email.trim() || !subject.trim() || !message.trim()) {
      setError(t.messages.requiredField);
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError(t.messages.invalidEmail);
      return;
    }
    submitContact({ name, email, subject, message });
    setSent(true);
    setName('');
    setEmail('');
    setSubject('');
    setMessage('');
  };

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-5 space-y-6">
          <div>
            <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
              {t.nav.contact}
            </p>
            <h1 className="text-3xl font-bold text-slate-900 dark:text-zinc-50 mt-1">
              Get in Touch with FoodBridge
            </h1>
            <p className="text-sm text-slate-600 dark:text-zinc-400 mt-2 leading-relaxed">
              Questions about onboarding your restaurant, verifying your NGO shelter, or running the college project demonstration? Send a message here.
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 space-y-4 text-sm">
            <div className="flex items-start gap-3">
              <Mail className="w-4 h-4 text-emerald-700 dark:text-emerald-400 mt-1 shrink-0" />
              <div>
                <p className="font-semibold text-slate-900 dark:text-zinc-100">Email</p>
                <p className="text-slate-600 dark:text-zinc-400">support@foodbridge.demo</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Phone className="w-4 h-4 text-emerald-700 dark:text-emerald-400 mt-1 shrink-0" />
              <div>
                <p className="font-semibold text-slate-900 dark:text-zinc-100">Helpline</p>
                <p className="text-slate-600 dark:text-zinc-400 font-mono">+91 40 2345 6789</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <MapPin className="w-4 h-4 text-orange-600 dark:text-orange-400 mt-1 shrink-0" />
              <div>
                <p className="font-semibold text-slate-900 dark:text-zinc-100">Civic Coordination Hub</p>
                <p className="text-slate-600 dark:text-zinc-400">
                  Somajiguda Civic Hub, Hyderabad, Telangana 500082
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 sm:p-8">
          {sent ? (
            <div className="py-12 text-center space-y-3">
              <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
              <h2 className="text-xl font-bold text-slate-900 dark:text-zinc-50">
                {t.messages.contactSent}
              </h2>
              <p className="text-sm text-slate-600 dark:text-zinc-400 max-w-md mx-auto">
                Your inquiry has been logged in this demonstration session.
              </p>
              <button
                type="button"
                onClick={() => setSent(false)}
                className="mt-4 rounded-lg border border-slate-200 dark:border-zinc-700 px-4 py-2 text-xs font-semibold text-slate-700 dark:text-zinc-200"
              >
                Send Another Inquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              <h2 className="text-lg font-bold text-slate-900 dark:text-zinc-50">
                Send a Message
              </h2>
              {error && (
                <div className="rounded-lg border border-rose-200 dark:border-rose-900 bg-rose-50 dark:bg-rose-950/40 px-4 py-3 text-xs font-medium text-rose-700 dark:text-rose-300">
                  {error}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-zinc-300 mb-1.5">
                    {t.forms.fullName} *
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 px-3.5 py-2 text-sm text-slate-900 dark:text-zinc-100 focus:border-emerald-600 focus:outline-none"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-zinc-300 mb-1.5">
                    {t.forms.email} *
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 px-3.5 py-2 text-sm text-slate-900 dark:text-zinc-100 focus:border-emerald-600 focus:outline-none"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-zinc-300 mb-1.5">
                  Subject *
                </label>
                <input
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 px-3.5 py-2 text-sm text-slate-900 dark:text-zinc-100 focus:border-emerald-600 focus:outline-none"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-zinc-300 mb-1.5">
                  Message *
                </label>
                <textarea
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 px-3.5 py-2 text-sm text-slate-900 dark:text-zinc-100 focus:border-emerald-600 focus:outline-none"
                  required
                />
              </div>

              <button
                type="submit"
                className="rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white px-6 py-2.5 text-sm font-semibold transition-colors"
              >
                Submit Inquiry
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
