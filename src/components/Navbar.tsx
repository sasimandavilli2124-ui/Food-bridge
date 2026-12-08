import React, { useEffect, useRef, useState } from 'react';
import {
  Bell,
  Check,
  Globe,
  LogOut,
  Menu,
  Moon,
  Sun,
  UserCircle2,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { LANGUAGE_LABELS } from '../data/translations';
import { LanguageCode, PageId, UserRole } from '../types';

export const Navbar: React.FC = () => {
  const {
    language,
    setLanguage,
    t,
    theme,
    toggleTheme,
    currentPage,
    navigate,
    currentUser,
    logout,
    userNotifications,
    unreadCount,
    markNotificationRead,
    markAllNotificationsRead,
  } = useApp();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);

  const notifRef = useRef<HTMLDivElement | null>(null);
  const accountRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onOutsideClick = (e: MouseEvent) => {
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) {
        setNotifOpen(false);
      }
      if (accountRef.current && !accountRef.current.contains(e.target as Node)) {
        setAccountOpen(false);
      }
    };
    document.addEventListener('mousedown', onOutsideClick);
    return () => document.removeEventListener('mousedown', onOutsideClick);
  }, []);

  const getDashboardPage = (role: UserRole): PageId => {
    switch (role) {
      case UserRole.Donor:
        return 'donor-dashboard';
      case UserRole.NGO:
        return 'ngo-dashboard';
      case UserRole.Volunteer:
        return 'volunteer-dashboard';
      case UserRole.Admin:
        return 'admin-dashboard';
    }
  };

  const primaryNavItems: { id: PageId; label: string }[] = [
    { id: 'home', label: t.nav.home },
    { id: 'available-food', label: t.nav.availableFood },
    { id: 'donate', label: t.nav.donateFood },
    { id: 'tracking', label: t.nav.tracking },
    { id: 'about', label: t.nav.about },
  ];

  const allDrawerLinks: { id: PageId; label: string }[] = [
    { id: 'home', label: t.nav.home },
    { id: 'available-food', label: t.nav.availableFood },
    { id: 'donate', label: t.nav.donateFood },
    { id: 'request-food', label: t.nav.requestFood },
    { id: 'tracking', label: t.nav.tracking },
    { id: 'history', label: t.nav.history },
    { id: 'about', label: t.nav.about },
    { id: 'contact', label: t.nav.contact },
  ];

  const handleNav = (page: PageId) => {
    navigate(page);
    setMobileOpen(false);
    setNotifOpen(false);
    setAccountOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 h-16 bg-white/95 dark:bg-zinc-950/95 backdrop-blur border-b border-slate-200 dark:border-zinc-800">
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Clean single-line brand wordmark */}
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="inline-flex items-center gap-2.5 text-lg font-bold tracking-tight text-slate-900 dark:text-zinc-50 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-emerald-600 rounded"
        >
          <svg
            width="28"
            height="28"
            viewBox="0 0 32 32"
            fill="none"
            aria-hidden="true"
            className="shrink-0"
          >
            <rect width="32" height="32" rx="8" fill="#15803D" />
            <path
              d="M7 21C9.5 14.5 13 11.5 16 11.5C19 11.5 22.5 14.5 25 21"
              stroke="#FFFFFF"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <path
              d="M16 11.5C16 8.5 18.5 7 21 7.5C20.5 10 18.5 11.5 16 11.5Z"
              fill="#FB923C"
            />
            <path
              d="M6 21.5H26"
              stroke="#FED7AA"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
          <span>{t.brandName}</span>
        </button>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-6 text-sm font-medium"
        >
          {primaryNavItems.map((item) => {
            const active = currentPage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'border-emerald-700 text-emerald-800 dark:border-emerald-400 dark:text-emerald-300 font-semibold'
                    : 'border-transparent text-slate-600 hover:text-slate-900 dark:text-zinc-400 dark:hover:text-zinc-100'
                }`}
              >
                {item.label}
              </button>
            );
          })}
          {currentUser && (
            <button
              type="button"
              onClick={() => handleNav(getDashboardPage(currentUser.role))}
              className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 ${
                currentPage.endsWith('dashboard')
                  ? 'border-emerald-700 text-emerald-800 dark:border-emerald-400 dark:text-emerald-300 font-semibold'
                  : 'border-transparent text-slate-600 hover:text-slate-900 dark:text-zinc-400 dark:hover:text-zinc-100'
              }`}
            >
              {t.nav.dashboard}
            </button>
          )}
        </nav>

        {/* Zone 3: Language, Theme, Notifications & Primary Action */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          {/* Language Selector */}
          <label className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-zinc-800 px-2 py-1.5 text-xs text-slate-700 dark:text-zinc-200 bg-white dark:bg-zinc-900">
            <Globe className="w-3.5 h-3.5 text-emerald-700 dark:text-emerald-400 shrink-0" />
            <span className="sr-only">{t.common.language}</span>
            <select
              aria-label={t.common.language}
              value={language}
              onChange={(e) => setLanguage(e.target.value as LanguageCode)}
              className="bg-transparent text-xs font-medium focus:outline-none cursor-pointer"
            >
              {(Object.keys(LANGUAGE_LABELS) as LanguageCode[]).map((code) => (
                <option
                  key={code}
                  value={code}
                  className="bg-white text-slate-900 dark:bg-zinc-900 dark:text-zinc-100"
                >
                  {LANGUAGE_LABELS[code]}
                </option>
              ))}
            </select>
          </label>

          {/* Theme Toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? t.common.lightMode : t.common.darkMode}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 dark:border-zinc-800 text-slate-700 dark:text-zinc-200 hover:bg-slate-100 dark:hover:bg-zinc-800 transition-colors shrink-0"
          >
            {theme === 'dark' ? (
              <Sun className="w-4 h-4 text-orange-400" />
            ) : (
              <Moon className="w-4 h-4 text-slate-700" />
            )}
          </button>

          {/* In-App Notifications */}
          {currentUser && (
            <div className="relative" ref={notifRef}>
              <button
                type="button"
                onClick={() => {
                  setNotifOpen((o) => !o);
                  setAccountOpen(false);
                }}
                aria-label={t.notifications.title}
                className="relative inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 dark:border-zinc-800 text-slate-700 dark:text-zinc-200 hover:bg-slate-100 dark:hover:bg-zinc-800 transition-colors shrink-0"
              >
                <Bell className="w-4 h-4" />
                {unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-orange-600 px-1 text-[10px] font-bold text-white tabular-nums">
                    {unreadCount}
                  </span>
                )}
              </button>

              {notifOpen && (
                <div className="absolute right-0 mt-2 w-80 sm:w-96 rounded-xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-lg overflow-hidden z-50">
                  <div className="flex items-center justify-between px-4 py-3 border-b border-slate-100 dark:border-zinc-800">
                    <span className="text-sm font-semibold text-slate-900 dark:text-zinc-50">
                      {t.notifications.title} ({unreadCount})
                    </span>
                    {unreadCount > 0 && (
                      <button
                        type="button"
                        onClick={markAllNotificationsRead}
                        className="inline-flex items-center gap-1 text-xs font-medium text-emerald-700 dark:text-emerald-400 hover:underline"
                      >
                        <Check className="w-3.5 h-3.5" />
                        <span>{t.notifications.markAllRead}</span>
                      </button>
                    )}
                  </div>
                  <div className="max-h-80 overflow-y-auto divide-y divide-slate-100 dark:divide-zinc-800">
                    {userNotifications.length === 0 ? (
                      <p className="p-6 text-center text-sm text-slate-500 dark:text-zinc-400">
                        {t.notifications.empty}
                      </p>
                    ) : (
                      userNotifications.slice(0, 10).map((n) => (
                        <button
                          key={n.id}
                          type="button"
                          onClick={() => {
                            markNotificationRead(n.id);
                            if (n.relatedPage) handleNav(n.relatedPage);
                          }}
                          className={`w-full text-left px-4 py-3 transition-colors hover:bg-slate-50 dark:hover:bg-zinc-800/70 ${
                            !n.read ? 'bg-emerald-50/50 dark:bg-emerald-950/20' : ''
                          }`}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <p className="text-xs font-semibold text-slate-900 dark:text-zinc-100">
                              {n.title}
                            </p>
                            {!n.read && (
                              <span className="text-[11px] font-medium text-orange-600 dark:text-orange-400 shrink-0">
                                New
                              </span>
                            )}
                          </div>
                          <p className="mt-1 text-xs text-slate-600 dark:text-zinc-400 leading-relaxed">
                            {n.message}
                          </p>
                        </button>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Primary Action: Login or Account */}
          {!currentUser ? (
            <button
              type="button"
              onClick={() => handleNav('login')}
              className="hidden sm:inline-flex items-center px-4 py-2 text-xs font-semibold rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white dark:bg-emerald-600 dark:hover:bg-emerald-500 transition-colors whitespace-nowrap shrink-0"
            >
              {t.nav.login}
            </button>
          ) : (
            <div className="relative hidden sm:block" ref={accountRef}>
              <button
                type="button"
                onClick={() => {
                  setAccountOpen((o) => !o);
                  setNotifOpen(false);
                }}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-200 dark:border-zinc-800 bg-slate-50 dark:bg-zinc-900 px-3 py-1.5 text-xs font-semibold text-slate-800 dark:text-zinc-100 hover:bg-slate-100 dark:hover:bg-zinc-800 transition-colors whitespace-nowrap shrink-0 max-w-[170px]"
              >
                <UserCircle2 className="w-4 h-4 text-emerald-700 dark:text-emerald-400 shrink-0" />
                <span className="truncate">{currentUser.fullName}</span>
              </button>

              {accountOpen && (
                <div className="absolute right-0 mt-2 w-60 rounded-xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-lg py-2 z-50">
                  <div className="px-4 py-2 border-b border-slate-100 dark:border-zinc-800">
                    <p className="text-xs font-semibold text-slate-900 dark:text-zinc-50 truncate">
                      {currentUser.fullName}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-zinc-400 capitalize">
                      {currentUser.role} · {currentUser.city}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleNav(getDashboardPage(currentUser.role))}
                    className="w-full text-left px-4 py-2 text-xs font-medium text-slate-700 dark:text-zinc-200 hover:bg-slate-50 dark:hover:bg-zinc-800"
                  >
                    {t.nav.dashboard}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleNav('history')}
                    className="w-full text-left px-4 py-2 text-xs font-medium text-slate-700 dark:text-zinc-200 hover:bg-slate-50 dark:hover:bg-zinc-800"
                  >
                    {t.nav.history}
                  </button>
                  <button
                    type="button"
                    onClick={logout}
                    className="w-full flex items-center gap-2 px-4 py-2 text-xs font-medium text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/30 border-t border-slate-100 dark:border-zinc-800 mt-1"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>{t.nav.logout}</span>
                  </button>
                </div>
              )}
            </div>
          )}

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((m) => !m)}
            aria-label="Toggle Menu"
            className="inline-flex lg:hidden h-9 w-9 items-center justify-center rounded-lg border border-slate-200 dark:border-zinc-800 text-slate-700 dark:text-zinc-200"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-b border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-4 py-4 space-y-2 shadow-lg">
          <div className="grid grid-cols-2 gap-2">
            {allDrawerLinks.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`text-left px-3 py-2.5 rounded-lg text-sm font-medium ${
                  currentPage === item.id
                    ? 'bg-emerald-50 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
                    : 'text-slate-700 dark:text-zinc-200 hover:bg-slate-100 dark:hover:bg-zinc-900'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
          <div className="pt-3 border-t border-slate-100 dark:border-zinc-800 flex items-center gap-2">
            {currentUser ? (
              <>
                <button
                  type="button"
                  onClick={() => handleNav(getDashboardPage(currentUser.role))}
                  className="flex-1 py-2.5 px-3 rounded-lg bg-emerald-700 text-white text-xs font-semibold"
                >
                  {t.nav.dashboard}
                </button>
                <button
                  type="button"
                  onClick={logout}
                  className="py-2.5 px-4 rounded-lg border border-rose-200 dark:border-rose-900 text-rose-600 dark:text-rose-400 text-xs font-semibold"
                >
                  {t.nav.logout}
                </button>
              </>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => handleNav('login')}
                  className="flex-1 py-2.5 px-3 rounded-lg bg-emerald-700 text-white text-xs font-semibold"
                >
                  {t.nav.login}
                </button>
                <button
                  type="button"
                  onClick={() => handleNav('register')}
                  className="flex-1 py-2.5 px-3 rounded-lg border border-slate-200 dark:border-zinc-700 text-slate-800 dark:text-zinc-100 text-xs font-semibold"
                >
                  {t.nav.register}
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
