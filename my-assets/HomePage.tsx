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

const stays = Array(12).fill({
  location: "Groveland, California",
  area: "Yosemite National Park",
  dates: "Oct 23 - 28",
  price: "$289",
  rating: "4.91",
});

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

const guestOptions = [
  { value: "1", label: "1 guest" },
  { value: "2", label: "2 guests" },
  { value: "3", label: "3 guests" },
  { value: "4", label: "4 guests" },
];

export default function HomePage() {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredStays = searchQuery
    ? stays.filter((s) => s.location.toLowerCase().includes(searchQuery.toLowerCase()))
    : stays;

  return (
    <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 80px" }}>
      <header style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "20px 0" }}>
        <Link href="/">Airbnb</Link>
        <div style={{ display: "flex", gap: "16px", alignItems: "center" }}>
          <Link href="#">Become a Host</Link>
          <IconButton label="Change language" />
          <IconButton label="Main menu" />
        </div>
      </header>

      <section style={{ padding: "80px 0" }}>
        <Text as="h1" variant="title">Start Your Trip with Airbnb</Text>
        <Tabs items={serviceTabs} label="Service categories" />
        <div style={{ display: "flex", gap: "16px", marginTop: "32px" }}>
          <Search placeholder="Search destinations" label="Where" />
          <DatePicker label="Check-in" />
          <DatePicker label="Check-out" />
          <Dropdown label="Who" placeholder="Add guests" items={guestOptions} />
          <IconButton label="Search" />
        </div>
      </section>

      <section style={{ padding: "40px 0" }}>
        <Text as="h2" variant="title">Your reservations</Text>
        <div style={{ display: "flex", gap: "23px", overflowX: "auto", marginTop: "20px" }}>
          {Array(4).fill(null).map((_, i) => (
            <Card key={i} style={{ minWidth: "250px" }}>
              <Text>Your reservation</Text>
              <Badge tone="danger">CANCELED</Badge>
              <Text>tiny house, tiny farm</Text>
              <Text>Reservation code: XMPQKAPZ6D</Text>
            </Card>
          ))}
        </div>
      </section>

      <section style={{ padding: "40px 0" }}>
        <Text as="h2" variant="title">Stay in Seoul</Text>
        <div style={{ display: "flex", gap: "20px", marginTop: "20px" }}>
          <Tag>Hotels</Tag>
          <Tag>Motel</Tag>
          <Tag>Guesthouse</Tag>
          <Tag>Resort</Tag>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "22px", marginTop: "20px" }}>
          {filteredStays.map((stay, i) => (
            <Card key={i}>
              <Text>{stay.location}</Text>
              <Text>{stay.area}</Text>
              <Text>{stay.dates}</Text>
              <Text>{stay.price} night</Text>
              <Text>{stay.rating}</Text>
            </Card>
          ))}
        </div>
        {filteredStays.length === 0 && <Text>No stays found.</Text>}
      </section>

      <section style={{ padding: "40px 0" }}>
        <Text as="h2" variant="title">Inspiration for future getaways</Text>
        <Tabs items={inspirationTabs} label="Inspiration categories" />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(6, 1fr)", gap: "16px", marginTop: "20px" }}>
          {inspirationPlaces.map((item, i) => (
            <div key={i}>
              <Link href="#">{item.place}</Link>
              <Text variant="body-sm">{item.type}</Text>
            </div>
          ))}
        </div>
        <Button variant="tertiary" style={{ marginTop: "20px" }}>Show more</Button>
      </section>

      <footer style={{ padding: "48px 0", borderTop: "1px solid #eee" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "40px" }}>
          <div>
            <Text as="h3" variant="title">Support</Text>
            <div style={{ display: "flex", flexDirection: "column", gap: "8px", marginTop: "12px" }}>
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
            <div style={{ display: "flex", flexDirection: "column", gap: "8px", marginTop: "12px" }}>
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
            <div style={{ display: "flex", flexDirection: "column", gap: "8px", marginTop: "12px" }}>
              <Link href="#">2026 Summer Release</Link>
              <Link href="#">Newsroom</Link>
              <Link href="#">Careers</Link>
              <Link href="#">Investors</Link>
              <Link href="#">Gift cards</Link>
              <Link href="#">Airbnb.org emergency stays</Link>
            </div>
          </div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: "40px", paddingTop: "20px", borderTop: "1px solid #eee" }}>
          <Text>© 2026 Airbnb, Inc.</Text>
          <div style={{ display: "flex", gap: "16px" }}>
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
