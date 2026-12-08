import React, { useState } from 'react';
import { Clock, MapPin, UtensilsCrossed } from 'lucide-react';
import { Donation, DonationStatus } from '../types';
import { useApp } from '../context/AppContext';
import { StatusBadge } from './StatusBadge';

export function formatTimeRemaining(expiresAt: string, expiredText: string): string {
  const diffMs = new Date(expiresAt).getTime() - Date.now();
  if (Number.isNaN(diffMs) || diffMs <= 0) return expiredText;
  const totalMins = Math.floor(diffMs / 60000);
  const hours = Math.floor(totalMins / 60);
  const mins = totalMins % 60;
  if (hours >= 24) {
    const days = Math.floor(hours / 24);
    return `${days}d ${hours % 24}h`;
  }
  if (hours > 0) return `${hours}h ${mins}m`;
  return `${mins}m`;
}

interface FoodCardProps {
  donation: Donation;
  onViewDetails: (donation: Donation) => void;
  onRequestFood: (donation: Donation) => void;
}

export const FoodCard: React.FC<FoodCardProps> = ({
  donation,
  onViewDetails,
  onRequestFood,
}) => {
  const { t } = useApp();
  const [imgError, setImgError] = useState(false);

  const isExpired =
    donation.status === DonationStatus.Expired ||
    new Date(donation.expiresAt).getTime() <= Date.now();
  const canRequest =
    !isExpired &&
    donation.remainingQuantity > 0 &&
    donation.status !== DonationStatus.Completed &&
    donation.status !== DonationStatus.Rejected;

  const remainingTime = formatTimeRemaining(donation.expiresAt, t.common.expiredLabel);

  return (
    <article className="group flex flex-col bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-xl overflow-hidden transition-colors hover:border-emerald-300 dark:hover:border-emerald-700">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100 dark:bg-zinc-800">
        {!imgError && donation.imageUrl ? (
          <img
            src={donation.imageUrl}
            alt={donation.foodName}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-emerald-50 to-orange-50 dark:from-emerald-950/40 dark:to-zinc-900 p-4 text-center">
            <UtensilsCrossed className="w-8 h-8 text-emerald-700 dark:text-emerald-400" />
            <span className="text-xs font-medium text-slate-600 dark:text-zinc-300 line-clamp-2">
              {donation.foodName}
            </span>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-2 mb-2">
          <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-zinc-400 truncate">
            <span>{t.categories[donation.category]}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums font-medium text-slate-700 dark:text-zinc-200">
              {donation.remainingQuantity} {donation.unit}
            </span>
          </div>
          <StatusBadge status={isExpired ? DonationStatus.Expired : donation.status} />
        </div>

        <h3 className="text-base font-semibold text-slate-900 dark:text-zinc-50 leading-snug mb-1.5 line-clamp-2">
          {donation.foodName}
        </h3>

        <p className="text-sm text-slate-600 dark:text-zinc-400 line-clamp-2 mb-4">
          {donation.description}
        </p>

        <div className="mt-auto space-y-2 pt-3 border-t border-slate-100 dark:border-zinc-800 text-xs text-slate-600 dark:text-zinc-400">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 truncate">
              <MapPin className="w-3.5 h-3.5 text-emerald-700 dark:text-emerald-400 shrink-0" />
              <span className="truncate">
                {donation.city}, {donation.district}
              </span>
            </span>
            <span className="inline-flex items-center gap-1 font-mono tabular-nums shrink-0">
              <Clock className="w-3.5 h-3.5 text-orange-600 dark:text-orange-400 shrink-0" />
              <span>{remainingTime}</span>
            </span>
          </div>
          <div className="text-slate-500 dark:text-zinc-500 truncate">
            {donation.donorOrganization || donation.donorName}
          </div>
        </div>

        <div className="mt-4 flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => onViewDetails(donation)}
            className="flex-1 py-2 px-3 text-xs font-medium rounded-lg border border-slate-200 dark:border-zinc-700 text-slate-700 dark:text-zinc-200 hover:bg-slate-50 dark:hover:bg-zinc-800 transition-colors whitespace-nowrap"
          >
            {t.featured.detailsBtn}
          </button>
          <button
            type="button"
            disabled={!canRequest}
            onClick={() => onRequestFood(donation)}
            className={`flex-1 py-2 px-3 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${
              canRequest
                ? 'bg-emerald-700 hover:bg-emerald-800 text-white dark:bg-emerald-600 dark:hover:bg-emerald-500'
                : 'bg-slate-100 dark:bg-zinc-800 text-slate-400 dark:text-zinc-500 cursor-not-allowed'
            }`}
          >
            {isExpired ? t.common.expiredLabel : t.featured.requestBtn}
          </button>
        </div>
      </div>
    </article>
  );
};
