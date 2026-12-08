import React, { useState } from 'react';
import { CheckCircle2, ImagePlus, MapPin } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ASSETS } from '../data/demoData';
import { Donation, FoodCategory } from '../types';

const toLocalDatetimeInput = (offsetHours: number) => {
  const d = new Date(Date.now() + offsetHours * 3600 * 1000);
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(
    d.getHours()
  )}:${pad(d.getMinutes())}`;
};

const PRESET_IMAGES = [
  { label: 'Veg Meals', url: ASSETS.vegBiryani },
  { label: 'Non-Veg Boxes', url: ASSETS.nonVegMeals },
  { label: 'Bakery & Snacks', url: ASSETS.bakerySnacks },
  { label: 'Fresh Fruits', url: ASSETS.freshFruits },
];

export const DonateFoodPage: React.FC = () => {
  const { t, currentUser, addDonation, navigate } = useApp();

  const [foodName, setFoodName] = useState('');
  const [category, setCategory] = useState<FoodCategory>(FoodCategory.Vegetarian);
  const [description, setDescription] = useState('');
  const [quantity, setQuantity] = useState('25');
  const [unit, setUnit] = useState<Donation['unit']>('plates');
  const [imageUrl, setImageUrl] = useState(ASSETS.vegBiryani);
  const [qualityDetails, setQualityDetails] = useState('Hygienically cooked and sealed in food-grade trays');
  const [freshnessDetails, setFreshnessDetails] = useState('Prepared fresh today, kept covered');
  const [preparedAt, setPreparedAt] = useState(() => toLocalDatetimeInput(-1));
  const [expiresAt, setExpiresAt] = useState(() => toLocalDatetimeInput(6));
  const [donorName, setDonorName] = useState(
    currentUser?.organization || currentUser?.fullName || ''
  );
  const [contactNumber, setContactNumber] = useState(currentUser?.phone || '');
  const [stateVal, setStateVal] = useState(currentUser?.state || 'Telangana');
  const [district, setDistrict] = useState(currentUser?.district || 'Hyderabad');
  const [city, setCity] = useState(currentUser?.city || 'Hyderabad');
  const [pickupAddress, setPickupAddress] = useState(currentUser?.address || '');
  const [gpsCoords, setGpsCoords] = useState<{ lat: number; lng: number } | undefined>(
    currentUser?.gpsCoords
  );
  const [gpsMsg, setGpsMsg] = useState('');
  const [error, setError] = useState('');
  const [submittedDonation, setSubmittedDonation] = useState<Donation | null>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setError('Please upload a valid image file (PNG, JPG, WEBP).');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setImageUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleGps = () => {
    if (!navigator.geolocation) {
      setGpsMsg('Geolocation is unavailable in this browser.');
      return;
    }
    setGpsMsg('Requesting GPS location...');
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const coords = {
          lat: Number(pos.coords.latitude.toFixed(5)),
          lng: Number(pos.coords.longitude.toFixed(5)),
        };
        setGpsCoords(coords);
        setGpsMsg(`GPS attached: ${coords.lat}, ${coords.lng}`);
      },
      () => {
        setGpsMsg('GPS permission denied. Manual address remains active.');
      }
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const qtyNum = Number(quantity);
    if (
      !foodName.trim() ||
      !description.trim() ||
      !qualityDetails.trim() ||
      !freshnessDetails.trim() ||
      !donorName.trim() ||
      !contactNumber.trim() ||
      !city.trim() ||
      !district.trim() ||
      !pickupAddress.trim()
    ) {
      setError(t.messages.requiredField);
      return;
    }

    if (!Number.isFinite(qtyNum) || qtyNum <= 0) {
      setError('Quantity must be a positive number greater than zero.');
      return;
    }

    if (!/^\d{10}$/.test(contactNumber.replace(/\D/g, ''))) {
      setError(t.messages.invalidPhone);
      return;
    }

    const prepMs = new Date(preparedAt).getTime();
    const expMs = new Date(expiresAt).getTime();
    if (Number.isNaN(prepMs) || Number.isNaN(expMs) || expMs <= prepMs) {
      setError('Expiry date & time must be later than the preparation time.');
      return;
    }

    const res = addDonation({
      foodName,
      category,
      description,
      quantity: qtyNum,
      unit,
      imageUrl,
      qualityDetails,
      freshnessDetails,
      preparedAt: new Date(preparedAt).toISOString(),
      expiresAt: new Date(expiresAt).toISOString(),
      donorName,
      contactNumber: contactNumber.replace(/\D/g, ''),
      state: stateVal,
      district,
      city,
      pickupAddress,
      gpsCoords,
    });

    if (res.ok && res.donation) {
      setSubmittedDonation(res.donation);
    }
  };

  if (submittedDonation) {
    return (
      <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="rounded-2xl border border-emerald-200 dark:border-emerald-900 bg-white dark:bg-zinc-900 p-8 text-center space-y-4">
          <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
          <h1 className="text-2xl font-bold text-slate-900 dark:text-zinc-50">
            {t.messages.donationCreated}
          </h1>
          <p className="text-sm text-slate-600 dark:text-zinc-400">
            <strong>{submittedDonation.foodName}</strong> ({submittedDonation.quantity}{' '}
            {submittedDonation.unit}) in {submittedDonation.city} is now live for NGO requests.
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-4">
            <button
              type="button"
              onClick={() => navigate('available-food')}
              className="rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white px-5 py-2.5 text-xs font-semibold"
            >
              View on Available Food
            </button>
            <button
              type="button"
              onClick={() =>
                navigate('tracking', { donationId: submittedDonation.id })
              }
              className="rounded-lg border border-slate-200 dark:border-zinc-700 px-5 py-2.5 text-xs font-semibold text-slate-700 dark:text-zinc-200"
            >
              Track Donation
            </button>
            <button
              type="button"
              onClick={() => {
                setSubmittedDonation(null);
                setFoodName('');
                setDescription('');
              }}
              className="rounded-lg border border-slate-200 dark:border-zinc-700 px-5 py-2.5 text-xs font-semibold text-slate-700 dark:text-zinc-200"
            >
              Add Another Donation
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8">
        <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
          {t.nav.donateFood}
        </p>
        <h1 className="text-3xl font-bold text-slate-900 dark:text-zinc-50 mt-1">
          Share Surplus Food Safely
        </h1>
        <p className="text-sm text-slate-600 dark:text-zinc-400 mt-1">
          Complete all details below so verified NGOs can inspect food freshness, quantity, and pickup address.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        noValidate
        className="rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 sm:p-8 space-y-6"
      >
        {error && (
          <div className="rounded-lg border border-rose-200 dark:border-rose-900 bg-rose-50 dark:bg-rose-950/40 px-4 py-3 text-xs font-medium text-rose-700 dark:text-rose-300">
            {error}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-zinc-300 mb-1.5">
              {t.forms.foodName} *
            </label>
            <input
              type="text"
              value={foodName}
              onChange={(e) => setFoodName(e.target.value)}
              placeholder="e.g., Vegetable Pulao & Paneer Curry"
              className="w-full rounded-lg border border-slate-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 px-3.5 py-2.5 text-sm text-slate-900 dark:text-zinc-100 focus:border-emerald-600 focus:outline-none"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-zinc-300 mb-1.5">
              {t.forms.category} *
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as FoodCategory)}
              className="w-full rounded-lg border border-slate-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 px-3.5 py-2.5 text-sm text-slate-900 dark:text-zinc-100 focus:border-emerald-600 focus:outline-none"
            >
              <option value={FoodCategory.Vegetarian}>{t.categories.Vegetarian}</option>
              <option value={FoodCategory.NonVegetarian}>{t.categories['Non-Vegetarian']}</option>
              <option value={FoodCategory.Snacks}>{t.categories.Snacks}</option>
              <option value={FoodCategory.Fruits}>{t.categories.Fruits}</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-zinc-300 mb-1.5">
            {t.forms.description} *
          </label>
          <textarea
            rows={3}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Describe meal items, packaging type, allergens, or serving notes..."
            className="w-full rounded-lg border border-slate-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 px-3.5 py-2.5 text-sm text-slate-900 dark:text-zinc-100 focus:border-emerald-600 focus:outline-none"
            required
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-zinc-300 mb-1.5">
              {t.forms.quantity} *
            </label>
            <input
              type="number"
              min="1"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              className="w-full rounded-lg border border-slate-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 px-3.5 py-2.5 text-sm font-mono text-slate-900 dark:text-zinc-100 focus:border-emerald-600 focus:outline-none"
              required
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-zinc-300 mb-1.5">
              {t.forms.unit} *
            </label>
            <select
              value={unit}
              onChange={(e) => setUnit(e.target.value as Donation['unit'])}
              className="w-full rounded-lg border border-slate-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 px-3.5 py-2.5 text-sm text-slate-900 dark:text-zinc-100 focus:border-emerald-600 focus:outline-none"
            >
              <option value="plates">plates</option>
              <option value="kg">kg</option>
              <option value="boxes">boxes</option>
              <option value="packets">packets</option>
              <option value="servings">servings</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-zinc-300 mb-1.5">
              {t.forms.preparedDate} *
            </label>
            <input
              type="datetime-local"
              value={preparedAt}
              onChange={(e) => setPreparedAt(e.target.value)}
              className="w-full rounded-lg border border-slate-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 px-3 py-2.5 text-xs font-mono text-slate-900 dark:text-zinc-100 focus:border-emerald-600 focus:outline-none"
              required
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-zinc-300 mb-1.5">
              {t.forms.expiryDate} *
            </label>
            <input
              type="datetime-local"
              value={expiresAt}
              onChange={(e) => setExpiresAt(e.target.value)}
              className="w-full rounded-lg border border-slate-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 px-3 py-2.5 text-xs font-mono text-slate-900 dark:text-zinc-100 focus:border-emerald-600 focus:outline-none"
              required
            />
          </div>
        </div>

        {/* Food Image Upload + Preview */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center pt-2 border-t border-slate-100 dark:border-zinc-800">
          <div className="md:col-span-4">
            <div className="aspect-[4/3] w-full overflow-hidden rounded-xl border border-slate-200 dark:border-zinc-700 bg-slate-100 dark:bg-zinc-800">
              <img
                src={imageUrl}
                alt="Food preview"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
          <div className="md:col-span-8 space-y-3">
            <label className="block text-xs font-semibold text-slate-700 dark:text-zinc-300">
              {t.forms.foodImage}
            </label>
            <label className="inline-flex items-center gap-2 cursor-pointer rounded-lg border border-slate-300 dark:border-zinc-700 bg-slate-50 dark:bg-zinc-950 px-4 py-2 text-xs font-semibold text-slate-700 dark:text-zinc-200 hover:bg-slate-100 dark:hover:bg-zinc-800">
              <ImagePlus className="w-4 h-4 text-emerald-700 dark:text-emerald-400" />
              <span>Upload Photo from Device</span>
              <input
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="sr-only"
              />
            </label>
            <div className="space-y-1">
              <p className="text-xs text-slate-500 dark:text-zinc-400">
                Or select a sample demonstration food photo:
              </p>
              <div className="flex flex-wrap gap-2">
                {PRESET_IMAGES.map((preset) => (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => setImageUrl(preset.url)}
                    className={`rounded-md border px-2.5 py-1 text-xs font-medium transition-colors ${
                      imageUrl === preset.url
                        ? 'border-emerald-600 bg-emerald-50 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
                        : 'border-slate-200 dark:border-zinc-700 text-slate-600 dark:text-zinc-300'
                    }`}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-zinc-300 mb-1.5">
              {t.forms.qualityDetails} *
            </label>
            <input
              type="text"
              value={qualityDetails}
              onChange={(e) => setQualityDetails(e.target.value)}
              className="w-full rounded-lg border border-slate-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 px-3.5 py-2.5 text-sm text-slate-900 dark:text-zinc-100 focus:border-emerald-600 focus:outline-none"
              required
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-zinc-300 mb-1.5">
              {t.forms.freshnessDetails} *
            </label>
            <input
              type="text"
              value={freshnessDetails}
              onChange={(e) => setFreshnessDetails(e.target.value)}
              className="w-full rounded-lg border border-slate-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 px-3.5 py-2.5 text-sm text-slate-900 dark:text-zinc-100 focus:border-emerald-600 focus:outline-none"
              required
            />
          </div>
        </div>

        {/* Donor & Pickup Location */}
        <div className="pt-4 border-t border-slate-100 dark:border-zinc-800 space-y-4">
          <h2 className="text-sm font-bold text-slate-900 dark:text-zinc-100">
            Donor Contact & Pickup Location
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-zinc-300 mb-1.5">
                {t.forms.donorName} *
              </label>
              <input
                type="text"
                value={donorName}
                onChange={(e) => setDonorName(e.target.value)}
                className="w-full rounded-lg border border-slate-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 px-3.5 py-2.5 text-sm text-slate-900 dark:text-zinc-100 focus:border-emerald-600 focus:outline-none"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-zinc-300 mb-1.5">
                {t.forms.contactNumber} *
              </label>
              <input
                type="tel"
                value={contactNumber}
                onChange={(e) => setContactNumber(e.target.value)}
                placeholder="10-digit phone number"
                className="w-full rounded-lg border border-slate-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 px-3.5 py-2.5 text-sm font-mono text-slate-900 dark:text-zinc-100 focus:border-emerald-600 focus:outline-none"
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
                {t.forms.district} *
              </label>
              <input
                type="text"
                value={district}
                onChange={(e) => setDistrict(e.target.value)}
                className="w-full rounded-lg border border-slate-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 px-3.5 py-2 text-sm text-slate-900 dark:text-zinc-100 focus:border-emerald-600 focus:outline-none"
                required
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
                {t.forms.pickupAddress} *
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
              value={pickupAddress}
              onChange={(e) => setPickupAddress(e.target.value)}
              placeholder="Building, street, landmark..."
              className="w-full rounded-lg border border-slate-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 px-3.5 py-2 text-sm text-slate-900 dark:text-zinc-100 focus:border-emerald-600 focus:outline-none"
              required
            />
            {gpsMsg && (
              <p className="mt-1 text-xs font-mono text-slate-500 dark:text-zinc-400">
                {gpsMsg}
              </p>
            )}
          </div>
        </div>

        <div className="flex justify-end pt-2">
          <button
            type="submit"
            className="rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white px-6 py-3 text-sm font-semibold transition-colors"
          >
            {t.forms.submitDonation}
          </button>
        </div>
      </form>
    </div>
  );
};
