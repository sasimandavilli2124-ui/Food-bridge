import React from 'react';
import { Info, MapPin, Truck } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { AssignmentStatus, UserRole } from '../types';
import { StatusBadge } from '../components/StatusBadge';

export const VolunteerDashboardPage: React.FC = () => {
  const {
    t,
    currentUser,
    users,
    assignments,
    updateAssignmentStatus,
    loginDemoUser,
  } = useApp();

  const volunteerUser =
    currentUser?.role === UserRole.Volunteer
      ? currentUser
      : users.find((u) => u.role === UserRole.Volunteer)!;

  const myAssignments = assignments.filter(
    (a) => a.volunteerId === volunteerUser.id
  );
  const pending = myAssignments.filter(
    (a) => a.status !== AssignmentStatus.Delivered
  );
  const completed = myAssignments.filter(
    (a) => a.status === AssignmentStatus.Delivered
  );

  const stats = [
    { label: t.dashboards.assignedActivities, value: myAssignments.length },
    { label: t.dashboards.pendingAssignments, value: pending.length },
    { label: t.dashboards.completedAssignments, value: completed.length },
  ];

  const nextStatusMap: Record<AssignmentStatus, AssignmentStatus | null> = {
    [AssignmentStatus.Assigned]: AssignmentStatus.EnRoute,
    [AssignmentStatus.EnRoute]: AssignmentStatus.PickedUp,
    [AssignmentStatus.PickedUp]: AssignmentStatus.Delivered,
    [AssignmentStatus.Delivered]: null,
  };

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
            {volunteerUser.fullName} · {volunteerUser.city}
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-zinc-50 mt-0.5">
            {t.dashboards.volunteerTitle}
          </h1>
          {currentUser?.role !== UserRole.Volunteer && (
            <p className="text-xs text-orange-700 dark:text-orange-400 mt-1">
              Previewing Volunteer view.{' '}
              <button
                type="button"
                onClick={() => loginDemoUser('volunteer@foodbridge.demo')}
                className="underline font-semibold"
              >
                Switch session to Volunteer
              </button>
            </p>
          )}
        </div>
      </div>

      {/* Optional Module Clarification */}
      <div className="rounded-xl border border-sky-200 dark:border-sky-900/60 bg-sky-50/70 dark:bg-sky-950/20 p-4 flex items-start gap-3 text-xs text-sky-900 dark:text-sky-200">
        <Info className="w-4 h-4 shrink-0 mt-0.5" />
        <span>
          <strong>Optional Demonstration Module:</strong> By default, food pickup is coordinated directly between Donors and NGOs. Volunteers assist only when an NGO requests transit support.
        </span>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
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

      {/* Active Assignments */}
      <section className="rounded-xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 space-y-5">
        <h2 className="text-lg font-bold text-slate-900 dark:text-zinc-50">
          Pickup & Delivery Assignments
        </h2>

        <div className="space-y-4">
          {myAssignments.map((a) => {
            const nextStatus = nextStatusMap[a.status];
            return (
              <div
                key={a.id}
                className="rounded-xl border border-slate-200 dark:border-zinc-800 p-5 flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-3">
                    <h3 className="text-base font-bold text-slate-900 dark:text-zinc-50">
                      {a.foodName}
                    </h3>
                    <span className="text-xs font-mono font-semibold text-slate-600 dark:text-zinc-300">
                      {a.quantityLabel}
                    </span>
                    <StatusBadge status={a.status} />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-600 dark:text-zinc-400">
                    <p className="flex items-start gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-emerald-700 dark:text-emerald-400 mt-0.5 shrink-0" />
                      <span>
                        <strong>Pickup:</strong> {a.donorName} — {a.pickupAddress}
                      </span>
                    </p>
                    <p className="flex items-start gap-1.5">
                      <Truck className="w-3.5 h-3.5 text-orange-600 dark:text-orange-400 mt-0.5 shrink-0" />
                      <span>
                        <strong>Deliver to:</strong> {a.ngoName} — {a.deliveryAddress}
                      </span>
                    </p>
                  </div>
                  <p className="text-xs text-slate-500 font-mono">
                    Scheduled: {a.scheduledTime}
                  </p>
                </div>

                <div className="shrink-0">
                  {nextStatus ? (
                    <button
                      type="button"
                      onClick={() => updateAssignmentStatus(a.id, nextStatus)}
                      className="rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap"
                    >
                      Mark as {nextStatus}
                    </button>
                  ) : (
                    <span className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                      Delivery Logged
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
