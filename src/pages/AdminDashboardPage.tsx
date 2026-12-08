import React, { useMemo } from 'react';
import { Download, Lock, RotateCcw, ShieldCheck } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { DEMO_MONTHLY_CHART } from '../data/demoData';
import { DonationStatus, FoodCategory, RequestStatus, UserRole } from '../types';
import { ChartPanel } from '../components/ChartPanel';
import { StatusBadge } from '../components/StatusBadge';

export const AdminDashboardPage: React.FC = () => {
  const {
    t,
    theme,
    currentUser,
    users,
    donations,
    requests,
    toggleUserActive,
    adminUpdateDonationStatus,
    assignVolunteerToRequest,
    resetDemoData,
    loginDemoUser,
  } = useApp();

  const isAdmin = currentUser?.role === UserRole.Admin;

  const stats = useMemo(() => {
    const donors = users.filter((u) => u.role === UserRole.Donor).length;
    const ngos = users.filter((u) => u.role === UserRole.NGO).length;
    const volunteers = users.filter((u) => u.role === UserRole.Volunteer).length;
    const completed = donations.filter(
      (d) => d.status === DonationStatus.Completed
    ).length;
    const pendingReqs = requests.filter(
      (r) => r.status === RequestStatus.Pending
    ).length;
    const expiring = donations.filter(
      (d) =>
        d.status === DonationStatus.ExpiryWarning ||
        d.status === DonationStatus.Expired
    ).length;
    return [
      { label: t.dashboards.totalUsers, value: users.length },
      { label: t.dashboards.totalDonors, value: donors },
      { label: t.dashboards.totalNgos, value: ngos },
      { label: t.dashboards.totalVolunteers, value: volunteers },
      { label: t.dashboards.totalDonations, value: donations.length },
      { label: t.dashboards.completedDonations, value: completed },
      { label: t.dashboards.pendingRequests, value: pendingReqs },
      { label: t.dashboards.expiringDonations, value: expiring },
    ];
  }, [users, donations, requests, t.dashboards]);

  const categoryCounts = useMemo(() => {
    const cats = [
      FoodCategory.Vegetarian,
      FoodCategory.NonVegetarian,
      FoodCategory.Snacks,
      FoodCategory.Fruits,
    ];
    return cats.map((c) => donations.filter((d) => d.category === c).length);
  }, [donations]);

  const statusChartData = useMemo(() => {
    const statuses = [
      DonationStatus.Available,
      DonationStatus.Requested,
      DonationStatus.PickupScheduled,
      DonationStatus.Completed,
      DonationStatus.ExpiryWarning,
      DonationStatus.Expired,
    ];
    return {
      labels: statuses,
      counts: statuses.map((s) => donations.filter((d) => d.status === s).length),
    };
  }, [donations]);

  const downloadCsvReport = () => {
    const header = [
      'DonationID',
      'FoodName',
      'Category',
      'Quantity',
      'Unit',
      'Donor',
      'City',
      'Status',
      'ExpiresAt',
    ].join(',');
    const rows = donations.map((d) =>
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
    const blob = new Blob([[header, ...rows].join('\n')], {
      type: 'text/csv;charset=utf-8;',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'foodbridge-admin-report.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  if (!isAdmin) {
    return (
      <div className="mx-auto max-w-lg px-4 py-20">
        <div className="rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-8 text-center space-y-4">
          <Lock className="w-10 h-10 text-orange-600 mx-auto" />
          <h1 className="text-xl font-bold text-slate-900 dark:text-zinc-50">
            Secure Admin Access Required
          </h1>
          <p className="text-sm text-slate-600 dark:text-zinc-400">
            Admin accounts cannot be publicly registered. Sign in with the seeded administrator demonstration account to view analytics and manage users.
          </p>
          <button
            type="button"
            onClick={() => loginDemoUser('admin@foodbridge.demo')}
            className="rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white px-5 py-2.5 text-xs font-semibold"
          >
            Sign In as Demo Admin
          </button>
        </div>
      </div>
    );
  }

  const volunteers = users.filter((u) => u.role === UserRole.Volunteer);

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 inline-flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Platform Administration · {currentUser?.fullName}</span>
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-zinc-50 mt-0.5">
            {t.dashboards.adminTitle}
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={downloadCsvReport}
            className="inline-flex items-center gap-2 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white px-4 py-2 text-xs font-semibold"
          >
            <Download className="w-3.5 h-3.5" />
            <span>{t.dashboards.downloadCsv}</span>
          </button>
          <button
            type="button"
            onClick={resetDemoData}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-4 py-2 text-xs font-semibold text-slate-700 dark:text-zinc-200 hover:bg-slate-50 dark:hover:bg-zinc-800"
          >
            <RotateCcw className="w-3.5 h-3.5 text-orange-600" />
            <span>{t.dashboards.resetDemo}</span>
          </button>
        </div>
      </div>

      {/* 8 KPI Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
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

      {/* Chart.js Interactive Analytics */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <ChartPanel
          title="Donations by Food Category"
          subtitle="Live distribution across active & historical records"
          type="doughnut"
          labels={['Vegetarian', 'Non-Vegetarian', 'Snacks', 'Fruits']}
          datasets={[
            {
              label: 'Donations',
              data: categoryCounts,
              backgroundColor: ['#15803d', '#ea580c', '#d97706', '#0284c7'],
              borderWidth: 0,
            },
          ]}
          darkMode={theme === 'dark'}
        />

        <ChartPanel
          title="Monthly Donations Trend (Demo Data)"
          subtitle="Sample 6-month donation volume growth"
          type="bar"
          labels={DEMO_MONTHLY_CHART.map((m) => m.month)}
          datasets={[
            {
              label: 'Completed Donations',
              data: DEMO_MONTHLY_CHART.map((m) => m.donations),
              backgroundColor: '#16a34a',
              borderWidth: 0,
            },
          ]}
          darkMode={theme === 'dark'}
        />

        <ChartPanel
          title="Donation Status Breakdown"
          subtitle="Current workflow state counts"
          type="bar"
          labels={statusChartData.labels}
          datasets={[
            {
              label: 'Count',
              data: statusChartData.counts,
              backgroundColor: [
                '#16a34a',
                '#0284c7',
                '#ea580c',
                '#15803d',
                '#d97706',
                '#dc2626',
              ],
              borderWidth: 0,
            },
          ]}
          darkMode={theme === 'dark'}
        />
      </div>

      {/* Expiring / Active Donations Monitor */}
      <section className="rounded-xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200 dark:border-zinc-800">
          <h2 className="text-lg font-bold text-slate-900 dark:text-zinc-50">
            Donation & Expiry Status Monitor
          </h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-200 dark:border-zinc-800 bg-slate-50 dark:bg-zinc-950 text-xs font-semibold text-slate-600 dark:text-zinc-400">
              <tr>
                <th className="py-3 px-4">Food Item</th>
                <th className="py-3 px-4">Donor</th>
                <th className="py-3 px-4">City</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Update Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-zinc-800">
              {donations.map((d) => (
                <tr key={d.id}>
                  <td className="py-3 px-4 text-xs font-semibold text-slate-900 dark:text-zinc-100">
                    {d.foodName}
                  </td>
                  <td className="py-3 px-4 text-xs text-slate-600 dark:text-zinc-400">
                    {d.donorOrganization || d.donorName}
                  </td>
                  <td className="py-3 px-4 text-xs text-slate-600 dark:text-zinc-400">
                    {d.city}
                  </td>
                  <td className="py-3 px-4">
                    <StatusBadge status={d.status} />
                  </td>
                  <td className="py-3 px-4 text-right">
                    <select
                      aria-label={`Change status for ${d.foodName}`}
                      value={d.status}
                      onChange={(e) =>
                        adminUpdateDonationStatus(
                          d.id,
                          e.target.value as DonationStatus
                        )
                      }
                      className="rounded border border-slate-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 px-2 py-1 text-xs"
                    >
                      {Object.values(DonationStatus).map((st) => (
                        <option key={st} value={st}>
                          {st}
                        </option>
                      ))}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Requests & Optional Volunteer Assignment + Users */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <section className="rounded-xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 space-y-4">
          <h2 className="text-lg font-bold text-slate-900 dark:text-zinc-50">
            Requests & Volunteer Dispatch
          </h2>
          <div className="divide-y divide-slate-100 dark:divide-zinc-800">
            {requests.map((r) => (
              <div key={r.id} className="py-3 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold text-slate-900 dark:text-zinc-100">
                    {r.foodName} ({r.requestedQuantity} {r.unit})
                  </p>
                  <p className="text-xs text-slate-500">
                    {r.ngoOrganization} · <StatusBadge status={r.status} />
                  </p>
                </div>
                {volunteers[0] && r.status !== RequestStatus.Completed && (
                  <button
                    type="button"
                    onClick={() => assignVolunteerToRequest(r.id, volunteers[0].id)}
                    className="rounded-md border border-slate-200 dark:border-zinc-700 px-2.5 py-1 text-xs font-semibold text-emerald-700 dark:text-emerald-400 hover:bg-slate-50 dark:hover:bg-zinc-800"
                  >
                    Assign {volunteers[0].fullName}
                  </button>
                )}
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 space-y-4">
          <h2 className="text-lg font-bold text-slate-900 dark:text-zinc-50">
            Registered Users ({users.length})
          </h2>
          <div className="divide-y divide-slate-100 dark:divide-zinc-800">
            {users.map((u) => (
              <div key={u.id} className="py-3 flex items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold text-slate-900 dark:text-zinc-100">
                    {u.fullName}{' '}
                    <span className="text-slate-500 font-normal capitalize">
                      ({u.role})
                    </span>
                  </p>
                  <p className="text-xs text-slate-500 font-mono">
                    {u.email} · {u.city}
                  </p>
                </div>
                {u.role !== UserRole.Admin && (
                  <button
                    type="button"
                    onClick={() => toggleUserActive(u.id)}
                    className={`rounded-md px-2.5 py-1 text-xs font-semibold border ${
                      u.active
                        ? 'border-emerald-200 text-emerald-700 dark:border-emerald-900 dark:text-emerald-400'
                        : 'border-rose-200 text-rose-600 dark:border-rose-900 dark:text-rose-400'
                    }`}
                  >
                    {u.active ? 'Active' : 'Suspended'}
                  </button>
                )}
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
