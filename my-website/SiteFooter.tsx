import { Link } from "@/components/Link";
import { Text } from "@/components/Text";
import "./SiteFooter.css";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer__grid">
        <div>
          <Text as="h3" variant="title">Support</Text>
          <div className="site-footer__links">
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
          <div className="site-footer__links">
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
          <div className="site-footer__links">
            <Link href="#">2026 Summer Release</Link>
            <Link href="#">Newsroom</Link>
            <Link href="#">Careers</Link>
            <Link href="#">Investors</Link>
            <Link href="#">Gift cards</Link>
            <Link href="#">Airbnb.org emergency stays</Link>
          </div>
        </div>
      </div>
      <div className="site-footer__bottom">
        <Text>{"\u00A9"} 2026 Airbnb, Inc.</Text>
        <div className="site-footer__legal">
          <Link href="#">Privacy</Link>
          <Link href="#">Terms</Link>
          <Link href="#">Your Privacy Choices</Link>
          <Text>English (US)</Text>
          <Text>{"\u20A9"} KRW</Text>
        </div>
      </div>
    </footer>
  );
}
