import { useState } from "react";
import { Button } from "@/components/Button";
import { Card } from "@/components/Card";
import { Tabs } from "@/components/Tabs";
import { Tag } from "@/components/Tag";
import { Link } from "@/components/Link";
import { Search } from "@/components/Search";
import { IconButton } from "@/components/IconButton";
import { Text } from "@/components/Text";
import { Badge } from "@/components/Badge";
import { DatePicker } from "@/components/DatePicker";
import { Dropdown } from "@/components/Dropdown";
import SiteHeader from "../SiteHeader";
import SiteFooter from "../SiteFooter";
import "./HomePage.css";

const stays = [
  { location: "Groveland, California", area: "Yosemite National Park", dates: "Oct 23 – 28", price: "$289", rating: "4.91", type: "Tiny house" },
  { location: "Joshua Tree, California", area: "Joshua Tree National Park", dates: "Nov 5 – 10", price: "$195", rating: "4.87", type: "Desert cabin" },
  { location: "Lake Tahoe, Nevada", area: "Lake Tahoe", dates: "Dec 1 – 6", price: "$420", rating: "4.95", type: "Chalet" },
  { location: "Sedona, Arizona", area: "Red Rock Country", dates: "Jan 12 – 17", price: "$310", rating: "4.93", type: "Adobe villa" },
  { location: "Asheville, North Carolina", area: "Blue Ridge Mountains", dates: "Feb 8 – 13", price: "$175", rating: "4.88", type: "Mountain cottage" },
  { location: "Key West, Florida", area: "Florida Keys", dates: "Mar 3 – 8", price: "$355", rating: "4.90", type: "Conch house" },
  { location: "Bend, Oregon", area: "High Desert", dates: "Mar 20 – 25", price: "$230", rating: "4.86", type: "Modern loft" },
  { location: "Savannah, Georgia", area: "Historic District", dates: "Apr 2 – 7", price: "$198", rating: "4.92", type: "Historic townhouse" },
  { location: "Santa Fe, New Mexico", area: "Santa Fe County", dates: "Apr 15 – 20", price: "$265", rating: "4.89", type: "Pueblo adobe" },
  { location: "Bar Harbor, Maine", area: "Acadia National Park", dates: "May 10 – 15", price: "$340", rating: "4.94", type: "Coastal cottage" },
  { location: "Moab, Utah", area: "Arches National Park", dates: "Jun 1 – 6", price: "$210", rating: "4.85", type: "Sandstone studio" },
  { location: "Stowe, Vermont", area: "Mount Mansfield", dates: "Jul 8 – 13", price: "$385", rating: "4.96", type: "Ski lodge" },
];

const gradients = [
  "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
  "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
  "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
  "linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)",
  "linear-gradient(135deg, #fa709a 0%, #fee140 100%)",
  "linear-gradient(135deg, #a18cd1 0%, #fbc2eb 100%)",
  "linear-gradient(135deg, #fccb90 0%, #d57eeb 100%)",
  "linear-gradient(135deg, #e0c3fc 0%, #8ec5fc 100%)",
  "linear-gradient(135deg, #f5576c 0%, #ff6f91 100%)",
  "linear-gradient(135deg, #89f7fe 0%, #66a6ff 100%)",
  "linear-gradient(135deg, #fddb92 0%, #d1fdff 100%)",
  "linear-gradient(135deg, #c1dfc4 0%, #deecdd 100%)",
];

const serviceTabs = [
  { id: "all", label: "All", content: null },
  { id: "homes", label: "Homes", content: null },
  { id: "hotels", label: "Hotels", content: null },
  { id: "experiences", label: "Experience", content: null },
  { id: "services", label: "Services", content: null },
];

const inspirationTabs = [
  { id: "popular", label: "Popular", content: null },
  { id: "arts", label: "Arts & culture", content: null },
  { id: "beach", label: "Beach", content: null },
  { id: "mountains", label: "Mountains", content: null },
  { id: "outdoors", label: "Outdoors", content: null },
  { id: "things", label: "Things to do", content: null },
  { id: "tips", label: "Travel tips & inspiration", content: null },
  { id: "apartments", label: "Airbnb-friendly apartments", content: null },
];

const inspirationPlaces = [
  { place: "Washington", type: "Apartment rentals" },
  { place: "West Palm Beach", type: "Cottage rentals" },
  { place: "Savannah", type: "Villa rentals" },
  { place: "Manhattan", type: "Vacation rentals" },
  { place: "Kansas City", type: "Apartment rentals" },
  { place: "Destin", type: "House rentals" },
  { place: "Amsterdam", type: "Cabin rentals" },
  { place: "St. Petersburg", type: "Vacation rentals" },
  { place: "Las Vegas", type: "House rentals" },
  { place: "Cartagena", type: "Villa rentals" },
  { place: "Milan", type: "Condo rentals" },
  { place: "Pocono Mountains", type: "Monthly Rentals" },
  { place: "Sacramento", type: "Apartment rentals" },
  { place: "Jersey City", type: "House rentals" },
  { place: "Broken Bow", type: "Cottage rentals" },
  { place: "Osaka", type: "House rentals" },
  { place: "Sarasota", type: "House rentals" },
];

const guestOptions = [
  { value: "1", label: "1 guest" },
  { value: "2", label: "2 guests" },
  { value: "3", label: "3 guests" },
  { value: "4", label: "4 guests" },
];

const SearchIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <circle cx="11" cy="11" r="7" />
    <line x1="16.5" y1="16.5" x2="21" y2="21" />
  </svg>
);

export default function HomePage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [serviceTab, setServiceTab] = useState("all");

  const filteredStays = searchQuery
    ? stays.filter((s) => s.location.toLowerCase().includes(searchQuery.toLowerCase()))
    : stays;

  const displayedStays = serviceTab === "all"
    ? filteredStays
    : filteredStays.filter((_, i) => {
        const perTab = Math.ceil(filteredStays.length / 4);
        const tabIdx = ["all", "homes", "hotels", "experiences", "services"].indexOf(serviceTab);
        return i >= (tabIdx - 1) * perTab && i < tabIdx * perTab;
      });

  return (
    <div className="hp-container">
      <SiteHeader />

      <section className="hp-hero">
        <Text as="h1" variant="title">Start Your Trip with Airbnb</Text>
        <Tabs items={serviceTabs} label="Service categories" onTabChange={setServiceTab} />
        <div className="hp-search-row">
          <Search placeholder="Search destinations" label="Where" onChange={(e) => setSearchQuery(e.target.value)} />
          <DatePicker label="Check-in" />
          <DatePicker label="Check-out" />
          <Dropdown label="Who" placeholder="Add guests" items={guestOptions} />
          <IconButton label="Search" icon={<SearchIcon />} />
        </div>
      </section>

      <section className="hp-section">
        <Text as="h2" variant="title">Your reservations</Text>
        <div className="hp-reservations-row">
          {Array(4).fill(null).map((_, i) => (
            <Card key={i}>
              <Text>Your reservation</Text>
              <Badge tone="danger">CANCELED</Badge>
              <Text>tiny house, tiny farm</Text>
              <Text>Reservation code: XMPQKAPZ6D</Text>
            </Card>
          ))}
        </div>
      </section>

      <section className="hp-section">
        <Text as="h2" variant="title">Stay in Seoul</Text>
        <div style={{ display: "flex", gap: "20px", marginTop: "20px" }}>
          <Tag>Hotels</Tag>
          <Tag>Motel</Tag>
          <Tag>Guesthouse</Tag>
          <Tag>Resort</Tag>
        </div>
        <div className="hp-stays-grid">
          {displayedStays.map((stay, i) => (
            <Card key={stay.location}>
              <div className="hp-card-photo" style={{ background: gradients[i % gradients.length] }} />
              <Text as="h3" variant="title">{stay.type}</Text>
              <Text>{stay.location}</Text>
              <Text variant="body-sm" tone="secondary">{stay.area}</Text>
              <Text variant="body-sm">{stay.dates}</Text>
              <div className="hp-card-row">
                <Text variant="title">{stay.price} <Text as="span" variant="body-sm" tone="secondary">night</Text></Text>
                <Text variant="body-sm">★ {stay.rating}</Text>
              </div>
            </Card>
          ))}
        </div>
        {displayedStays.length === 0 && <Text>No stays found.</Text>}
      </section>

      <section className="hp-section">
        <Text as="h2" variant="title">Inspiration for future getaways</Text>
        <Tabs items={inspirationTabs} label="Inspiration categories" />
        <div className="hp-inspiration-grid">
          {inspirationPlaces.map((item, i) => (
            <div key={i}>
              <Link href="#">{item.place}</Link>
              <Text variant="body-sm">{item.type}</Text>
            </div>
          ))}
        </div>
        <Button variant="tertiary" style={{ marginTop: "20px" }}>Show more</Button>
      </section>

      <footer className="hp-footer">
        <div className="hp-footer__grid">
          <div>
            <Text as="h3" variant="title">Support</Text>
            <div className="hp-footer__links">
              <Link href="#">Help Center</Link>
              <Link href="#">Get help with a safety issue</Link>
              <Link href="#">AirCover</Link>
              <Link href="#">Travel insurance</Link>
              <Link href="#">Anti-discrimination</Link>
              <Link href="#">Disability support</Link>
              <Link href="#">Cancellation options</Link>
              <Link href="#">Report neighborhood concern</Link>
            </div>
          </div>
          <div>
            <Text as="h3" variant="title">Hosting</Text>
            <div className="hp-footer__links">
              <Link href="#">Airbnb your home</Link>
              <Link href="#">Airbnb your hotel</Link>
              <Link href="#">Airbnb your experience</Link>
              <Link href="#">Airbnb your service</Link>
              <Link href="#">AirCover for Hosts</Link>
              <Link href="#">Earnings Protection</Link>
              <Link href="#">Hosting resources</Link>
              <Link href="#">Community Center</Link>
              <Link href="#">Hosting responsibly</Link>
              <Link href="#">Airbnb-friendly apartments</Link>
              <Link href="#">Join a free hosting class</Link>
              <Link href="#">Find a co-host</Link>
              <Link href="#">Refer a host</Link>
            </div>
          </div>
          <div>
            <Text as="h3" variant="title">Airbnb</Text>
            <div className="hp-footer__links">
              <Link href="#">2026 Summer Release</Link>
              <Link href="#">Newsroom</Link>
              <Link href="#">Careers</Link>
              <Link href="#">Investors</Link>
              <Link href="#">Gift cards</Link>
              <Link href="#">Airbnb.org emergency stays</Link>
            </div>
          </div>
        </div>
        <div className="hp-footer__bottom">
          <Text>© 2026 Airbnb, Inc.</Text>
          <div className="hp-footer__legal">
            <Link href="#">Privacy</Link>
            <Link href="#">Terms</Link>
            <Link href="#">Your Privacy Choices</Link>
            <Text>English (US)</Text>
            <Text>₩ KRW</Text>
          </div>
        </div>
      </footer>
    </div>
  );
}
