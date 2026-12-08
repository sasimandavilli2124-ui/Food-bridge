import React, { useMemo, useState } from 'react';
import { Download, Star } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { DonationStatus } from '../types';
import { StatusBadge } from '../components/StatusBadge';

export const HistoryPage: React.FC = () => {
  const { donations, reviews, navigate } = useApp();
  const [filter, setFilter] = useState<'All' | 'Completed' | 'Expired' | 'Active'>('All');

  const filtered = useMemo(() => {
    return donations.filter((d) => {
      if (filter === 'Completed') return d.status === DonationStatus.Completed;
      if (filter === 'Expired') return d.status === DonationStatus.Expired;
      if (filter === 'Active')
        return (
          d.status !== DonationStatus.Completed &&
          d.status !== DonationStatus.Expired
        );
      return true;
    });
  }, [donations, filter]);

  const exportCsv = () => {
    const header = [
      'ID',
      'Food Name',
      'Category',
      'Quantity',
      'Unit',
      'Donor',
      'City',
      'Status',
      'Expires At',
    ].join(',');
    const rows = filtered.map((d) =>
      [
        d.id,
        `"${d.foodName.replace(/"/g, '""')}"`,
        d.category,
        d.quantity,
        d.unit,
        `"${(d.donorOrganization || d.donorName).replace(/"/g, '""')}"`,
        d.city,
        d.status,
        d.expiresAt,
      ].join(',')
    );
    const csv = [header, ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'foodbridge-donation-history.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
            Audit Ledger
          </p>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-zinc-50 mt-1">
            Donation History
          </h1>
          <p className="text-sm text-slate-600 dark:text-zinc-400 mt-1">
            Complete history of completed pickups, active donations, and expired safety locks.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="inline-flex rounded-lg border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-1">
            {(['All', 'Completed', 'Active', 'Expired'] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setFilter(tab)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors ${
                  filter === tab
                    ? 'bg-emerald-700 text-white'
                    : 'text-slate-600 dark:text-zinc-300 hover:text-slate-900'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={exportCsv}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-3.5 py-2 text-xs font-semibold text-slate-700 dark:text-zinc-200 hover:bg-slate-50 dark:hover:bg-zinc-800"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export CSV</span>
          </button>
        </div>
      </div>

      {/* History Table */}
      <div className="rounded-xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-200 dark:border-zinc-800 bg-slate-50 dark:bg-zinc-950 text-xs font-semibold text-slate-600 dark:text-zinc-400">
              <tr>
                <th className="py-3 px-4">Food Item</th>
                <th className="py-3 px-4">Category</th>
                <th className="py-3 px-4 text-right">Quantity</th>
                <th className="py-3 px-4">Donor</th>
                <th className="py-3 px-4">City</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Timeline</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-zinc-800">
              {filtered.map((d) => (
                <tr
                  key={d.id}
                  className="hover:bg-slate-50/70 dark:hover:bg-zinc-800/40 transition-colors"
                >
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={d.imageUrl}
                        alt={d.foodName}
                        referrerPolicy="no-referrer"
                        className="h-10 w-12 rounded-md object-cover shrink-0 bg-slate-100"
                      />
                      <div>
                        <p className="font-semibold text-slate-900 dark:text-zinc-100 text-xs sm:text-sm">
                          {d.foodName}
                        </p>
                        <p className="text-xs text-slate-500 font-mono">
                          {new Date(d.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-xs text-slate-600 dark:text-zinc-300">
                    {d.category}
                  </td>
                  <td className="py-3 px-4 text-right font-mono tabular-nums text-xs font-semibold text-slate-800 dark:text-zinc-200">
                    {d.quantity} {d.unit}
                  </td>
                  <td className="py-3 px-4 text-xs text-slate-600 dark:text-zinc-300">
                    {d.donorOrganization || d.donorName}
                  </td>
                  <td className="py-3 px-4 text-xs text-slate-600 dark:text-zinc-300">
                    {d.city}
                  </td>
                  <td className="py-3 px-4">
                    <StatusBadge status={d.status} />
                  </td>
                  <td className="py-3 px-4 text-right">
                    <button
                      type="button"
                      onClick={() => navigate('tracking', { donationId: d.id })}
                      className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 hover:underline"
                    >
                      Track
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* NGO Reviews Section */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold text-slate-900 dark:text-zinc-50">
          Verified NGO Ratings & Reviews
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {reviews.map((rev) => (
            <div
              key={rev.id}
              className="rounded-xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5 space-y-2"
            >
              <div className="flex items-center justify-between gap-2">
                <p className="text-sm font-semibold text-slate-900 dark:text-zinc-100">
                  {rev.foodName}
                </p>
                <span className="inline-flex items-center gap-1 text-xs font-mono font-bold text-orange-600 dark:text-orange-400">
                  <Star className="w-3.5 h-3.5 fill-current" />
                  {rev.rating}.0 / 5
                </span>
              </div>
              <p className="text-xs text-slate-600 dark:text-zinc-300 leading-relaxed">
                "{rev.comment}"
              </p>
              <p className="text-xs text-slate-500 dark:text-zinc-400 pt-1">
                {rev.ngoOrganization} → {rev.donorName}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
