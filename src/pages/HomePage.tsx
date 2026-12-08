import React from 'react';
import { ArrowRight, CheckCircle2, HeartHandshake, ShieldCheck, Truck } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ASSETS, DEMO_IMPACT_TOTALS } from '../data/demoData';
import { Donation, DonationStatus } from '../types';
import { FoodCard } from '../components/FoodCard';

interface HomePageProps {
  onSelectDonation: (donation: Donation) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onSelectDonation }) => {
  const { t, donations, navigate, reviews } = useApp();

  const featuredDonations = donations
    .filter(
      (d) =>
        d.status === DonationStatus.Available ||
        d.status === DonationStatus.ExpiryWarning ||
        d.status === DonationStatus.Requested
    )
    .slice(0, 3);

  const impactCards = [
    {
      label: t.stats.mealsDonated,
      value: DEMO_IMPACT_TOTALS.mealsDonated.toLocaleString(),
      unit: 'meals served',
    },
    {
      label: t.stats.foodSaved,
      value: DEMO_IMPACT_TOTALS.foodSavedKg.toLocaleString(),
      unit: 'kg rescued',
    },
    {
      label: t.stats.activeDonors,
      value: DEMO_IMPACT_TOTALS.activeDonors.toString(),
      unit: 'kitchens & bakeries',
    },
    {
      label: t.stats.registeredNgos,
      value: DEMO_IMPACT_TOTALS.registeredNgos.toString(),
      unit: 'verified NGOs',
    },
    {
      label: t.stats.completedDonations,
      value: DEMO_IMPACT_TOTALS.completedDonations.toString(),
      unit: 'completed pickups',
    },
  ];

  const howSteps = [
    { title: t.howItWorks.step1Title, desc: t.howItWorks.step1Desc },
    { title: t.howItWorks.step2Title, desc: t.howItWorks.step2Desc },
    { title: t.howItWorks.step3Title, desc: t.howItWorks.step3Desc },
    { title: t.howItWorks.step4Title, desc: t.howItWorks.step4Desc },
  ];

  const demoTestimonials = [
    {
      name: 'Priya Sharma',
      role: 'Operations Coordinator, HopeHands Community Foundation (Demo Profile)',
      quote:
        'Before FoodBridge, surplus banquet meals expired before shelters knew they existed. Now we receive expiry-sorted alerts and coordinate direct pickups within 45 minutes.',
      outcome: '60+ warm meals distributed per pickup',
    },
    {
      name: 'Ramesh Nair',
      role: 'Founder, GreenLeaf Catering & Events (Demo Profile)',
      quote:
        'Listing unserved buffet trays takes two minutes. In-app approval and tracking give our kitchen team clear accountability that food reaches families safely.',
      outcome: '420 kg of surplus food redirected in demo records',
    },
    {
      name: 'Arjun Reddy',
      role: 'Community Volunteer Lead (Demo Profile)',
      quote:
        'When an NGO lacks transport, volunteer dispatch fills the gap with exact pickup addresses, timing, and delivery confirmation.',
      outcome: 'Zero missed handoffs across scheduled routes',
    },
  ];

  return (
    <div className="space-y-20 pb-20">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-zinc-950 text-white">
        <div className="absolute inset-0">
          <img
            src={ASSETS.heroCommunity}
            alt="Community kitchen volunteers packing fresh surplus food donations"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover opacity-55"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-zinc-950/90 via-zinc-950/75 to-zinc-950/40" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 sm:py-28 lg:py-32">
          <div className="max-w-2xl space-y-6">
            <p className="text-xs font-semibold tracking-wide text-orange-300">
              {t.hero.kicker} · {t.hero.demoNote}
            </p>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.08]">
              {t.hero.title}
            </h1>
            <p className="text-base sm:text-lg text-zinc-200 leading-relaxed max-w-xl">
              {t.hero.subtitle}
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={() => navigate('donate')}
                className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 px-6 py-3 text-sm font-semibold text-white transition-colors whitespace-nowrap"
              >
                <span>{t.hero.donateCta}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => navigate('available-food')}
                className="inline-flex items-center gap-2 rounded-lg border border-white/30 bg-white/10 hover:bg-white/20 px-6 py-3 text-sm font-semibold text-white backdrop-blur-xs transition-colors whitespace-nowrap"
              >
                <span>{t.hero.browseCta}</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Impact Statistics Section (Clearly Labelled Demonstration Data) */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8">
          <div>
            <p className="text-xs font-semibold text-orange-700 dark:text-orange-400">
              {t.stats.badge}
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-zinc-50 mt-1">
              {t.stats.title}
            </h2>
          </div>
          <p className="text-xs text-slate-500 dark:text-zinc-400">
            Illustrative sample metrics for academic demonstration (not live verified real-world totals).
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {impactCards.map((item) => (
            <div
              key={item.label}
              className="rounded-xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5"
            >
              <p className="text-xs font-medium text-slate-500 dark:text-zinc-400">
                {item.label}
              </p>
              <p className="mt-2 text-2xl sm:text-3xl font-bold font-mono tabular-nums text-emerald-800 dark:text-emerald-400">
                {item.value}
              </p>
              <p className="mt-1 text-xs text-slate-500 dark:text-zinc-500">
                {item.unit}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Food Donation Cards */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-zinc-50">
              {t.featured.title}
            </h2>
            <p className="text-sm text-slate-600 dark:text-zinc-400 mt-1">
              {t.featured.subtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate('available-food')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700 dark:text-emerald-400 hover:underline whitespace-nowrap shrink-0"
          >
            <span>{t.featured.viewAll}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredDonations.map((donation) => (
            <FoodCard
              key={donation.id}
              donation={donation}
              onViewDetails={onSelectDonation}
              onRequestFood={(d) => navigate('request-food', { donationId: d.id })}
            />
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-slate-50 dark:bg-zinc-900/50 border-y border-slate-200 dark:border-zinc-800 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-zinc-50">
              {t.howItWorks.title}
            </h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-zinc-400">
              {t.howItWorks.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {howSteps.map((step) => (
              <div
                key={step.title}
                className="rounded-xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6"
              >
                <h3 className="text-base font-bold text-slate-900 dark:text-zinc-50 mb-2">
                  {step.title}
                </h3>
                <p className="text-sm text-slate-600 dark:text-zinc-400 leading-relaxed">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Donors, NGOs & Benefits of Food Donation */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7 rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-8 flex flex-col justify-between">
            <div>
              <h2 className="text-2xl font-bold text-slate-900 dark:text-zinc-50">
                Why FoodBridge Connects Donors & NGOs Directly
              </h2>
              <p className="mt-3 text-sm text-slate-600 dark:text-zinc-400 leading-relaxed">
                Hospitality kitchens, bakeries, hostels, and events often generate wholesome surplus meals while local shelters scramble for daily supplies. FoodBridge eliminates manual phone chains with structured expiry monitoring and verified pickup scheduling.
              </p>

              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <div className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-800 dark:text-emerald-400">
                    <HeartHandshake className="w-4 h-4" />
                    <span>For Food Donors</span>
                  </div>
                  <p className="text-sm text-slate-600 dark:text-zinc-400">
                    Publish surplus meals with preparation time, hygiene notes, and pickup location; approve NGO requests with one click.
                  </p>
                </div>
                <div className="space-y-2">
                  <div className="inline-flex items-center gap-2 text-sm font-semibold text-orange-700 dark:text-orange-400">
                    <Truck className="w-4 h-4" />
                    <span>For NGOs & Receivers</span>
                  </div>
                  <p className="text-sm text-slate-600 dark:text-zinc-400">
                    Filter safe non-expired food by city and category, request exact quantities, coordinate direct pickup, and leave quality reviews.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-100 dark:border-zinc-800 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => navigate('register')}
                className="rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white px-5 py-2.5 text-xs font-semibold transition-colors"
              >
                Register as Donor or NGO
              </button>
              <button
                type="button"
                onClick={() => navigate('login')}
                className="rounded-lg border border-slate-200 dark:border-zinc-700 px-5 py-2.5 text-xs font-semibold text-slate-700 dark:text-zinc-200 hover:bg-slate-50 dark:hover:bg-zinc-800"
              >
                Explore Demo Accounts
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-2xl border border-slate-200 dark:border-zinc-800 bg-emerald-950 text-white p-8 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-orange-300">
                <ShieldCheck className="w-4 h-4" />
                <span>Benefits of Timely Food Sharing</span>
              </div>
              <h3 className="text-xl font-bold">
                Safe, Trackable & Zero-Cost Community Coordination
              </h3>
              <ul className="space-y-3 text-sm text-emerald-100/90">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>Reduces edible landfill waste and kitchen disposal costs.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>Automatic expiry warnings protect recipient food safety.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>Optional volunteer dispatch assists NGOs without vehicles.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>Multilingual interface in English, Telugu, and Hindi.</span>
                </li>
              </ul>
            </div>
            <div className="mt-6 pt-4 border-t border-emerald-800/70 text-xs text-emerald-200/80">
              Latest NGO Review: "{reviews[0]?.comment}" — {reviews[0]?.ngoOrganization}
            </div>
          </div>
        </div>
      </section>

      {/* Demo Testimonials */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <p className="text-xs font-semibold text-slate-500 dark:text-zinc-400">
            Sample Demonstration Testimonials
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-zinc-50 mt-1">
            Community Voices Across Roles
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {demoTestimonials.map((item) => (
            <blockquote
              key={item.name}
              className="rounded-xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 flex flex-col justify-between"
            >
              <p className="text-sm text-slate-700 dark:text-zinc-300 leading-relaxed">
                "{item.quote}"
              </p>
              <footer className="mt-5 pt-4 border-t border-slate-100 dark:border-zinc-800">
                <p className="text-sm font-semibold text-slate-900 dark:text-zinc-100">
                  {item.name}
                </p>
                <p className="text-xs text-slate-500 dark:text-zinc-400">
                  {item.role}
                </p>
                <p className="mt-1.5 text-xs font-medium text-emerald-700 dark:text-emerald-400">
                  {item.outcome}
                </p>
              </footer>
            </blockquote>
          ))}
        </div>
      </section>
    </div>
  );
};
