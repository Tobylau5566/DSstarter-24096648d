import React, { useMemo, useState } from "react";

export interface ListingData {
  id: string;
  title: string;
  location: string;
  rating: number;
  reviewCount: number;
  nightlyRate: number;
  cleaningFee: number;
  maxGuests: number;
  hostName: string;
  description: string;
  amenities: string[];
  images: string[];
}

const SAMPLE_LISTING: ListingData = {
  id: "stay-101",
  title: "Sunlit Studio Apartment Near Transit",
  location: "Central District, Hong Kong",
  rating: 4.92,
  reviewCount: 48,
  nightlyRate: 980,
  cleaningFee: 180,
  maxGuests: 4,
  hostName: "Alex",
  description:
    "Bright, quiet apartment with natural light, easy transit access, and everything needed for a short city stay.",
  amenities: ["High-speed Wi-Fi", "Air conditioning", "Self check-in", "Kitchenette", "Washer"],
  images: [
    "https://placehold.co/800x500?text=Living+Area",
    "https://placehold.co/400x250?text=Bedroom",
    "https://placehold.co/400x250?text=Kitchen",
  ],
};

interface ListingDetailDraftProps {
  listing?: ListingData;
  onProceedToConfirm?: (payload: {
    listing: ListingData;
    checkIn: string;
    checkOut: string;
    guests: number;
    nights: number;
    total: number;
  }) => void;
}

export default function ListingDetailDraft({
  listing = SAMPLE_LISTING,
  onProceedToConfirm,
}: ListingDetailDraftProps) {
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [isSaved, setIsSaved] = useState(false);
  const [showAllAmenities, setShowAllAmenities] = useState(false);
  const [checkIn, setCheckIn] = useState("2026-12-20");
  const [checkOut, setCheckOut] = useState("2026-12-23");
  const [guests, setGuests] = useState(2);
  const [errorMsg, setErrorMsg] = useState("");

  const nights = useMemo(() => {
    const start = new Date(checkIn);
    const end = new Date(checkOut);
    if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) return 0;
    const diffDays = Math.round((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
    return diffDays > 0 ? diffDays : 0;
  }, [checkIn, checkOut]);

  const subtotal = nights * listing.nightlyRate;
  const total = nights > 0 ? subtotal + listing.cleaningFee : 0;

  const visibleAmenities = showAllAmenities ? listing.amenities : listing.amenities.slice(0, 3);

  const handleReserve = (e: React.FormEvent) => {
    e.preventDefault();
    if (nights <= 0) {
      setErrorMsg("Check-out date must be later than check-in date.");
      return;
    }
    setErrorMsg("");
    onProceedToConfirm?.({
      listing,
      checkIn,
      checkOut,
      guests,
      nights,
      total,
    });
  };

  return (
    <main className="max-w-5xl mx-auto p-6 space-y-6">
      <header className="flex items-center justify-between border-b pb-4">
        <a href="#home" className="text-sm underline">
          ← Back to Home
        </a>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setIsSaved((prev) => !prev)}
            className="px-3 py-1.5 border rounded"
          >
            {isSaved ? "♥ Saved" : "♡ Save"}
          </button>
        </div>
      </header>

      <section className="space-y-1">
        <h1 className="text-2xl font-semibold">{listing.title}</h1>
        <p className="text-sm text-gray-600">
          ★ {listing.rating} ({listing.reviewCount} reviews) · {listing.location}
        </p>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-3">
        <div className="md:col-span-2">
          <img
            src={listing.images[selectedImageIndex] || listing.images[0]}
            alt={listing.title}
            className="w-full h-72 object-cover rounded"
          />
        </div>
        <div className="flex md:flex-col gap-2">
          {listing.images.map((imgUrl, idx) => (
            <button
              key={imgUrl}
              type="button"
              onClick={() => setSelectedImageIndex(idx)}
              className={`border rounded overflow-hidden text-left ${
                selectedImageIndex === idx ? "ring-2 ring-black" : ""
              }`}
            >
              <img src={imgUrl} alt={`View ${idx + 1}`} className="w-full h-24 object-cover" />
            </button>
          ))}
        </div>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <section className="md:col-span-2 space-y-6">
          <div>
            <h2 className="text-lg font-medium">Hosted by {listing.hostName}</h2>
            <p className="mt-2 text-gray-700">{listing.description}</p>
          </div>

          <div className="space-y-2">
            <h3 className="text-base font-medium">What this place offers</h3>
            <ul className="list-disc pl-5 space-y-1">
              {visibleAmenities.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            {listing.amenities.length > 3 && (
              <button
                type="button"
                onClick={() => setShowAllAmenities((prev) => !prev)}
                className="text-sm underline mt-1"
              >
                {showAllAmenities ? "Show less" : `Show all ${listing.amenities.length} amenities`}
              </button>
            )}
          </div>
        </section>

        <aside className="border rounded-lg p-5 space-y-4 h-fit">
          <div className="flex items-baseline justify-between">
            <span className="text-xl font-semibold">${listing.nightlyRate}</span>
            <span className="text-sm text-gray-500">/ night</span>
          </div>

          <form onSubmit={handleReserve} className="space-y-3">
            <div className="grid grid-cols-2 gap-2">
              <label className="text-xs space-y-1">
                <span>Check-in</span>
                <input
                  type="date"
                  value={checkIn}
                  onChange={(e) => setCheckIn(e.target.value)}
                  className="w-full border rounded p-2 text-sm"
                />
              </label>
              <label className="text-xs space-y-1">
                <span>Check-out</span>
                <input
                  type="date"
                  value={checkOut}
                  onChange={(e) => setCheckOut(e.target.value)}
                  className="w-full border rounded p-2 text-sm"
                />
              </label>
            </div>

            <div className="flex items-center justify-between border rounded p-2">
              <span className="text-sm">Guests (max {listing.maxGuests})</span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setGuests((g) => Math.max(1, g - 1))}
                  className="px-2 py-0.5 border rounded"
                >
                  -
                </button>
                <span>{guests}</span>
                <button
                  type="button"
                  onClick={() => setGuests((g) => Math.min(listing.maxGuests, g + 1))}
                  className="px-2 py-0.5 border rounded"
                >
                  +
                </button>
              </div>
            </div>

            {errorMsg && <p className="text-xs text-red-600">{errorMsg}</p>}

            <button
              type="submit"
              className="w-full py-2.5 rounded bg-black text-white font-medium"
            >
              Reserve
            </button>
          </form>

          {nights > 0 && (
            <div className="border-t pt-3 space-y-1.5 text-sm">
              <div className="flex justify-between">
                <span>
                  ${listing.nightlyRate} × {nights} nights
                </span>
                <span>${subtotal}</span>
              </div>
              <div className="flex justify-between">
                <span>Cleaning fee</span>
                <span>${listing.cleaningFee}</span>
              </div>
              <div className="flex justify-between font-semibold border-t pt-2">
                <span>Total</span>
                <span>${total}</span>
              </div>
            </div>
          )}
        </aside>
      </div>
    </main>
  );
}
