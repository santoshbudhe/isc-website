import { FormEvent, ReactNode, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  Award,
  Beef,
  Building2,
  Car,
  ChevronLeft,
  ChevronRight,
  CircleGauge,
  Droplets,
  Factory,
  FlaskConical,
  Gem,
  Globe2,
  Hammer,
  Link2,
  LockKeyhole,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Mountain,
  Package,
  Pill,
  Phone,
  Plane,
  Printer,
  Recycle,
  Search,
  Send,
  ShieldCheck,
  Shirt,
  Tag,
  Truck,
  Utensils,
  User,
  Wheat,
  X,
  Zap,
} from 'lucide-react';
import { useIndustrialWebsiteData } from './hooks/useIndustrialWebsiteData';
import { Brand, Category, Company, HomepageSection, IndustrialWebsiteData, Industry, WhyChooseUsItem } from './types/industrial';
import { FieldErrorMap, InquiryContext, InquiryFormData, InquiryRequirementType } from './types/inquiry';
import { buildEmailUrl, buildTelephoneUrl, buildWhatsAppUrl } from './utils/contact';
import { filterFeaturedItems, paginateItems, searchItems } from './utils/collections';
import {
  createInquiryContext,
  getDefaultInquiryMessage,
  getDefaultRequirementType,
  validateInquiryForm,
} from './utils/inquiry';
import { getEnabledHomepageSections, getSectionConfiguration } from './utils/sections';

type Modal = 'categories' | 'category' | 'brands' | 'inquiry' | null;

const companyName = 'Mukramin Transcon Belting Co.';
const primaryLogoUrl = '/assets/branding/mukramin-logo-primary-final.png';
const whiteLogoUrl = '/assets/branding/mukramin-logo-white-final.png';
const additionalContactPhone = '9346485499';
const whatsappContactPhone = '+91 93910 27776';

const directMessage =
  'Hello Mukramin, I would like to enquire about an industrial belt, brand, model number or custom requirement.';

const confirmedMapUrl = 'https://maps.app.goo.gl/UBo2UsToYJRCkM2E8';

const criticalSectorHeroDescription =
  'Trusted supplier of industrial belts, pulleys and power transmission products for manufacturing, defence and aerospace industries.';

const defenceIndustry: Industry = {
  id: 'defence',
  name: 'Defence',
  description: 'Supplying reliable spares and power transmission products for critical defence applications.',
  sortOrder: -20,
  featured: true,
  active: true,
};

const aerospaceIndustry: Industry = {
  id: 'aerospace',
  name: 'Aerospace',
  description: 'Supporting aerospace requirements with dependable industrial components and spares.',
  sortOrder: -10,
  featured: true,
  active: true,
};

const defenceAerospaceWhy: WhyChooseUsItem = {
  id: 'defence-aerospace-supply',
  title: 'Defence & Aerospace Supply',
  description:
    'Experienced in supplying industrial spares and power transmission products for defence, aerospace and other critical sectors.',
  sortOrder: -10,
  featured: true,
  active: true,
};

const industryDescriptionMatchers = [
  {
    keywords: ['manufacturing', 'machine', 'machinery'],
    description: 'Supplying belts, pulleys and power transmission spares for manufacturing plants and machinery.',
  },
  {
    keywords: ['cement', 'construction', 'building'],
    description: 'Supporting cement and construction operations with dependable belts, pulleys and industrial spares.',
  },
  {
    keywords: ['steel', 'metal', 'engineering', 'fabrication'],
    description: 'Providing power transmission products and spares for steel, metal and engineering applications.',
  },
  {
    keywords: ['automotive', 'auto', 'vehicle'],
    description: 'Supplying industrial belts and components for automotive production and maintenance requirements.',
  },
  {
    keywords: ['power', 'energy', 'electrical'],
    description: 'Supporting power and energy facilities with reliable belts, pulleys and transmission components.',
  },
  {
    keywords: ['mining', 'quarry', 'aggregate'],
    description: 'Supplying durable belt and power transmission products for mining and material handling needs.',
  },
  {
    keywords: ['pharma', 'medical', 'healthcare', 'medicine'],
    description: 'Supporting pharmaceutical operations with dependable industrial components and spare requirements.',
  },
  {
    keywords: ['oil', 'gas'],
    description: 'Supplying industrial spares and transmission products for oil, gas and process applications.',
  },
  {
    keywords: ['food', 'beverage', 'dairy', 'bakery'],
    description: 'Supporting food and beverage production with dependable belts and power transmission products.',
  },
  {
    keywords: ['packaging', 'carton', 'box'],
    description: 'Supplying belts and components for packaging lines, conveyors and handling equipment.',
  },
  {
    keywords: ['textile', 'garment', 'apparel', 'fabric'],
    description: 'Providing belt and transmission spares for textile machinery and production lines.',
  },
  {
    keywords: ['paper', 'printing', 'print'],
    description: 'Supporting paper and printing equipment with industrial belts and related components.',
  },
  {
    keywords: ['chemical', 'paint', 'solvent'],
    description: 'Supplying power transmission products and spares for chemical and process industries.',
  },
  {
    keywords: ['plastic', 'rubber', 'recycling'],
    description: 'Supporting plastics, rubber and recycling equipment with belts, pulleys and spares.',
  },
  {
    keywords: ['logistics', 'warehouse', 'material handling'],
    description: 'Providing conveyor belts and components for warehouses, logistics and material handling systems.',
  },
];

const industryIconMatchers = [
  { keywords: ['defence', 'defense', 'military'], icon: ShieldCheck },
  { keywords: ['aerospace', 'aircraft', 'aviation', 'airport'], icon: Plane },
  { keywords: ['food', 'beverage', 'dairy', 'bakery'], icon: Utensils },
  { keywords: ['meat', 'poultry', 'seafood'], icon: Beef },
  { keywords: ['packaging', 'carton', 'box'], icon: Package },
  { keywords: ['textile', 'garment', 'apparel', 'fabric'], icon: Shirt },
  { keywords: ['pharma', 'medical', 'healthcare', 'medicine'], icon: Pill },
  { keywords: ['paper', 'printing', 'print'], icon: Printer },
  { keywords: ['automotive', 'auto', 'vehicle'], icon: Car },
  { keywords: ['steel', 'metal', 'engineering', 'fabrication'], icon: Hammer },
  { keywords: ['cement', 'construction', 'building'], icon: Building2 },
  { keywords: ['mining', 'quarry', 'aggregate'], icon: Mountain },
  { keywords: ['ceramic', 'glass', 'tile'], icon: Gem },
  { keywords: ['chemical', 'paint', 'solvent'], icon: FlaskConical },
  { keywords: ['plastic', 'rubber', 'recycling'], icon: Recycle },
  { keywords: ['agriculture', 'grain', 'rice', 'sugar'], icon: Wheat },
  { keywords: ['logistics', 'warehouse', 'material handling'], icon: Truck },
  { keywords: ['power', 'energy', 'electrical'], icon: Zap },
  { keywords: ['water', 'wastewater', 'treatment'], icon: Droplets },
  { keywords: ['machine', 'machinery', 'manufacturing'], icon: CircleGauge },
];

const categoryIconMatchers = [
  { keywords: ['branded', 'brand'], icon: Award },
  { keywords: ['conveyor'], icon: Truck },
  { keywords: ['timing', 'synchronous'], icon: CircleGauge },
  { keywords: ['v belt', 'v-belt', 'vee belt'], icon: Zap },
  { keywords: ['flat belt', 'rubber belt', 'belt'], icon: Link2 },
  { keywords: ['pulley', 'pulleys'], icon: CircleGauge },
  { keywords: ['coupling', 'couplings'], icon: Link2 },
  { keywords: ['bearing', 'bearings', 'roller', 'rollers'], icon: CircleGauge },
  { keywords: ['seal', 'seals'], icon: ShieldCheck },
  { keywords: ['chain', 'sprocket'], icon: Link2 },
  { keywords: ['gear', 'gearbox'], icon: CircleGauge },
  { keywords: ['motor', 'power transmission', 'transmission'], icon: Zap },
  { keywords: ['accessory', 'accessories', 'spare', 'spares'], icon: Package },
];

function getIndustryIcon(industry: Pick<Industry, 'name' | 'description'>) {
  const text = `${industry.name} ${industry.description || ''}`.toLowerCase();
  return industryIconMatchers.find(({ keywords }) => keywords.some((keyword) => text.includes(keyword)))?.icon || Factory;
}

function getCategoryIcon(category: Pick<Category, 'name' | 'description'>) {
  const text = `${category.name} ${category.description || ''}`.toLowerCase();
  return categoryIconMatchers.find(({ keywords }) => keywords.some((keyword) => text.includes(keyword)))?.icon || Package;
}

function hasIndustry(items: Industry[], name: string) {
  return items.some((item) => item.name.trim().toLowerCase() === name.toLowerCase());
}

function withCriticalSectorIndustries(industries: Industry[]) {
  const additions = [defenceIndustry, aerospaceIndustry].filter((industry) => !hasIndustry(industries, industry.name));
  if (!additions.length) return industries;

  const manufacturingIndex = industries.findIndex((industry) => industry.name.toLowerCase().includes('manufacturing'));
  if (manufacturingIndex === -1) return [...additions, ...industries];

  return [...industries.slice(0, manufacturingIndex), ...additions, ...industries.slice(manufacturingIndex)];
}

function getIndustryDescription(industry: Industry) {
  const text = `${industry.name} ${industry.description || ''}`.toLowerCase();
  return industryDescriptionMatchers.find(({ keywords }) => keywords.some((keyword) => text.includes(keyword)))?.description;
}

function withIndustryDescriptions(industries: Industry[]) {
  return industries.map((industry) => {
    if (industry.description?.trim()) return industry;
    return {
      ...industry,
      description: getIndustryDescription(industry) || 'Supplying industrial belts, spares and power transmission products for sector-specific requirements.',
    };
  });
}

function withCriticalSectorWhy(items: WhyChooseUsItem[]) {
  const hasCriticalSectorCard = items.some((item) => {
    const text = `${item.title} ${item.description}`.toLowerCase();
    return text.includes('defence') && text.includes('aerospace');
  });

  return hasCriticalSectorCard ? items : [defenceAerospaceWhy, ...items];
}

function SplashScreen({ complete, logo }: { complete: () => void; logo?: string }) {
  const [leaving, setLeaving] = useState(false);
  useEffect(() => {
    const fadeTimer = window.setTimeout(() => setLeaving(true), 2200);
    const completeTimer = window.setTimeout(complete, 2600);
    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(completeTimer);
    };
  }, [complete]);
  return (
    <div className={`splash-screen${leaving ? ' leaving' : ''}`} role="status" aria-label={`Loading ${companyName}`}>
      <div className="splash-loader">
        <img className="splash-logo" src={logo || primaryLogoUrl} alt={companyName} />
      </div>
      <p className="splash-tagline">
        <span>Strength in motion.</span>
        <span>Trust in every belt.</span>
      </p>
    </div>
  );
}

function ContactButtons({
  company,
  openInquiry,
  compact = false,
}: {
  company: Company;
  openInquiry: () => void;
  compact?: boolean;
}) {
  if (compact) {
    return (
      <div className="hero-actions compact">
        <a className="btn green hero-cta-primary" href={buildWhatsAppUrl(whatsappContactPhone, directMessage)} target="_blank" rel="noreferrer">
          <MessageCircle />
          <span>
            <strong>WhatsApp</strong>
            <small>Us Now</small>
          </span>
        </a>
        <a className="btn outline-light hero-cta-secondary" href={buildTelephoneUrl(company.phone)}>
          <Phone />
          <span>
            <strong>Call Now</strong>
            <small>Talk to us</small>
          </span>
        </a>
        <button className="hero-send-link" onClick={openInquiry}>
          <Send /> <span>Send Requirement</span> <ChevronRight />
        </button>
      </div>
    );
  }

  return (
    <div className={`hero-actions ${compact ? 'compact' : ''}`}>
      <a className="btn green" href={buildWhatsAppUrl(whatsappContactPhone, directMessage)} target="_blank" rel="noreferrer">
        <MessageCircle /> WhatsApp
      </a>
      <button className="btn red" onClick={openInquiry}>
        <Send /> Send Requirement
      </button>
      <a className="btn outline-light" href={buildTelephoneUrl(company.phone)}>
        <Phone /> Call Now
      </a>
    </div>
  );
}

function MobileHeroTrustStrip() {
  const items = [
    {
      title: 'International Quality',
      subtitle: ['Premium products', 'built to last'],
      icon: ShieldCheck,
    },
    {
      title: 'Expert Guidance',
      subtitle: ['Tailored solutions', 'for every need'],
      icon: Award,
    },
    {
      title: 'Wide Range',
      subtitle: ['Belts, Pulleys &', 'Accessories'],
      icon: Factory,
    },
  ];

  return (
    <section className="mobile-hero-trust" aria-label="Mukramin trust highlights">
      {items.map(({ title, subtitle, icon: Icon }) => (
        <article key={title}>
          <Icon aria-hidden />
          <h3>{title}</h3>
          <p>
            {subtitle.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </p>
        </article>
      ))}
    </section>
  );
}

function MobileHeroStatsStrip() {
  const items = [
    {
      title: 'Since 1992',
      subtitle: ['Over 30 years', 'of excellence'],
      icon: ShieldCheck,
    },
    {
      title: 'ISO 9001',
      subtitle: ['Certified quality', 'management'],
      icon: Award,
    },
  ];

  return (
    <section className="mobile-hero-stats" aria-label="Mukramin certifications and experience">
      {items.map(({ title, subtitle, icon: Icon }) => (
        <article key={title}>
          <span>
            <Icon aria-hidden />
          </span>
          <div>
            <h3>{title}</h3>
            <p>
              {subtitle.map((line) => (
                <span key={line}>{line}</span>
              ))}
            </p>
          </div>
        </article>
      ))}
    </section>
  );
}

function Header({
  company,
  mobile,
  openInquiry,
  openCategories,
  openBrands,
}: {
  company: Company;
  mobile?: boolean;
  openInquiry: () => void;
  openCategories: () => void;
  openBrands: () => void;
}) {
  const [menu, setMenu] = useState(false);
  const [logoFailed, setLogoFailed] = useState(false);
  const menuRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!menu) return;
    const closeOnOutsideTap = (event: PointerEvent) => {
      const target = event.target as Node;
      if (!menuRef.current?.contains(target) && !menuButtonRef.current?.contains(target)) setMenu(false);
    };
    document.addEventListener('pointerdown', closeOnOutsideTap);
    return () => document.removeEventListener('pointerdown', closeOnOutsideTap);
  }, [menu]);

  const nav = (
    <>
      <a href="#home" onClick={() => setMenu(false)}>
        Home
      </a>
      <button
        onClick={() => {
          setMenu(false);
          openCategories();
        }}
      >
        Products
      </button>
      <button
        onClick={() => {
          setMenu(false);
          openBrands();
        }}
      >
        Brands
      </button>
      <a href="#industries" onClick={() => setMenu(false)}>
        Industries
      </a>
      <a href="#contact" onClick={() => setMenu(false)}>
        Contact
      </a>
    </>
  );

  if (mobile) {
    return (
      <header className="m-header">
        {logoFailed ? (
          <span className="header-logo-fallback">{company.name}</span>
        ) : (
          <img src={primaryLogoUrl} alt={company.name} onError={() => setLogoFailed(true)} />
        )}
        <a className="btn red quote" href={buildTelephoneUrl(company.phone)}>
          <Phone /> Call
        </a>
        <a
          className="wa-square"
          href={buildWhatsAppUrl(whatsappContactPhone, directMessage)}
          target="_blank"
          rel="noreferrer"
          aria-label="WhatsApp"
        >
          <MessageCircle />
        </a>
        <button ref={menuButtonRef} className="icon-btn" aria-label="Open menu" aria-expanded={menu} onClick={() => setMenu(!menu)}>
          <Menu />
        </button>
        {menu && (
          <nav ref={menuRef} className="m-menu">
            {nav}
            <button onClick={openInquiry}>Send Requirement</button>
          </nav>
        )}
      </header>
    );
  }

  return (
    <header className="d-header">
      {logoFailed ? (
        <span className="header-logo-fallback">{company.name}</span>
      ) : (
        <img src={primaryLogoUrl} alt={company.name} onError={() => setLogoFailed(true)} />
      )}
      <div className="desktop-nav-shell">
        <div className="desktop-nav-top">
          <p>
            <b>Since 1990</b>
            Industrial Belts, Power Transmission Products & Custom Solutions
          </p>
          <a href="#contact">Contact</a>
        </div>
        <div className="desktop-nav-bottom">
          <nav>{nav}</nav>
          <button className="desktop-search" aria-label="Search products" onClick={openCategories}>
            <Search />
          </button>
        </div>
      </div>
    </header>
  );
}

function Hero({
  company,
  data,
  mobile,
  openInquiry,
}: {
  company: Company;
  data: IndustrialWebsiteData;
  mobile?: boolean;
  openInquiry: () => void;
}) {
  const hero = data.homepage.hero;
  return (
    <section
      id="home"
      className={`hero ${mobile ? 'm-hero' : 'd-hero'}`}
      style={{ backgroundImage: `url(${mobile ? company.heroMobileUrl : company.heroDesktopUrl})` }}
    >
      <div className="hero-copy">
        <b>{mobile ? 'Serving Manufacturing Industries Globally' : hero.eyebrow || company.experienceLabel}</b>
        {mobile ? (
          <h1>
            <span>Industrial Belts</span>
            <span>&amp; Power Transmission</span>
            <span>Solutions</span>
          </h1>
        ) : (
          <h1>{hero.title}</h1>
        )}
        <p>{criticalSectorHeroDescription}</p>
        <ContactButtons company={company} openInquiry={openInquiry} compact={mobile} />
        {mobile && <MobileHeroTrustStrip />}
      </div>
    </section>
  );
}

function Heading({ title, action, onAction }: { title: string; action?: string; onAction?: () => void }) {
  return (
    <div className="section-heading">
      <h2>{title}</h2>
      {action && (
        <button onClick={onAction}>
          {action} <ChevronRight />
        </button>
      )}
    </div>
  );
}

function Carousel({ children, className }: { children: ReactNode; className: string }) {
  const track = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);
  const pauseUntil = useRef(0);
  const resumeTimer = useRef<number | null>(null);
  const pages = 4;
  const items = useMemo(() => (Array.isArray(children) ? children : [children]), [children]);
  const update = () => {
    const element = track.current;
    if (!element) return;
    const cycleWidth = element.scrollWidth / 2;
    if (cycleWidth > 0 && element.scrollLeft >= cycleWidth) element.scrollLeft -= cycleWidth;
    const max = Math.max(1, cycleWidth - element.clientWidth);
    setCurrent(max <= 0 ? 0 : Math.round((element.scrollLeft / max) * (pages - 1)));
  };
  const goTo = (page: number) => {
    const element = track.current;
    if (!element) return;
    pauseAutoScroll(2600);
    const cycleWidth = element.scrollWidth / 2;
    const max = cycleWidth - element.clientWidth;
    element.scrollTo({ left: max * (page / (pages - 1)), behavior: 'smooth' });
    setCurrent(page);
  };
  const pauseAutoScroll = (duration = 2500) => {
    pauseUntil.current = performance.now() + duration;
    if (resumeTimer.current) window.clearTimeout(resumeTimer.current);
    resumeTimer.current = window.setTimeout(() => {
      pauseUntil.current = 0;
    }, duration);
  };
  useEffect(() => {
    const element = track.current;
    if (!element || items.length <= 1) return;
    let frame = 0;
    let last = 0;
    const tick = (time: number) => {
      if (!last) last = time;
      const delta = time - last;
      last = time;
      const cycleWidth = element.scrollWidth / 2;
      if (cycleWidth > element.clientWidth && time >= pauseUntil.current) {
        const averageCardWidth = cycleWidth / items.length;
        const pixelsPerMs = averageCardWidth / 7000;
        element.scrollLeft += delta * pixelsPerMs;
        if (element.scrollLeft >= cycleWidth) element.scrollLeft -= cycleWidth;
        update();
      }
      frame = window.requestAnimationFrame(tick);
    };
    frame = window.requestAnimationFrame(tick);
    return () => {
      window.cancelAnimationFrame(frame);
      if (resumeTimer.current) window.clearTimeout(resumeTimer.current);
    };
  }, [items.length]);
  return (
    <>
      <div
        ref={track}
        className={`h-scroll auto-carousel ${className}`}
        onScroll={update}
        onPointerDown={() => pauseAutoScroll()}
        onPointerUp={() => pauseAutoScroll()}
        onPointerCancel={() => pauseAutoScroll()}
        onTouchStart={() => pauseAutoScroll()}
        onTouchEnd={() => pauseAutoScroll()}
        onWheel={() => pauseAutoScroll()}
        onMouseEnter={() => pauseAutoScroll()}
      >
        {items.map((child, index) => (
          <div className="carousel-loop-item" key={`carousel-a-${index}`}>
            {child}
          </div>
        ))}
        {items.map((child, index) => (
          <div className="carousel-loop-item" key={`carousel-b-${index}`} aria-hidden="true">
            {child}
          </div>
        ))}
      </div>
      <div className="dots" aria-label="Carousel pagination">
        {[0, 1, 2, 3].map((page) => (
          <button
            key={page}
            className={page === current ? 'active' : ''}
            onClick={() => goTo(page)}
            aria-label={`Go to slide ${page + 1}`}
            aria-current={page === current ? 'true' : undefined}
          />
        ))}
      </div>
    </>
  );
}

function TrustStrip({ data }: { data: IndustrialWebsiteData }) {
  if (!data.trustBadges.length) return null;
  return (
    <section className="trust-strip">
      {data.trustBadges.map((item) => (
        <article key={item.id}>
          <ShieldCheck aria-hidden />
          <div>
            <h3>{item.title}</h3>
            <p>{item.subtitle}</p>
          </div>
        </article>
      ))}
    </section>
  );
}

function HomeCategories({
  data,
  section,
  mobile,
  openAll,
  openCategory,
  inquire,
}: {
  data: IndustrialWebsiteData;
  section?: HomepageSection;
  mobile?: boolean;
  openAll: () => void;
  openCategory: (category: Category) => void;
  inquire: (category: Category) => void;
}) {
  const shown = filterFeaturedItems(data.categories).slice(0, 8);
  if (!shown.length) return null;
  return (
    <section className={`light-section${mobile ? ' mobile-product-range' : ''}`}>
      <Heading title={section?.title || 'Our Product Range'} action={mobile ? 'Explore All' : 'View All'} onAction={openAll} />
      <p className="section-subtitle">{section?.subtitle || 'Industrial belts, pulleys, couplings and related power transmission products.'}</p>
      <Carousel className="category-row">
        {shown.map((category) => {
          const CategoryIcon = getCategoryIcon(category);
          return (
            <article className="home-category" key={category.id}>
              <button onClick={() => openCategory(category)} aria-label={`View ${category.name} details`}>
                <span className="category-image-frame">
                  <img src={category.imageUrl} alt={`${category.name} supplied by Mukramin`} loading="lazy" />
                </span>
                {mobile ? (
                  <span className="category-card-footer">
                    <span className="category-card-icon">
                      <CategoryIcon aria-hidden />
                    </span>
                    <h3>{category.name}</h3>
                    <ChevronRight aria-hidden />
                  </span>
                ) : (
                  <h3>{category.name}</h3>
                )}
                {mobile && <p>{category.description}</p>}
              </button>
              {!mobile && <button className="card-ask" onClick={() => inquire(category)}>Ask Availability</button>}
            </article>
          );
        })}
      </Carousel>
    </section>
  );
}

function CustomSolutions({ data, section, openInquiry }: { data: IndustrialWebsiteData; section?: HomepageSection; openInquiry: () => void }) {
  return (
    <section id="custom-solutions" className="custom-solutions">
      <div>
        <b>Custom Requirements</b>
        <h2>{section?.title || 'Custom Industrial Solutions'}</h2>
        <p>
          {section?.subtitle ||
            'Have a model number, sample or drawing? Contact Mukramin to discuss the right belt, pulley or industrial component.'}
        </p>
        <ul>
          <li>Product or belt type</li>
          <li>Brand or model number</li>
          <li>Existing sample, drawing or dimensions</li>
          <li>Machine or application details</li>
        </ul>
        <div className="hero-actions">
          <button className="btn red" onClick={openInquiry}>
            <Send /> Discuss Requirement
          </button>
          <a className="btn green" href={buildWhatsAppUrl(whatsappContactPhone, 'Hello Mukramin, I have a custom industrial belt, pulley or component requirement.')} target="_blank" rel="noreferrer">
            <MessageCircle /> WhatsApp
          </a>
        </div>
      </div>
      <Factory aria-hidden />
    </section>
  );
}

function HomeBrands({
  data,
  section,
  openAll,
  inquire,
}: {
  data: IndustrialWebsiteData;
  section?: HomepageSection;
  openAll: () => void;
  inquire: (brand: Brand) => void;
}) {
  const shown = filterFeaturedItems(data.brands).slice(0, 10);
  if (!shown.length) return null;
  return (
    <section className="light-section tight">
      <Heading title={section?.title || 'Brands We Supply'} action="View All" onAction={openAll} />
      <p className="section-subtitle">{section?.subtitle || 'Enquire about availability by brand, belt model or product specification.'}</p>
      <Carousel className="brand-row">
        {shown.map((brand) => (
          <article className="home-brand" key={brand.id}>
            <img src={brand.logoUrl} alt={`${brand.name} industrial brand logo`} loading="lazy" />
            {brand.badge ? <span className="brand-badge">{brand.badge}</span> : null}
            <button onClick={() => inquire(brand)}>Ask About Brand</button>
          </article>
        ))}
      </Carousel>
    </section>
  );
}

function Industries({ data, section }: { data: IndustrialWebsiteData; section?: HomepageSection }) {
  const shown = filterFeaturedItems(withIndustryDescriptions(withCriticalSectorIndustries(data.industries)));
  if (!shown.length) return null;
  return (
    <section id="industries" className="light-section tight">
      <Heading title={section?.title || 'Industries We Serve'} />
      <p className="section-subtitle">{section?.subtitle || 'Supporting manufacturing plants across industrial sectors.'}</p>
      <Carousel className="industry-row">
        {shown.map((industry) => {
          const IndustryIcon = getIndustryIcon(industry);
          return (
            <article key={industry.id}>
              <IndustryIcon aria-hidden />
              <h3>{industry.name}</h3>
              <p>{industry.description}</p>
            </article>
          );
        })}
      </Carousel>
    </section>
  );
}

function Why({ data, section, openInquiry }: { data: IndustrialWebsiteData; section?: HomepageSection; openInquiry: () => void }) {
  const shown = withCriticalSectorWhy(data.whyChooseUs);
  if (!shown.length) return null;
  const featured = shown.find((item) => item.id === defenceAerospaceWhy.id) || shown[0];
  const supporting = shown.filter((item) => item.id !== featured.id).slice(0, 4);
  return (
    <section id="why" className="why">
      <Heading title={section?.title || 'Why Choose Mukramin'} />
      <p className="why-subtitle">Trusted by industries that demand quality, reliability and performance.</p>
      <article className="why-featured">
        <span className="why-featured-icon">
          <ShieldCheck aria-hidden />
        </span>
        <div>
          <h3>{featured.title}</h3>
          <p>{featured.description}</p>
          <button onClick={openInquiry}>
            Learn More <ChevronRight aria-hidden />
          </button>
        </div>
      </article>
      <p className="why-swipe-hint">Swipe →</p>
      <div className="why-grid">
        {supporting.map((item) => (
          <article key={item.id}>
            <ShieldCheck aria-hidden />
            <div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function How({ data, section }: { data: IndustrialWebsiteData; section?: HomepageSection }) {
  if (!data.howItWorks.length) return null;
  const steps = [
    {
      id: 'send-requirement',
      title: 'Send Requirement',
      description: 'Share the belt type, brand, model number or machine requirement.',
      icon: Send,
    },
    {
      id: 'check-availability',
      title: 'We Check Availability',
      description: 'Our team reviews your requirement and identifies the right products.',
      icon: Package,
    },
    {
      id: 'best-quote',
      title: 'Get Best Quote',
      description: 'Receive detailed pricing, product options and delivery timelines.',
      icon: Mail,
    },
    {
      id: 'fast-delivery',
      title: 'Fast Delivery',
      description: 'Confirm your order and arrange fast dispatch or collection.',
      icon: Truck,
    },
  ];
  return (
    <section className="how light-section">
      <div className="section-heading how-heading">
        <h2>{section?.title || 'How It Works'}</h2>
        <span>Swipe to Explore <ChevronRight aria-hidden /></span>
      </div>
      <Carousel className="steps">
        {steps.map((step, index) => {
          const StepIcon = step.icon;
          return (
          <article key={step.id}>
            <span className="step-number">{index + 1}</span>
            <span className="step-icon">
              <StepIcon aria-hidden />
            </span>
            <div>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </div>
            {index < steps.length - 1 && <ChevronRight className="step-arrow" aria-hidden />}
          </article>
          );
        })}
      </Carousel>
    </section>
  );
}

function Location({ data, section }: { data: IndustrialWebsiteData; section?: HomepageSection }) {
  const { company } = data;
  const serviceAreas = ['Hyderabad', 'Secunderabad', 'Telangana', 'Andhra Pradesh'];
  return (
    <section id="contact" className="location light-section">
      <Heading title={section?.title || 'Visit or Contact Us'} />
      <p className="location-intro">Contact Mukramin for industrial belt, brand, model number and custom requirement enquiries.</p>
      <div className="location-grid with-map">
        <div className="location-details">
          <div className="address location-card">
            <span className="location-card-icon"><MapPin aria-hidden /></span>
            <div>
              <h3>Visit Our Office</h3>
              <p>1-8-30/1, (D),<br />1st Floor, Minister Road,<br />Secunderabad - 500003</p>
              <a className="location-map-button" href={confirmedMapUrl} target="_blank" rel="noreferrer">
                <MapPin aria-hidden /> Open in Google Maps <ChevronRight aria-hidden />
              </a>
            </div>
          </div>
          <div className="contact-list location-card">
            <span className="location-card-icon"><Phone aria-hidden /></span>
            <div>
              <h3>Contact Us</h3>
              <a href={buildTelephoneUrl(company.phone)}>
                <Phone />
                <span><strong>Sales</strong><small>{company.phone}</small></span>
              </a>
              <a href={buildTelephoneUrl(additionalContactPhone)}>
                <Phone />
                <span><strong>Support</strong><small>{additionalContactPhone}</small></span>
              </a>
              <a href={buildWhatsAppUrl(whatsappContactPhone, directMessage)} target="_blank" rel="noreferrer">
                <MessageCircle />
                <span><strong>WhatsApp</strong><small>Chat instantly</small></span>
              </a>
              <a href={buildEmailUrl(company.email)}>
                <Mail />
                <span><strong>Email</strong><small>{company.email}</small></span>
              </a>
              <a href={confirmedMapUrl} target="_blank" rel="noreferrer">
                <MapPin />
                <span><strong>Directions</strong><small>Open in Google Maps</small></span>
              </a>
            </div>
          </div>
          <div className="service-list location-card">
            <span className="location-card-icon"><Globe2 aria-hidden /></span>
            <div>
              <h3>Service Areas</h3>
              <div className="service-pills">
                {serviceAreas.map((area) => <span key={area}>{area}</span>)}
              </div>
            </div>
          </div>
        </div>
        <a
          className="map-link location-map-link"
          href={confirmedMapUrl}
          target="_blank"
          rel="noreferrer"
          aria-label="Open Mukramin Transcon Belting Co. location in Google Maps"
        >
          <img
            className="map"
            src="/map/mukramin-map.png"
            alt="Map showing Mukramin Transcon Belting Co. location"
            loading="lazy"
          />
          <span className="map-floating-button">
            <MapPin aria-hidden /> Open in Google Maps <ChevronRight aria-hidden />
          </span>
        </a>
      </div>
    </section>
  );
}

function WhatsAppCTA({ company }: { company: Company }) {
  return (
    <section className="whatsapp-cta">
      <MessageCircle />
      <div>
        <h2>Need a specific belt, brand or model?</h2>
        <p>Send your requirement on WhatsApp and speak directly with the Mukramin team.</p>
      </div>
      <a className="btn white" href={buildWhatsAppUrl(whatsappContactPhone, directMessage)} target="_blank" rel="noreferrer">
        Chat Now
      </a>
    </section>
  );
}

function Footer({
  data,
  openCategories,
  openBrands,
}: {
  data: IndustrialWebsiteData;
  openCategories: () => void;
  openBrands: () => void;
}) {
  const { company } = data;
  const popularProducts = ['Branded Belts', 'Conveyor Belts', 'Timing Belts', 'Food Grade Belts'];

  return (
    <footer className="site-footer">
      <div className="footer-grid compact-footer-grid">
        <div className="footer-brand">
          <img src={whiteLogoUrl} alt={company.name} />
          <p>Industrial belts, pulleys and power transmission products for manufacturing, defence and aerospace industries.</p>
        </div>
        <div className="footer-contact-actions">
          <h3>Contact</h3>
          <a className="footer-contact-row" href={buildTelephoneUrl(company.phone)}>
            <Phone />
            <span>
              <strong>Sales</strong>
              <small>{company.phone}</small>
            </span>
          </a>
          <a className="footer-contact-row" href={buildTelephoneUrl(additionalContactPhone)}>
            <Phone />
            <span>
              <strong>Support</strong>
              <small>{additionalContactPhone}</small>
            </span>
          </a>
          <a className="footer-contact-row" href={buildWhatsAppUrl(whatsappContactPhone, directMessage)} target="_blank" rel="noreferrer">
            <MessageCircle />
            <span>
              <strong>WhatsApp</strong>
              <small>Chat instantly</small>
            </span>
          </a>
          <a className="footer-contact-row" href={buildEmailUrl(company.email)}>
            <Mail />
            <span>
              <strong>Email</strong>
              <small>{company.email}</small>
            </span>
          </a>
          <a className="footer-contact-row" href={confirmedMapUrl} target="_blank" rel="noreferrer">
            <MapPin />
            <span>
              <strong>Directions</strong>
              <small>Open in Maps</small>
            </span>
          </a>
        </div>
        <div className="footer-explore">
          <h3>Explore</h3>
          <button onClick={openCategories}>
            <Package aria-hidden /> Products
          </button>
          <button onClick={openBrands}>
            <Award aria-hidden /> Brands
          </button>
          <a href="#industries">
            <Factory aria-hidden /> Industries
          </a>
          <a href="#contact">
            <Phone aria-hidden /> Contact
          </a>
        </div>
        <div className="footer-popular">
          <h3>Popular Products</h3>
          {popularProducts.map((category) => (
            <span key={category}>{category}</span>
          ))}
          <button onClick={openCategories}>
            View All Products <ChevronRight />
          </button>
        </div>
      </div>
      <div className="footer-help-cta">
        <div>
          <MessageCircle aria-hidden />
          <span>
            <strong>Need help finding a belt?</strong>
            <small>Our team is ready to assist you.</small>
          </span>
        </div>
        <a href={buildWhatsAppUrl(whatsappContactPhone, directMessage)} target="_blank" rel="noreferrer">
          <MessageCircle /> WhatsApp Us
        </a>
      </div>
      <div className="footer-trust-row">
        <span><ShieldCheck aria-hidden /> Over 30 years of excellence</span>
        <span><Award aria-hidden /> Genuine brands &amp; quality products</span>
        <span><Truck aria-hidden /> On-time delivery across industries</span>
      </div>
      <div className="copyright">&copy; {new Date().getFullYear()} Mukramin Transcon Belting Co.</div>
    </footer>
  );
}

function ModalShell({ children, close, className = '' }: { children: ReactNode; close: () => void; className?: string }) {
  useEffect(() => {
    const old = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const key = (event: KeyboardEvent) => event.key === 'Escape' && close();
    window.addEventListener('keydown', key);
    return () => {
      document.body.style.overflow = old;
      window.removeEventListener('keydown', key);
    };
  }, [close]);
  return (
    <div className="modal-overlay" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && close()}>
      <div className={`modal ${className}`} role="dialog" aria-modal="true">
        {children}
      </div>
    </div>
  );
}

function SearchBox({ value, setValue, placeholder }: { value: string; setValue: (value: string) => void; placeholder: string }) {
  return (
    <label className="search">
      <Search />
      <input value={value} onChange={(event) => setValue(event.target.value)} placeholder={placeholder} />
    </label>
  );
}

function Pagination({ page, total, setPage }: { page: number; total: number; setPage: (page: number) => void }) {
  if (total <= 1) return null;
  return (
    <div className="pagination">
      <button disabled={page === 0} onClick={() => setPage(page - 1)} aria-label="Previous page">
        <ChevronLeft />
      </button>
      {Array.from({ length: total }, (_, index) => (
        <button className={index === page ? 'active' : ''} key={index} onClick={() => setPage(index)}>
          {index + 1}
        </button>
      ))}
      <button disabled={page === total - 1} onClick={() => setPage(page + 1)} aria-label="Next page">
        <ChevronRight />
      </button>
    </div>
  );
}

function CategoriesModal({
  data,
  close,
  detail,
  inquire,
}: {
  data: IndustrialWebsiteData;
  close: () => void;
  detail: (category: Category) => void;
  inquire: (category: Category) => void;
}) {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const swipeActive = useRef(false);
  const suppressSwipeClick = useRef(false);
  const perPage = typeof window !== 'undefined' && window.innerWidth < 768 ? 4 : 6;
  const filtered = useMemo(() => searchItems(data.categories, query, ['name', 'description']), [data.categories, query]);
  const total = Math.max(1, Math.ceil(filtered.length / perPage));
  const items = paginateItems(filtered, page, perPage);
  useEffect(() => setPage(0), [query]);
  const startSwipe = (event: React.TouchEvent<HTMLDivElement>) => {
    const touch = event.touches[0];
    touchStart.current = { x: touch.clientX, y: touch.clientY };
    swipeActive.current = false;
  };
  const trackSwipe = (event: React.TouchEvent<HTMLDivElement>) => {
    if (!touchStart.current) return;
    const touch = event.touches[0];
    const dx = touch.clientX - touchStart.current.x;
    const dy = touch.clientY - touchStart.current.y;
    if (Math.abs(dx) > 14 && Math.abs(dx) > Math.abs(dy) * 1.2) swipeActive.current = true;
  };
  const endSwipe = (event: React.TouchEvent<HTMLDivElement>) => {
    if (!touchStart.current) return;
    const touch = event.changedTouches[0];
    const dx = touch.clientX - touchStart.current.x;
    const dy = touch.clientY - touchStart.current.y;
    touchStart.current = null;
    if (!swipeActive.current || Math.abs(dx) < 45 || Math.abs(dx) < Math.abs(dy) * 1.2) return;
    suppressSwipeClick.current = true;
    setPage((current) => Math.min(total - 1, Math.max(0, current + (dx < 0 ? 1 : -1))));
    window.setTimeout(() => {
      suppressSwipeClick.current = false;
    }, 250);
  };
  return (
    <ModalShell close={close} className="catalog-modal">
      <button className="modal-close" aria-label="Close categories" onClick={close}>
        <X />
      </button>
      <h2>All Product Categories</h2>
      <p className="modal-sub">Browse industrial belts, pulleys, couplings, conveyor products and related components.</p>
      <SearchBox value={query} setValue={setQuery} placeholder="Search product categories" />
      <div className="catalog-grid swipe-grid" onTouchStart={startSwipe} onTouchMove={trackSwipe} onTouchEnd={endSwipe}>
        {items.map((category) => (
          <article
            className="catalog-card category-modal-card"
            key={category.id}
            role="button"
            tabIndex={0}
            aria-label={`View ${category.name} details`}
            onClick={() => {
              if (suppressSwipeClick.current) return;
              detail(category);
            }}
            onKeyDown={(event) => {
              if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                detail(category);
              }
            }}
          >
            <img src={category.imageUrl} alt={`${category.name} supplied by Mukramin`} />
            <h3>{category.name}</h3>
            <p>{category.description || 'Contact Mukramin to check product, brand and model availability.'}</p>
            <button
              onClick={(event) => {
                event.stopPropagation();
                inquire(category);
              }}
            >
              <MessageCircle /> Ask Availability
            </button>
          </article>
        ))}
      </div>
      <div className="modal-footer">
        <span>
          Showing {filtered.length ? page * perPage + 1 : 0} to {Math.min((page + 1) * perPage, filtered.length)} of {filtered.length} categories
        </span>
        <Pagination page={page} total={total} setPage={setPage} />
        <div className="need-help">
          <b>Need help finding the right product?</b>
          <span>Send a model number, brand name or machine requirement.</span>
        </div>
      </div>
    </ModalShell>
  );
}

function BrandsModal({
  data,
  close,
  inquire,
}: {
  data: IndustrialWebsiteData;
  close: () => void;
  inquire: (brand: Brand) => void;
}) {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const perPage = typeof window !== 'undefined' && window.innerWidth < 768 ? 4 : 6;
  const filtered = useMemo(() => searchItems(data.brands, query, ['name', 'description', 'badge']), [data.brands, query]);
  const total = Math.max(1, Math.ceil(filtered.length / perPage));
  const items = paginateItems(filtered, page, perPage);
  useEffect(() => setPage(0), [query]);
  return (
    <ModalShell close={close} className="catalog-modal brands-modal">
      <button className="modal-close" aria-label="Close brands" onClick={close}>
        <X />
      </button>
      <h2>Brands We Supply</h2>
      <p className="modal-sub">Search available industrial brands and contact Mukramin with a brand name, model number or product requirement.</p>
      <SearchBox value={query} setValue={setQuery} placeholder="Search industrial brands" />
      <div className="catalog-grid">
        {items.map((brand) => (
          <article className="catalog-card" key={brand.id}>
            <img src={brand.logoUrl} alt={`${brand.name} industrial brand logo`} />
            <h3>{brand.name}</h3>
            {brand.badge ? <span className="brand-badge">{brand.badge}</span> : null}
            <p>{brand.description || 'Contact Mukramin to check available products and model numbers from this brand.'}</p>
            <button onClick={() => inquire(brand)}>
              <MessageCircle /> Ask About Brand
            </button>
          </article>
        ))}
      </div>
      <div className="modal-footer">
        <span>
          Showing {filtered.length ? page * perPage + 1 : 0} to {Math.min((page + 1) * perPage, filtered.length)} of {filtered.length} brands
        </span>
        <Pagination page={page} total={total} setPage={setPage} />
        <div className="need-help">
          <b>Need help finding the right brand?</b>
          <span>Send the brand, model number or product type.</span>
        </div>
      </div>
    </ModalShell>
  );
}

function createInitialForm(context: InquiryContext): InquiryFormData {
  return {
    name: '',
    phoneNumber: '',
    companyName: '',
    email: '',
    requirementType: context.requirementType || getDefaultRequirementType(context.type),
    productCategory: context.productCategory || (context.type === 'category' ? context.name || '' : ''),
    brandOrModelNumber: '',
    quantityOrSize: '',
    requirement: context.defaultMessage || getDefaultInquiryMessage(context),
  };
}

function buildInquiryEmailBody(form: InquiryFormData, context: InquiryContext): string {
  const lines = [
    `Name: ${form.name.trim()}`,
    `Phone Number: ${form.phoneNumber.trim()}`,
    `Company Name: ${form.companyName.trim() || '-'}`,
    `Email: ${form.email.trim()}`,
    `Requirement Type: ${form.requirementType}`,
    `Product Category: ${form.productCategory.trim() || '-'}`,
    `Brand or Model Number: ${form.brandOrModelNumber.trim() || '-'}`,
    `Quantity / Size: ${form.quantityOrSize.trim() || '-'}`,
    context.name ? `Enquiry Context: ${context.name}` : `Enquiry Context: General Enquiry`,
    '',
    'Requirement:',
    form.requirement.trim(),
  ];
  return lines.join('\n');
}

function InquiryForm({ company, context }: { company: Company; context: InquiryContext }) {
  const [form, setForm] = useState<InquiryFormData>(() => createInitialForm(context));
  const [errors, setErrors] = useState<FieldErrorMap>({});
  const isProductEnquiry = context.type === 'category';
  const update = (field: keyof InquiryFormData, value: string) => setForm((current) => ({ ...current, [field]: value }));
  const send = (event: FormEvent) => {
    event.preventDefault();
    const validation = validateInquiryForm(form);
    setErrors(validation);
    if (Object.keys(validation).length) return;
    const subject = `Mukramin Website Enquiry - ${context.name || form.requirementType}`;
    window.location.href = buildEmailUrl(company.email, subject, buildInquiryEmailBody(form, context));
  };
  const options: InquiryRequirementType[] = ['Product Availability', 'Brand Availability', 'Belt Model Enquiry', 'Custom Requirement', 'General Enquiry'];
  return (
    <form className="inquiry-form" onSubmit={send}>
      <label>
        Name <b>*</b>
        <span className="input-shell">
          <User aria-hidden />
          <input value={form.name} onChange={(event) => update('name', event.target.value)} autoComplete="name" placeholder="Enter your full name" />
        </span>
        {errors.name && <small className="field-error">{errors.name}</small>}
      </label>
      <label>
        Phone Number <b>*</b>
        <span className="input-shell">
          <Phone aria-hidden />
          <input type="tel" value={form.phoneNumber} onChange={(event) => update('phoneNumber', event.target.value)} autoComplete="tel" placeholder="Enter your phone number" />
        </span>
        {errors.phoneNumber && <small className="field-error">{errors.phoneNumber}</small>}
      </label>
      <label>
        Company Name
        <span className="input-shell">
          <Building2 aria-hidden />
          <input value={form.companyName} onChange={(event) => update('companyName', event.target.value)} autoComplete="organization" placeholder="Enter your company name" />
        </span>
      </label>
      <label>
        Email <b>*</b>
        <span className="input-shell">
          <Mail aria-hidden />
          <input type="email" value={form.email} onChange={(event) => update('email', event.target.value)} autoComplete="email" placeholder="Enter your email address" />
        </span>
        {errors.email && <small className="field-error">{errors.email}</small>}
      </label>
      <label>
        Requirement Type <b>*</b>
        <span className="input-shell select-shell">
          <Package aria-hidden />
          <select value={form.requirementType} onChange={(event) => update('requirementType', event.target.value)}>
            {options.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </span>
      </label>
      {isProductEnquiry && (
        <>
          <label>
            Product Category
            <span className="input-shell readonly-shell">
              <LockKeyhole aria-hidden />
              <input value={form.productCategory} readOnly />
            </span>
          </label>
          <label>
            Brand or Model Number
            <span className="input-shell">
              <Tag aria-hidden />
              <input value={form.brandOrModelNumber} onChange={(event) => update('brandOrModelNumber', event.target.value)} placeholder="Enter brand or model number" />
            </span>
          </label>
          <label>
            Quantity / Size
            <span className="input-shell">
              <CircleGauge aria-hidden />
              <input value={form.quantityOrSize} onChange={(event) => update('quantityOrSize', event.target.value)} placeholder="Enter quantity or size" />
            </span>
          </label>
        </>
      )}
      <label>
        Your Requirement <b>*</b>
        <span className="input-shell textarea-shell">
          <Send aria-hidden />
          <textarea maxLength={1000} value={form.requirement} onChange={(event) => update('requirement', event.target.value)} placeholder="Please describe your requirement in detail..." />
        </span>
        {errors.requirement && <small className="field-error">{errors.requirement}</small>}
      </label>
      <div className="form-actions">
        <button className="btn red">
          <Mail /> Send Email Enquiry
        </button>
        <a className="btn outline" href={buildTelephoneUrl(company.phone)}>
          <Phone /> Call Now
        </a>
      </div>
      <p className="privacy">
        <LockKeyhole /> Your details are safe and will only be used to respond to your enquiry.
      </p>
    </form>
  );
}

function InquiryModal({ data, close, context }: { data: IndustrialWebsiteData; close: () => void; context: InquiryContext }) {
  const isProductEnquiry = context.type === 'category';
  return (
    <ModalShell close={close} className="inquiry-modal">
      <button className="modal-close" aria-label="Close inquiry" onClick={close}>
        <X />
      </button>
      <h2>Send Your Requirement</h2>
      <p className="modal-sub">Tell us what product, brand, model number or application you need.</p>
      <div className="inquiry-layout">
        <aside className={`inquiry-context-card ${isProductEnquiry ? 'product-context-card' : ''}`}>
          {isProductEnquiry && context.imageUrl ? (
            <img src={context.imageUrl} alt={`${context.name} product enquiry`} />
          ) : (
            <MessageCircle aria-hidden />
          )}
          <div>
            <h3>{context.name || 'General Enquiry'}</h3>
            {isProductEnquiry ? (
              <>
                <p>Product Availability</p>
                <span className="selected-status">
                  <ShieldCheck aria-hidden /> Product selected
                </span>
              </>
            ) : (
              <p>Tell us what you need and we'll get back to you.</p>
            )}
          </div>
        </aside>
        <InquiryForm company={data.company} context={context} />
      </div>
    </ModalShell>
  );
}

function CategoryDetail({
  data,
  category,
  close,
  back,
  inquire,
}: {
  data: IndustrialWebsiteData;
  category: Category;
  close: () => void;
  back: () => void;
  inquire: (category: Category) => void;
}) {
  return (
    <ModalShell close={close} className="detail-modal">
      <button className="modal-close" aria-label="Close category detail" onClick={close}>
        <X />
      </button>
      <button className="back" onClick={back}>
        <ArrowLeft /> Back to Products
      </button>
      <div className="detail-layout">
        <div className="detail-content">
          <div className="detail-hero">
            <img src={category.imageUrl} alt={`${category.name} supplied by Mukramin`} />
            <div>
              <h2>{category.name}</h2>
              <p>{category.description || 'Contact Mukramin to check available brands, models, sizes and suitable options for this product category.'}</p>
            </div>
          </div>
          <section>
            <h3>What information should you share?</h3>
            <div className="application-list">
              {['Product or belt type', 'Brand name', 'Model number', 'Dimensions or size', 'Machine or application', 'Quantity required'].map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
          </section>
          {category.detailedDescription ? (
            <section>
              <h3>Product Details</h3>
              <p>{category.detailedDescription}</p>
            </section>
          ) : null}
          {category.keyFeatures?.length ? (
            <section>
              <h3>Key Features</h3>
              <div className="feature-list">{category.keyFeatures.map((item) => <span key={item}>{item}</span>)}</div>
            </section>
          ) : null}
          <div className="cant-find">
            <b>Need help with a model number, sample or drawing?</b>
            <span>Start the enquiry and share photos or drawings directly through WhatsApp.</span>
          </div>
        </div>
        <aside className="detail-form">
          <h2>Ask Availability</h2>
          <p>Share the brand, model number or requirement and contact Mukramin directly.</p>
          <InquiryForm company={data.company} context={createInquiryContext({ type: 'category', id: category.id, name: category.name })} />
          <button className="btn green detail-whatsapp" onClick={() => inquire(category)}>
            <MessageCircle /> Open Full Enquiry
          </button>
        </aside>
      </div>
    </ModalShell>
  );
}

function Homepage({
  data,
  mobile,
  open,
  openCategory,
  openBrandInquiry,
}: {
  data: IndustrialWebsiteData;
  mobile?: boolean;
  open: (modal: Modal, context?: InquiryContext) => void;
  openCategory: (category: Category) => void;
  openBrandInquiry: (brand: Brand) => void;
}) {
  const enabledSections = getEnabledHomepageSections(data.homepage.sections);
  const bodySections = enabledSections.filter((item) => item.id !== 'header' && item.id !== 'footer' && (!mobile || item.id !== 'trustStrip'));
  const footerSection = enabledSections.find((item) => item.id === 'footer');
  const section = (id: string) => getSectionConfiguration(enabledSections, id);
  const openGeneral = () => open('inquiry', createInquiryContext({ type: 'general' }));
  const sectionNodes: Record<string, ReactNode> = {
    hero: mobile ? (
      <div key="hero">
        <Hero company={data.company} data={data} mobile openInquiry={openGeneral} />
        <MobileHeroStatsStrip />
      </div>
    ) : (
      <Hero key="hero" company={data.company} data={data} openInquiry={openGeneral} />
    ),
    trustStrip: <TrustStrip key="trustStrip" data={data} />,
    productCategories: (
      <HomeCategories
        key="productCategories"
        data={data}
        section={section('productCategories')}
        mobile={mobile}
        openAll={() => open('categories')}
        openCategory={openCategory}
        inquire={(category) => open('inquiry', createInquiryContext({ type: 'category', id: category.id, name: category.name }))}
      />
    ),
    customSolutions: (
      <CustomSolutions
        key="customSolutions"
        data={data}
        section={section('customSolutions')}
        openInquiry={() => open('inquiry', createInquiryContext({ type: 'custom-requirement' }))}
      />
    ),
    brands: <HomeBrands key="brands" data={data} section={section('brands')} openAll={() => open('brands')} inquire={openBrandInquiry} />,
    industries: <Industries key="industries" data={data} section={section('industries')} />,
    whyChooseUs: <Why key="whyChooseUs" data={data} section={section('whyChooseUs')} openInquiry={openGeneral} />,
    howItWorks: <How key="howItWorks" data={data} section={section('howItWorks')} />,
    location: <Location key="location" data={data} section={section('location')} />,
    whatsappCta: <WhatsAppCTA key="whatsappCta" company={data.company} />,
  };

  return (
    <div className={mobile ? 'mobile-site' : 'desktop-site'}>
      <Header
        company={data.company}
        mobile={mobile}
        openInquiry={openGeneral}
        openCategories={() => open('categories')}
        openBrands={() => open('brands')}
      />
      <main>{bodySections.map((item) => sectionNodes[item.id]).filter(Boolean)}</main>
      {footerSection ? <Footer data={data} openCategories={() => open('categories')} openBrands={() => open('brands')} /> : null}
    </div>
  );
}

function WebsiteLoadError({ reload }: { reload: () => void }) {
  return (
    <main className="load-state">
      <h1>We could not load the website.</h1>
      <p>Please check your internet connection and try again.</p>
      <button className="btn red" onClick={reload}>Try Again</button>
    </main>
  );
}

export default function App() {
  const { data, loading, error, reload } = useIndustrialWebsiteData();
  const [showSplash, setShowSplash] = useState(true);
  const [modal, setModal] = useState<Modal>(null);
  const [returnModal, setReturnModal] = useState<Modal>(null);
  const [context, setContext] = useState<InquiryContext>(createInquiryContext({ type: 'general' }));
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
  const [floatingSuppressed, setFloatingSuppressed] = useState(false);

  useEffect(() => {
    if (data?.company.faviconUrl) {
      const link = document.querySelector<HTMLLinkElement>('link[rel="icon"]');
      if (link) link.href = data.company.faviconUrl;
    }
  }, [data]);

  useEffect(() => {
    if (!data || !window.matchMedia('(max-width: 767px)').matches) {
      setFloatingSuppressed(false);
      return;
    }
    const targets = Array.from(document.querySelectorAll('#custom-solutions,#why,#contact,.whatsapp-cta,footer'));
    if (!targets.length) return;
    const visible = new Set<Element>();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) visible.add(entry.target);
          else visible.delete(entry.target);
        });
        setFloatingSuppressed(visible.size > 0);
      },
      { threshold: 0.12 },
    );
    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, [data]);

  const open = (nextModal: Modal, nextContext?: InquiryContext) => {
    if (nextContext) setContext(createInquiryContext(nextContext));
    setReturnModal(null);
    setModal(nextModal);
  };
  const openCategory = (category: Category) => {
    open('inquiry', createInquiryContext({ type: 'category', id: category.id, name: category.name, imageUrl: category.imageUrl, productCategory: category.name }));
  };
  const openInquiryFromCategoryDetail = (category: Category) => {
    setContext(createInquiryContext({ type: 'category', id: category.id, name: category.name, imageUrl: category.imageUrl, productCategory: category.name }));
    setReturnModal('category');
    setModal('inquiry');
  };
  const closeInquiry = () => {
    setModal(returnModal);
    setReturnModal(null);
  };
  const openBrandInquiry = (brand: Brand) => open('inquiry', createInquiryContext({ type: 'brand', id: brand.id, name: brand.name }));

  if (loading) return <>{showSplash && <SplashScreen logo={primaryLogoUrl} complete={() => setShowSplash(false)} />}<main className="load-state"><p>Loading Mukramin website...</p></main></>;
  if (error || !data) return <WebsiteLoadError reload={reload} />;

  return (
    <>
      {showSplash && <SplashScreen logo={primaryLogoUrl} complete={() => setShowSplash(false)} />}
      <Homepage data={data} open={open} openCategory={openCategory} openBrandInquiry={openBrandInquiry} />
      <Homepage data={data} mobile open={open} openCategory={openCategory} openBrandInquiry={openBrandInquiry} />
      {modal === 'categories' && <CategoriesModal data={data} close={() => setModal(null)} detail={openCategory} inquire={openCategory} />}
      {modal === 'category' && selectedCategory && (
        <CategoryDetail data={data} category={selectedCategory} close={() => setModal(null)} back={() => setModal('categories')} inquire={openInquiryFromCategoryDetail} />
      )}
      {modal === 'brands' && <BrandsModal data={data} close={() => setModal(null)} inquire={openBrandInquiry} />}
      {modal === 'inquiry' && <InquiryModal data={data} close={closeInquiry} context={context} />}
      {modal === null && !floatingSuppressed && (
        <a className="floating-whatsapp" href={buildWhatsAppUrl(whatsappContactPhone, directMessage)} target="_blank" rel="noreferrer" aria-label="Chat with Mukramin on WhatsApp">
          <MessageCircle />
        </a>
      )}
    </>
  );
}
