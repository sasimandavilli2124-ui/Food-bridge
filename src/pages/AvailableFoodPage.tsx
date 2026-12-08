import React, { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Donation, DonationStatus, FoodCategory } from '../types';
import { FoodCard } from '../components/FoodCard';

interface AvailableFoodPageProps {
  onSelectDonation: (donation: Donation) => void;
}

export const AvailableFoodPage: React.FC<AvailableFoodPageProps> = ({
  onSelectDonation,
}) => {
  const { t, donations, navigate } = useApp();
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<'All' | FoodCategory>('All');
  const [cityFilter, setCityFilter] = useState('All');
  const [includeUnavailable, setIncludeUnavailable] = useState(true);

  const cities = useMemo(() => {
    const unique = Array.from(new Set(donations.map((d) => d.city))).sort();
    return ['All', ...unique];
  }, [donations]);

  const filtered = useMemo(() => {
    return donations.filter((d) => {
      if (!includeUnavailable) {
        const isExpired =
          d.status === DonationStatus.Expired ||
          new Date(d.expiresAt).getTime() <= Date.now();
        if (
          isExpired ||
          d.status === DonationStatus.Completed ||
          d.status === DonationStatus.Rejected ||
          d.remainingQuantity <= 0
        ) {
          return false;
        }
      }
      if (categoryFilter !== 'All' && d.category !== categoryFilter) return false;
      if (cityFilter !== 'All' && d.city !== cityFilter) return false;
      if (search.trim()) {
        const q = search.toLowerCase();
        const hay = `${d.foodName} ${d.description} ${d.donorName} ${
          d.donorOrganization || ''
        } ${d.city}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [donations, includeUnavailable, categoryFilter, cityFilter, search]);

  const categoryButtons: ('All' | FoodCategory)[] = [
    'All',
    FoodCategory.Vegetarian,
    FoodCategory.NonVegetarian,
    FoodCategory.Snacks,
    FoodCategory.Fruits,
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
            {t.nav.availableFood}
          </p>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-zinc-50 mt-1">
            Browse Surplus Food Donations
          </h1>
          <p className="text-sm text-slate-600 dark:text-zinc-400 mt-1">
            Search active listings, filter by food category or city, and check expiry windows before requesting.
          </p>
        </div>

        <button
          type="button"
          onClick={() => navigate('donate')}
          className="rounded-lg bg-orange-600 hover:bg-orange-700 text-white px-4 py-2.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
        >
          + {t.nav.donateFood}
        </button>
      </div>

      {/* Filter Toolbar */}
      <div className="rounded-xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
          <div className="md:col-span-6 relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={t.common.searchPlaceholder}
              className="w-full rounded-lg border border-slate-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 pl-10 pr-4 py-2 text-sm text-slate-900 dark:text-zinc-100 focus:border-emerald-600 focus:outline-none"
            />
          </div>

          <div className="md:col-span-3">
            <select
              aria-label={t.common.filterByLocation}
              value={cityFilter}
              onChange={(e) => setCityFilter(e.target.value)}
              className="w-full rounded-lg border border-slate-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 px-3 py-2 text-sm text-slate-900 dark:text-zinc-100 focus:border-emerald-600 focus:outline-none"
            >
              {cities.map((c) => (
                <option key={c} value={c}>
                  {c === 'All' ? t.common.allLocations : c}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-3 flex items-center">
            <label className="inline-flex items-center gap-2 text-xs font-medium text-slate-700 dark:text-zinc-300 cursor-pointer">
              <input
                type="checkbox"
                checked={includeUnavailable}
                onChange={(e) => setIncludeUnavailable(e.target.checked)}
                className="rounded border-slate-300 text-emerald-700 focus:ring-emerald-600"
              />
              <span>Show Expired / Completed</span>
            </label>
          </div>
        </div>

        {/* Category Segmented Filter */}
        <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-slate-100 dark:border-zinc-800">
          {categoryButtons.map((cat) => {
            const active = categoryFilter === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategoryFilter(cat)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${
                  active
                    ? 'bg-emerald-700 text-white'
                    : 'bg-slate-100 dark:bg-zinc-800 text-slate-700 dark:text-zinc-300 hover:bg-slate-200 dark:hover:bg-zinc-700'
                }`}
              >
                {t.categories[cat]}
              </button>
            );
          })}
        </div>
      </div>

      {/* Results Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 dark:border-zinc-700 p-12 text-center space-y-3">
          <p className="text-base font-semibold text-slate-800 dark:text-zinc-200">
            {t.common.noResults}
          </p>
          <p className="text-xs text-slate-500 dark:text-zinc-400">
            Try clearing search filters or enabling "Show Expired / Completed".
          </p>
          <button
            type="button"
            onClick={() => {
              setSearch('');
              setCategoryFilter('All');
              setCityFilter('All');
            }}
            className="rounded-lg bg-emerald-700 text-white px-4 py-2 text-xs font-semibold"
          >
            Clear Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((donation) => (
            <FoodCard
              key={donation.id}
              donation={donation}
              onViewDetails={onSelectDonation}
              onRequestFood={(d) => navigate('request-food', { donationId: d.id })}
            />
          ))}
        </div>
      )}
    </div>
  );
};
