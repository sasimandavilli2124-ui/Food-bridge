export enum UserRole {
  Donor = 'donor',
  NGO = 'ngo',
  Volunteer = 'volunteer',
  Admin = 'admin',
}

export enum FoodCategory {
  Vegetarian = 'Vegetarian',
  NonVegetarian = 'Non-Vegetarian',
  Snacks = 'Snacks',
  Fruits = 'Fruits',
}

export enum DonationStatus {
  Available = 'Available',
  Requested = 'Requested',
  Accepted = 'Accepted',
  Rejected = 'Rejected',
  PickupScheduled = 'Pickup Scheduled',
  Completed = 'Completed',
  ExpiryWarning = 'Expiry Warning',
  Expired = 'Expired',
}

export enum RequestStatus {
  Pending = 'Pending',
  Accepted = 'Accepted',
  Rejected = 'Rejected',
  PickupScheduled = 'Pickup Scheduled',
  Completed = 'Completed',
}

export enum AssignmentStatus {
  Assigned = 'Assigned',
  EnRoute = 'En Route',
  PickedUp = 'Picked Up',
  Delivered = 'Delivered',
}

export type LanguageCode = 'en' | 'te' | 'hi';

export type PageId =
  | 'home'
  | 'about'
  | 'login'
  | 'register'
  | 'donor-dashboard'
  | 'ngo-dashboard'
  | 'volunteer-dashboard'
  | 'admin-dashboard'
  | 'donate'
  | 'available-food'
  | 'request-food'
  | 'tracking'
  | 'history'
  | 'contact';

export interface User {
  id: string;
  fullName: string;
  organization?: string;
  email: string;
  phone: string;
  passwordHash: string;
  role: UserRole;
  state: string;
  district: string;
  city: string;
  address: string;
  gpsCoords?: { lat: number; lng: number };
  active: boolean;
  verified: boolean;
  createdAt: string;
}

export interface TrackingStep {
  key:
    | 'created'
    | 'requested'
    | 'decision'
    | 'scheduled'
    | 'picked_up'
    | 'completed';
  label: string;
  status: 'done' | 'current' | 'pending' | 'rejected';
  timestamp?: string;
  actor?: string;
  note?: string;
}

export interface Donation {
  id: string;
  donorId: string;
  donorName: string;
  donorOrganization?: string;
  contactNumber: string;
  foodName: string;
  category: FoodCategory;
  description: string;
  quantity: number;
  remainingQuantity: number;
  unit: 'kg' | 'plates' | 'packets' | 'servings' | 'boxes';
  imageUrl: string;
  qualityDetails: string;
  freshnessDetails: string;
  preparedAt: string;
  expiresAt: string;
  state: string;
  district: string;
  city: string;
  pickupAddress: string;
  gpsCoords?: { lat: number; lng: number };
  status: DonationStatus;
  createdAt: string;
  tracking: TrackingStep[];
}

export interface DonationRequest {
  id: string;
  donationId: string;
  foodName: string;
  ngoId: string;
  ngoName: string;
  ngoOrganization: string;
  ngoPhone: string;
  donorId: string;
  requestedQuantity: number;
  unit: string;
  reason: string;
  preferredPickupTime: string;
  pickupNotes?: string;
  status: RequestStatus;
  createdAt: string;
  updatedAt: string;
}

export interface NotificationItem {
  id: string;
  userId: string; // 'all' or specific userId or role prefix
  roleTarget?: UserRole;
  type:
    | 'request'
    | 'accepted'
    | 'rejected'
    | 'pickup'
    | 'completed'
    | 'expiry'
    | 'volunteer';
  title: string;
  message: string;
  read: boolean;
  createdAt: string;
  relatedPage?: PageId;
}

export interface VolunteerAssignment {
  id: string;
  donationId: string;
  requestId: string;
  volunteerId: string;
  volunteerName: string;
  foodName: string;
  quantityLabel: string;
  donorName: string;
  pickupAddress: string;
  ngoName: string;
  deliveryAddress: string;
  scheduledTime: string;
  status: AssignmentStatus;
  notes?: string;
  updatedAt: string;
}

export interface Review {
  id: string;
  donationId: string;
  foodName: string;
  donorId: string;
  donorName: string;
  ngoId: string;
  ngoOrganization: string;
  rating: number;
  comment: string;
  createdAt: string;
}

export interface ContactSubmission {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  createdAt: string;
}
