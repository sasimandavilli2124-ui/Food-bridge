import React from 'react';
import {
  Clock,
  ExternalLink,
  MapPin,
  Phone,
  ShieldCheck,
  User,
  X,
} from 'lucide-react';
import { Donation, DonationStatus } from '../types';
import { useApp } from '../context/AppContext';
import { StatusBadge } from './StatusBadge';
import { formatTimeRemaining } from './FoodCard';

interface DonationDetailModalProps {
  donation: Donation | null;
  onClose: () => void;
  onRequest: (donation: Donation) => void;
  onTrack: (donation: Donation) => void;
}

export const DonationDetailModal: React.FC<DonationDetailModalProps> = ({
  donation,
  onClose,
  onRequest,
  onTrack,
}) => {
  const { t } = useApp();
  if (!donation) return null;

  const isExpired =
    donation.status === DonationStatus.Expired ||
    new Date(donation.expiresAt).getTime() <= Date.now();
  const canRequest =
    !isExpired &&
    donation.remainingQuantity > 0 &&
    donation.status !== DonationStatus.Completed &&
    donation.status !== DonationStatus.Rejected;

  const mapQuery = donation.gpsCoords
    ? `https://www.openstreetmap.org/?mlat=${donation.gpsCoords.lat}&mlon=${donation.gpsCoords.lng}#map=15/${donation.gpsCoords.lat}/${donation.gpsCoords.lng}`
    : `https://www.openstreetmap.org/search?query=${encodeURIComponent(
        `${donation.pickupAddress}, ${donation.city}`
      )}`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="donation-detail-title"
    >
      <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          aria-label={t.common.close}
          className="absolute right-4 top-4 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/90 dark:bg-zinc-900/90 border border-slate-200 dark:border-zinc-700 text-slate-700 dark:text-zinc-200 hover:bg-slate-100 dark:hover:bg-zinc-800"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="aspect-[16/9] w-full overflow-hidden bg-slate-100 dark:bg-zinc-800">
          <img
            src={donation.imageUrl}
            alt={donation.foodName}
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover"
          />
        </div>

        <div className="p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="text-xs text-slate-500 dark:text-zinc-400 flex items-center gap-2">
              <span>{t.categories[donation.category]}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums font-medium text-slate-800 dark:text-zinc-200">
                {donation.remainingQuantity} / {donation.quantity} {donation.unit}
              </span>
            </div>
            <StatusBadge status={isExpired ? DonationStatus.Expired : donation.status} />
          </div>

          <div>
            <h2
              id="donation-detail-title"
              className="text-xl font-bold text-slate-900 dark:text-zinc-50"
            >
              {donation.foodName}
            </h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-zinc-300 leading-relaxed">
              {donation.description}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-slate-100 dark:border-zinc-800 text-sm">
            <div className="space-y-1">
              <p className="text-xs font-medium text-slate-500 dark:text-zinc-400">
                {t.forms.qualityDetails}
              </p>
              <p className="text-slate-800 dark:text-zinc-200 inline-flex items-start gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-700 dark:text-emerald-400 shrink-0 mt-0.5" />
                <span>{donation.qualityDetails}</span>
              </p>
            </div>
            <div className="space-y-1">
              <p className="text-xs font-medium text-slate-500 dark:text-zinc-400">
                {t.forms.freshnessDetails}
              </p>
              <p className="text-slate-800 dark:text-zinc-200">
                {donation.freshnessDetails}
              </p>
            </div>
            <div className="space-y-1">
              <p className="text-xs font-medium text-slate-500 dark:text-zinc-400">
                {t.forms.preparedDate}
              </p>
              <p className="font-mono text-xs tabular-nums text-slate-700 dark:text-zinc-300">
                {new Date(donation.preparedAt).toLocaleString()}
              </p>
            </div>
            <div className="space-y-1">
              <p className="text-xs font-medium text-slate-500 dark:text-zinc-400">
                {t.forms.expiryDate}
              </p>
              <p className="font-mono text-xs tabular-nums text-orange-700 dark:text-orange-400 inline-flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 shrink-0" />
                <span>
                  {new Date(donation.expiresAt).toLocaleString()} (
                  {formatTimeRemaining(donation.expiresAt, t.common.expiredLabel)})
                </span>
              </p>
            </div>
          </div>

          <div className="rounded-xl bg-slate-50 dark:bg-zinc-800/60 p-4 space-y-2 text-sm">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-2 font-semibold text-slate-900 dark:text-zinc-100">
                <User className="w-4 h-4 text-emerald-700 dark:text-emerald-400" />
                {donation.donorOrganization || donation.donorName}
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-700 dark:text-zinc-300">
                <Phone className="w-3.5 h-3.5" />
                {donation.contactNumber}
              </span>
            </div>
            <p className="text-xs text-slate-600 dark:text-zinc-300 flex items-start gap-2">
              <MapPin className="w-4 h-4 text-orange-600 dark:text-orange-400 shrink-0 mt-0.5" />
              <span>
                {donation.pickupAddress}, {donation.city}, {donation.district},{' '}
                {donation.state}
              </span>
            </p>
            <a
              href={mapQuery}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400 hover:underline pt-1"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>{t.common.viewMap} (OpenStreetMap)</span>
            </a>
          </div>

          <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={() => {
                onClose();
                onTrack(donation);
              }}
              className="py-2 px-4 rounded-lg border border-slate-200 dark:border-zinc-700 text-xs font-semibold text-slate-700 dark:text-zinc-200 hover:bg-slate-50 dark:hover:bg-zinc-800"
            >
              {t.nav.tracking}
            </button>
            <button
              type="button"
              disabled={!canRequest}
              onClick={() => {
                onClose();
                onRequest(donation);
              }}
              className={`py-2 px-5 rounded-lg text-xs font-semibold transition-colors ${
                canRequest
                  ? 'bg-emerald-700 hover:bg-emerald-800 text-white dark:bg-emerald-600 dark:hover:bg-emerald-500'
                  : 'bg-slate-200 dark:bg-zinc-800 text-slate-400 cursor-not-allowed'
              }`}
            >
              {isExpired ? t.common.expiredLabel : t.featured.requestBtn}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
