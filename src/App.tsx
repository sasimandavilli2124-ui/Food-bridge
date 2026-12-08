import React, { useState } from 'react';
import { X } from 'lucide-react';
import { AppProvider, useApp } from './context/AppContext';
import { Donation } from './types';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { DonationDetailModal } from './components/DonationDetailModal';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { LoginPage, RegisterPage } from './pages/AuthPages';
import { DonorDashboardPage } from './pages/DonorDashboardPage';
import { NgoDashboardPage } from './pages/NgoDashboardPage';
import { VolunteerDashboardPage } from './pages/VolunteerDashboardPage';
import { AdminDashboardPage } from './pages/AdminDashboardPage';
import { DonateFoodPage } from './pages/DonateFoodPage';
import { AvailableFoodPage } from './pages/AvailableFoodPage';
import { RequestFoodPage } from './pages/RequestFoodPage';
import { TrackingPage } from './pages/TrackingPage';
import { HistoryPage } from './pages/HistoryPage';
import { ContactPage } from './pages/ContactPage';

const FoodBridgeShell: React.FC = () => {
  const { currentPage, navigate, toast, clearToast } = useApp();
  const [modalDonation, setModalDonation] = useState<Donation | null>(null);

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage onSelectDonation={setModalDonation} />;
      case 'about':
        return <AboutPage />;
      case 'login':
        return <LoginPage />;
      case 'register':
        return <RegisterPage />;
      case 'donor-dashboard':
        return <DonorDashboardPage />;
      case 'ngo-dashboard':
        return <NgoDashboardPage />;
      case 'volunteer-dashboard':
        return <VolunteerDashboardPage />;
      case 'admin-dashboard':
        return <AdminDashboardPage />;
      case 'donate':
        return <DonateFoodPage />;
      case 'available-food':
        return <AvailableFoodPage onSelectDonation={setModalDonation} />;
      case 'request-food':
        return <RequestFoodPage />;
      case 'tracking':
        return <TrackingPage />;
      case 'history':
        return <HistoryPage />;
      case 'contact':
        return <ContactPage />;
      default:
        return <HomePage onSelectDonation={setModalDonation} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900 dark:bg-zinc-950 dark:text-zinc-100">
      <Navbar />

      <main className="flex-1">{renderPage()}</main>

      <Footer />

      <DonationDetailModal
        donation={modalDonation}
        onClose={() => setModalDonation(null)}
        onRequest={(d) => navigate('request-food', { donationId: d.id })}
        onTrack={(d) => navigate('tracking', { donationId: d.id })}
      />

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className={`fixed bottom-5 right-5 z-50 flex items-center gap-3 rounded-xl border px-4 py-3 text-xs font-semibold shadow-lg ${
            toast.type === 'success'
              ? 'border-emerald-200 bg-emerald-900 text-white dark:border-emerald-800'
              : toast.type === 'error'
              ? 'border-rose-200 bg-rose-700 text-white'
              : 'border-slate-200 bg-slate-900 text-white dark:border-zinc-700'
          }`}
        >
          <span>{toast.text}</span>
          <button
            type="button"
            onClick={clearToast}
            aria-label="Dismiss notification"
            className="opacity-80 hover:opacity-100"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <FoodBridgeShell />
    </AppProvider>
  );
}
