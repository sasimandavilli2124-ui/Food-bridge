import React, { useEffect, useState } from 'react';
import { CheckCircle2, Circle, Clock, MapPin, XCircle } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { StatusBadge } from '../components/StatusBadge';
import { DonationStatus } from '../types';

export const TrackingPage: React.FC = () => {
  const { donations, selectedDonationId, setSelectedDonationId, markDonationCompleted } =
    useApp();

  const [activeId, setActiveId] = useState<string>(
    selectedDonationId || donations[0]?.id || ''
  );

  useEffect(() => {
    if (selectedDonationId) {
      setActiveId(selectedDonationId);
    }
  }, [selectedDonationId]);

  const activeDonation = donations.find((d) => d.id === activeId) || donations[0];

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
            Live Progress Timeline
          </p>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-zinc-50 mt-1">
            Donation Tracking
          </h1>
          <p className="text-sm text-slate-600 dark:text-zinc-400 mt-1">
            Follow every milestone from donation creation through NGO request, pickup scheduling, and final completion.
          </p>
        </div>

        <div className="w-full md:w-80">
          <label className="block text-xs font-semibold text-slate-600 dark:text-zinc-400 mb-1">
            Select Donation Record
          </label>
          <select
            value={activeDonation?.id || ''}
            onChange={(e) => {
              setActiveId(e.target.value);
              setSelectedDonationId(e.target.value);
            }}
            className="w-full rounded-lg border border-slate-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-3 py-2 text-sm text-slate-900 dark:text-zinc-100"
          >
            {donations.map((d) => (
              <option key={d.id} value={d.id}>
                {d.foodName} ({d.status})
              </option>
            ))}
          </select>
        </div>
      </div>

      {activeDonation && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Timeline Card */}
          <div className="lg:col-span-8 rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-6 border-b border-slate-100 dark:border-zinc-800">
              <div>
                <h2 className="text-xl font-bold text-slate-900 dark:text-zinc-50">
                  {activeDonation.foodName}
                </h2>
                <p className="text-xs text-slate-500 dark:text-zinc-400 mt-1">
                  {activeDonation.donorOrganization || activeDonation.donorName} ·{' '}
                  {activeDonation.quantity} {activeDonation.unit}
                </p>
              </div>
              <StatusBadge status={activeDonation.status} />
            </div>

            <ol className="mt-8 space-y-6">
              {activeDonation.tracking.map((step, idx) => {
                const isLast = idx === activeDonation.tracking.length - 1;
                return (
                  <li key={step.key} className="relative flex gap-4">
                    {!isLast && (
                      <span
                        aria-hidden="true"
                        className={`absolute left-[11px] top-7 h-[calc(100%-8px)] w-0.5 ${
                          step.status === 'done'
                            ? 'bg-emerald-600 dark:bg-emerald-500'
                            : 'bg-slate-200 dark:bg-zinc-800'
                        }`}
                      />
                    )}

                    <div className="relative z-10 mt-0.5 shrink-0">
                      {step.status === 'done' ? (
                        <CheckCircle2 className="w-6 h-6 text-emerald-600 dark:text-emerald-400 bg-white dark:bg-zinc-900" />
                      ) : step.status === 'current' ? (
                        <Clock className="w-6 h-6 text-orange-600 dark:text-orange-400 bg-white dark:bg-zinc-900" />
                      ) : step.status === 'rejected' ? (
                        <XCircle className="w-6 h-6 text-rose-600 dark:text-rose-400 bg-white dark:bg-zinc-900" />
                      ) : (
                        <Circle className="w-6 h-6 text-slate-300 dark:text-zinc-700 bg-white dark:bg-zinc-900" />
                      )}
                    </div>

                    <div className="flex-1 pb-2">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <p
                          className={`text-sm font-semibold ${
                            step.status === 'pending'
                              ? 'text-slate-400 dark:text-zinc-500'
                              : 'text-slate-900 dark:text-zinc-100'
                          }`}
                        >
                          {step.label}
                        </p>
                        {step.timestamp && (
                          <span className="font-mono text-xs tabular-nums text-slate-500 dark:text-zinc-400">
                            {new Date(step.timestamp).toLocaleString()}
                          </span>
                        )}
                      </div>
                      {step.actor && (
                        <p className="text-xs font-medium text-emerald-700 dark:text-emerald-400 mt-0.5">
                          {step.actor}
                        </p>
                      )}
                      {step.note && (
                        <p className="text-xs text-slate-600 dark:text-zinc-400 mt-1">
                          {step.note}
                        </p>
                      )}
                    </div>
                  </li>
                );
              })}
            </ol>

            {activeDonation.status !== DonationStatus.Completed &&
              activeDonation.status !== DonationStatus.Expired &&
              activeDonation.status !== DonationStatus.Rejected && (
                <div className="mt-8 pt-6 border-t border-slate-100 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-3">
                  <p className="text-xs text-slate-500 dark:text-zinc-400">
                    Demonstration control: advance pickup straight to completion.
                  </p>
                  <button
                    type="button"
                    onClick={() => markDonationCompleted(activeDonation.id)}
                    className="rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white px-4 py-2 text-xs font-semibold transition-colors"
                  >
                    Mark Donation Completed
                  </button>
                </div>
              )}
          </div>

          {/* Snapshot Sidebar */}
          <div className="lg:col-span-4 space-y-4">
            <div className="rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 overflow-hidden">
              <div className="aspect-[4/3] w-full bg-slate-100 dark:bg-zinc-800">
                <img
                  src={activeDonation.imageUrl}
                  alt={activeDonation.foodName}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="p-5 space-y-3 text-xs">
                <p className="font-semibold text-slate-900 dark:text-zinc-100 text-sm">
                  Pickup & Expiry Summary
                </p>
                <p className="text-slate-600 dark:text-zinc-400 flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-orange-600 shrink-0 mt-0.5" />
                  <span>
                    {activeDonation.pickupAddress}, {activeDonation.city}
                  </span>
                </p>
                <p className="text-slate-600 dark:text-zinc-400 font-mono">
                  Contact: {activeDonation.contactNumber}
                </p>
                <p className="text-slate-600 dark:text-zinc-400 font-mono">
                  Expires: {new Date(activeDonation.expiresAt).toLocaleString()}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
