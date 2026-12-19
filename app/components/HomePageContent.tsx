"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Coffee,
  MapPin,
  Menu as MenuIcon,
  Minus,
  Phone,
  Plus,
  Search,
  ShoppingBag,
  Sparkles,
  Trash2,
  X,
} from "lucide-react";

import logo from "../assets/Images/logo.png";
import floatingBeans from "../assets/Images/d1_87777321aa.webp";
import iconBeans from "../assets/Images/1_2ec8d07e19.png";
import iconCup from "../assets/Images/2_f140f2edb6.png";
import iconLounge from "../assets/Images/3_3a34a129f9.png";
import iconClock from "../assets/Images/4_fbd9b73ca8.png";
import iconPin from "../assets/Images/5_49090c7c34.png";
import iconPhone from "../assets/Images/6_02637eaa2e.png";
import iconHospitality from "../assets/Images/7_8bdb14da87.png";

import {
  COFFEE_MENU,
  GALLERY_TILES,
  HERO_SLIDES,
  MENU_CATEGORIES,
  REGULARS,
  SPECIALS,
  storyBarista,
  storyHandsBeans,
  type CoffeeItem,
  type MenuCategory,
} from "../data/coffeeMenu";
import { CustomCursor, MagneticButton, PreloaderCurtain, TiltCard } from "./MotionPrimitives";
import RoastExplorer from "./RoastExplorer";
import MenuQuickViewModal from "./MenuQuickViewModal";

const NAV_LINKS = [
  ["Home", "#home"],
  ["Roastery", "#story"],
  ["Specials", "#specials"],
  ["Menu", "#menu"],
  ["Gallery", "#gallery"],
  ["Reserve", "#reserve"],
] as const;

const CRAFT_PILLARS = [
  {
    icon: iconBeans,
    title: "Direct-Trade Micro-Lots",
    copy: "Traceable harvests roasted in 12kg batches every Tuesday.",
  },
  {
    icon: iconCup,
    title: "9-Bar Precision",
    copy: "Every shot weighed to 0.1g and pulled at 93°C.",
  },
  {
    icon: iconLounge,
    title: "Unhurried Sanctuary",
    copy: "Warm timber booths, vinyl records, and sunlit patio seating.",
  },
  {
    icon: iconHospitality,
    title: "Baked at Dawn",
    copy: "27-layer cultured butter croissants out of the oven at 6:30 AM.",
  },
];

type TrayEntry = {
  key: string;
  item: CoffeeItem;
  customLabel?: string;
  unitPrice: number;
  qty: number;
};

export default function HomePageContent() {
  const reduceMotion = useReducedMotion();
  const [activeSlide, setActiveSlide] = useState(0);
  const [activeCategory, setActiveCategory] = useState<MenuCategory>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeSection, setActiveSection] = useState("#home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Modals & Drawers
  const [quickViewItem, setQuickViewItem] = useState<CoffeeItem | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  // Pickup Order Tray
  const [tray, setTray] = useState<Record<string, TrayEntry>>({});
  const [trayOpen, setTrayOpen] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);

  // Table Reservation
  const [reserveName, setReserveName] = useState("");
  const [reserveDate, setReserveDate] = useState("");
  const [reserveTime, setReserveTime] = useState("10:00");
  const [reserveGuests, setReserveGuests] = useState("2 guests");
  const [reserveConfirmed, setReserveConfirmed] = useState(false);

  // Scroll-linked animations
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 180, damping: 28 });

  const storyRef = useRef<HTMLElement>(null);
  const { scrollYProgress: storyScroll } = useScroll({
    target: storyRef,
    offset: ["start end", "end start"],
  });
  const beansY = useTransform(storyScroll, [0, 1], reduceMotion ? [0, 0] : [-45, 75]);
  const beansRotate = useTransform(storyScroll, [0, 1], reduceMotion ? [0, 0] : [-6, 10]);

  // Auto-rotate hero slides
  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, []);

  // Sticky header & active section tracking
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setIsScrolled(y > 40);

      const sections = NAV_LINKS.map(([, href]) => document.querySelector(href)).filter(
        (el): el is HTMLElement => el instanceof HTMLElement,
      );
      const offset = y + 180;
      for (let i = sections.length - 1; i >= 0; i -= 1) {
        if (offset >= sections[i].offsetTop) {
          setActiveSection(`#${sections[i].id}`);
          break;
        }
      }
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Escape & Arrow keys for modals/lightbox
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setTrayOpen(false);
        setMobileMenuOpen(false);
        setQuickViewItem(null);
        setLightboxIndex(null);
      }
      if (lightboxIndex !== null) {
        if (e.key === "ArrowRight") setLightboxIndex((i) => (i === null ? 0 : (i + 1) % GALLERY_TILES.length));
        if (e.key === "ArrowLeft")
          setLightboxIndex((i) => (i === null ? 0 : (i - 1 + GALLERY_TILES.length) % GALLERY_TILES.length));
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIndex]);

  const filteredMenu = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return COFFEE_MENU.filter((item) => {
      const matchesCat = activeCategory === "All" || item.category === activeCategory;
      const matchesQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.note.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [activeCategory, searchQuery]);

  const trayItems = useMemo(() => Object.values(tray), [tray]);
  const trayCount = useMemo(() => trayItems.reduce((sum, entry) => sum + entry.qty, 0), [trayItems]);
  const trayTotal = useMemo(
    () => trayItems.reduce((sum, entry) => sum + entry.unitPrice * entry.qty, 0),
    [trayItems],
  );

  const addToTray = (item: CoffeeItem, customLabel?: string, extraPrice = 0) => {
    setOrderPlaced(false);
    const key = customLabel ? `${item.id}::${customLabel}` : item.id;
    const unitPrice = item.price + extraPrice;
    setTray((prev) => {
      const existing = prev[key];
      return {
        ...prev,
        [key]: { key, item, customLabel, unitPrice, qty: existing ? existing.qty + 1 : 1 },
      };
    });
  };

  const updateTrayQty = (key: string, delta: number) => {
    setTray((prev) => {
      const existing = prev[key];
      if (!existing) return prev;
      const nextQty = existing.qty + delta;
      if (nextQty <= 0) {
        const copy = { ...prev };
        delete copy[key];
        return copy;
      }
      return { ...prev, [key]: { ...existing, qty: nextQty } };
    });
  };

  const handlePlaceOrder = () => {
    setOrderPlaced(true);
    setTray({});
  };

  const handleReserveSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setReserveConfirmed(true);
  };

  const currentHero = HERO_SLIDES[activeSlide];

  return (
    <>
      <PreloaderCurtain />
      <CustomCursor />

      <main id="page-content">
        {/* Scroll progress bar */}
        <div className="scroll-progress" aria-hidden="true">
          <motion.div className="scroll-progress__bar" style={{ scaleX: smoothProgress }} />
        </div>

        {/* Top Roastery Announcement Bar */}
        <div className="topline">
          <div className="container topline__inner">
            <div className="topline__group">
              <span className="topline__item">
                <span className="topline__dot" aria-hidden="true" />
                ROASTING FRESH TODAY · 7:00 AM – 8:00 PM
              </span>
              <span className="topline__item topline__hide-sm">
                <MapPin size={13} /> 42 Cobblestone Lane, Arts District
              </span>
            </div>
            <div className="topline__group">
              <a className="topline__item topline__hide-sm" href="tel:+18002345678">
                <Phone size={13} /> +1 (800) 234-5678
              </a>
              <a className="topline__item" href="#specials" style={{ color: "var(--gold-soft)", fontWeight: 700 }}>
                HAPPY HOUR 2–5 PM →
              </a>
            </div>
          </div>
        </div>

        {/* Sticky Glassmorphic Header */}
        <header className={`site-header${isScrolled ? " is-scrolled" : ""}`}>
          <div className="container site-header__inner">
            <a className="brand-link" href="#home" aria-label="Cafe House home">
              <Image src={logo} alt="Cafe House logo" className="brand-logo" priority />
            </a>

            <nav className={`main-nav${mobileMenuOpen ? " is-open" : ""}`} aria-label="Primary navigation">
              {NAV_LINKS.map(([label, href]) => {
                const isActive = activeSection === href;
                return (
                  <a
                    key={href}
                    href={href}
                    className={isActive ? "is-active" : undefined}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-underline"
                        className="nav-active-dot"
                        transition={{ type: "spring", stiffness: 360, damping: 30 }}
                      />
                    )}
                  </a>
                );
              })}
            </nav>

            <div className="header-actions">
              <MagneticButton className="tray-trigger" onClick={() => setTrayOpen(true)}>
                <ShoppingBag size={15} />
                <span>Tray</span>
                {trayCount > 0 && (
                  <motion.span
                    key={trayCount}
                    initial={{ scale: 0.6 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 420, damping: 18 }}
                    className="tray-badge"
                  >
                    {trayCount}
                  </motion.span>
                )}
              </MagneticButton>

              <button
                type="button"
                className="menu-toggle"
                aria-label={mobileMenuOpen ? "Close navigation" : "Open navigation"}
                aria-expanded={mobileMenuOpen}
                onClick={() => setMobileMenuOpen((v) => !v)}
              >
                {mobileMenuOpen ? <X size={19} /> : <MenuIcon size={19} />}
              </button>
            </div>
          </div>
        </header>

        {/* Cinematic Hero Showcase */}
        <section className="hero" id="home" aria-label="Featured coffee showcase">
          <AnimatePresence mode="sync">
            <motion.div
              key={currentHero.id}
              className="hero__slide"
              initial={reduceMotion ? { opacity: 1 } : { opacity: 0, scale: 1.08 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={reduceMotion ? { opacity: 0 } : { opacity: 0, transition: { duration: 0.85 } }}
              transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
            >
              <Image
                src={currentHero.image}
                alt={currentHero.pouringName}
                fill
                priority
                sizes="100vw"
                className="hero__image"
              />
            </motion.div>
          </AnimatePresence>

          <div className="hero__scrim" aria-hidden="true" />
          <div className="hero__orb" aria-hidden="true" />

          <div className="container hero__grid">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentHero.id}
                initial={reduceMotion ? false : { opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? undefined : { opacity: 0, y: -12 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              >
                <span className="hero__eyebrow">
                  <Sparkles size={13} /> {currentHero.eyebrow}
                </span>
                <p className="hero__script">{currentHero.script}</p>
                <h1 className="hero__title">
                  {currentHero.titleTop}
                  <br />
                  <em>{currentHero.titleEm}</em>
                </h1>
                <p className="hero__copy">{currentHero.copy}</p>
                <div className="hero__actions">
                  <MagneticButton href="#menu" className="btn-primary">
                    Explore the Menu <ArrowUpRight size={15} />
                  </MagneticButton>
                  <MagneticButton href="#reserve" className="btn-ghost">
                    Reserve a Table
                  </MagneticButton>
                </div>
              </motion.div>
            </AnimatePresence>

            <aside className="hero__aside">
              <TiltCard className="now-pouring-card">
                <div className="now-pouring-card__top">
                  <span>NOW POURING AT THE BAR</span>
                  <Coffee size={15} />
                </div>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentHero.pouringName}
                    initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
                    transition={{ duration: 0.35 }}
                  >
                    <h2 className="now-pouring-card__title">{currentHero.pouringName}</h2>
                    <p className="now-pouring-card__meta">{currentHero.pouringNotes}</p>
                  </motion.div>
                </AnimatePresence>
                <div className="steam-box">
                  <span>{currentHero.pouringTemp}</span>
                  <svg className="steam-svg" width="28" height="24" viewBox="0 0 28 24" fill="none" aria-hidden="true">
                    <path d="M7 20C5 15 9 11 7 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                    <path d="M14 20C12 14 16 10 14 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                    <path d="M21 20C19 15 23 11 21 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                  </svg>
                </div>
              </TiltCard>

              <div className="hero__controls" role="tablist" aria-label="Choose hero scene">
                {HERO_SLIDES.map((slide, index) => (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={index === activeSlide}
                    aria-label={`Show ${slide.pouringName}`}
                    className={`hero__thumb${index === activeSlide ? " is-active" : ""}`}
                    onClick={() => setActiveSlide(index)}
                  >
                    <Image src={slide.image} alt="" fill sizes="54px" />
                  </button>
                ))}
              </div>
            </aside>
          </div>
        </section>

        {/* Infinite Roastery Marquee */}
        <div className="marquee" aria-hidden="true">
          <div className="marquee__track">
            {[0, 1].map((dup) => (
              <div className="marquee__group" key={dup}>
                <span>SINGLE-ORIGIN ETHIOPIA</span>
                <span>•</span>
                <span>SMALL-BATCH ROASTED DAILY</span>
                <span>•</span>
                <span>27-LAYER BUTTER CROISSANTS</span>
                <span>•</span>
                <span>18-HOUR COLD BREW</span>
                <span>•</span>
                <span>CEREMONIAL UJI MATCHA</span>
                <span>•</span>
              </div>
            ))}
          </div>
        </div>

        {/* Story, Parallax Beans & Interactive Roast Explorer */}
        <section className="section" id="story" ref={storyRef}>
          <motion.div className="floating-beans" style={{ y: beansY, rotate: beansRotate }} aria-hidden="true">
            <Image src={floatingBeans} alt="" fill sizes="240px" style={{ objectFit: "contain" }} />
          </motion.div>

          <div className="container">
            <div className="story-grid">
              <motion.div
                className="story-media"
                initial={reduceMotion ? false : { opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="story-photo story-photo--tall">
                  <Image
                    src={storyBarista}
                    alt="Barista dosing freshly ground espresso into a portafilter"
                    fill
                    sizes="(max-width: 960px) 55vw, 32vw"
                  />
                </div>
                <div className="story-photo story-photo--small">
                  <Image
                    src={storyHandsBeans}
                    alt="Hands cradling freshly roasted whole coffee beans"
                    fill
                    sizes="(max-width: 960px) 40vw, 22vw"
                  />
                </div>
              </motion.div>

              <motion.div
                initial={reduceMotion ? false : { opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="section-heading">
                  <p className="section-heading__script">Rooted in craft</p>
                  <h2 className="section-heading__title">Every cup begins in the roaster.</h2>
                  <p className="section-heading__sub">
                    Explore our current micro-lots below to see how roast temperature shapes acidity, body, and
                    sweetness in your cup.
                  </p>
                </div>

                <RoastExplorer />
              </motion.div>
            </div>

            {/* 4-Pillar Craft Strip */}
            <div className="craft-pillars">
              {CRAFT_PILLARS.map((pillar, idx) => (
                <motion.article
                  key={pillar.title}
                  className="craft-pillar"
                  initial={reduceMotion ? false : { opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                >
                  <Image src={pillar.icon} alt="" width={44} height={44} className="craft-pillar__icon" />
                  <h3 style={{ fontFamily: "var(--font-serif-display)", fontSize: 22, margin: "0 0 6px" }}>
                    {pillar.title}
                  </h3>
                  <p style={{ fontSize: 13.5, color: "var(--muted)", margin: 0 }}>{pillar.copy}</p>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        {/* Seasonal Specials & Happy Hour */}
        <section className="section section--dark" id="specials">
          <div className="container">
            <motion.div
              className="section-heading section-heading--center"
              initial={reduceMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6 }}
            >
              <p className="section-heading__script">Curated by our baristas</p>
              <h2 className="section-heading__title">Daily Specials &amp; Pairings</h2>
              <p className="section-heading__sub">
                From crisp morning pastry combos to afternoon iced refreshers, there&apos;s always something worth
                lingering over.
              </p>
            </motion.div>

            <div className="specials-grid">
              {SPECIALS.map((special, idx) => (
                <motion.div
                  key={special.title}
                  initial={reduceMotion ? false : { opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.55, delay: idx * 0.1 }}
                >
                  <TiltCard className="special-card">
                    <div className="special-card__media">
                      <Image src={special.image} alt={special.title} fill sizes="(max-width: 960px) 100vw, 33vw" />
                    </div>
                    <div className="special-card__body">
                      <span className="special-card__tag">{special.tag}</span>
                      <h3>{special.title}</h3>
                      <p>{special.description}</p>
                      <div className="special-card__foot">
                        <span>{special.priceLabel}</span>
                        <a
                          href="#menu"
                          onClick={() => setActiveCategory(special.targetCategory)}
                          style={{ display: "inline-flex", alignItems: "center", gap: 4 }}
                        >
                          Order now <ArrowUpRight size={14} />
                        </a>
                      </div>
                    </div>
                  </TiltCard>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Interactive 24-Item Coffee & Bakery Menu */}
        <section className="section" id="menu">
          <div className="container">
            <motion.div
              className="section-heading"
              initial={reduceMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6 }}
            >
              <p className="section-heading__script">From the espresso bar &amp; oven</p>
              <h2 className="section-heading__title">Our Full Café Menu</h2>
              <p className="section-heading__sub">
                Click any item photo to customize milk &amp; size, or quick-add straight to your pickup tray.
              </p>
            </motion.div>

            <div className="menu-toolbar">
              <div className="menu-filters" role="group" aria-label="Filter menu by category">
                {MENU_CATEGORIES.map((category) => {
                  const isActive = activeCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      className={`filter-btn${isActive ? " is-active" : ""}`}
                      onClick={() => setActiveCategory(category)}
                      aria-pressed={isActive}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="menu-filter-pill"
                          className="filter-btn__pill"
                          transition={{ type: "spring", stiffness: 380, damping: 30 }}
                        />
                      )}
                      {category}
                    </button>
                  );
                })}
              </div>

              <div className="menu-search">
                <Search size={16} className="menu-search__icon" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search espresso, matcha, croissant..."
                  aria-label="Search coffee and bakery menu"
                />
              </div>
            </div>

            {filteredMenu.length === 0 ? (
              <div style={{ textAlign: "center", padding: "48px 16px", color: "var(--muted)" }}>
                No menu items matched &ldquo;{searchQuery}&rdquo;.{" "}
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery("");
                    setActiveCategory("All");
                  }}
                  style={{
                    background: "none",
                    border: "none",
                    color: "var(--terracotta)",
                    fontWeight: 700,
                    cursor: "pointer",
                    textDecoration: "underline",
                  }}
                >
                  Reset filters
                </button>
              </div>
            ) : (
              <motion.div layout className="menu-grid">
                <AnimatePresence mode="popLayout">
                  {filteredMenu.map((item) => {
                    const countForThisItem = trayItems
                      .filter((entry) => entry.item.id === item.id)
                      .reduce((sum, entry) => sum + entry.qty, 0);

                    return (
                      <motion.article
                        layout
                        key={item.id}
                        className="menu-card"
                        initial={reduceMotion ? false : { opacity: 0, scale: 0.96, y: 12 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={reduceMotion ? undefined : { opacity: 0, scale: 0.94 }}
                        transition={{ duration: 0.28 }}
                      >
                        <div
                          className="menu-card__media"
                          data-cursor="expand"
                          onClick={() => setQuickViewItem(item)}
                          role="button"
                          tabIndex={0}
                          aria-label={`Customize ${item.name}`}
                          onKeyDown={(e) => {
                            if (e.key === "Enter" || e.key === " ") {
                              e.preventDefault();
                              setQuickViewItem(item);
                            }
                          }}
                        >
                          <Image src={item.image} alt={item.name} fill sizes="(max-width: 760px) 100vw, 300px" />
                          {item.badge && <span className="menu-card__badge">{item.badge}</span>}
                          <span className="menu-card__customize">Customize</span>
                        </div>
                        <div className="menu-card__body">
                          <div className="menu-card__head">
                            <h3>{item.name}</h3>
                            <span className="menu-card__price">${item.price.toFixed(2)}</span>
                          </div>
                          <p className="menu-card__desc">{item.description}</p>
                          <div className="menu-card__foot">
                            <span className="menu-card__note">{item.note}</span>
                            <button
                              type="button"
                              className={`add-btn${countForThisItem > 0 ? " is-added" : ""}`}
                              onClick={() => addToTray(item)}
                            >
                              {countForThisItem > 0 ? (
                                <>
                                  <Check size={14} /> In Tray ({countForThisItem})
                                </>
                              ) : (
                                <>
                                  <Plus size={14} /> Add
                                </>
                              )}
                            </button>
                          </div>
                        </div>
                      </motion.article>
                    );
                  })}
                </AnimatePresence>
              </motion.div>
            )}
          </div>
        </section>

        {/* Café & Craft Gallery + Lightbox */}
        <section className="section section--cream" id="gallery">
          <div className="container">
            <motion.div
              className="section-heading"
              initial={reduceMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6 }}
            >
              <p className="section-heading__script">Atmosphere &amp; craft</p>
              <h2 className="section-heading__title">Inside Cafe House</h2>
              <p className="section-heading__sub">Click any photograph to inspect full-screen.</p>
            </motion.div>

            <div className="gallery-mosaic">
              {GALLERY_TILES.map((tile, idx) => (
                <motion.button
                  key={tile.title}
                  type="button"
                  data-cursor="expand"
                  className={`gallery-card${tile.wide ? " gallery-card--wide" : ""}`}
                  onClick={() => setLightboxIndex(idx)}
                  initial={reduceMotion ? false : { opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: idx * 0.07 }}
                >
                  <Image src={tile.image} alt={tile.title} fill sizes="(max-width: 760px) 100vw, 40vw" />
                  <div className="gallery-card__overlay">
                    <div>
                      <strong style={{ display: "block", fontFamily: "var(--font-serif-display)", fontSize: 24 }}>
                        {tile.title}
                      </strong>
                      <span style={{ fontSize: 13, color: "rgba(255,255,255,0.82)" }}>{tile.subtitle}</span>
                    </div>
                  </div>
                </motion.button>
              ))}
            </div>
          </div>
        </section>

        {/* Neighbourhood Regulars */}
        <section className="section">
          <div className="container">
            <motion.div
              className="section-heading section-heading--center"
              initial={reduceMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6 }}
            >
              <p className="section-heading__script">Words from our regulars</p>
              <h2 className="section-heading__title">Loved by the Neighbourhood</h2>
            </motion.div>

            <div className="testimonials-grid">
              {REGULARS.map((person, idx) => (
                <motion.article
                  className="testimonial-card"
                  key={person.name}
                  initial={reduceMotion ? false : { opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: idx * 0.06 }}
                >
                  <p className="testimonial-card__quote">&ldquo;{person.quote}&rdquo;</p>
                  <div className="testimonial-card__person">
                    <div className="testimonial-card__avatar">
                      <Image src={person.avatar} alt={person.name} fill sizes="46px" />
                    </div>
                    <div>
                      <strong style={{ display: "block", fontSize: 14 }}>{person.name}</strong>
                      <span style={{ fontSize: 12, color: "var(--muted)" }}>{person.role}</span>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        {/* Table Reservation */}
        <section className="section" id="reserve" style={{ paddingTop: 0 }}>
          <div className="container">
            <motion.div
              className="reserve-box"
              initial={reduceMotion ? false : { opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65 }}
            >
              <div>
                <p className="section-heading__script" style={{ color: "var(--gold)" }}>
                  Save your favourite corner
                </p>
                <h2 className="section-heading__title" style={{ color: "#fff" }}>
                  Book a table or tasting flight.
                </h2>
                <p style={{ color: "rgba(245, 239, 229, 0.78)", maxWidth: 440 }}>
                  Whether you&apos;re meeting for morning espresso, remote work on the patio, or a weekend cupping
                  session, we&apos;ll have a warm spot waiting.
                </p>
                <div style={{ display: "grid", gap: 14, marginTop: 28, fontSize: 14, color: "var(--gold-soft)" }}>
                  <span style={{ display: "inline-flex", alignItems: "center", gap: 10 }}>
                    <Image src={iconClock} alt="" width={20} height={20} /> Daily · 7:00 AM – 8:00 PM
                  </span>
                  <span style={{ display: "inline-flex", alignItems: "center", gap: 10 }}>
                    <Image src={iconPin} alt="" width={20} height={20} /> 42 Cobblestone Lane, Arts District
                  </span>
                  <span style={{ display: "inline-flex", alignItems: "center", gap: 10 }}>
                    <Image src={iconPhone} alt="" width={20} height={20} /> +1 (800) 234-5678
                  </span>
                </div>
              </div>

              {reserveConfirmed ? (
                <motion.div
                  className="reserve-form"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  style={{ alignContent: "center", textAlign: "center", padding: "40px 28px" }}
                >
                  <div
                    style={{
                      width: 52,
                      height: 52,
                      borderRadius: "50%",
                      background: "var(--terracotta)",
                      display: "grid",
                      placeItems: "center",
                      marginInline: "auto",
                    }}
                  >
                    <Check size={24} color="#fff" />
                  </div>
                  <h3 style={{ fontFamily: "var(--font-serif-display)", fontSize: 30, margin: "8px 0 4px" }}>
                    Table Held, {reserveName || "Friend"}!
                  </h3>
                  <p style={{ color: "rgba(245, 239, 229, 0.78)", margin: "0 0 18px" }}>
                    We&apos;ve reserved a spot for <strong>{reserveGuests}</strong> on{" "}
                    <strong>{reserveDate || "your chosen date"}</strong> at <strong>{reserveTime}</strong>.
                  </p>
                  <button
                    type="button"
                    className="btn-ghost"
                    onClick={() => setReserveConfirmed(false)}
                    style={{ marginInline: "auto" }}
                  >
                    Modify Reservation
                  </button>
                </motion.div>
              ) : (
                <form className="reserve-form" onSubmit={handleReserveSubmit}>
                  <label>
                    Your Name
                    <input
                      type="text"
                      required
                      placeholder="e.g. Maya Lin"
                      value={reserveName}
                      onChange={(e) => setReserveName(e.target.value)}
                    />
                  </label>
                  <div className="reserve-form__row">
                    <label>
                      Date
                      <input
                        type="date"
                        required
                        value={reserveDate}
                        onChange={(e) => setReserveDate(e.target.value)}
                      />
                    </label>
                    <label>
                      Time
                      <input
                        type="time"
                        required
                        value={reserveTime}
                        onChange={(e) => setReserveTime(e.target.value)}
                      />
                    </label>
                  </div>
                  <label>
                    Party Size
                    <select value={reserveGuests} onChange={(e) => setReserveGuests(e.target.value)}>
                      <option>1 guest</option>
                      <option>2 guests</option>
                      <option>3 guests</option>
                      <option>4 guests</option>
                      <option>5+ guests</option>
                    </select>
                  </label>
                  <MagneticButton type="submit" className="btn-primary" style={{ width: "100%", marginTop: 6 }}>
                    Confirm Table <ArrowUpRight size={15} />
                  </MagneticButton>
                </form>
              )}
            </motion.div>
          </div>
        </section>

        {/* Footer */}
        <footer className="site-footer">
          <div className="container">
            <div className="footer-grid">
              <div>
                <a className="brand-link" href="#home" aria-label="Cafe House home">
                  <Image src={logo} alt="Cafe House logo" className="brand-logo" />
                </a>
                <p style={{ marginTop: 14, maxWidth: 280 }}>
                  Small-batch specialty coffee, warm viennoiserie, and an unhurried neighbourhood table.
                </p>
              </div>
              <div>
                <strong style={{ display: "block", color: "#fff", marginBottom: 12, fontSize: 12, letterSpacing: "0.14em" }}>
                  EXPLORE
                </strong>
                <div style={{ display: "grid", gap: 8 }}>
                  {NAV_LINKS.map(([label, href]) => (
                    <a key={href} href={href}>
                      {label}
                    </a>
                  ))}
                </div>
              </div>
              <div>
                <strong style={{ display: "block", color: "#fff", marginBottom: 12, fontSize: 12, letterSpacing: "0.14em" }}>
                  VISIT US
                </strong>
                <p style={{ margin: "0 0 8px" }}>
                  Monday – Sunday
                  <br />
                  7:00 AM – 8:00 PM
                </p>
                <p style={{ margin: 0 }}>
                  42 Cobblestone Lane
                  <br />
                  Arts District
                </p>
              </div>
              <div>
                <strong style={{ display: "block", color: "#fff", marginBottom: 12, fontSize: 12, letterSpacing: "0.14em" }}>
                  CONTACT
                </strong>
                <div style={{ display: "grid", gap: 8 }}>
                  <a href="tel:+18002345678">+1 (800) 234-5678</a>
                  <a href="mailto:hello@caffino.coffee">Email Cafe House</a>
                </div>
              </div>
            </div>

            <div className="footer-bottom">
              <span>© {new Date().getFullYear()} CAFE HOUSE. ROASTED WITH CARE.</span>
              <a href="#home">BACK TO TOP ↑</a>
            </div>
          </div>
        </footer>

        {/* Quick-View & Drink Customization Modal */}
        <MenuQuickViewModal
          item={quickViewItem}
          onClose={() => setQuickViewItem(null)}
          onAddCustomized={(item, customLabel, extraPrice) => addToTray(item, customLabel, extraPrice)}
        />

        {/* Editorial Gallery Lightbox */}
        <AnimatePresence>
          {lightboxIndex !== null && (
            <motion.div
              className="modal-backdrop"
              role="dialog"
              aria-modal="true"
              aria-label="Gallery lightbox"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={(e) => {
                if (e.target === e.currentTarget) setLightboxIndex(null);
              }}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                style={{
                  position: "relative",
                  width: "min(860px, 100%)",
                  borderRadius: 26,
                  overflow: "hidden",
                  background: "var(--espresso)",
                  color: "#fff",
                  boxShadow: "0 32px 64px rgba(0,0,0,0.5)",
                }}
              >
                <div style={{ position: "relative", aspectRatio: "16 / 10" }}>
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={lightboxIndex}
                      initial={reduceMotion ? false : { opacity: 0, scale: 0.97 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={reduceMotion ? undefined : { opacity: 0, scale: 1.03 }}
                      transition={{ duration: reduceMotion ? 0 : 0.32, ease: [0.22, 1, 0.36, 1] }}
                      style={{ position: "absolute", inset: 0 }}
                    >
                      <Image
                        src={GALLERY_TILES[lightboxIndex].image}
                        alt={GALLERY_TILES[lightboxIndex].title}
                        fill
                        sizes="90vw"
                        style={{ objectFit: "cover" }}
                      />
                    </motion.div>
                  </AnimatePresence>
                </div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 16,
                    padding: "18px 24px",
                  }}
                >
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={lightboxIndex}
                      initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={reduceMotion ? undefined : { opacity: 0, y: -6 }}
                      transition={{ duration: reduceMotion ? 0 : 0.24, ease: "easeOut" }}
                    >
                      <strong style={{ fontFamily: "var(--font-serif-display)", fontSize: 24, display: "block" }}>
                        {GALLERY_TILES[lightboxIndex].title}
                      </strong>
                      <span style={{ fontSize: 13, color: "rgba(245, 239, 229, 0.72)" }}>
                        {GALLERY_TILES[lightboxIndex].subtitle}
                      </span>
                    </motion.div>
                  </AnimatePresence>
                  <div style={{ display: "flex", gap: 8 }}>
                    <button
                      type="button"
                      className="qty-btn"
                      style={{ background: "rgba(255,255,255,0.1)", color: "#fff", borderColor: "rgba(255,255,255,0.2)" }}
                      aria-label="Previous gallery photo"
                      onClick={() =>
                        setLightboxIndex((i) => (i === null ? 0 : (i - 1 + GALLERY_TILES.length) % GALLERY_TILES.length))
                      }
                    >
                      <ArrowLeft size={16} />
                    </button>
                    <button
                      type="button"
                      className="qty-btn"
                      style={{ background: "rgba(255,255,255,0.1)", color: "#fff", borderColor: "rgba(255,255,255,0.2)" }}
                      aria-label="Next gallery photo"
                      onClick={() => setLightboxIndex((i) => (i === null ? 0 : (i + 1) % GALLERY_TILES.length))}
                    >
                      <ArrowRight size={16} />
                    </button>
                    <button
                      type="button"
                      className="qty-btn"
                      style={{ background: "var(--terracotta)", color: "#fff", borderColor: "transparent" }}
                      aria-label="Close lightbox"
                      onClick={() => setLightboxIndex(null)}
                    >
                      <X size={16} />
                    </button>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Pickup Order Tray Drawer */}
        <AnimatePresence>
          {trayOpen && (
            <motion.div
              className="drawer-backdrop"
              role="dialog"
              aria-modal="true"
              aria-label="Pickup order tray"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={(e) => {
                if (e.target === e.currentTarget) setTrayOpen(false);
              }}
            >
              <motion.div
                className="drawer-panel"
                initial={{ x: "100%" }}
                animate={{ x: 0 }}
                exit={{ x: "100%" }}
                transition={{ type: "spring", stiffness: 340, damping: 34 }}
              >
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <div>
                    <h2 style={{ fontFamily: "var(--font-serif-display)", fontSize: 28, margin: 0 }}>
                      Your Pickup Tray
                    </h2>
                    <span style={{ fontSize: 12, color: "var(--muted)" }}>
                      Ready in ~10 minutes at the espresso bar
                    </span>
                  </div>
                  <button
                    type="button"
                    className="qty-btn"
                    onClick={() => setTrayOpen(false)}
                    aria-label="Close pickup tray"
                  >
                    <X size={16} />
                  </button>
                </div>

                <div className="drawer-items">
                  {orderPlaced ? (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.94 }}
                      animate={{ opacity: 1, scale: 1 }}
                      style={{ textAlign: "center", padding: "48px 16px" }}
                    >
                      <div
                        style={{
                          width: 56,
                          height: 56,
                          borderRadius: "50%",
                          background: "var(--terracotta)",
                          color: "#fff",
                          display: "grid",
                          placeItems: "center",
                          marginInline: "auto",
                          marginBottom: 14,
                        }}
                      >
                        <Check size={26} />
                      </div>
                      <h3 style={{ fontFamily: "var(--font-serif-display)", fontSize: 26, margin: "0 0 8px" }}>
                        Order Sent to the Bar!
                      </h3>
                      <p style={{ color: "var(--muted)", margin: 0 }}>
                        Our baristas are pulling your shots now. Look for your name at the pickup counter.
                      </p>
                    </motion.div>
                  ) : trayItems.length === 0 ? (
                    <div style={{ textAlign: "center", padding: "48px 16px", color: "var(--muted)" }}>
                      <Coffee size={32} style={{ marginInline: "auto", marginBottom: 10, opacity: 0.5 }} />
                      <p style={{ margin: 0 }}>
                        Your tray is empty. Add a flat white or warm croissant from the menu!
                      </p>
                    </div>
                  ) : (
                    trayItems.map(({ key, item, customLabel, unitPrice, qty }) => (
                      <div className="drawer-item" key={key}>
                        <div className="drawer-item__img">
                          <Image src={item.image} alt={item.name} fill sizes="56px" />
                        </div>
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <strong style={{ display: "block", fontSize: 14 }}>{item.name}</strong>
                          {customLabel && (
                            <span style={{ display: "block", fontSize: 11.5, color: "var(--muted)" }}>
                              {customLabel}
                            </span>
                          )}
                          <span style={{ fontSize: 13, color: "var(--terracotta)", fontWeight: 700 }}>
                            ${(unitPrice * qty).toFixed(2)}
                          </span>
                        </div>
                        <div className="qty-controls">
                          <button
                            type="button"
                            className="qty-btn"
                            aria-label={`Remove one ${item.name}`}
                            onClick={() => updateTrayQty(key, -1)}
                          >
                            {qty === 1 ? <Trash2 size={13} /> : <Minus size={13} />}
                          </button>
                          <span style={{ fontWeight: 700, minWidth: 16, textAlign: "center" }}>{qty}</span>
                          <button
                            type="button"
                            className="qty-btn"
                            aria-label={`Add one ${item.name}`}
                            onClick={() => updateTrayQty(key, 1)}
                          >
                            <Plus size={13} />
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>

                {trayItems.length > 0 && !orderPlaced && (
                  <div style={{ borderTop: "1px solid var(--line)", paddingTop: 16 }}>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        fontWeight: 700,
                        fontSize: 16,
                        marginBottom: 14,
                      }}
                    >
                      <span>Subtotal</span>
                      <span>${trayTotal.toFixed(2)}</span>
                    </div>
                    <button
                      type="button"
                      className="btn-primary"
                      style={{ width: "100%" }}
                      onClick={handlePlaceOrder}
                    >
                      Place Pickup Order <ArrowUpRight size={15} />
                    </button>
                  </div>
                )}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </>
  );
}
