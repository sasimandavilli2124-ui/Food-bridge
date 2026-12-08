import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import {
  AssignmentStatus,
  ContactSubmission,
  Donation,
  DonationRequest,
  DonationStatus,
  FoodCategory,
  LanguageCode,
  NotificationItem,
  PageId,
  RequestStatus,
  Review,
  User,
  UserRole,
  VolunteerAssignment,
} from '../types';
import {
  createInitialAssignments,
  createInitialDonations,
  createInitialNotifications,
  createInitialRequests,
  createInitialReviews,
  createInitialUsers,
} from '../data/demoData';
import { TRANSLATIONS, TranslationDictionary } from '../data/translations';
import { hashPassword, simpleSyncToken } from '../utils/crypto';

const STORAGE_KEY = 'foodbridge_demo_state_v1';
const THEME_KEY = 'foodbridge_theme';
const LANG_KEY = 'foodbridge_lang';

interface PersistedState {
  users: User[];
  donations: Donation[];
  requests: DonationRequest[];
  assignments: VolunteerAssignment[];
  notifications: NotificationItem[];
  reviews: Review[];
  contacts: ContactSubmission[];
  currentUserId: string | null;
}

interface ToastMessage {
  id: string;
  type: 'success' | 'error' | 'info';
  text: string;
}

export interface AddDonationInput {
  foodName: string;
  category: FoodCategory;
  description: string;
  quantity: number;
  unit: Donation['unit'];
  imageUrl: string;
  qualityDetails: string;
  freshnessDetails: string;
  preparedAt: string;
  expiresAt: string;
  donorName: string;
  contactNumber: string;
  state: string;
  district: string;
  city: string;
  pickupAddress: string;
  gpsCoords?: { lat: number; lng: number };
}

export interface RegisterInput {
  fullName: string;
  organization?: string;
  email: string;
  phone: string;
  password: string;
  role: UserRole;
  state: string;
  district: string;
  city: string;
  address: string;
  gpsCoords?: { lat: number; lng: number };
}

interface AppContextValue {
  language: LanguageCode;
  setLanguage: (lang: LanguageCode) => void;
  t: TranslationDictionary;
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  currentPage: PageId;
  navigate: (page: PageId, options?: { donationId?: string }) => void;
  selectedDonationId: string | null;
  setSelectedDonationId: (id: string | null) => void;
  users: User[];
  currentUser: User | null;
  donations: Donation[];
  requests: DonationRequest[];
  assignments: VolunteerAssignment[];
  notifications: NotificationItem[];
  userNotifications: NotificationItem[];
  unreadCount: number;
  reviews: Review[];
  toast: ToastMessage | null;
  showToast: (text: string, type?: ToastMessage['type']) => void;
  clearToast: () => void;
  login: (email: string, password: string) => Promise<{ ok: boolean; message: string; user?: User }>;
  loginDemoUser: (email: string) => void;
  register: (input: RegisterInput) => Promise<{ ok: boolean; message: string }>;
  logout: () => void;
  addDonation: (input: AddDonationInput) => { ok: boolean; donation?: Donation; message: string };
  updateDonation: (id: string, patch: Partial<Pick<Donation, 'quantity' | 'remainingQuantity' | 'expiresAt' | 'pickupAddress' | 'freshnessDetails'>>) => void;
  deleteDonation: (id: string) => void;
  markDonationCompleted: (donationId: string) => void;
  submitRequest: (input: {
    donationId: string;
    requestedQuantity: number;
    reason: string;
    preferredPickupTime: string;
    pickupNotes?: string;
  }) => { ok: boolean; message: string };
  respondToRequest: (requestId: string, accept: boolean, pickupTime?: string) => void;
  schedulePickup: (requestId: string, pickupTime: string, assignVolId?: string) => void;
  updateAssignmentStatus: (assignmentId: string, status: AssignmentStatus) => void;
  assignVolunteerToRequest: (requestId: string, volunteerId: string) => void;
  submitReview: (input: { donationId: string; rating: number; comment: string }) => { ok: boolean; message: string };
  submitContact: (input: { name: string; email: string; subject: string; message: string }) => void;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  toggleUserActive: (userId: string) => void;
  adminUpdateDonationStatus: (donationId: string, status: DonationStatus) => void;
  resetDemoData: () => void;
}

const VALID_PAGES: PageId[] = [
  'home',
  'about',
  'login',
  'register',
  'donor-dashboard',
  'ngo-dashboard',
  'volunteer-dashboard',
  'admin-dashboard',
  'donate',
  'available-food',
  'request-food',
  'tracking',
  'history',
  'contact',
];

function evaluateDonationExpiries(donations: Donation[]): {
  updated: Donation[];
  newAlerts: NotificationItem[];
} {
  const now = Date.now();
  const alerts: NotificationItem[] = [];
  const updated = donations.map((d) => {
    if (d.status === DonationStatus.Completed || d.status === DonationStatus.Rejected) {
      return d;
    }
    const expMs = new Date(d.expiresAt).getTime();
    if (Number.isNaN(expMs)) return d;
    const diffHours = (expMs - now) / (1000 * 3600);

    if (diffHours <= 0 && d.status !== DonationStatus.Expired) {
      return {
        ...d,
        status: DonationStatus.Expired,
      };
    }
    if (
      diffHours > 0 &&
      diffHours <= 4 &&
      d.status === DonationStatus.Available
    ) {
      alerts.push({
        id: `not-exp-${d.id}`,
        userId: d.donorId,
        roleTarget: UserRole.Donor,
        type: 'expiry',
        title: `Expiry Warning: ${d.foodName}`,
        message: `Approaching expiry in ${Math.max(1, Math.round(diffHours))} hour(s). Update or coordinate pickup soon.`,
        read: false,
        createdAt: new Date().toISOString(),
        relatedPage: 'donor-dashboard',
      });
      return {
        ...d,
        status: DonationStatus.ExpiryWarning,
      };
    }
    if (
      diffHours > 4 &&
      (d.status === DonationStatus.ExpiryWarning || d.status === DonationStatus.Expired)
    ) {
      return {
        ...d,
        status: DonationStatus.Available,
      };
    }
    return d;
  });

  return { updated, newAlerts: alerts };
}

function loadInitialState(): PersistedState {
  if (typeof window !== 'undefined') {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as PersistedState;
        if (parsed && Array.isArray(parsed.users) && Array.isArray(parsed.donations)) {
          const { updated } = evaluateDonationExpiries(parsed.donations);
          return {
            ...parsed,
            donations: updated,
          };
        }
      }
    } catch {
      // Fallback to fresh demo seed
    }
  }
  const initialDonations = evaluateDonationExpiries(createInitialDonations()).updated;
  return {
    users: createInitialUsers(),
    donations: initialDonations,
    requests: createInitialRequests(),
    assignments: createInitialAssignments(),
    notifications: createInitialNotifications(),
    reviews: createInitialReviews(),
    contacts: [],
    currentUserId: null,
  };
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<PersistedState>(() => loadInitialState());
  const [language, setLanguageState] = useState<LanguageCode>(() => {
    if (typeof window !== 'undefined') {
      const saved = window.localStorage.getItem(LANG_KEY) as LanguageCode | null;
      if (saved === 'en' || saved === 'te' || saved === 'hi') return saved;
    }
    return 'en';
  });

  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof window !== 'undefined') {
      const saved = window.localStorage.getItem(THEME_KEY);
      if (saved === 'dark' || saved === 'light') return saved;
    }
    return 'light';
  });

  const [currentPage, setCurrentPage] = useState<PageId>(() => {
    if (typeof window !== 'undefined') {
      const hash = window.location.hash.replace(/^#\/?/, '') as PageId;
      if (VALID_PAGES.includes(hash)) return hash;
    }
    return 'home';
  });

  const [selectedDonationId, setSelectedDonationId] = useState<string | null>('don-103');
  const [toast, setToast] = useState<ToastMessage | null>(null);

  const t = TRANSLATIONS[language];

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state]);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    window.localStorage.setItem(THEME_KEY, theme);
  }, [theme]);

  useEffect(() => {
    window.localStorage.setItem(LANG_KEY, language);
  }, [language]);

  useEffect(() => {
    const onHashChange = () => {
      const hash = window.location.hash.replace(/^#\/?/, '') as PageId;
      if (VALID_PAGES.includes(hash)) {
        setCurrentPage(hash);
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Periodic expiry check every 30s
  useEffect(() => {
    const timer = window.setInterval(() => {
      setState((prev) => {
        const { updated, newAlerts } = evaluateDonationExpiries(prev.donations);
        const existingIds = new Set(prev.notifications.map((n) => n.id));
        const filteredAlerts = newAlerts.filter((a) => !existingIds.has(a.id));
        const changed =
          filteredAlerts.length > 0 ||
          updated.some((d, idx) => d.status !== prev.donations[idx]?.status);
        if (!changed) return prev;
        return {
          ...prev,
          donations: updated,
          notifications: [...filteredAlerts, ...prev.notifications],
        };
      });
    }, 30000);
    return () => window.clearInterval(timer);
  }, []);

  const showToast = useCallback((text: string, type: ToastMessage['type'] = 'info') => {
    const id = `toast-${Date.now()}`;
    setToast({ id, type, text });
    window.setTimeout(() => {
      setToast((curr) => (curr?.id === id ? null : curr));
    }, 4500);
  }, []);

  const clearToast = useCallback(() => setToast(null), []);

  const setLanguage = useCallback((lang: LanguageCode) => {
    setLanguageState(lang);
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  }, []);

  const navigate = useCallback((page: PageId, options?: { donationId?: string }) => {
    if (options?.donationId) {
      setSelectedDonationId(options.donationId);
    }
    setCurrentPage(page);
    if (typeof window !== 'undefined') {
      window.location.hash = `#/${page}`;
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const currentUser = useMemo(
    () => state.users.find((u) => u.id === state.currentUserId) ?? null,
    [state.users, state.currentUserId]
  );

  const userNotifications = useMemo(() => {
    if (!currentUser) return [];
    if (currentUser.role === UserRole.Admin) {
      return state.notifications;
    }
    return state.notifications.filter(
      (n) =>
        n.userId === currentUser.id ||
        n.userId === 'all' ||
        n.roleTarget === currentUser.role
    );
  }, [state.notifications, currentUser]);

  const unreadCount = useMemo(
    () => userNotifications.filter((n) => !n.read).length,
    [userNotifications]
  );

  const login = useCallback(
    async (email: string, password: string) => {
      const normalized = email.trim().toLowerCase();
      const user = state.users.find((u) => u.email.toLowerCase() === normalized);
      if (!user) {
        return { ok: false, message: t.messages.invalidCredentials };
      }
      if (!user.active) {
        return { ok: false, message: 'This account has been deactivated by an administrator.' };
      }
      const shaHash = await hashPassword(password);
      const syncHash = simpleSyncToken(password);
      if (user.passwordHash !== shaHash && user.passwordHash !== syncHash) {
        return { ok: false, message: t.messages.invalidCredentials };
      }
      setState((prev) => ({ ...prev, currentUserId: user.id }));
      showToast(`${t.messages.loginSuccess} (${user.fullName})`, 'success');
      return { ok: true, message: t.messages.loginSuccess, user };
    },
    [state.users, t.messages.invalidCredentials, t.messages.loginSuccess, showToast]
  );

  const loginDemoUser = useCallback(
    (email: string) => {
      const user = state.users.find((u) => u.email.toLowerCase() === email.toLowerCase());
      if (!user) return;
      setState((prev) => ({ ...prev, currentUserId: user.id }));
      showToast(`${t.messages.loginSuccess} (${user.fullName})`, 'success');
      const roleDash: Record<UserRole, PageId> = {
        [UserRole.Donor]: 'donor-dashboard',
        [UserRole.NGO]: 'ngo-dashboard',
        [UserRole.Volunteer]: 'volunteer-dashboard',
        [UserRole.Admin]: 'admin-dashboard',
      };
      navigate(roleDash[user.role]);
    },
    [state.users, navigate, showToast, t.messages.loginSuccess]
  );

  const register = useCallback(
    async (input: RegisterInput) => {
      if (input.role === UserRole.Admin) {
        return { ok: false, message: 'Admin accounts cannot be created via public registration.' };
      }
      const normalized = input.email.trim().toLowerCase();
      if (state.users.some((u) => u.email.toLowerCase() === normalized)) {
        return { ok: false, message: 'An account with this email already exists.' };
      }
      const passwordHash = await hashPassword(input.password);
      const newUser: User = {
        id: `usr-${Date.now()}`,
        fullName: input.fullName.trim(),
        organization: input.organization?.trim() || undefined,
        email: normalized,
        phone: input.phone.trim(),
        passwordHash,
        role: input.role,
        state: input.state.trim(),
        district: input.district.trim(),
        city: input.city.trim(),
        address: input.address.trim(),
        gpsCoords: input.gpsCoords,
        active: true,
        verified: true,
        createdAt: new Date().toISOString(),
      };
      setState((prev) => ({
        ...prev,
        users: [newUser, ...prev.users],
        currentUserId: newUser.id,
      }));
      showToast(`Welcome to FoodBridge, ${newUser.fullName}!`, 'success');
      return { ok: true, message: 'Account created successfully.' };
    },
    [state.users, showToast]
  );

  const logout = useCallback(() => {
    setState((prev) => ({ ...prev, currentUserId: null }));
    showToast('Signed out of FoodBridge.', 'info');
    navigate('home');
  }, [navigate, showToast]);

  const addDonation = useCallback(
    (input: AddDonationInput) => {
      const donorId = currentUser?.id ?? 'usr-donor-1';
      const nowIso = new Date().toISOString();
      const expMs = new Date(input.expiresAt).getTime();
      const diffHours = (expMs - Date.now()) / (1000 * 3600);
      const initialStatus =
        diffHours <= 0
          ? DonationStatus.Expired
          : diffHours <= 4
          ? DonationStatus.ExpiryWarning
          : DonationStatus.Available;

      const newDonation: Donation = {
        id: `don-${Date.now()}`,
        donorId,
        donorName: input.donorName.trim(),
        donorOrganization: currentUser?.organization || input.donorName.trim(),
        contactNumber: input.contactNumber.trim(),
        foodName: input.foodName.trim(),
        category: input.category,
        description: input.description.trim(),
        quantity: input.quantity,
        remainingQuantity: input.quantity,
        unit: input.unit,
        imageUrl: input.imageUrl,
        qualityDetails: input.qualityDetails.trim(),
        freshnessDetails: input.freshnessDetails.trim(),
        preparedAt: input.preparedAt,
        expiresAt: input.expiresAt,
        state: input.state.trim(),
        district: input.district.trim(),
        city: input.city.trim(),
        pickupAddress: input.pickupAddress.trim(),
        gpsCoords: input.gpsCoords,
        status: initialStatus,
        createdAt: nowIso,
        tracking: [
          {
            key: 'created',
            label: 'Donation Created',
            status: 'done',
            timestamp: nowIso,
            actor: input.donorName.trim(),
            note: `${input.quantity} ${input.unit} listed in ${input.city}`,
          },
          { key: 'requested', label: 'Request Submitted', status: 'pending' },
          { key: 'decision', label: 'Request Accepted / Rejected', status: 'pending' },
          { key: 'scheduled', label: 'Pickup Scheduled', status: 'pending' },
          { key: 'picked_up', label: 'Pickup Completed', status: 'pending' },
          { key: 'completed', label: 'Donation Completed', status: 'pending' },
        ],
      };

      const notif: NotificationItem = {
        id: `not-${Date.now()}`,
        userId: 'all',
        roleTarget: UserRole.NGO,
        type: 'request',
        title: 'New Surplus Food Listed',
        message: `${newDonation.foodName} (${newDonation.quantity} ${newDonation.unit}) is now available in ${newDonation.city}.`,
        read: false,
        createdAt: nowIso,
        relatedPage: 'available-food',
      };

      setState((prev) => ({
        ...prev,
        donations: [newDonation, ...prev.donations],
        notifications: [notif, ...prev.notifications],
      }));
      showToast(t.messages.donationCreated, 'success');
      return { ok: true, donation: newDonation, message: t.messages.donationCreated };
    },
    [currentUser, showToast, t.messages.donationCreated]
  );

  const updateDonation = useCallback(
    (
      id: string,
      patch: Partial<
        Pick<
          Donation,
          'quantity' | 'remainingQuantity' | 'expiresAt' | 'pickupAddress' | 'freshnessDetails'
        >
      >
    ) => {
      setState((prev) => {
        const nextDonations = prev.donations.map((d) =>
          d.id === id ? { ...d, ...patch } : d
        );
        const { updated } = evaluateDonationExpiries(nextDonations);
        return { ...prev, donations: updated };
      });
      showToast('Donation details updated.', 'success');
    },
    [showToast]
  );

  const deleteDonation = useCallback(
    (id: string) => {
      setState((prev) => ({
        ...prev,
        donations: prev.donations.filter((d) => d.id !== id),
        requests: prev.requests.filter((r) => r.donationId !== id),
      }));
      showToast('Donation listing removed.', 'info');
    },
    [showToast]
  );

  const submitRequest = useCallback(
    (input: {
      donationId: string;
      requestedQuantity: number;
      reason: string;
      preferredPickupTime: string;
      pickupNotes?: string;
    }) => {
      const donation = state.donations.find((d) => d.id === input.donationId);
      if (!donation) {
        return { ok: false, message: 'Selected donation could not be found.' };
      }
      const expMs = new Date(donation.expiresAt).getTime();
      const isExpired = expMs <= Date.now() || donation.status === DonationStatus.Expired;
      if (
        isExpired ||
        donation.status === DonationStatus.Completed ||
        donation.status === DonationStatus.Rejected ||
        donation.remainingQuantity <= 0
      ) {
        return { ok: false, message: t.messages.expiredBlocked };
      }
      if (input.requestedQuantity <= 0 || input.requestedQuantity > donation.remainingQuantity) {
        return { ok: false, message: t.messages.insufficientQty };
      }

      const ngoUser = currentUser?.role === UserRole.NGO
        ? currentUser
        : state.users.find((u) => u.role === UserRole.NGO)!;

      const nowIso = new Date().toISOString();
      const newReq: DonationRequest = {
        id: `req-${Date.now()}`,
        donationId: donation.id,
        foodName: donation.foodName,
        ngoId: ngoUser.id,
        ngoName: ngoUser.fullName,
        ngoOrganization: ngoUser.organization || ngoUser.fullName,
        ngoPhone: ngoUser.phone,
        donorId: donation.donorId,
        requestedQuantity: input.requestedQuantity,
        unit: donation.unit,
        reason: input.reason.trim(),
        preferredPickupTime: input.preferredPickupTime.trim(),
        pickupNotes: input.pickupNotes?.trim(),
        status: RequestStatus.Pending,
        createdAt: nowIso,
        updatedAt: nowIso,
      };

      const donorNotif: NotificationItem = {
        id: `not-${Date.now()}`,
        userId: donation.donorId,
        roleTarget: UserRole.Donor,
        type: 'request',
        title: `New Request for ${donation.foodName}`,
        message: `${newReq.ngoOrganization} requested ${newReq.requestedQuantity} ${newReq.unit}.`,
        read: false,
        createdAt: nowIso,
        relatedPage: 'donor-dashboard',
      };

      setState((prev) => ({
        ...prev,
        requests: [newReq, ...prev.requests],
        donations: prev.donations.map((d) => {
          if (d.id !== donation.id) return d;
          return {
            ...d,
            status: DonationStatus.Requested,
            tracking: d.tracking.map((step) =>
              step.key === 'requested'
                ? {
                    ...step,
                    status: 'current',
                    timestamp: nowIso,
                    actor: newReq.ngoOrganization,
                    note: `Requested ${newReq.requestedQuantity} ${newReq.unit}`,
                  }
                : step
            ),
          };
        }),
        notifications: [donorNotif, ...prev.notifications],
      }));
      showToast(t.messages.requestSubmitted, 'success');
      return { ok: true, message: t.messages.requestSubmitted };
    },
    [state.donations, state.users, currentUser, showToast, t.messages]
  );

  const respondToRequest = useCallback(
    (requestId: string, accept: boolean, pickupTime?: string) => {
      const req = state.requests.find((r) => r.id === requestId);
      if (!req) return;
      const nowIso = new Date().toISOString();

      setState((prev) => {
        const nextReqStatus = accept ? RequestStatus.Accepted : RequestStatus.Rejected;
        const updatedRequests = prev.requests.map((r) =>
          r.id === requestId
            ? {
                ...r,
                status: nextReqStatus,
                preferredPickupTime: pickupTime || r.preferredPickupTime,
                updatedAt: nowIso,
              }
            : r
        );

        const updatedDonations = prev.donations.map((d) => {
          if (d.id !== req.donationId) return d;
          const remaining = accept
            ? Math.max(0, d.remainingQuantity - req.requestedQuantity)
            : d.remainingQuantity;
          const nextStatus = accept ? DonationStatus.Accepted : DonationStatus.Available;
          return {
            ...d,
            remainingQuantity: remaining,
            status: nextStatus,
            tracking: d.tracking.map((step) => {
              if (step.key === 'requested') {
                return { ...step, status: 'done' as const };
              }
              if (step.key === 'decision') {
                return {
                  ...step,
                  label: accept ? 'Request Accepted' : 'Request Rejected',
                  status: (accept ? 'done' : 'rejected') as 'done' | 'rejected',
                  timestamp: nowIso,
                  actor: d.donorOrganization || d.donorName,
                  note: accept
                    ? `Approved ${req.requestedQuantity} ${req.unit} for ${req.ngoOrganization}`
                    : `Declined request from ${req.ngoOrganization}`,
                };
              }
              return step;
            }),
          };
        });

        const ngoNotif: NotificationItem = {
          id: `not-${Date.now()}`,
          userId: req.ngoId,
          roleTarget: UserRole.NGO,
          type: accept ? 'accepted' : 'rejected',
          title: accept
            ? `Request Accepted: ${req.foodName}`
            : `Request Declined: ${req.foodName}`,
          message: accept
            ? `Donor approved ${req.requestedQuantity} ${req.unit}. Ready to coordinate pickup.`
            : `Your request for ${req.foodName} was declined by the donor.`,
          read: false,
          createdAt: nowIso,
          relatedPage: 'ngo-dashboard',
        };

        return {
          ...prev,
          requests: updatedRequests,
          donations: updatedDonations,
          notifications: [ngoNotif, ...prev.notifications],
        };
      });

      showToast(
        accept ? t.messages.requestAccepted : t.messages.requestRejected,
        accept ? 'success' : 'info'
      );
    },
    [state.requests, showToast, t.messages.requestAccepted, t.messages.requestRejected]
  );

  const assignVolunteerToRequest = useCallback(
    (requestId: string, volunteerId: string) => {
      const req = state.requests.find((r) => r.id === requestId);
      const donation = state.donations.find((d) => d.id === req?.donationId);
      const volunteer = state.users.find((u) => u.id === volunteerId);
      const ngo = state.users.find((u) => u.id === req?.ngoId);
      if (!req || !donation || !volunteer) return;

      const nowIso = new Date().toISOString();
      const newAssignment: VolunteerAssignment = {
        id: `vol-${Date.now()}`,
        donationId: donation.id,
        requestId: req.id,
        volunteerId: volunteer.id,
        volunteerName: volunteer.fullName,
        foodName: donation.foodName,
        quantityLabel: `${req.requestedQuantity} ${req.unit}`,
        donorName: donation.donorOrganization || donation.donorName,
        pickupAddress: donation.pickupAddress,
        ngoName: req.ngoOrganization,
        deliveryAddress: ngo?.address || 'NGO Reception Desk',
        scheduledTime: req.preferredPickupTime,
        status: AssignmentStatus.Assigned,
        updatedAt: nowIso,
      };

      const volNotif: NotificationItem = {
        id: `not-${Date.now()}`,
        userId: volunteer.id,
        roleTarget: UserRole.Volunteer,
        type: 'volunteer',
        title: `New Pickup Assignment: ${donation.foodName}`,
        message: `Collect ${req.requestedQuantity} ${req.unit} from ${donation.city} and deliver to ${req.ngoOrganization}.`,
        read: false,
        createdAt: nowIso,
        relatedPage: 'volunteer-dashboard',
      };

      setState((prev) => ({
        ...prev,
        assignments: [newAssignment, ...prev.assignments],
        notifications: [volNotif, ...prev.notifications],
      }));
      showToast(`Volunteer ${volunteer.fullName} assigned for pickup.`, 'success');
    },
    [state.requests, state.donations, state.users, showToast]
  );

  const schedulePickup = useCallback(
    (requestId: string, pickupTime: string, assignVolId?: string) => {
      const req = state.requests.find((r) => r.id === requestId);
      if (!req) return;
      const nowIso = new Date().toISOString();

      setState((prev) => ({
        ...prev,
        requests: prev.requests.map((r) =>
          r.id === requestId
            ? {
                ...r,
                status: RequestStatus.PickupScheduled,
                preferredPickupTime: pickupTime,
                updatedAt: nowIso,
              }
            : r
        ),
        donations: prev.donations.map((d) => {
          if (d.id !== req.donationId) return d;
          return {
            ...d,
            status: DonationStatus.PickupScheduled,
            tracking: d.tracking.map((step) => {
              if (step.key === 'decision') return { ...step, status: 'done' as const };
              if (step.key === 'scheduled') {
                return {
                  ...step,
                  status: 'current' as const,
                  timestamp: nowIso,
                  actor: req.ngoOrganization,
                  note: `Pickup confirmed for ${pickupTime}`,
                };
              }
              return step;
            }),
          };
        }),
        notifications: [
          {
            id: `not-${Date.now()}`,
            userId: req.donorId,
            roleTarget: UserRole.Donor,
            type: 'pickup',
            title: `Pickup Scheduled: ${req.foodName}`,
            message: `${req.ngoOrganization} scheduled pickup for ${pickupTime}.`,
            read: false,
            createdAt: nowIso,
            relatedPage: 'tracking',
          },
          ...prev.notifications,
        ],
      }));

      if (assignVolId) {
        assignVolunteerToRequest(requestId, assignVolId);
      } else {
        showToast(`Pickup scheduled for ${pickupTime}.`, 'success');
      }
    },
    [state.requests, assignVolunteerToRequest, showToast]
  );

  const markDonationCompleted = useCallback(
    (donationId: string) => {
      const donation = state.donations.find((d) => d.id === donationId);
      if (!donation) return;
      const nowIso = new Date().toISOString();

      setState((prev) => {
        const relatedReq = prev.requests.find(
          (r) => r.donationId === donationId && r.status !== RequestStatus.Rejected
        );
        return {
          ...prev,
          donations: prev.donations.map((d) => {
            if (d.id !== donationId) return d;
            return {
              ...d,
              status: DonationStatus.Completed,
              remainingQuantity: 0,
              tracking: d.tracking.map((step) => {
                if (step.key === 'picked_up' || step.key === 'completed') {
                  return {
                    ...step,
                    status: 'done' as const,
                    timestamp: step.timestamp || nowIso,
                    actor: step.actor || relatedReq?.ngoOrganization || d.donorName,
                    note:
                      step.key === 'completed'
                        ? 'Delivery verified & recorded in history'
                        : 'Surplus food collected safely',
                  };
                }
                return {
                  ...step,
                  status: (step.status === 'pending' ? 'done' : step.status) as
                    | 'done'
                    | 'current'
                    | 'pending'
                    | 'rejected',
                  timestamp: step.timestamp || nowIso,
                };
              }),
            };
          }),
          requests: prev.requests.map((r) =>
            r.donationId === donationId && r.status !== RequestStatus.Rejected
              ? { ...r, status: RequestStatus.Completed, updatedAt: nowIso }
              : r
          ),
          assignments: prev.assignments.map((a) =>
            a.donationId === donationId
              ? { ...a, status: AssignmentStatus.Delivered, updatedAt: nowIso }
              : a
          ),
          notifications: [
            {
              id: `not-${Date.now()}`,
              userId: donation.donorId,
              roleTarget: UserRole.Donor,
              type: 'completed',
              title: `Donation Completed: ${donation.foodName}`,
              message: `Your donation has been marked completed and logged in Donation History.`,
              read: false,
              createdAt: nowIso,
              relatedPage: 'history',
            },
            ...prev.notifications,
          ],
        };
      });
      showToast('Donation marked as completed.', 'success');
    },
    [state.donations, showToast]
  );

  const updateAssignmentStatus = useCallback(
    (assignmentId: string, status: AssignmentStatus) => {
      const assignment = state.assignments.find((a) => a.id === assignmentId);
      if (!assignment) return;
      const nowIso = new Date().toISOString();

      setState((prev) => ({
        ...prev,
        assignments: prev.assignments.map((a) =>
          a.id === assignmentId ? { ...a, status, updatedAt: nowIso } : a
        ),
        donations: prev.donations.map((d) => {
          if (d.id !== assignment.donationId) return d;
          if (status === AssignmentStatus.PickedUp) {
            return {
              ...d,
              tracking: d.tracking.map((step) => {
                if (step.key === 'scheduled') return { ...step, status: 'done' as const };
                if (step.key === 'picked_up') {
                  return {
                    ...step,
                    status: 'done' as const,
                    timestamp: nowIso,
                    actor: assignment.volunteerName,
                    note: 'Picked up by volunteer',
                  };
                }
                return step;
              }),
            };
          }
          if (status === AssignmentStatus.Delivered) {
            return {
              ...d,
              status: DonationStatus.Completed,
              remainingQuantity: 0,
              tracking: d.tracking.map((step) => ({
                ...step,
                status: 'done',
                timestamp: step.timestamp || nowIso,
              })),
            };
          }
          return d;
        }),
        requests:
          status === AssignmentStatus.Delivered
            ? prev.requests.map((r) =>
                r.id === assignment.requestId
                  ? { ...r, status: RequestStatus.Completed, updatedAt: nowIso }
                  : r
              )
            : prev.requests,
      }));
      showToast(`Assignment status updated to ${status}.`, 'success');
    },
    [state.assignments, showToast]
  );

  const submitReview = useCallback(
    (input: { donationId: string; rating: number; comment: string }) => {
      const donation = state.donations.find((d) => d.id === input.donationId);
      if (!donation) {
        return { ok: false, message: 'Donation not found.' };
      }
      const ngo = currentUser?.role === UserRole.NGO
        ? currentUser
        : state.users.find((u) => u.role === UserRole.NGO)!;

      const review: Review = {
        id: `rev-${Date.now()}`,
        donationId: donation.id,
        foodName: donation.foodName,
        donorId: donation.donorId,
        donorName: donation.donorOrganization || donation.donorName,
        ngoId: ngo.id,
        ngoOrganization: ngo.organization || ngo.fullName,
        rating: input.rating,
        comment: input.comment.trim(),
        createdAt: new Date().toISOString(),
      };
      setState((prev) => ({
        ...prev,
        reviews: [review, ...prev.reviews],
      }));
      showToast(t.messages.reviewSubmitted, 'success');
      return { ok: true, message: t.messages.reviewSubmitted };
    },
    [state.donations, state.users, currentUser, showToast, t.messages.reviewSubmitted]
  );

  const submitContact = useCallback(
    (input: { name: string; email: string; subject: string; message: string }) => {
      const entry: ContactSubmission = {
        id: `cnt-${Date.now()}`,
        ...input,
        createdAt: new Date().toISOString(),
      };
      setState((prev) => ({
        ...prev,
        contacts: [entry, ...prev.contacts],
      }));
      showToast(t.messages.contactSent, 'success');
    },
    [showToast, t.messages.contactSent]
  );

  const markNotificationRead = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) =>
        n.id === id ? { ...n, read: true } : n
      ),
    }));
  }, []);

  const markAllNotificationsRead = useCallback(() => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => ({ ...n, read: true })),
    }));
  }, []);

  const toggleUserActive = useCallback(
    (userId: string) => {
      setState((prev) => ({
        ...prev,
        users: prev.users.map((u) =>
          u.id === userId && u.role !== UserRole.Admin
            ? { ...u, active: !u.active }
            : u
        ),
      }));
      showToast('User status updated.', 'info');
    },
    [showToast]
  );

  const adminUpdateDonationStatus = useCallback(
    (donationId: string, status: DonationStatus) => {
      if (status === DonationStatus.Completed) {
        markDonationCompleted(donationId);
        return;
      }
      setState((prev) => ({
        ...prev,
        donations: prev.donations.map((d) =>
          d.id === donationId ? { ...d, status } : d
        ),
      }));
      showToast(`Donation status changed to ${status}.`, 'info');
    },
    [markDonationCompleted, showToast]
  );

  const resetDemoData = useCallback(() => {
    const fresh: PersistedState = {
      users: createInitialUsers(),
      donations: evaluateDonationExpiries(createInitialDonations()).updated,
      requests: createInitialRequests(),
      assignments: createInitialAssignments(),
      notifications: createInitialNotifications(),
      reviews: createInitialReviews(),
      contacts: [],
      currentUserId: null,
    };
    setState(fresh);
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(fresh));
    showToast(t.messages.demoResetSuccess, 'success');
  }, [showToast, t.messages.demoResetSuccess]);

  const value: AppContextValue = {
    language,
    setLanguage,
    t,
    theme,
    toggleTheme,
    currentPage,
    navigate,
    selectedDonationId,
    setSelectedDonationId,
    users: state.users,
    currentUser,
    donations: state.donations,
    requests: state.requests,
    assignments: state.assignments,
    notifications: state.notifications,
    userNotifications,
    unreadCount,
    reviews: state.reviews,
    toast,
    showToast,
    clearToast,
    login,
    loginDemoUser,
    register,
    logout,
    addDonation,
    updateDonation,
    deleteDonation,
    markDonationCompleted,
    submitRequest,
    respondToRequest,
    schedulePickup,
    updateAssignmentStatus,
    assignVolunteerToRequest,
    submitReview,
    submitContact,
    markNotificationRead,
    markAllNotificationsRead,
    toggleUserActive,
    adminUpdateDonationStatus,
    resetDemoData,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
