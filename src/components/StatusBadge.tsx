import React from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  PackageCheck,
  Send,
  Truck,
  XCircle,
} from 'lucide-react';
import { AssignmentStatus, DonationStatus, RequestStatus } from '../types';
import { useApp } from '../context/AppContext';

type AnyStatus = DonationStatus | RequestStatus | AssignmentStatus;

export const StatusBadge: React.FC<{ status: AnyStatus }> = ({ status }) => {
  const { t } = useApp();
  const label = t.status[status as keyof typeof t.status] || status;

  const config: Record<string, { color: string; icon: React.ReactNode }> = {
    Available: {
      color: 'text-emerald-700 dark:text-emerald-400',
      icon: <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />,
    },
    Requested: {
      color: 'text-sky-700 dark:text-sky-400',
      icon: <Send className="w-3.5 h-3.5 shrink-0" />,
    },
    Pending: {
      color: 'text-sky-700 dark:text-sky-400',
      icon: <Clock className="w-3.5 h-3.5 shrink-0" />,
    },
    Accepted: {
      color: 'text-emerald-700 dark:text-emerald-400',
      icon: <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />,
    },
    Rejected: {
      color: 'text-rose-700 dark:text-rose-400',
      icon: <XCircle className="w-3.5 h-3.5 shrink-0" />,
    },
    'Pickup Scheduled': {
      color: 'text-orange-700 dark:text-orange-400',
      icon: <Truck className="w-3.5 h-3.5 shrink-0" />,
    },
    Completed: {
      color: 'text-emerald-800 dark:text-emerald-300',
      icon: <PackageCheck className="w-3.5 h-3.5 shrink-0" />,
    },
    Delivered: {
      color: 'text-emerald-800 dark:text-emerald-300',
      icon: <PackageCheck className="w-3.5 h-3.5 shrink-0" />,
    },
    'Expiry Warning': {
      color: 'text-amber-700 dark:text-amber-400',
      icon: <AlertTriangle className="w-3.5 h-3.5 shrink-0" />,
    },
    Expired: {
      color: 'text-rose-700 dark:text-rose-400',
      icon: <XCircle className="w-3.5 h-3.5 shrink-0" />,
    },
    Assigned: {
      color: 'text-sky-700 dark:text-sky-400',
      icon: <Clock className="w-3.5 h-3.5 shrink-0" />,
    },
    'En Route': {
      color: 'text-orange-700 dark:text-orange-400',
      icon: <Truck className="w-3.5 h-3.5 shrink-0" />,
    },
    'Picked Up': {
      color: 'text-emerald-700 dark:text-emerald-400',
      icon: <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />,
    },
  };

  const style = config[status] || {
    color: 'text-slate-700 dark:text-zinc-300',
    icon: <Clock className="w-3.5 h-3.5 shrink-0" />,
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 text-xs font-semibold whitespace-nowrap shrink-0 ${style.color}`}
    >
      {style.icon}
      <span>{label}</span>
    </span>
  );
};
