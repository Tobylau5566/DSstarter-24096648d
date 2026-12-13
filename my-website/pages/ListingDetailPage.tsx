import { useMemo, useState } from "react";
import { Button } from "@/components/Button";
import { Card } from "@/components/Card";
import { DatePicker } from "@/components/DatePicker";
import { Dropdown } from "@/components/Dropdown";
import { Link } from "@/components/Link";
import { Search } from "@/components/Search";
import { StructuredList } from "@/components/StructuredList";
import { Text } from "@/components/Text";
import { Tile } from "@/components/Tile";
import SiteHeader from "../SiteHeader";
import SiteFooter from "../SiteFooter";
import "./ListingDetailPage.css";

const SAMPLE_LISTING = {
  title: "Seomyeon/Jeonpo Station 5min / Up to 8 guests / Private detached house / No stairs / Quiet stay",
  location: "Gangneung-si, South Korea",
  summaryTitle: "Entire home in Gangneung-si, South Korea",
  summaryDetails: "4 guests · 2 bedrooms · 2 beds · 2 bathrooms",
  rating: 4.98,
  reviewCount: 487,
  nightlyRateOld: 500,
  nightlyRate: 440,
  maxGuests: 3,
  hostName: "Sarah",
  hostInfo: "Superhost · 6 years hosting",
  description:
    "This is 'Stay 2572', located on the way to Anmok Coffee Street.\nWe will try to provide a complete 'rest' for our guests.\nStay 2572 provides a spacious private house space.\n(This is for 4 people)",
  highlights: [
    { title: "Top 10% of homes", text: "This home is highly ranked based on ratings, reviews and reliability." },
    { title: "Near Anmok Beach", text: "Anmok Beach is about an 8-min walk away, with the coast close by for a seaside outing." },
    { title: "Roomy home with a full kitchen", text: "A roomy private home with a full kitchen gives your group space to cook and settle in." },
    { title: "Guests praise the cleanliness", text: "Guests repeatedly praise the spotless rooms and thoughtful upkeep throughout the home." },
    { title: "Hosted by Sarah", text: "Superhost · 6 years hosting" },
  ],
  bedrooms: [
    { name: "Bedroom 1", bed: "1 queen bed" },
    { name: "Bedroom 2", bed: "1 queen bed" },
  ],
};

const photoGradients = [
  "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
  "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
  "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
  "linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)",
  "linear-gradient(135deg, #fa709a 0%, #fee140 100%)",
];

const guestItems = [
  { value: "1", label: "1 guest" },
  { value: "2", label: "2 guests" },
  { value: "3", label: "3 guests" },
];

export default function ListingDetailPage() {
  const [checkIn, setCheckIn] = useState("2027-01-22");
  const [checkOut, setCheckOut] = useState("2027-01-24");
  const [guests, setGuests] = useState("1");

  const nights = useMemo(() => {
    const start = new Date(checkIn);
    const end = new Date(checkOut);
    if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) return 0;
    const diff = Math.round((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
    return diff > 0 ? diff : 0;
  }, [checkIn, checkOut]);

  const subtotal = nights * SAMPLE_LISTING.nightlyRate;
  const discount = nights >= 5 ? -300 : 0;
  const cleaningFee = 200;
  const serviceFee = 0;
  const total = subtotal + discount + cleaningFee + serviceFee;

  const priceRows = [
    { id: "r1", cells: [`${SAMPLE_LISTING.nightlyRate} x ${nights} nights`, `$${subtotal}`] },
    { id: "r2", cells: ["Long stay discount", `-$${Math.abs(discount)}`] },
    { id: "r3", cells: ["Cleaning fee", `$${cleaningFee}`] },
    { id: "r4", cells: ["Service fee", `$${serviceFee}`] },
  ];

  return (
    <div className="ld-page">
      <SiteHeader />

      <section className="ld-gallery">
        <div className="ld-gallery__grid">
          {photoGradients.map((gradient, i) => (
            <div key={i} className={`ld-gallery__photo ld-gallery__photo--${i + 1}`} style={{ background: gradient }} />
          ))}
        </div>
      </section>

      <div className="ld-title-row">
        <Text as="h1" variant="title">{SAMPLE_LISTING.title}</Text>
        <div className="ld-title-row__actions">
          <Button variant="tertiary">Share</Button>
          <Button variant="tertiary">Save</Button>
        </div>
      </div>

      <section className="ld-summary">
        <Text as="h2" variant="title">{SAMPLE_LISTING.summaryTitle}</Text>
        <Text as="p" tone="secondary">{SAMPLE_LISTING.summaryDetails}</Text>
      </section>

      <section className="ld-favourite">
        <Text as="h3" variant="title">Guest favourite</Text>
        <Text as="p">One of the most loved homes on Airbnb, according to guests</Text>
        <Text as="p" variant="title">{SAMPLE_LISTING.rating} · {SAMPLE_LISTING.reviewCount} Reviews</Text>
      </section>

      <div className="ld-content">
        <div>
          <section className="ld-highlights">
            {SAMPLE_LISTING.highlights.map((h) => (
              <Tile key={h.title}>
                <Text as="h4" variant="title">{h.title}</Text>
                <Text as="p">{h.text}</Text>
              </Tile>
            ))}
          </section>

          <section className="ld-about">
            <Text as="h2" variant="title">About this place</Text>
            <Text as="p">{SAMPLE_LISTING.description}</Text>
            <Button variant="tertiary">Show more</Button>
          </section>

          <section className="ld-sleep">
            <Text as="h2" variant="title">Where you'll sleep</Text>
            <div className="ld-sleep__grid">
              {SAMPLE_LISTING.bedrooms.map((br) => (
                <Card key={br.name}>
                  <Text as="p" variant="title">{br.name}</Text>
                  <Text as="p" tone="secondary">{br.bed}</Text>
                </Card>
              ))}
            </div>
          </section>
        </div>

        <aside className="ld-reservation">
          <div className="ld-price">
            <span className="ld-price__old">
              <Text as="p" tone="secondary">${SAMPLE_LISTING.nightlyRateOld}</Text>
            </span>
            <div className="ld-price__row">
              <Text as="h3" variant="title">${SAMPLE_LISTING.nightlyRate}</Text>
              <Text as="p"> night</Text>
            </div>
          </div>

          <div className="ld-form">
            <div className="ld-form__dates">
              <DatePicker label="CHECK-IN" value={checkIn} onValueChange={setCheckIn} />
              <DatePicker label="CHECKOUT" value={checkOut} onValueChange={setCheckOut} />
            </div>

            <Dropdown
              label="GUESTS"
              items={guestItems}
              value={guests}
              onValueChange={setGuests}
            />

            <Link href="/booking" style={{ display: "block" }}>
              <Button variant="primary" size="l" style={{ width: "100%" }}>Reserve</Button>
            </Link>
            <p style={{ textAlign: "center" }}>
              <Text as="span" tone="secondary">You won't be charged yet</Text>
            </p>

            <div className="ld-form__price-lines">
              <StructuredList rows={priceRows} />
            </div>

            <div className="ld-form__total">
              <Text as="h4" variant="title">Total before taxes</Text>
              <Text as="h4" variant="title">${total}</Text>
            </div>

            <Link href="#" style={{ display: "block", textAlign: "center", marginTop: "12px" }}>
              Report listing
            </Link>
          </div>
        </aside>
      </div>
    </div>
  );
}
