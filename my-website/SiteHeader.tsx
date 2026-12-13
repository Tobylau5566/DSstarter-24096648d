import { Link } from "@/components/Link";
import { IconButton } from "@/components/IconButton";
import "./SiteHeader.css";

const GlobeIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <path d="M2 12h20" />
    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10A15.3 15.3 0 0 1 12 2z" />
  </svg>
);

const MenuIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <line x1="3" y1="6" x2="21" y2="6" />
    <line x1="3" y1="12" x2="21" y2="12" />
    <line x1="3" y1="18" x2="21" y2="18" />
  </svg>
);

export default function SiteHeader() {
  return (
    <header className="site-header">
      <Link href="/">Airbnb</Link>
      <div className="site-header__actions">
        <Link href="#">Become a Host</Link>
        <IconButton label="Change language" icon={<GlobeIcon />} />
        <IconButton label="Main menu" icon={<MenuIcon />} />
      </div>
    </header>
  );
}
