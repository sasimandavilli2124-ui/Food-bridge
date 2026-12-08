import React from 'react';
import { RotateCcw } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { PageId } from '../types';

export const Footer: React.FC = () => {
  const { t, navigate, resetDemoData } = useApp();

  const platformLinks: { id: PageId; label: string }[] = [
    { id: 'home', label: t.nav.home },
    { id: 'available-food', label: t.nav.availableFood },
    { id: 'donate', label: t.nav.donateFood },
    { id: 'request-food', label: t.nav.requestFood },
    { id: 'tracking', label: t.nav.tracking },
    { id: 'history', label: t.nav.history },
  ];

  const roleLinks: { id: PageId; label: string }[] = [
    { id: 'donor-dashboard', label: t.dashboards.donorTitle },
    { id: 'ngo-dashboard', label: t.dashboards.ngoTitle },
    { id: 'volunteer-dashboard', label: t.dashboards.volunteerTitle },
    { id: 'admin-dashboard', label: t.dashboards.adminTitle },
    { id: 'about', label: t.nav.about },
    { id: 'contact', label: t.nav.contact },
  ];

  return (
    <footer className="border-t border-slate-200 dark:border-zinc-800 bg-slate-50 dark:bg-zinc-950 text-slate-600 dark:text-zinc-400">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="space-y-3">
            <h2 className="text-lg font-bold text-slate-900 dark:text-zinc-50">
              {t.brandName}
            </h2>
            <p className="text-sm leading-relaxed">
              {t.tagline}. A structured community platform connecting surplus kitchens with verified NGOs and volunteer pickups.
            </p>
            <p className="text-xs text-slate-500 dark:text-zinc-500">
              College Project Demonstration · Sample Data Mode
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-slate-900 dark:text-zinc-100 mb-3">
              Platform Pages
            </h3>
            <ul className="space-y-2 text-sm">
              {platformLinks.map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => navigate(link.id)}
                    className="hover:text-emerald-700 dark:hover:text-emerald-400 transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-slate-900 dark:text-zinc-100 mb-3">
              Role Portals & Info
            </h3>
            <ul className="space-y-2 text-sm">
              {roleLinks.map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => navigate(link.id)}
                    className="hover:text-emerald-700 dark:hover:text-emerald-400 transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-zinc-100">
              Contact & Demo Controls
            </h3>
            <p className="text-sm">
              support@foodbridge.demo
              <br />
              +91 40 2345 6789
              <br />
              Somajiguda Civic Hub, Hyderabad
            </p>
            <button
              type="button"
              onClick={resetDemoData}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-3.5 py-2 text-xs font-semibold text-slate-700 dark:text-zinc-200 hover:bg-slate-100 dark:hover:bg-zinc-800 transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5 text-orange-600 dark:text-orange-400" />
              <span>{t.dashboards.resetDemo}</span>
            </button>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-slate-200 dark:border-zinc-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 dark:text-zinc-500">
          <p>© {new Date().getFullYear()} FoodBridge. Academic Demonstration Project.</p>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => navigate('login')}
              className="hover:text-slate-800 dark:hover:text-zinc-300"
            >
              {t.nav.login}
            </button>
            <button
              type="button"
              onClick={() => navigate('register')}
              className="hover:text-slate-800 dark:hover:text-zinc-300"
            >
              {t.nav.register}
            </button>
            <button
              type="button"
              onClick={() => navigate('contact')}
              className="hover:text-slate-800 dark:hover:text-zinc-300"
            >
              {t.nav.contact}
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
