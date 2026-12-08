import React from 'react';
import {
  AlertTriangle,
  Check,
  Clock,
  Plus,
  Trash2,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { DonationStatus, RequestStatus, UserRole } from '../types';
import { StatusBadge } from '../components/StatusBadge';
import { formatTimeRemaining } from '../components/FoodCard';

export const DonorDashboardPage: React.FC = () => {
  const {
    t,
    currentUser,
    users,
    donations,
    requests,
    userNotifications,
    respondToRequest,
    schedulePickup,
    updateDonation,
    deleteDonation,
    markDonationCompleted,
    navigate,
    loginDemoUser,
  } = useApp();

  const activeDonorId =
    currentUser?.role === UserRole.Donor ? currentUser.id : 'usr-donor-1';
  const activeDonor =
    users.find((u) => u.id === activeDonorId) ||
    users.find((u) => u.role === UserRole.Donor)!;

  const myDonations = donations.filter((d) => d.donorId === activeDonor.id);
  const myRequests = requests.filter((r) => r.donorId === activeDonor.id);

  const stats = [
    { label: t.dashboards.totalDonations, value: myDonations.length },
    {
      label: t.dashboards.availableDonations,
      value: myDonations.filter(
        (d) =>
          d.status === DonationStatus.Available ||
          d.status === DonationStatus.ExpiryWarning
      ).length,
    },
    {
      label: t.dashboards.pendingRequests,
      value: myRequests.filter((r) => r.status === RequestStatus.Pending).length,
    },
    {
      label: t.dashboards.acceptedRequests,
      value: myRequests.filter(
        (r) =>
          r.status === RequestStatus.Accepted ||
          r.status === RequestStatus.PickupScheduled
      ).length,
    },
    {
      label: t.dashboards.completedDonations,
      value: myDonations.filter((d) => d.status === DonationStatus.Completed).length,
    },
    {
      label: t.dashboards.expiringDonations,
      value: myDonations.filter(
        (d) =>
          d.status === DonationStatus.ExpiryWarning ||
          d.status === DonationStatus.Expired
      ).length,
    },
  ];

  const extendExpiry = (id: string, currentExp: string) => {
    const base = Math.max(Date.now(), new Date(currentExp).getTime());
    const nextIso = new Date(base + 4 * 3600 * 1000).toISOString();
    updateDonation(id, { expiresAt: nextIso });
  };

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
            {activeDonor.organization || activeDonor.fullName} · {activeDonor.city}
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-zinc-50 mt-0.5">
            {t.dashboards.donorTitle}
          </h1>
          {currentUser?.role !== UserRole.Donor && (
            <p className="text-xs text-orange-700 dark:text-orange-400 mt-1">
              Previewing Donor view ({activeDonor.fullName}).{' '}
              <button
                type="button"
                onClick={() => loginDemoUser('donor@foodbridge.demo')}
                className="underline font-semibold"
              >
                Switch session to Donor
              </button>
            </p>
          )}
        </div>

        <button
          type="button"
          onClick={() => navigate('donate')}
          className="inline-flex items-center gap-2 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white px-4 py-2.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>{t.nav.donateFood}</span>
        </button>
      </div>

      {/* Metrics Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
        {stats.map((s) => (
          <div
            key={s.label}
            className="rounded-xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4"
          >
            <p className="text-xs text-slate-500 dark:text-zinc-400">{s.label}</p>
            <p className="mt-1.5 text-2xl font-bold font-mono tabular-nums text-slate-900 dark:text-zinc-50">
              {s.value}
            </p>
          </div>
        ))}
      </div>

      {/* NGO Requests & Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <section className="lg:col-span-8 rounded-xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 space-y-4">
          <h2 className="text-lg font-bold text-slate-900 dark:text-zinc-50">
            Incoming NGO Requests
          </h2>

          {myRequests.length === 0 ? (
            <p className="py-8 text-center text-sm text-slate-500 dark:text-zinc-400">
              No requests received yet.
            </p>
          ) : (
            <div className="divide-y divide-slate-100 dark:divide-zinc-800">
              {myRequests.map((req) => (
                <div
                  key={req.id}
                  className="py-4 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <p className="text-sm font-semibold text-slate-900 dark:text-zinc-100">
                        {req.foodName}
                      </p>
                      <StatusBadge status={req.status} />
                    </div>
                    <p className="text-xs text-slate-600 dark:text-zinc-300">
                      <strong>{req.ngoOrganization}</strong> ({req.ngoPhone}) requested{' '}
                      <span className="font-mono font-semibold">
                        {req.requestedQuantity} {req.unit}
                      </span>{' '}
                      · Pickup: {req.preferredPickupTime}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-zinc-400">
                      "{req.reason}"
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    {req.status === RequestStatus.Pending && (
                      <>
                        <button
                          type="button"
                          onClick={() => respondToRequest(req.id, true)}
                          className="inline-flex items-center gap-1 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white px-3 py-1.5 text-xs font-semibold"
                        >
                          <Check className="w-3.5 h-3.5" />
                          <span>{t.dashboards.accept}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => respondToRequest(req.id, false)}
                          className="inline-flex items-center gap-1 rounded-lg border border-rose-200 dark:border-rose-900 text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/30 px-3 py-1.5 text-xs font-semibold"
                        >
                          <X className="w-3.5 h-3.5" />
                          <span>{t.dashboards.reject}</span>
                        </button>
                      </>
                    )}
                    {req.status === RequestStatus.Accepted && (
                      <button
                        type="button"
                        onClick={() =>
                          schedulePickup(req.id, req.preferredPickupTime)
                        }
                        className="rounded-lg bg-orange-600 hover:bg-orange-700 text-white px-3 py-1.5 text-xs font-semibold"
                      >
                        {t.dashboards.schedulePickup}
                      </button>
                    )}
                    {req.status === RequestStatus.PickupScheduled && (
                      <button
                        type="button"
                        onClick={() => markDonationCompleted(req.donationId)}
                        className="rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white px-3 py-1.5 text-xs font-semibold"
                      >
                        {t.dashboards.markCompleted}
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Recent Activity */}
        <aside className="lg:col-span-4 rounded-xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 space-y-4">
          <h2 className="text-lg font-bold text-slate-900 dark:text-zinc-50">
            Recent Activity
          </h2>
          <div className="space-y-3">
            {userNotifications.slice(0, 5).map((n) => (
              <div
                key={n.id}
                className="pb-3 border-b border-slate-100 dark:border-zinc-800 last:border-0 last:pb-0 text-xs"
              >
                <p className="font-semibold text-slate-800 dark:text-zinc-100">
                  {n.title}
                </p>
                <p className="text-slate-600 dark:text-zinc-400 mt-0.5">
                  {n.message}
                </p>
              </div>
            ))}
          </div>
        </aside>
      </div>

      {/* Donor Donations & Expiry Management */}
      <section className="rounded-xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200 dark:border-zinc-800 flex items-center justify-between">
          <h2 className="text-lg font-bold text-slate-900 dark:text-zinc-50">
            My Donations & Expiry Management
          </h2>
          <span className="text-xs text-slate-500 dark:text-zinc-400">
            {myDonations.length} listings
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-200 dark:border-zinc-800 bg-slate-50 dark:bg-zinc-950 text-xs font-semibold text-slate-600 dark:text-zinc-400">
              <tr>
                <th className="py-3 px-4">Food Item</th>
                <th className="py-3 px-4 text-right">Remaining</th>
                <th className="py-3 px-4">Expiry Window</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Manage</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-zinc-800">
              {myDonations.map((d) => {
                const isWarning = d.status === DonationStatus.ExpiryWarning;
                return (
                  <tr
                    key={d.id}
                    className={
                      isWarning ? 'bg-amber-50/40 dark:bg-amber-950/10' : ''
                    }
                  >
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={d.imageUrl}
                          alt={d.foodName}
                          referrerPolicy="no-referrer"
                          className="h-10 w-12 rounded-md object-cover shrink-0"
                        />
                        <div>
                          <p className="text-xs sm:text-sm font-semibold text-slate-900 dark:text-zinc-100">
                            {d.foodName}
                          </p>
                          <p className="text-xs text-slate-500">
                            {d.category} · {d.city}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-right font-mono tabular-nums text-xs font-semibold">
                      {d.remainingQuantity} / {d.quantity} {d.unit}
                    </td>
                    <td className="py-3 px-4 text-xs font-mono tabular-nums">
                      <span className="inline-flex items-center gap-1.5 text-slate-700 dark:text-zinc-300">
                        {isWarning && (
                          <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />
                        )}
                        <Clock className="w-3.5 h-3.5 text-slate-400" />
                        {formatTimeRemaining(d.expiresAt, t.common.expiredLabel)}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <StatusBadge status={d.status} />
                    </td>
                    <td className="py-3 px-4 text-right">
                      <div className="inline-flex items-center gap-2">
                        {d.status !== DonationStatus.Completed && (
                          <button
                            type="button"
                            onClick={() => extendExpiry(d.id, d.expiresAt)}
                            className="rounded border border-slate-200 dark:border-zinc-700 px-2.5 py-1 text-xs font-medium text-slate-700 dark:text-zinc-200 hover:bg-slate-100 dark:hover:bg-zinc-800"
                          >
                            +4h Expiry
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => navigate('tracking', { donationId: d.id })}
                          className="rounded border border-slate-200 dark:border-zinc-700 px-2.5 py-1 text-xs font-medium text-emerald-700 dark:text-emerald-400 hover:bg-slate-100 dark:hover:bg-zinc-800"
                        >
                          Track
                        </button>
                        <button
                          type="button"
                          onClick={() => deleteDonation(d.id)}
                          aria-label={t.common.remove}
                          className="rounded p-1.5 text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/30"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};
