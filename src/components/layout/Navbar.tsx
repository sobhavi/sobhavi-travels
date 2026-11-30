"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { getSiteConfig, SiteConfig } from '@/lib/siteConfig';
import styles from './Navbar.module.css';

interface MenuItem {
  id: string;
  label: string;
  href: string;
  enabled?: boolean;
  showInHeader?: boolean;
  showInMobile?: boolean;
  showInFooter?: boolean;
  badge?: string;
}

function normalizeNavigation(items?: MenuItem[]): MenuItem[] {
  const defaultList: MenuItem[] = [
    { id: "home", label: "Home", href: "/", enabled: true, showInHeader: true, showInMobile: true },
    { id: "domestic", label: "Domestic", href: "/domestic", enabled: true, showInHeader: true, showInMobile: true },
    { id: "international", label: "International", href: "/international", enabled: true, showInHeader: true, showInMobile: true },
    { id: "upcoming-group-trips", label: "Upcoming Group Trips", href: "/upcoming-group-trips", enabled: true, showInHeader: true, showInMobile: true },
    { id: "blogs", label: "Blogs", href: "/blog", enabled: true, showInHeader: true, showInMobile: true },
    { id: "andaman-trip", label: "Andaman '27", href: "/trips/andaman-january-2027", enabled: true, showInHeader: false, showInMobile: true },
    { id: "rann-utsav", label: "Rann Utsav", href: "/rann-utsav", enabled: true, showInHeader: false, showInMobile: true },
    { id: "about", label: "About Us", href: "/about", enabled: true, showInHeader: false, showInMobile: true },
    { id: "contact", label: "Contact Us", href: "/contact", enabled: true, showInHeader: false, showInMobile: true }
  ];

  if (!items || !Array.isArray(items) || items.length === 0) return defaultList;

  let list = items.map((item) => {
    // Hide individual trip pills and rann-utsav from header bar
    if (item.id === 'andaman-trip' || item.id === 'rann-utsav') {
      return { ...item, showInHeader: false };
    }
    return { ...item };
  });

  const hasUpcoming = list.some(item => item.id === 'upcoming-group-trips' || item.href === '/upcoming-group-trips');
  if (!hasUpcoming) {
    const intlIndex = list.findIndex(item => item.id === 'international' || item.href === '/international');
    const upcomingItem: MenuItem = {
      id: "upcoming-group-trips",
      label: "Upcoming Group Trips",
      href: "/upcoming-group-trips",
      enabled: true,
      showInHeader: true,
      showInMobile: true,
      showInFooter: true
    };
    if (intlIndex !== -1) {
      list.splice(intlIndex + 1, 0, upcomingItem);
    } else {
      list.push(upcomingItem);
    }
  } else {
    list = list.map(item => {
      if (item.id === 'upcoming-group-trips' || item.href === '/upcoming-group-trips') {
        return { ...item, label: "Upcoming Group Trips", href: "/upcoming-group-trips", showInHeader: true, enabled: true };
      }
      return item;
    });
  }

  return list;
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const isHomePage = pathname === '/';

  const [config, setConfig] = useState<SiteConfig>(() => getSiteConfig());

  useEffect(() => {
    let lastScrolled = window.scrollY > 50;
    setScrolled(lastScrolled);

    const handleScroll = () => {
      const isOver = window.scrollY > 50;
      if (isOver !== lastScrolled) {
        lastScrolled = isOver;
        setScrolled(isOver);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on page change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  // Sync siteConfig updates in real-time
  useEffect(() => {
    const loadConfig = () => {
      try {
        const saved = localStorage.getItem('sobhavi_site_config');
        if (saved) {
          const parsed = JSON.parse(saved);
          if (parsed.company?.phone) parsed.company.phone = parsed.company.phone.replace(/\s+/g, '');
          if (parsed.header?.phone) parsed.header.phone = parsed.header.phone.replace(/\s+/g, '');
          if (parsed.footer?.phone) parsed.footer.phone = parsed.footer.phone.replace(/\s+/g, '');
          if (parsed.company?.tagline === "Your journey. Our expertise.") parsed.company.tagline = "Escape The Routine";
          if (typeof parsed.footer?.aboutText === 'string' && parsed.footer.aboutText.includes("Your journey. Our expertise.")) {
            parsed.footer.aboutText = parsed.footer.aboutText.replace(/Your journey\. Our expertise\./g, "Escape The Routine.");
          }
          localStorage.setItem('sobhavi_site_config', JSON.stringify(parsed));
          setConfig(parsed);
        }
      } catch (e) {
        console.error(e);
      }
    };
    loadConfig();

    // Live remote sync with cloud/server siteConfig
    fetch('/api/site-config', { cache: 'no-store' })
      .then(res => res.json())
      .then(data => {
        if (data.success && data.config) {
          const remote = data.config;
          if (remote.company?.tagline === "Your journey. Our expertise.") remote.company.tagline = "Escape The Routine";
          if (typeof remote.footer?.aboutText === 'string' && remote.footer.aboutText.includes("Your journey. Our expertise.")) {
            remote.footer.aboutText = remote.footer.aboutText.replace(/Your journey\. Our expertise\./g, "Escape The Routine.");
          }
          localStorage.setItem('sobhavi_site_config', JSON.stringify(remote));
          setConfig(remote);
        }
      })
      .catch(err => console.warn('Could not sync remote siteConfig in Navbar:', err));

    const handleStorage = () => loadConfig();
    window.addEventListener('storage', handleStorage);
    window.addEventListener('sobhavi_site_config_updated', handleStorage);

    return () => {
      window.removeEventListener('storage', handleStorage);
      window.removeEventListener('sobhavi_site_config_updated', handleStorage);
    };
  }, []);

  const isSolid = !isHomePage || scrolled || mobileMenuOpen;

  const header = config.header || {
    brandName: config.company?.brandName || "SOBHAVI TRAVELS",
    logoSubtitle: "",
    phone: config.company?.phone || "+917406994752",
    whatsapp: config.company?.whatsapp || "7406994752",
    enquireButtonText: "Enquire Now",
    enquireButtonLink: "/enquire",
    announcementText: "",
    showAnnouncement: false
  };

  const brandName = header.brandName || config.company?.brandName || "SOBHAVI TRAVELS";

  const rawPhone = header.phone || config.company?.phone || "+917406994752";
  const directPhone = rawPhone.replace(/\s+/g, '');
  const cleanPhone = directPhone.replace(/[^0-9+]/g, '');

  const cleanWa = (header.whatsapp || config.company?.whatsapp || '7406994752').replace(/[^0-9]/g, '');
  const waUrl = `https://wa.me/${cleanWa.startsWith('91') ? cleanWa : '91' + cleanWa}?text=${encodeURIComponent('Hello ' + brandName + '! I want to plan a luxury trip.')}`;

  const allMenuItems = normalizeNavigation(config.navigation?.menuItems);

  // Desktop Links: only enabled and configured for header
  const desktopLinks = allMenuItems.filter(item => item.enabled !== false && item.showInHeader !== false);

  // Mobile Links: only enabled and configured for mobile drawer
  const mobileLinks = allMenuItems.filter(item => item.enabled !== false && item.showInMobile !== false);

  return (
    <>
      {header.showAnnouncement && header.announcementText && (
        <div className={styles.announcementBar}>
          {header.announcementText}
        </div>
      )}
      <nav className={`${styles.navbar} ${isSolid ? styles.scrolled : ''}`} style={header.showAnnouncement && header.announcementText ? { top: '32px' } : undefined}>
        <div className={styles.navContainer}>
          {/* Left: Dynamic Brand Logo (Holiday Habits Co-branding) */}
          <Link href="/" className={styles.logo} aria-label="Holiday Habits (Formerly Sobhavi Travels)">
            <Image
              src="/emblem_transparent_512.png"
              alt="Holiday Habits"
              width={42}
              height={42}
              className={styles.logoEmblem}
              priority
            />
            <div className={styles.logoBrandText}>
              <span className={styles.logoBrandTitle}>HOLIDAY HABITS</span>
              <span className={styles.logoBrandSubtitle}>(Formerly Sobhavi Travels)</span>
            </div>
          </Link>

          {/* Center: Desktop Links */}
          <div className={styles.centerLinks}>
            {desktopLinks.map((link) => (
              <Link
                key={link.id || link.href}
                href={link.href}
                className={`${styles.navLink} ${pathname === link.href ? styles.activeNavLink : ''}`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Right: Actions */}
          <div className={styles.rightActions}>
            <a href={`tel:${cleanPhone}`} className={styles.phone}>
              {directPhone}
            </a>
            <Link href={header.enquireButtonLink || "/enquire"} className="btn-gold">
              {header.enquireButtonText || "Enquire Now"}
            </Link>
          </div>

          {/* Mobile controls */}
          <div className={styles.mobileRight}>
            <Link href={header.enquireButtonLink || "/enquire"} className={`btn-gold ${styles.mobileEnquire}`}>
              {header.enquireButtonText || "Enquire"}
            </Link>
            <button 
              type="button" 
              className={styles.hamburgerBtn}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle Menu"
            >
              <span className={`${styles.hamburgerLine} ${mobileMenuOpen ? styles.line1Open : ''}`} />
              <span className={`${styles.hamburgerLine} ${mobileMenuOpen ? styles.line2Open : ''}`} />
              <span className={`${styles.hamburgerLine} ${mobileMenuOpen ? styles.line3Open : ''}`} />
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className={styles.mobileDrawer}
            >
              <div className={styles.mobileDrawerContent}>
                {mobileLinks.map((link) => (
                  <Link
                    key={link.id || link.href}
                    href={link.href}
                    className={`${styles.mobileNavLink} ${pathname === link.href ? styles.mobileActive : ''}`}
                  >
                    {link.label}
                  </Link>
                ))}
                <div className={styles.mobileContactBox}>
                  <a 
                    href={waUrl} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className={styles.mobileWaBtn}
                  >
                    WhatsApp Concierge
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </>
  );
}
