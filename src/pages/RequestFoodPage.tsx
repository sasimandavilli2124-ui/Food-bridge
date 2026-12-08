import React, { useEffect, useMemo, useState } from 'react';
import { AlertTriangle, CheckCircle2, Clock, MapPin } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { DonationStatus } from '../types';
import { StatusBadge } from '../components/StatusBadge';
import { formatTimeRemaining } from '../components/FoodCard';

export const RequestFoodPage: React.FC = () => {
  const { t, donations, selectedDonationId, submitRequest, navigate, currentUser } = useApp();

  const requestableDonations = useMemo(
    () =>
      donations.filter((d) => {
        const isExpired =
          d.status === DonationStatus.Expired ||
          new Date(d.expiresAt).getTime() <= Date.now();
        return (
          !isExpired &&
          d.remainingQuantity > 0 &&
          d.status !== DonationStatus.Completed &&
          d.status !== DonationStatus.Rejected
        );
      }),
    [donations]
  );

  const [donationId, setDonationId] = useState<string>(
    selectedDonationId || requestableDonations[0]?.id || ''
  );

  useEffect(() => {
    if (selectedDonationId) {
      setDonationId(selectedDonationId);
    }
  }, [selectedDonationId]);

  const selectedDonation = donations.find((d) => d.id === donationId) || null;

  const [requestedQuantity, setRequestedQuantity] = useState('10');
  const [reason, setReason] = useState('');
  const [preferredPickupTime, setPreferredPickupTime] = useState('Today, 6:00 PM');
  const [pickupNotes, setPickupNotes] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const isSelectedExpired = selectedDonation
    ? selectedDonation.status === DonationStatus.Expired ||
      new Date(selectedDonation.expiresAt).getTime() <= Date.now()
    : false;

  const isSelectedUnavailable =
    !selectedDonation ||
    isSelectedExpired ||
    selectedDonation.remainingQuantity <= 0 ||
    selectedDonation.status === DonationStatus.Completed ||
    selectedDonation.status === DonationStatus.Rejected;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!selectedDonation) {
      setError('Please select a valid food donation.');
      return;
    }
    if (isSelectedUnavailable) {
      setError(t.messages.expiredBlocked);
      return;
    }
    const qty = Number(requestedQuantity);
    if (!Number.isFinite(qty) || qty <= 0) {
      setError('Requested quantity must be greater than zero.');
      return;
    }
    if (qty > selectedDonation.remainingQuantity) {
      setError(t.messages.insufficientQty);
      return;
    }
    if (!reason.trim() || !preferredPickupTime.trim()) {
      setError(t.messages.requiredField);
      return;
    }

    const res = submitRequest({
      donationId: selectedDonation.id,
      requestedQuantity: qty,
      reason,
      preferredPickupTime,
      pickupNotes,
    });
    if (!res.ok) {
      setError(res.message);
      return;
    }
    setSuccess(true);
  };

  if (success && selectedDonation) {
    return (
      <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="rounded-2xl border border-emerald-200 dark:border-emerald-900 bg-white dark:bg-zinc-900 p-8 text-center space-y-4">
          <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
          <h1 className="text-2xl font-bold text-slate-900 dark:text-zinc-50">
            {t.messages.requestSubmitted}
          </h1>
          <p className="text-sm text-slate-600 dark:text-zinc-400">
            Requested <strong>{requestedQuantity} {selectedDonation.unit}</strong> of{' '}
            <strong>{selectedDonation.foodName}</strong>. The donor has received an in-app notification.
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-4">
            <button
              type="button"
              onClick={() => navigate('ngo-dashboard')}
              className="rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white px-5 py-2.5 text-xs font-semibold"
            >
              Go to NGO Dashboard
            </button>
            <button
              type="button"
              onClick={() =>
                navigate('tracking', { donationId: selectedDonation.id })
              }
              className="rounded-lg border border-slate-200 dark:border-zinc-700 px-5 py-2.5 text-xs font-semibold text-slate-700 dark:text-zinc-200"
            >
              View Tracking Timeline
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8">
        <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
          {t.nav.requestFood}
        </p>
        <h1 className="text-3xl font-bold text-slate-900 dark:text-zinc-50 mt-1">
          Submit NGO Food Donation Request
        </h1>
        <p className="text-sm text-slate-600 dark:text-zinc-400 mt-1">
          {currentUser?.role === 'ngo'
            ? `Submitting as ${currentUser.organization || currentUser.fullName}`
            : 'Submitting as demo NGO (HopeHands Community Foundation) or sign in as an NGO.'}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Form */}
        <form
          onSubmit={handleSubmit}
          noValidate
          className="lg:col-span-7 rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 sm:p-8 space-y-5"
        >
          {error && (
            <div className="rounded-lg border border-rose-200 dark:border-rose-900 bg-rose-50 dark:bg-rose-950/40 px-4 py-3 text-xs font-medium text-rose-700 dark:text-rose-300">
              {error}
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-zinc-300 mb-1.5">
              Select Food Donation *
            </label>
            <select
              value={donationId}
              onChange={(e) => {
                setDonationId(e.target.value);
                setError('');
              }}
              className="w-full rounded-lg border border-slate-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 px-3.5 py-2.5 text-sm text-slate-900 dark:text-zinc-100 focus:border-emerald-600 focus:outline-none"
            >
              {donations.map((d) => {
                const exp =
                  d.status === DonationStatus.Expired ||
                  new Date(d.expiresAt).getTime() <= Date.now();
                return (
                  <option key={d.id} value={d.id}>
                    {d.foodName} — {d.remainingQuantity} {d.unit} ({d.city})
                    {exp ? ' [EXPIRED]' : ` [${d.status}]`}
                  </option>
                );
              })}
            </select>
          </div>

          {isSelectedUnavailable && selectedDonation && (
            <div className="rounded-lg border border-amber-200 dark:border-amber-900 bg-amber-50 dark:bg-amber-950/30 p-3.5 flex items-start gap-2.5 text-xs text-amber-900 dark:text-amber-300">
              <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{t.messages.expiredBlocked}</span>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-zinc-300 mb-1.5">
                {t.forms.requestedQuantity} ({selectedDonation?.unit || 'units'}) *
              </label>
              <input
                type="number"
                min="1"
                max={selectedDonation?.remainingQuantity || 999}
                value={requestedQuantity}
                onChange={(e) => setRequestedQuantity(e.target.value)}
                className="w-full rounded-lg border border-slate-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 px-3.5 py-2.5 text-sm font-mono text-slate-900 dark:text-zinc-100 focus:border-emerald-600 focus:outline-none"
                required
              />
              {selectedDonation && (
                <p className="mt-1 text-xs text-slate-500 dark:text-zinc-400 tabular-nums">
                  Available: {selectedDonation.remainingQuantity} {selectedDonation.unit}
                </p>
              )}
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-zinc-300 mb-1.5">
                {t.forms.preferredPickup} *
              </label>
              <input
                type="text"
                value={preferredPickupTime}
                onChange={(e) => setPreferredPickupTime(e.target.value)}
                placeholder="e.g., Today, 6:30 PM"
                className="w-full rounded-lg border border-slate-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 px-3.5 py-2.5 text-sm text-slate-900 dark:text-zinc-100 focus:border-emerald-600 focus:outline-none"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-zinc-300 mb-1.5">
              {t.forms.reason} *
            </label>
            <textarea
              rows={3}
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              placeholder="Explain community beneficiary group, shelter count, or distribution plan..."
              className="w-full rounded-lg border border-slate-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 px-3.5 py-2.5 text-sm text-slate-900 dark:text-zinc-100 focus:border-emerald-600 focus:outline-none"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-zinc-300 mb-1.5">
              Pickup Coordination Notes
            </label>
            <input
              type="text"
              value={pickupNotes}
              onChange={(e) => setPickupNotes(e.target.value)}
              placeholder="Vehicle details or volunteer request (optional)"
              className="w-full rounded-lg border border-slate-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 px-3.5 py-2.5 text-sm text-slate-900 dark:text-zinc-100 focus:border-emerald-600 focus:outline-none"
            />
          </div>

          <button
            type="submit"
            disabled={isSelectedUnavailable}
            className="w-full rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white py-2.5 px-4 text-sm font-semibold transition-colors disabled:bg-slate-200 dark:disabled:bg-zinc-800 disabled:text-slate-400 disabled:cursor-not-allowed"
          >
            {t.forms.submitRequest}
          </button>
        </form>

        {/* Selected Donation Summary */}
        <div className="lg:col-span-5 rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 overflow-hidden">
          {selectedDonation ? (
            <>
              <div className="aspect-[4/3] w-full bg-slate-100 dark:bg-zinc-800 overflow-hidden">
                <img
                  src={selectedDonation.imageUrl}
                  alt={selectedDonation.foodName}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="p-6 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs text-slate-500 dark:text-zinc-400">
                    {t.categories[selectedDonation.category]}
                  </span>
                  <StatusBadge
                    status={
                      isSelectedExpired
                        ? DonationStatus.Expired
                        : selectedDonation.status
                    }
                  />
                </div>
                <h2 className="text-lg font-bold text-slate-900 dark:text-zinc-50">
                  {selectedDonation.foodName}
                </h2>
                <p className="text-xs text-slate-600 dark:text-zinc-400">
                  {selectedDonation.description}
                </p>
                <div className="pt-3 border-t border-slate-100 dark:border-zinc-800 space-y-2 text-xs text-slate-600 dark:text-zinc-300">
                  <p className="flex items-center gap-2">
                    <Clock className="w-3.5 h-3.5 text-orange-600 dark:text-orange-400" />
                    <span>
                      Expires in:{' '}
                      <strong className="font-mono">
                        {formatTimeRemaining(
                          selectedDonation.expiresAt,
                          t.common.expiredLabel
                        )}
                      </strong>
                    </span>
                  </p>
                  <p className="flex items-start gap-2">
                    <MapPin className="w-3.5 h-3.5 text-emerald-700 dark:text-emerald-400 mt-0.5 shrink-0" />
                    <span>
                      {selectedDonation.pickupAddress}, {selectedDonation.city}
                    </span>
                  </p>
                </div>
              </div>
            </>
          ) : (
            <div className="p-8 text-center text-sm text-slate-500">
              No donations selected.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
