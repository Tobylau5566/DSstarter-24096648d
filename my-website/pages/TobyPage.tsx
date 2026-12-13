import { useState } from "react";
import { Button } from "@/components/Button";
import { Card } from "@/components/Card";
import { Badge } from "@/components/Badge";
import "./TobyPage.css";

const FishIcon = () => (<svg viewBox="0 0 24 24" width="24" height="24" fill="none"><path d="M2 12c3-4 7-6 10-6s5 2 7 4c1 1 2 1 3 0-1 3-3 5-6 6s-6 1-8 0-4-2-6-4z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/><circle cx="16" cy="11" r="1" fill="currentColor"/></svg>);
const PlantIcon = ({size=24}) => (<svg viewBox="0 0 24 24" width={size} height={size} fill="none"><path d="M12 22V12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/><path d="M12 12c-3-1-5-4-5-7 3 0 5 2 5 7z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/><path d="M12 14c3-1 5-4 5-7-3 0-5 2-5 7z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/></svg>);
const DropIcon = () => (<svg viewBox="0 0 24 24" width="24" height="24" fill="none"><path d="M12 3s-6 7-6 12a6 6 0 0012 0c0-5-6-12-6-12z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/></svg>);
const BottleIcon = () => (<svg viewBox="0 0 24 24" width="28" height="28" fill="none"><path d="M9 4h6v3l2 4v9a2 2 0 01-2 2H9a2 2 0 01-2-2v-9l2-4V4z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/><path d="M9 4h6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>);
const TeaIcon = () => (<svg viewBox="0 0 24 24" width="28" height="28" fill="none"><path d="M4 8h12v6a4 4 0 01-4 4H8a4 4 0 01-4-4V8z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/><path d="M16 10h1a2 2 0 010 4h-1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>);
const CupIcon = () => (<svg viewBox="0 0 24 24" width="28" height="28" fill="none"><rect x="5" y="6" width="10" height="12" rx="2" stroke="currentColor" strokeWidth="1.5"/><path d="M15 9h2a2 2 0 010 4h-2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>);
const BeerIcon = () => (<svg viewBox="0 0 24 24" width="28" height="28" fill="none"><rect x="5" y="6" width="10" height="14" rx="1" stroke="currentColor" strokeWidth="1.5"/><path d="M15 9h2a2 2 0 012 2v2a2 2 0 01-2 2h-2" stroke="currentColor" strokeWidth="1.5"/></svg>);
const HomeIcon = () => (<svg viewBox="0 0 24 24" width="22" height="22" fill="none"><path d="M3 12l9-9 9 9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/><path d="M5 10v10a1 1 0 001 1h4v-6h4v6h4a1 1 0 001-1V10" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/></svg>);
const ChartIcon = () => (<svg viewBox="0 0 24 24" width="22" height="22" fill="none"><path d="M4 20V10M10 20V4M16 20v-6M22 20H2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>);
const ShopIcon = () => (<svg viewBox="0 0 24 24" width="22" height="22" fill="none"><path d="M3 7l2-4h14l2 4" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/><path d="M3 7v12a2 2 0 002 2h14a2 2 0 002-2V7" stroke="currentColor" strokeWidth="1.5"/><path d="M9 11a3 3 0 006 0" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>);
const UserIcon = () => (<svg viewBox="0 0 24 24" width="22" height="22" fill="none"><circle cx="12" cy="8" r="4" stroke="currentColor" strokeWidth="1.5"/><path d="M4 21c0-4 4-7 8-7s8 3 8 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>);
const FishPondIcon = () => (<svg viewBox="0 0 24 24" width="22" height="22" fill="none"><path d="M2 16c3-2 6-3 10-3s7 1 10 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/><path d="M2 12c3-2 6-3 10-3s7 1 10 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.5"/></svg>);
const ChevronRight = () => (<svg viewBox="0 0 16 16" width="16" height="16" fill="none"><path d="M6 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>);
const WalletIcon = () => (<svg viewBox="0 0 24 24" width="20" height="20" fill="none"><rect x="3" y="6" width="18" height="13" rx="2" stroke="currentColor" strokeWidth="1.5"/><path d="M3 10h18" stroke="currentColor" strokeWidth="1.5"/><circle cx="17" cy="14" r="1.5" fill="currentColor"/></svg>);
const GiftIcon = () => (<svg viewBox="0 0 24 24" width="20" height="20" fill="none"><rect x="3" y="10" width="18" height="11" rx="1" stroke="currentColor" strokeWidth="1.5"/><path d="M3 14h18" stroke="currentColor" strokeWidth="1.5"/><path d="M12 10v11" stroke="currentColor" strokeWidth="1.5"/></svg>);
const SettingsIcon = () => (<svg viewBox="0 0 24 24" width="20" height="20" fill="none"><circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.5"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>);
const StarIcon = () => (<svg viewBox="0 0 24 24" width="20" height="20" fill="none"><path d="M12 3l2.5 6.5L21 10l-5 4.5L17.5 21 12 17.5 6.5 21 8 14.5 3 10l6.5-.5L12 3z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/></svg>);
const WaveSvg = () => (<svg className="tp-wave" viewBox="0 0 380 30" preserveAspectRatio="none"><path d="M0 15 Q40 0 80 15 T160 15 T240 15 T320 15 T400 15" fill="none" stroke="currentColor" strokeWidth="1.5"/></svg>);
const fishList = [{name:"Angelfish",count:3},{name:"Pufferfish",count:3},{name:"Octopus",count:3}];

export default function TobyPage() {
  const [activeTab, setActiveTab] = useState("home");
  const [pct] = useState(0);
  return (
    <div className="tp-page"><div className="tp-phone">
      <div className="tp-statusbar"><span>9:41</span><span>●●● ●●</span></div>
      <div className="tp-app-header"><span className="tp-app-header__menu">☰</span><span className="tp-app-header__title">Fish Pond</span><span className="tp-app-header__settings">⚙</span></div>
      <div className="tp-content">
        {activeTab === "home" && <div className="tp-tab-content">
          <Card className="tp-card tp-card--progress"><div className="tp-progress-ring"><svg viewBox="0 0 160 160" width="160" height="160"><circle cx="80" cy="80" r="70" fill="none" stroke="#E8F0EE" strokeWidth="10"/><circle cx="80" cy="80" r="70" fill="none" stroke="#7FB5A8" strokeWidth="10" strokeDasharray={`${(pct/100)*440} 440`} strokeLinecap="round" transform="rotate(-90 80 80)"/></svg><div className="tp-progress-ring__label"><span className="tp-progress-ring__value">{pct}%</span></div></div><div className="tp-progress-info"><span className="tp-progress-info__goal">✦ Today goal: 0 ml</span><span className="tp-progress-info__intake">✦ Today intake: 0 ml</span></div></Card>
          <Card className="tp-card tp-card--scene"><div className="tp-scene"><div className="tp-scene__fish tp-scene__fish--1"><FishIcon/></div><div className="tp-scene__fish tp-scene__fish--2"><FishIcon/></div><div className="tp-scene__fish tp-scene__fish--3"><FishIcon/></div><div className="tp-scene__plant tp-scene__plant--1"><PlantIcon/></div><div className="tp-scene__plant tp-scene__plant--2"><PlantIcon size={30}/></div><div className="tp-scene__plant tp-scene__plant--3"><PlantIcon/></div><button className="tp-scene__drop-btn" aria-label="Add water"><DropIcon/></button></div></Card>
        </div>}
        {activeTab === "stats" && <div className="tp-tab-content">
          <h2 className="tp-section-title">Drinking Record</h2>
          <div className="tp-week-tabs">{["Day","Week","Month"].map((t,i)=><span key={t} className={`tp-week-tab ${i===1?"tp-week-tab--active":""}`}>{t}</span>)}</div>
          <Card className="tp-card tp-card--chart"><div className="tp-chart"><div className="tp-chart__y-axis">{[2500,2000,1500,1000,500,0].map(v=><span key={v}>{v}</span>)}</div><div className="tp-chart__bars">{[600,1200,1800,2400,1500,900,400].map((v,i)=><div key={i} className="tp-chart__bar-wrap"><div className="tp-chart__bar" style={{height:`${(v/2500)*120}px`}}><div className="tp-chart__bar-plant"><PlantIcon size={12}/></div></div><span className="tp-chart__bar-label">{i+1}</span></div>)}</div></div></Card>
        </div>}
        {activeTab === "pond" && <div className="tp-tab-content">
          <h2 className="tp-section-title tp-section-title--center">Fish Pond</h2>
          <Card className="tp-card"><div className="tp-bg-collection">{[0,1,2].map(i=><div key={i} className={`tp-bg-circle ${i===1?"tp-bg-circle--active":""}`}><PlantIcon/></div>)}</div><div className="tp-bg-info"><span className="tp-bg-info__name">Underwater Garden</span><span className="tp-bg-info__desc">Swim freely</span></div><div className="tp-bg-action"><Badge tone="success">Use</Badge></div></Card>
          <Card className="tp-card"><h3 className="tp-card-title">Owned Fish</h3>{fishList.map((fish,i)=><div key={fish.name} className="tp-list-item"><div className="tp-list-item__icon tp-list-item__icon--fish"><FishIcon/></div><div className="tp-list-item__info"><span className="tp-list-item__name">{fish.name}</span><span className="tp-list-item__count">Owned: {fish.count}</span></div><Button size="s" variant="outline" className="tp-list-item__btn">Release</Button>{i<fishList.length-1&&<div className="tp-list-divider"/>}</div>)}</Card>
        </div>}
        {activeTab === "shop" && <div className="tp-tab-content">
          <div className="tp-shop-search"><span className="tp-shop-search__icon">🔍</span><span className="tp-shop-search__placeholder">Search...</span></div>
          <Card className="tp-card tp-card--banner"><div className="tp-banner"><div className="tp-banner__content"><span className="tp-banner__title">New 50% Off</span><span className="tp-banner__subtitle">Limited offer</span><Button size="s" variant="primary" className="tp-banner__btn">Buy Now</Button></div><div className="tp-banner__deco"><PlantIcon size={40}/></div></div></Card>
          <Card className="tp-card"><div className="tp-shop-cats">{[{icon:<WalletIcon/>,label:"Coupons"},{icon:<GiftIcon/>,label:"Rewards"},{icon:<StarIcon/>,label:"VIP"},{icon:<SettingsIcon/>,label:"Wishlist"}].map(item=><div key={item.label} className="tp-shop-cat"><div className="tp-shop-cat__icon">{item.icon}</div><span className="tp-shop-cat__label">{item.label}</span></div>)}</div></Card>
        </div>}
        {activeTab === "profile" && <div className="tp-tab-content">
          <Card className="tp-card tp-card--profile"><div className="tp-avatar">🐟</div><span className="tp-profile__name">Water Lover</span><span className="tp-profile__login">(Tap to log in)</span><div className="tp-profile-stats">{[{val:"0",label:"Days"},{val:"0",label:"Avg ml"},{val:"0",label:"Avg times"}].map(s=><div key={s.label} className="tp-profile-stat"><span className="tp-profile-stat__val">{s.val}</span><span className="tp-profile-stat__label">{s.label}</span></div>)}</div></Card>
          <Card className="tp-card"><h3 className="tp-card-title">My Orders</h3><div className="tp-order-grid">{[{icon:<WalletIcon/>,label:"To Pay"},{icon:<GiftIcon/>,label:"To Ship"},{icon:<ShopIcon/>,label:"Receive"},{icon:<StarIcon/>,label:"Returns"}].map(item=><div key={item.label} className="tp-order-item"><div className="tp-order-item__icon">{item.icon}</div><span className="tp-order-item__label">{item.label}</span></div>)}</div></Card>
          <Card className="tp-card">{[{label:"Settings",color:"#C48B9F"},{label:"Reminders",color:"#7FB5A8"},{label:"Widgets",color:"#5A7A72"}].map((item,i)=><div key={item.label} className="tp-settings-item"><div className="tp-settings-item__dot" style={{background:item.color}}/><span className="tp-settings-item__label">{item.label}</span><span className="tp-settings-item__chevron"><ChevronRight/></span>{i<2&&<div className="tp-list-divider"/>}</div>)}</Card>
        </div>}
      </div>
      <nav className="tp-bottom-nav">{[{id:"home",icon:<HomeIcon/>,label:"Home"},{id:"stats",icon:<ChartIcon/>,label:"Stats"},{id:"pond",icon:<FishPondIcon/>,label:"Pond"},{id:"shop",icon:<ShopIcon/>,label:"Shop"},{id:"profile",icon:<UserIcon/>,label:"Profile"}].map(tab=><button key={tab.id} className={`tp-nav-item ${tab.id===activeTab?"tp-nav-item--active":""}`} onClick={()=>setActiveTab(tab.id)}><span className="tp-nav-item__icon">{tab.icon}</span><span className="tp-nav-item__label">{tab.label}</span></button>)}</nav>
    </div></div>
  );
}
