import React, { useState } from 'react';
import { BookOpen, CheckCircle2, Cloud, Layers, Terminal } from 'lucide-react';
import { ASSETS } from '../data/demoData';
import { useApp } from '../context/AppContext';

export const AboutPage: React.FC = () => {
  const { navigate } = useApp();
  const [activeDocTab, setActiveDocTab] = useState<'overview' | 'setup' | 'deploy'>('overview');

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 space-y-16">
      {/* Header & Mission Split */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
        <div className="lg:col-span-6 flex flex-col justify-center space-y-5">
          <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
            About FoodBridge · Academic Demonstration
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-zinc-50">
            Bridging Surplus Kitchens and Community Shelters
          </h1>
          <p className="text-sm sm:text-base text-slate-600 dark:text-zinc-300 leading-relaxed">
            Every day, wholesome surplus meals from events, bakeries, and cafeterias go unused while local shelters work hard to source daily nutrition. FoodBridge demonstrates how a transparent web platform streamlines food discovery, expiry protection, and pickup coordination.
          </p>
          <p className="text-sm text-slate-600 dark:text-zinc-400 leading-relaxed">
            This project is strictly a college demonstration powered by React, Chart.js, multilingual dictionaries (English, Telugu, Hindi), and browser <code className="font-mono text-xs">localStorage</code> sample data—requiring zero paid APIs or external servers.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <button
              type="button"
              onClick={() => navigate('available-food')}
              className="rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white px-5 py-2.5 text-xs font-semibold transition-colors"
            >
              Browse Available Food
            </button>
            <button
              type="button"
              onClick={() => navigate('contact')}
              className="rounded-lg border border-slate-200 dark:border-zinc-700 px-5 py-2.5 text-xs font-semibold text-slate-700 dark:text-zinc-200 hover:bg-slate-50 dark:hover:bg-zinc-800"
            >
              Contact Project Team
            </button>
          </div>
        </div>

        <div className="lg:col-span-6 rounded-2xl overflow-hidden border border-slate-200 dark:border-zinc-800 min-h-[280px]">
          <img
            src={ASSETS.aboutKitchen}
            alt="Community food bank volunteers sorting fresh produce and meal boxes"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover"
          />
        </div>
      </section>

      {/* Four Roles Overview */}
      <section className="space-y-6">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-zinc-50">
          Platform User Roles
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            {
              title: '01. Food Donor',
              desc: 'Restaurants, bakeries, hostels, and event hosts list surplus meals with expiry windows, approve NGO requests, and coordinate pickups.',
            },
            {
              title: '02. NGO / Receiver',
              desc: 'Verified NGOs search donations by food category and city, submit quantity-validated requests, schedule pickups, and rate deliveries.',
            },
            {
              title: '03. Volunteer (Optional)',
              desc: 'When direct donor-NGO transport is unavailable, volunteer couriers accept assignments and update live transit milestones.',
            },
            {
              title: '04. Administrator',
              desc: 'Seeded platform admins oversee users, monitor expiring/expired items, inspect Chart.js analytics, and export CSV reports.',
            },
          ].map((role) => (
            <div
              key={role.title}
              className="rounded-xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5"
            >
              <h3 className="text-base font-semibold text-slate-900 dark:text-zinc-50 mb-2">
                {role.title}
              </h3>
              <p className="text-sm text-slate-600 dark:text-zinc-400 leading-relaxed">
                {role.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* College Project Technical Architecture & Vercel Guide */}
      <section className="rounded-2xl border border-slate-200 dark:border-zinc-800 bg-slate-50 dark:bg-zinc-900/60 p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
              <BookOpen className="w-4 h-4" />
              <span>College Project Architecture</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-zinc-50 mt-1">
              React + Chart.js + localStorage & Vercel Deployment
            </h2>
          </div>

          <div className="inline-flex rounded-lg border border-slate-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 p-1">
            {(
              [
                { id: 'overview', label: 'Architecture' },
                { id: 'setup', label: 'Local Run' },
                { id: 'deploy', label: 'Vercel Deploy' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveDocTab(tab.id)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                  activeDocTab === tab.id
                    ? 'bg-emerald-700 text-white'
                    : 'text-slate-600 dark:text-zinc-300 hover:text-slate-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {activeDocTab === 'overview' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
            <div className="rounded-xl bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 p-5 space-y-3">
              <h3 className="font-semibold text-slate-900 dark:text-zinc-100 inline-flex items-center gap-2">
                <Layers className="w-4 h-4 text-emerald-700 dark:text-emerald-400" />
                <span>Frontend Stack & Sample Data Model</span>
              </h3>
              <ul className="space-y-1.5 text-xs text-slate-600 dark:text-zinc-400 font-mono">
                <li>• React + Vite SPA with clean hash navigation</li>
                <li>• Chart.js for Category, Monthly & Status charts</li>
                <li>• localStorage persistence + 1-click Reset Demo Data</li>
                <li>• Structured JSON collections (Users, Donations, Requests, Reviews)</li>
                <li>• Client-side SHA-256 credential hashing</li>
              </ul>
            </div>
            <div className="rounded-xl bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 p-5 space-y-3">
              <h3 className="font-semibold text-slate-900 dark:text-zinc-100 inline-flex items-center gap-2">
                <Cloud className="w-4 h-4 text-orange-600 dark:text-orange-400" />
                <span>Zero-Cost Demonstration Scope</span>
              </h3>
              <p className="text-xs text-slate-600 dark:text-zinc-400 leading-relaxed">
                Built purely with client-side React, HTML/CSS, and JavaScript so anyone can open, test, reset demo data, switch languages, and present all four role dashboards without setting up a paid database or server.
              </p>
            </div>
          </div>
        )}

        {activeDocTab === 'setup' && (
          <div className="rounded-xl bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 p-5 space-y-3 text-xs">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-zinc-100 inline-flex items-center gap-2">
              <Terminal className="w-4 h-4 text-emerald-700 dark:text-emerald-400" />
              <span>Run Locally in 2 Commands</span>
            </h3>
            <pre className="overflow-x-auto rounded-lg bg-zinc-950 text-zinc-100 p-4 font-mono leading-relaxed">
{`# 1. Install packages
npm install

# 2. Start development server
npm run dev
# Visit http://localhost:3000`}
            </pre>
          </div>
        )}

        {activeDocTab === 'deploy' && (
          <div className="rounded-xl bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 p-5 space-y-3 text-sm text-slate-600 dark:text-zinc-300">
            <h3 className="font-semibold text-slate-900 dark:text-zinc-100">
              Free Vercel Deployment Steps
            </h3>
            <ul className="space-y-2 text-xs">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>
                  <strong>Push to GitHub:</strong> Commit all source files including <code className="font-mono">vercel.json</code> and <code className="font-mono">README.md</code>.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>
                  <strong>Import in Vercel:</strong> Select the repository on vercel.com—Vite build (<code className="font-mono">npm run build</code> → <code className="font-mono">dist</code>) is configured automatically.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>
                  <strong>No Secrets Required:</strong> Runs 100% free on Vercel Hobby tier with no environment variables or backend keys needed.
                </span>
              </li>
            </ul>
          </div>
        )}
      </section>
    </div>
  );
};
