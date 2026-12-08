import React, { useState } from 'react';
import { CalendarClock, CheckCircle2, Search, Star } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { DonationStatus, RequestStatus, UserRole } from '../types';
import { StatusBadge } from '../components/StatusBadge';

export const NgoDashboardPage: React.FC = () => {
  const {
    t,
    currentUser,
    users,
    donations,
    requests,
    reviews,
    schedulePickup,
    markDonationCompleted,
    submitReview,
    navigate,
    loginDemoUser,
  } = useApp();

  const activeNgoId =
    currentUser?.role === UserRole.NGO ? currentUser.id : 'usr-ngo-1';
  const activeNgo =
    users.find((u) => u.id === activeNgoId) ||
    users.find((u) => u.role === UserRole.NGO)!;

  const myRequests = requests.filter((r) => r.ngoId === activeNgo.id);
  const availableCount = donations.filter(
    (d) =>
      (d.status === DonationStatus.Available ||
        d.status === DonationStatus.ExpiryWarning) &&
      new Date(d.expiresAt).getTime() > Date.now()
  ).length;

  const completedDonations = donations.filter(
    (d) =>
      d.status === DonationStatus.Completed &&
      myRequests.some((r) => r.donationId === d.id)
  );

  const [reviewDonationId, setReviewDonationId] = useState<string>(
    completedDonations[0]?.id || 'don-106'
  );
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [reviewError, setReviewError] = useState('');

  const stats = [
    { label: t.dashboards.availableFood, value: availableCount },
    { label: t.dashboards.requestedDonations, value: myRequests.length },
    {
      label: t.dashboards.acceptedRequests,
      value: myRequests.filter(
        (r) =>
          r.status === RequestStatus.Accepted ||
          r.status === RequestStatus.PickupScheduled
      ).length,
    },
    {
      label: t.dashboards.receivedDonations,
      value: myRequests.filter((r) => r.status === RequestStatus.Completed).length,
    },
  ];

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setReviewError('');
    if (!comment.trim()) {
      setReviewError(t.messages.requiredField);
      return;
    }
    const res = submitReview({
      donationId: reviewDonationId,
      rating,
      comment,
    });
    if (res.ok) {
      setComment('');
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
            {activeNgo.organization || activeNgo.fullName} · {activeNgo.city}
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-zinc-50 mt-0.5">
            {t.dashboards.ngoTitle}
          </h1>
          {currentUser?.role !== UserRole.NGO && (
            <p className="text-xs text-orange-700 dark:text-orange-400 mt-1">
              Previewing NGO view ({activeNgo.organization}).{' '}
              <button
                type="button"
                onClick={() => loginDemoUser('ngo@foodbridge.demo')}
                className="underline font-semibold"
              >
                Switch session to NGO
              </button>
            </p>
          )}
        </div>

        <button
          type="button"
          onClick={() => navigate('available-food')}
          className="inline-flex items-center gap-2 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white px-4 py-2.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
        >
          <Search className="w-4 h-4" />
          <span>{t.hero.browseCta}</span>
        </button>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s) => (
          <div
            key={s.label}
            className="rounded-xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5"
          >
            <p className="text-xs text-slate-500 dark:text-zinc-400">{s.label}</p>
            <p className="mt-1.5 text-2xl font-bold font-mono tabular-nums text-slate-900 dark:text-zinc-50">
              {s.value}
            </p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* My Requests & Pickup Coordination */}
        <section className="lg:col-span-7 rounded-xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 space-y-4">
          <h2 className="text-lg font-bold text-slate-900 dark:text-zinc-50">
            My Food Requests & Pickup Coordination
          </h2>

          {myRequests.length === 0 ? (
            <p className="py-8 text-center text-sm text-slate-500">
              No requests submitted yet.
            </p>
          ) : (
            <div className="divide-y divide-slate-100 dark:divide-zinc-800">
              {myRequests.map((req) => {
                const don = donations.find((d) => d.id === req.donationId);
                return (
                  <div key={req.id} className="py-4 first:pt-0 last:pb-0 space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="text-sm font-semibold text-slate-900 dark:text-zinc-100">
                        {req.foodName}
                      </p>
                      <StatusBadge status={req.status} />
                    </div>
                    <p className="text-xs text-slate-600 dark:text-zinc-400">
                      Quantity: <span className="font-mono font-semibold">{req.requestedQuantity} {req.unit}</span> · Donor: {don?.donorOrganization || don?.donorName} ({don?.contactNumber})
                    </p>
                    <p className="text-xs text-slate-500 dark:text-zinc-400">
                      Pickup Address: {don?.pickupAddress}, {don?.city} · Window: {req.preferredPickupTime}
                    </p>

                    <div className="flex flex-wrap items-center gap-2 pt-1">
                      {req.status === RequestStatus.Accepted && (
                        <button
                          type="button"
                          onClick={() =>
                            schedulePickup(req.id, req.preferredPickupTime)
                          }
                          className="inline-flex items-center gap-1.5 rounded-lg bg-orange-600 hover:bg-orange-700 text-white px-3 py-1.5 text-xs font-semibold"
                        >
                          <CalendarClock className="w-3.5 h-3.5" />
                          <span>Confirm Direct Pickup</span>
                        </button>
                      )}
                      {req.status === RequestStatus.PickupScheduled && (
                        <button
                          type="button"
                          onClick={() => markDonationCompleted(req.donationId)}
                          className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white px-3 py-1.5 text-xs font-semibold"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>Confirm Received</span>
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() =>
                          navigate('tracking', { donationId: req.donationId })
                        }
                        className="rounded-lg border border-slate-200 dark:border-zinc-700 px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-zinc-200"
                      >
                        Track Progress
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        {/* Submit Rating & Review */}
        <section className="lg:col-span-5 rounded-xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 space-y-5">
          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-zinc-50">
              Submit Rating & Review
            </h2>
            <p className="text-xs text-slate-500 dark:text-zinc-400 mt-0.5">
              Share food quality and handoff feedback for completed donations.
            </p>
          </div>

          <form onSubmit={handleReviewSubmit} className="space-y-4">
            {reviewError && (
              <p className="text-xs font-medium text-rose-600 dark:text-rose-400">
                {reviewError}
              </p>
            )}
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-zinc-300 mb-1.5">
                Completed Donation
              </label>
              <select
                value={reviewDonationId}
                onChange={(e) => setReviewDonationId(e.target.value)}
                className="w-full rounded-lg border border-slate-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 px-3 py-2 text-xs text-slate-900 dark:text-zinc-100"
              >
                {donations
                  .filter((d) => d.status === DonationStatus.Completed)
                  .map((d) => (
                    <option key={d.id} value={d.id}>
                      {d.foodName} ({d.donorOrganization || d.donorName})
                    </option>
                  ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-zinc-300 mb-1.5">
                Rating
              </label>
              <div className="flex items-center gap-1.5">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setRating(star)}
                    className={`p-1.5 rounded-md border ${
                      rating >= star
                        ? 'border-orange-300 bg-orange-50 text-orange-600 dark:border-orange-800 dark:bg-orange-950/40 dark:text-orange-400'
                        : 'border-slate-200 dark:border-zinc-700 text-slate-400'
                    }`}
                  >
                    <Star className="w-4 h-4 fill-current" />
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-zinc-300 mb-1.5">
                Feedback Comment
              </label>
              <textarea
                rows={3}
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Describe food packaging, freshness, and coordination..."
                className="w-full rounded-lg border border-slate-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 px-3 py-2 text-xs text-slate-900 dark:text-zinc-100"
              />
            </div>

            <button
              type="submit"
              className="w-full rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white py-2.5 text-xs font-semibold transition-colors"
            >
              Submit Review
            </button>
          </form>

          <div className="pt-4 border-t border-slate-100 dark:border-zinc-800 space-y-2.5">
            <p className="text-xs font-semibold text-slate-700 dark:text-zinc-300">
              Recent Reviews ({reviews.length})
            </p>
            {reviews.slice(0, 2).map((r) => (
              <div key={r.id} className="text-xs text-slate-600 dark:text-zinc-400">
                <span className="font-semibold text-slate-800 dark:text-zinc-200">
                  {r.foodName}
                </span>{' '}
                — {r.rating}/5: "{r.comment}"
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
