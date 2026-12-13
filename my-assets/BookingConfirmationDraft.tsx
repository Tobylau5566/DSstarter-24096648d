import React, { useState } from "react";

export interface BookingSummaryProps {
  listingTitle?: string;
  location?: string;
  imageUrl?: string;
  checkIn?: string;
  checkOut?: string;
  guests?: number;
  nights?: number;
  nightlyRate?: number;
  cleaningFee?: number;
  total?: number;
}

export default function BookingConfirmationDraft({
  listingTitle = "Sunlit Studio Apartment Near Transit",
  location = "Central District, Hong Kong",
  imageUrl = "https://placehold.co/400x260?text=Booked+Stay",
  checkIn = "2026-12-20",
  checkOut = "2026-12-23",
  guests = 2,
  nights = 3,
  nightlyRate = 980,
  cleaningFee = 180,
  total = 3120,
}: BookingSummaryProps) {
  const [guestName, setGuestName] = useState("");
  const [guestEmail, setGuestEmail] = useState("");
  const [specialNote, setSpecialNote] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("Card");
  const [isConfirmed, setIsConfirmed] = useState(false);
  const [validationError, setValidationError] = useState("");
  const [bookingCode] = useState(() => `BK-${Math.floor(100000 + Math.random() * 900000)}`);

  const handleConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestName.trim() || !guestEmail.trim()) {
      setValidationError("Please enter your name and email address to confirm.");
      return;
    }
    setValidationError("");
    setIsConfirmed(true);
  };

  return (
    <main className="max-w-4xl mx-auto p-6 space-y-6">
      <header className="flex items-center justify-between border-b pb-4">
        <a href="#listing" className="text-sm underline">
          ← Back to Listing
        </a>
        <span className="text-xs text-gray-500">Reference: {bookingCode}</span>
      </header>

      {isConfirmed ? (
        <section className="border rounded-lg p-6 space-y-4 bg-gray-50">
          <h1 className="text-2xl font-semibold">Booking Confirmed</h1>
          <p className="text-sm text-gray-700">
            Your reservation for <strong>{listingTitle}</strong> ({checkIn} to {checkOut}, {guests}{" "}
            guests) is confirmed under <strong>{guestName}</strong> ({guestEmail}).
          </p>
          <p className="text-sm font-medium">Total Paid: ${total}</p>
          {specialNote && (
            <p className="text-xs text-gray-600">Note for host: {specialNote}</p>
          )}
          <div className="pt-2 flex gap-3">
            <a href="#home" className="px-4 py-2 rounded bg-black text-white text-sm">
              Return to Home
            </a>
          </div>
        </section>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <form onSubmit={handleConfirm} className="md:col-span-2 space-y-4">
            <h1 className="text-2xl font-semibold">Confirm and pay</h1>

            <div className="space-y-1">
              <label className="block text-sm font-medium">Full name</label>
              <input
                type="text"
                value={guestName}
                onChange={(e) => setGuestName(e.target.value)}
                placeholder="Enter guest name"
                className="w-full border rounded p-2 text-sm"
              />
            </div>

            <div className="space-y-1">
              <label className="block text-sm font-medium">Email address</label>
              <input
                type="email"
                value={guestEmail}
                onChange={(e) => setGuestEmail(e.target.value)}
                placeholder="name@example.com"
                className="w-full border rounded p-2 text-sm"
              />
            </div>

            <div className="space-y-1">
              <label className="block text-sm font-medium">Payment method</label>
              <select
                value={paymentMethod}
                onChange={(e) => setPaymentMethod(e.target.value)}
                className="w-full border rounded p-2 text-sm"
              >
                <option value="Card">Credit / Debit Card</option>
                <option value="DigitalWallet">Digital Wallet</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="block text-sm font-medium">Message or arrival notes (optional)</label>
              <textarea
                rows={3}
                value={specialNote}
                onChange={(e) => setSpecialNote(e.target.value)}
                placeholder="Estimated arrival time or special requests"
                className="w-full border rounded p-2 text-sm"
              />
            </div>

            <p className="text-xs text-gray-500">
              Free cancellation before check-in window closes; review house rules before submitting.
            </p>

            {validationError && <p className="text-xs text-red-600">{validationError}</p>}

            <button
              type="submit"
              className="px-5 py-2.5 rounded bg-black text-white font-medium"
            >
              Confirm Booking
            </button>
          </form>

          <aside className="border rounded-lg p-4 space-y-4 h-fit">
            <div className="flex gap-3">
              <img src={imageUrl} alt={listingTitle} className="w-24 h-20 object-cover rounded" />
              <div>
                <h2 className="text-sm font-semibold">{listingTitle}</h2>
                <p className="text-xs text-gray-500">{location}</p>
                <p className="text-xs text-gray-600 mt-1">
                  {checkIn} → {checkOut} · {guests} guests
                </p>
              </div>
            </div>

            <div className="border-t pt-3 space-y-1.5 text-sm">
              <div className="flex justify-between">
                <span>
                  ${nightlyRate} × {nights} nights
                </span>
                <span>${nightlyRate * nights}</span>
              </div>
              <div className="flex justify-between">
                <span>Cleaning fee</span>
                <span>${cleaningFee}</span>
              </div>
              <div className="flex justify-between font-semibold border-t pt-2">
                <span>Total</span>
                <span>${total}</span>
              </div>
            </div>
          </aside>
        </div>
      )}
    </main>
  );
}
