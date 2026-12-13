import { useState } from "react";
import { Button } from "@/components/Button";
import { Checkbox } from "@/components/Checkbox";
import { Link } from "@/components/Link";
import { Notification } from "@/components/Notification";
import { RadioButton } from "@/components/RadioButton";
import { Text } from "@/components/Text";
import { TextInput } from "@/components/TextInput";
import SiteHeader from "../SiteHeader";
import SiteFooter from "../SiteFooter";
import "./BookingConfirmationPage.css";

const paymentOptions = [
  { value: "now", label: "Pay $340.91 now" },
  { value: "later", label: "Pay $0 now · $340.91 charged on 13 Jan 2027. No extra fees." },
  { value: "klarna", label: "Pay in 3 payments with Klarna · 3 payments of $113.63 each (0% APR). 18+, T&C apply" },
];

const listing = {
  name: "STAY 2572",
  rating: 4.98,
  reviewCount: 487,
  nights: 2,
  pricePerNight: 170.46,
  total: 340.91,
  dates: "22–24 Jan 2027",
  guests: "1 adult",
};

export default function BookingConfirmationPage() {
  const [payment, setPayment] = useState("now");

  const priceLines = [
    { id: "r1", cells: [`${listing.nights} nights x $${listing.pricePerNight}`, `$${listing.total}`] },
  ];

  return (
    <div className="bc-page">
      <SiteHeader />

      <div className="bc-title-row">
        <Link href="/listing">← Back</Link>
        <Text as="h1" variant="title">Confirm and pay</Text>
      </div>

      <div className="bc-layout">
        <div className="bc-form">
          <section className="bc-step">
            <Text as="h2" variant="title">1. Choose when to pay</Text>
            <div className="bc-step__options">
              <RadioButton
                name="payment"
                items={paymentOptions}
                selected={payment}
                onSelectedChange={setPayment}
                orientation="vertical"
              />
            </div>
            <Button variant="primary" size="l">Next</Button>
          </section>

          <section className="bc-step">
            <Text as="h2" variant="title">2. Add a payment method</Text>
            <div className="bc-form__fields">
              <TextInput label="Card number" placeholder="1234 5678 9012 3456" />
              <TextInput label="Name on card" placeholder="Full name" />
              <div className="bc-form__row">
                <TextInput label="Expiration date" placeholder="MM/YY" />
                <TextInput label="CVV" placeholder="123" />
              </div>
              <TextInput label="Billing address" placeholder="Street address" />
              <div className="bc-form__row">
                <TextInput label="City" placeholder="City" />
                <TextInput label="ZIP code" placeholder="10001" />
              </div>
            </div>
          </section>

          <section className="bc-step">
            <Text as="h2" variant="title">3. Review your reservation</Text>
            <div className="bc-review">
              <div className="bc-review__row">
                <Text tone="secondary">Dates</Text>
                <Text>{listing.dates}</Text>
              </div>
              <div className="bc-review__row">
                <Text tone="secondary">Guests</Text>
                <Text>{listing.guests}</Text>
              </div>
            </div>
            <Checkbox label="I agree to the cancellation policy and ground rules." />
          </section>

          <Button variant="primary" size="l" className="bc-confirm-btn">Confirm and pay</Button>
        </div>

        <aside className="bc-summary">
          <Text as="h3" variant="title">{listing.name}</Text>
          <Text as="p">★ {listing.rating} ({listing.reviewCount})</Text>
          <Text as="p">Guest favourite</Text>

          <div className="bc-summary__cancellation">
            <Text as="p" variant="title">Free cancellation</Text>
            <Text as="p">Cancel before 21 January for a full refund.</Text>
          </div>

          <Link href="#">Full policy</Link>

          <div className="bc-summary__row">
            <div>
              <Text as="p" tone="secondary">Dates</Text>
              <Text as="p">{listing.dates}</Text>
            </div>
            <Button variant="tertiary">Change</Button>
          </div>

          <div className="bc-summary__row">
            <div>
              <Text as="p" tone="secondary">Guests</Text>
              <Text as="p">{listing.guests}</Text>
            </div>
            <Button variant="tertiary">Change</Button>
          </div>

          <div className="bc-summary__row bc-summary__row--bordered">
            <Text as="h4" variant="title">Price details</Text>
          </div>

          <div className="bc-summary__price-line">
            <Text as="p">{listing.nights} nights x ${listing.pricePerNight}</Text>
            <Text as="p">${listing.total}</Text>
          </div>

          <div className="bc-summary__row bc-summary__row--bordered">
            <Text as="h4" variant="title">Total</Text>
            <Text as="h4" variant="title">${listing.total}</Text>
          </div>

          <Link href="#">Price breakdown</Link>
        </aside>
      </div>

      <section className="bc-notice">
        <Notification tone="info">
          Rare find! This place is usually booked
        </Notification>
      </section>

      <SiteFooter />
    </div>
  );
}
