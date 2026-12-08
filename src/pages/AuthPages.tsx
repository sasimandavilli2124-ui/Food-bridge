import React, { useState } from 'react';
import { Lock, MapPin, ShieldAlert, UserCheck } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { DEMO_CREDENTIALS } from '../data/demoData';
import { PageId, UserRole } from '../types';

export const LoginPage: React.FC = () => {
  const { t, login, loginDemoUser, navigate } = useApp();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const roleToDashboard: Record<UserRole, PageId> = {
    [UserRole.Donor]: 'donor-dashboard',
    [UserRole.NGO]: 'ngo-dashboard',
    [UserRole.Volunteer]: 'volunteer-dashboard',
    [UserRole.Admin]: 'admin-dashboard',
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!email.trim() || !password) {
      setError(t.messages.requiredField);
      return;
    }
    setLoading(true);
    const res = await login(email, password);
    setLoading(false);
    if (!res.ok) {
      setError(res.message);
      return;
    }
    if (res.user) {
      navigate(roleToDashboard[res.user.role]);
    }
  };

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Login Form */}
        <div className="lg:col-span-6 rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 sm:p-8">
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-slate-900 dark:text-zinc-50">
              {t.nav.login}
            </h1>
            <p className="text-sm text-slate-600 dark:text-zinc-400 mt-1">
              Sign in with your FoodBridge credentials or use a one-click demonstration account.
            </p>
          </div>

          {error && (
            <div className="mb-4 rounded-lg border border-rose-200 dark:border-rose-900 bg-rose-50 dark:bg-rose-950/40 px-4 py-3 text-xs font-medium text-rose-700 dark:text-rose-300">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-zinc-300 mb-1.5">
                {t.forms.email}
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="donor@foodbridge.demo"
                className="w-full rounded-lg border border-slate-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 px-3.5 py-2.5 text-sm text-slate-900 dark:text-zinc-100 focus:border-emerald-600 focus:outline-none"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-zinc-300 mb-1.5">
                {t.forms.password}
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-lg border border-slate-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 px-3.5 py-2.5 text-sm text-slate-900 dark:text-zinc-100 focus:border-emerald-600 focus:outline-none"
                required
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white py-2.5 px-4 text-sm font-semibold transition-colors disabled:opacity-60"
            >
              {loading ? 'Signing in...' : t.forms.loginBtn}
            </button>
          </form>

          <p className="mt-6 text-center text-xs text-slate-600 dark:text-zinc-400">
            New donor, NGO, or volunteer?{' '}
            <button
              type="button"
              onClick={() => navigate('register')}
              className="font-semibold text-emerald-700 dark:text-emerald-400 hover:underline"
            >
              {t.nav.register}
            </button>
          </p>
        </div>

        {/* Demo Accounts Panel */}
        <div className="lg:col-span-6 rounded-2xl border border-slate-200 dark:border-zinc-800 bg-slate-50 dark:bg-zinc-900/60 p-6 sm:p-8 space-y-5">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-orange-700 dark:text-orange-400">
              <UserCheck className="w-4 h-4" />
              <span>Presentation Demo Credentials</span>
            </div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-zinc-50 mt-1">
              Quick Role Switch for Live Demo
            </h2>
            <p className="text-xs text-slate-600 dark:text-zinc-400 mt-1">
              Select any seeded role below to sign in immediately or inspect credentials. Passwords are stored as cryptographic hashes.
            </p>
          </div>

          <div className="space-y-3">
            {DEMO_CREDENTIALS.map((cred) => (
              <div
                key={cred.email}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4"
              >
                <div className="space-y-0.5">
                  <p className="text-xs font-bold text-slate-900 dark:text-zinc-100">
                    {cred.label}
                  </p>
                  <p className="font-mono text-xs text-slate-600 dark:text-zinc-400">
                    {cred.email} · <span className="text-slate-500">{cred.password}</span>
                  </p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      setEmail(cred.email);
                      setPassword(cred.password);
                      setError('');
                    }}
                    className="rounded-lg border border-slate-200 dark:border-zinc-700 px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-zinc-200 hover:bg-slate-100 dark:hover:bg-zinc-800"
                  >
                    Fill
                  </button>
                  <button
                    type="button"
                    onClick={() => loginDemoUser(cred.email)}
                    className="rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white px-3 py-1.5 text-xs font-semibold"
                  >
                    Demo Login
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="rounded-xl border border-amber-200 dark:border-amber-900/60 bg-amber-50/70 dark:bg-amber-950/20 p-4 flex items-start gap-2.5 text-xs text-amber-900 dark:text-amber-300">
            <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" />
            <span>
              <strong>Admin Security:</strong> Public admin registration is disabled. Admin access is restricted to seeded demonstration credentials only.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export const RegisterPage: React.FC = () => {
  const { t, register, navigate } = useApp();
  const [fullName, setFullName] = useState('');
  const [organization, setOrganization] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [role, setRole] = useState<UserRole>(UserRole.Donor);
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [stateVal, setStateVal] = useState('Telangana');
  const [district, setDistrict] = useState('Hyderabad');
  const [city, setCity] = useState('Hyderabad');
  const [address, setAddress] = useState('');
  const [gpsCoords, setGpsCoords] = useState<{ lat: number; lng: number } | undefined>();
  const [gpsStatus, setGpsStatus] = useState('');
  const [error, setError] = useState('');

  const handleGps = () => {
    if (!navigator.geolocation) {
      setGpsStatus('Geolocation is not supported in this browser.');
      return;
    }
    setGpsStatus('Detecting GPS coordinates...');
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setGpsCoords({
          lat: Number(pos.coords.latitude.toFixed(5)),
          lng: Number(pos.coords.longitude.toFixed(5)),
        });
        setGpsStatus(
          `Captured: ${pos.coords.latitude.toFixed(4)}, ${pos.coords.longitude.toFixed(4)}`
        );
      },
      () => {
        setGpsStatus('Location permission declined. Manual address entry works normally.');
      }
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!fullName.trim() || !email.trim() || !phone.trim() || !address.trim() || !city.trim()) {
      setError(t.messages.requiredField);
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError(t.messages.invalidEmail);
      return;
    }
    if (!/^\d{10}$/.test(phone.replace(/\D/g, ''))) {
      setError(t.messages.invalidPhone);
      return;
    }
    if (password.length < 6) {
      setError(t.messages.passwordTooShort);
      return;
    }
    if (password !== confirmPassword) {
      setError(t.messages.passwordMismatch);
      return;
    }

    const res = await register({
      fullName,
      organization,
      email,
      phone: phone.replace(/\D/g, ''),
      password,
      role,
      state: stateVal,
      district,
      city,
      address,
      gpsCoords,
    });
    if (!res.ok) {
      setError(res.message);
      return;
    }
    const target: Record<UserRole, PageId> = {
      [UserRole.Donor]: 'donor-dashboard',
      [UserRole.NGO]: 'ngo-dashboard',
      [UserRole.Volunteer]: 'volunteer-dashboard',
      [UserRole.Admin]: 'admin-dashboard',
    };
    navigate(target[role]);
  };

  return (
    <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8 py-12">
      <div className="rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 sm:p-8">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-slate-900 dark:text-zinc-50">
            {t.nav.register}
          </h1>
          <p className="text-sm text-slate-600 dark:text-zinc-400 mt-1">
            Register as a Donor, NGO / Receiver, or Volunteer. Passwords are hashed locally before storage.
          </p>
        </div>

        {error && (
          <div className="mb-5 rounded-lg border border-rose-200 dark:border-rose-900 bg-rose-50 dark:bg-rose-950/40 px-4 py-3 text-xs font-medium text-rose-700 dark:text-rose-300">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-zinc-300 mb-1.5">
                {t.forms.fullName} *
              </label>
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full rounded-lg border border-slate-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 px-3.5 py-2 text-sm text-slate-900 dark:text-zinc-100 focus:border-emerald-600 focus:outline-none"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-zinc-300 mb-1.5">
                {t.forms.role} *
              </label>
              <select
                value={role}
                onChange={(e) => setRole(e.target.value as UserRole)}
                className="w-full rounded-lg border border-slate-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 px-3.5 py-2 text-sm text-slate-900 dark:text-zinc-100 focus:border-emerald-600 focus:outline-none"
              >
                <option value={UserRole.Donor}>Food Donor</option>
                <option value={UserRole.NGO}>NGO / Receiver</option>
                <option value={UserRole.Volunteer}>Volunteer (Optional Module)</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-zinc-300 mb-1.5">
                Organization / Kitchen Name
              </label>
              <input
                type="text"
                value={organization}
                onChange={(e) => setOrganization(e.target.value)}
                placeholder="Optional for individual volunteers"
                className="w-full rounded-lg border border-slate-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 px-3.5 py-2 text-sm text-slate-900 dark:text-zinc-100 focus:border-emerald-600 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-zinc-300 mb-1.5">
                {t.forms.phone} *
              </label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="10-digit mobile number"
                className="w-full rounded-lg border border-slate-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 px-3.5 py-2 text-sm text-slate-900 dark:text-zinc-100 focus:border-emerald-600 focus:outline-none"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-zinc-300 mb-1.5">
              {t.forms.email} *
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-lg border border-slate-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 px-3.5 py-2 text-sm text-slate-900 dark:text-zinc-100 focus:border-emerald-600 focus:outline-none"
              required
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-zinc-300 mb-1.5">
                {t.forms.password} *
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-lg border border-slate-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 px-3.5 py-2 text-sm text-slate-900 dark:text-zinc-100 focus:border-emerald-600 focus:outline-none"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-zinc-300 mb-1.5">
                {t.forms.confirmPassword} *
              </label>
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full rounded-lg border border-slate-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 px-3.5 py-2 text-sm text-slate-900 dark:text-zinc-100 focus:border-emerald-600 focus:outline-none"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-zinc-300 mb-1.5">
                {t.forms.state}
              </label>
              <input
                type="text"
                value={stateVal}
                onChange={(e) => setStateVal(e.target.value)}
                className="w-full rounded-lg border border-slate-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 px-3.5 py-2 text-sm text-slate-900 dark:text-zinc-100 focus:border-emerald-600 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-zinc-300 mb-1.5">
                {t.forms.district}
              </label>
              <input
                type="text"
                value={district}
                onChange={(e) => setDistrict(e.target.value)}
                className="w-full rounded-lg border border-slate-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 px-3.5 py-2 text-sm text-slate-900 dark:text-zinc-100 focus:border-emerald-600 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-zinc-300 mb-1.5">
                {t.forms.city} *
              </label>
              <input
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="w-full rounded-lg border border-slate-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 px-3.5 py-2 text-sm text-slate-900 dark:text-zinc-100 focus:border-emerald-600 focus:outline-none"
                required
              />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-xs font-semibold text-slate-700 dark:text-zinc-300">
                {t.forms.address} *
              </label>
              <button
                type="button"
                onClick={handleGps}
                className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 dark:text-emerald-400 hover:underline"
              >
                <MapPin className="w-3.5 h-3.5" />
                <span>{t.forms.useGps}</span>
              </button>
            </div>
            <textarea
              rows={2}
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="w-full rounded-lg border border-slate-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 px-3.5 py-2 text-sm text-slate-900 dark:text-zinc-100 focus:border-emerald-600 focus:outline-none"
              required
            />
            {gpsStatus && (
              <p className="mt-1 text-xs text-slate-500 dark:text-zinc-400 font-mono">
                {gpsStatus}
              </p>
            )}
          </div>

          <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-zinc-400 pt-1">
            <Lock className="w-3.5 h-3.5 text-emerald-700 dark:text-emerald-400" />
            <span>SHA-256 credential hashing enabled. Admin role cannot be publicly registered.</span>
          </div>

          <button
            type="submit"
            className="w-full rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white py-2.5 px-4 text-sm font-semibold transition-colors"
          >
            {t.forms.registerBtn}
          </button>
        </form>
      </div>
    </div>
  );
};
