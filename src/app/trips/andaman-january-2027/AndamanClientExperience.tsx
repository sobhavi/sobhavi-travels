"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "@/components/layout/Navbar";
import {
  Check,
  X,
  MessageCircle,
  ChevronDown,
  Sparkles,
  Heart
} from "lucide-react";
import styles from "./page.module.css";

const WHATSAPP_PRIMARY = "917406994752";
const WHATSAPP_SECONDARY = "919180462154";
const PHONE_PRIMARY = "+91 74069 94752";
const PHONE_SECONDARY = "+91 91804 62154";
const PHONE_TERTIARY = "+91 82178 73020";
const TEL_TERTIARY = "+918217873020";
const EMAIL = "hello@sobhavitravel.com";

export default function AndamanClientExperience() {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [bookingStep, setBookingStep] = useState<"form" | "qr">("form");
  const [copiedUpi, setCopiedUpi] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    city: "",
    travellers: "1 Solo Sister",
    notes: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const getWaLink = (msg: string) => {
    return `https://wa.me/${WHATSAPP_PRIMARY}?text=${encodeURIComponent(msg)}`;
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      // 1. Submit lead to enquiries API
      await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          whatsapp: formData.phone,
          email: formData.email,
          destination: "Andaman Women-Only Group Trip (23-28 Jan 2027)",
          travellers: formData.travellers,
          duration: "5 Nights / 6 Days",
          specialRequirements: `Departure City: ${formData.city || "Not specified"}. Selected: Advance Seat Booking ₹5,000 via UPI QR. Final Release Total: ₹34,699/- (Incl. GST).`,
          experience: "Women-Only Strangers Trip"
        })
      });
      // 2. Transition directly to Step 2: UPI QR Payment
      setBookingStep("qr");
    } catch (err) {
      console.error(err);
      setBookingStep("qr");
    } finally {
      setIsSubmitting(false);
    }
  };

  const itineraryDays = [
    {
      day: "DAY 1",
      date: "SAT 23 JAN",
      title: "HELLO, ISLANDS!",
      points: [
        "Land in Port Blair - check in, freshen up, breathe in that sea air.",
        "Icebreaker games: first hello to your island sisters.",
        "Step into history at the Cellular Jail - Kalapani stories + a 360° view from the top.",
        "Golden-hour stroll at Corbyn's Cove, the city's palm-fringed beach."
      ],
      stayTag: "Night 1 · Port Blair | dinner + breakfast sorted",
      image: "/images/trips/andaman/real-cellular-jail-1.jpg",
      caption: "Cellular Jail, Port Blair",
      alt: "Solo female traveller at Cellular Jail, Port Blair"
    },
    {
      day: "DAY 2",
      date: "SUN 24 JAN",
      title: "FERRY DAY + RADHANAGAR",
      points: [
        "Morning premium catamaran to Havelock (Swaraj Dweep) - sea views on the house.",
        "Check in and slow right down.",
        "Afternoon at Radhanagar Beach: blue-flag certified, made for swims + sunsets.",
        "Pack a change of clothes + towels - you'll want the water."
      ],
      stayTag: "Nights 2-3 · Havelock | dinner + breakfast sorted",
      image: "/images/trips/andaman/real-coconut-beach.jpg",
      caption: "Slowing down · Havelock Island",
      alt: "Fresh coconut by turquoise Havelock waters"
    },
    {
      day: "DAY 3",
      date: "MON 25 JAN",
      title: "UNDER THE SEA (ALMOST)",
      points: [
        "Semi-submarine cruise to Elephanta Beach - AC comfort, priority entry.",
        "Packed lunch on board + professional photos to take home.",
        "Snorkelling, jet ski, banana rides + sea walk on the beach (optional, at your pace).",
        "Weather playing spoilsport? We swap to Kala Pathar Beach."
      ],
      stayTag: "Night 3 · Havelock | packed lunch + dinner + breakfast",
      image: "/images/trips/andaman/day-3-snorkelling.jpg",
      caption: "Elephanta Coral Reefs & Cruise",
      alt: "Coral reefs and marine life at Elephanta Beach"
    },
    {
      day: "DAY 4",
      date: "TUE 26 JAN",
      title: "NEIL ISLAND, NATURALLY",
      points: [
        "Ferry to Neil Island (Shaheed Dweep), check in and head out.",
        "Bharatpur Beach: white sand + shallow blue water, made for wading.",
        "Sunset show at Laxmanpur Beach.",
        "The Natural Bridge at low tide - corals did the architecture."
      ],
      stayTag: "Night 4 · Neil Island | dinner + breakfast sorted",
      image: "/images/trips/andaman/real-natural-bridge.jpg",
      caption: "Natural Bridge, Neil Island",
      alt: "Natural Coral Bridge at Neil Island"
    },
    {
      day: "DAY 5",
      date: "WED 27 JAN",
      title: "BACK FOR THE NIGHT SHOW",
      points: [
        "Easy morning ferry back to Port Blair, check in and relax.",
        "Evening at the Cellular Jail Light & Sound Show - Kalapani's story under the stars.",
        "Last island night: group dinner, photo swaps + tall tales.",
        "Dinner and breakfast sorted, as always."
      ],
      stayTag: "Night 5 · Port Blair | farewell island dinner",
      image: "/images/trips/andaman/day-5-light-sound.jpg",
      caption: "Light & Sound Show, Cellular Jail",
      alt: "Cellular Jail Light and Sound Show"
    },
    {
      day: "DAY 6",
      date: "THU 28 JAN",
      title: "SEE YOU, ISLAND SISTERS",
      points: [
        "Slow breakfast, last hugs, phone-number swaps.",
        "Airport transfers sorted - we get you there with time to spare.",
        "Fly home with a camera roll full of blues (reach the airport about 2 hrs early).",
        "Reunion soon? 100%."
      ],
      stayTag: "Day 6 · Fly Home | breakfast included",
      image: "/images/trips/andaman/real-beach-waves.jpg",
      caption: "One last look at that water",
      alt: "Crystal clear turquoise Andaman shoreline"
    }
  ];

  const faqs = [
    {
      q: "Can I join solo? Is it safe for single women?",
      a: "Yes! Most sisters on our departures join completely solo. That is the heart of 'Come solo. Leave with island sisters.' You travel in a vetted 10-woman circle with verified 3-star stays, same-gender twin sharing, private AC transfers, and our local crew at every jetty."
    },
    {
      q: "What is the room sharing arrangement?",
      a: "The package is based on comfortable double-sharing rooms in handpicked 3-star properties across Port Blair, Havelock, and Neil Island. If you prefer a private room, a single supplement can be arranged on request."
    },
    {
      q: "Are flights or extra GST/TCS charged separately?",
      a: "Our current price (₹34,699/- till the last 3 slots fill) is 100% all-inclusive of GST—zero surprise taxes at checkout. Flights to and from Port Blair (IXZ) are not included so you can fly from your home city; we advise you on the best arrival/departure windows before booking."
    },
    {
      q: "How do the price tiers and booking deposit work?",
      a: "Prices step up automatically as each deadline passes: ₹31,699/- (closed 30 Nov), ₹33,299/- (closed 15 Dec 2026), and ₹34,699/- till the last 3 slots fill. Lock your spot today with ₹5,000 advance and remaining ₹29,699 by 20th December 2026."
    }
  ];

  return (
    <div className={styles.pageContainer}>
      {/* Official Sobhavi Travels Global Navbar */}
      <Navbar />

      <main className={styles.contentWrapper}>
        {/* 1. CINEMATIC HERO WITH REAL ANDAMAN LAGOON VIDEO */}
        <section className={styles.heroSection}>
          <video
            src="/videos/trips/andaman-lagoon.mp4"
            poster="/images/trips/andaman/hero-radhanagar.jpg"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            className={styles.heroBgVideo}
          />
          <div className={styles.heroOverlay} />

          <div className={styles.heroContent}>
            <div className={styles.heroDeckBadge}>
              <Sparkles size={15} style={{ color: "#dfb74a" }} />
              <span>A WOMEN-ONLY STRANGERS TRIP · 23–28 JAN 2027</span>
            </div>

            <h1 className={styles.heroMainTitle}>THE ANDAMANS</h1>

            <div className={styles.heroSubquote}>
              "Come solo. Leave with island sisters."
            </div>

            <div className={styles.heroRouteStrip}>
              PORT BLAIR <span className={styles.routeSep}>→</span> 
              HAVELOCK <span className={styles.routeSep}>→</span> 
              NEIL ISLAND <span className={styles.routeSep}>→</span> 
              PORT BLAIR
            </div>

            {/* Translucent Live Fare & Spots Whisper Strip */}
            <div className={styles.heroWhisperStrip}>
              <span>5 Nights / 6 Days</span>
              <span className={styles.heroWhisperDot}>•</span>
              <span>
                Today&apos;s Fare:{" "}
                <span className={styles.heroWhisperPriceRed}>₹34,699/-</span>
                <span className={styles.heroWhisperGst}>(Incl. GST)</span>
              </span>
              <span className={styles.heroWhisperDot}>•</span>
              <span className={styles.heroWhisperSlots}>
                <span className={styles.pulseDot} />
                <span>7/10 Filled · Last 3 Left</span>
              </span>
            </div>

            <div className={styles.heroActionGroup}>
              <button
                type="button"
                onClick={() => {
                  setBookingStep("form");
                  setModalOpen(true);
                }}
                className={styles.btnPrimaryGold}
              >
                <Sparkles size={18} />
                <span>Reserve Your Seat</span>
              </button>
              <a
                href={getWaLink("Hello Holiday Habits! I want to join the Andaman Women-Only Trip (23-28 January 2027). Please share details.")}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.btnSecondaryOutline}
              >
                <MessageCircle size={18} />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>
        </section>

        {/* 2. THE FEELING SECTION + CURATOR BASICS BAR */}
        <section className={styles.feelingSection}>
          <div className={styles.feelingGrid}>
            <div className={styles.stickyNoteCard}>
              <div className={styles.feelingLabel}>THE FEELING</div>
              <h2 className={styles.feelingHeadline}>
                No plus-ones needed.
                <span className={styles.feelingHeadlineAccent}>Just a yes to something new.</span>
              </h2>
              <p className={styles.feelingDesc}>
                Six days of tropical island time with an intimate circle of 10 women who start out as strangers on Day 1, and leave as lifelong island sisters by Day 6.
              </p>
              <p className={styles.feelingDesc}>
                Most sisters book completely solo. Same-gender double sharing in comfortable 3-star stays, private AC transfers, and our island crew at every jetty are all sorted before you pack.
              </p>
              <div className={styles.sisterPill}>
                ✦ Strangers on Day 1, island sisters by Day 6.
              </div>
            </div>

            <div className={styles.polaroidWrapper}>
              <div className={`${styles.polaroidFrame} ${styles.polaroidFrameAlt}`}>
                <Image
                  src="/images/trips/andaman/real-cellular-jail-2.jpg"
                  alt="Come solo. Leave with island sisters."
                  width={600}
                  height={750}
                  className={styles.polaroidImg}
                />
                <div className={styles.polaroidCaption}>
                  Come solo · Leave with island sisters
                </div>
              </div>
            </div>
          </div>

          {/* Curator's Stamp Bar (The Basics from PDF Page 2) */}
          <div className={styles.basicsBar}>
            <div>
              <div className={styles.basicsLabel}>Dates</div>
              <div className={styles.basicsValue}>23 – 28 Jan 2027</div>
            </div>
            <div>
              <div className={styles.basicsLabel}>Duration</div>
              <div className={styles.basicsValue}>5 nights / 6 days</div>
            </div>
            <div>
              <div className={styles.basicsLabel}>Group</div>
              <div className={styles.basicsValue}>Women-only group</div>
            </div>
            <div>
              <div className={styles.basicsLabel}>Stays</div>
              <div className={styles.basicsValue}>3-star comfortable stays</div>
            </div>
            <div>
              <div className={styles.basicsLabel}>Meals</div>
              <div className={styles.basicsValue}>Breakfast + dinner daily</div>
            </div>
            <div>
              <div className={styles.basicsLabel}>Ferries</div>
              <div className={styles.basicsValue}>Premium catamaran ferries</div>
            </div>
          </div>
        </section>

        {/* 3. ISLAND MAP & THE WEEK IN NOTES */}
        <section className={styles.mapSection}>
          <div className={styles.mapCard}>
            <div className={styles.mapVisualCol}>
              <h3 className={styles.mapVisualTitle}>Island Route & Visual Map</h3>
              <div style={{ position: "relative" }}>
                <Image
                  src="/images/trips/andaman/island-map.jpg"
                  alt="Andaman Island Map - Port Blair, Havelock, Neil Island"
                  width={600}
                  height={450}
                  className={styles.islandMapIllustration}
                />
              </div>
              <div className={styles.highlightsTagsRow}>
                <span className={styles.highlightTag}>✦ Blue-flag Radhanagar</span>
                <span className={styles.highlightTag}>✦ Elephanta Semi-Submarine</span>
                <span className={styles.highlightTag}>✦ Natural Bridge</span>
                <span className={styles.highlightTag}>✦ Kala Pathar Backup</span>
                <span className={styles.highlightTag}>✦ Icebreakers &amp; Photo Swaps</span>
              </div>
            </div>

            <div className={styles.weekNotesCard}>
              <h4 className={styles.weekNotesHeading}>THE WEEK, IN NOTES</h4>
              <ul className={styles.notesList}>
                <li className={styles.noteItem}>
                  <span className={styles.noteNum}>01</span>
                  <span className={styles.noteText}>Land in Port Blair + Cellular Jail + Corbyn&apos;s Cove</span>
                </li>
                <li className={styles.noteItem}>
                  <span className={styles.noteNum}>02</span>
                  <span className={styles.noteText}>Premium catamaran to Havelock + Radhanagar sunsets</span>
                </li>
                <li className={styles.noteItem}>
                  <span className={styles.noteNum}>03</span>
                  <span className={styles.noteText}>Semi-submarine cruise + Elephanta Beach reefs</span>
                </li>
                <li className={styles.noteItem}>
                  <span className={styles.noteNum}>04</span>
                  <span className={styles.noteText}>Neil Island + Bharatpur, Laxmanpur + Natural Bridge</span>
                </li>
                <li className={styles.noteItem}>
                  <span className={styles.noteNum}>05</span>
                  <span className={styles.noteText}>Ferry back to Port Blair + Light &amp; Sound Show</span>
                </li>
                <li className={styles.noteItem}>
                  <span className={styles.noteNum}>06</span>
                  <span className={styles.noteText}>Slow breakfast, hugs, photo swaps + airport drop</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* 4. COMPLETE 6-DAY ITINERARY */}
        <section className={styles.itinerarySection}>
          <div className={styles.sectionHeadingWrapper}>
            <span className={styles.sectionPill}>DAY BY DAY STORY</span>
            <h2 className={styles.sectionMainTitle}>Six Days in Island Paradise</h2>
            <p className={styles.sectionSubDesc}>
              Crafted with a relaxed rhythm — just the right mix of sightseeing, ocean dips, shared laughs, and personal downtime.
            </p>
          </div>

          <div className={styles.daysGrid}>
            {itineraryDays.map((item, idx) => {
              const isEven = idx % 2 === 1;
              return (
                <motion.div
                  key={item.day}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.5 }}
                  className={`${styles.dayCard} ${isEven ? styles.dayCardReverse : ""}`}
                >
                  <div className={styles.dayTextCol}>
                    <div className={styles.dayHeaderRow}>
                      <span className={styles.dayTag}>{item.day} · {item.date}</span>
                    </div>

                    <h3 className={styles.dayTitle}>{item.title}</h3>

                    <ul className={styles.dayBulletList}>
                      {item.points.map((pt, pIdx) => (
                        <li key={pIdx} className={styles.dayBulletItem}>
                          <span className={styles.bulletDot}>•</span>
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>

                    <div className={styles.dayFooterPill}>
                      <Sparkles size={14} style={{ color: "#b8972e" }} />
                      <span>{item.stayTag}</span>
                    </div>
                  </div>

                  <div className={styles.polaroidWrapper}>
                    <div className={`${styles.polaroidFrame} ${isEven ? styles.polaroidFrameAlt : ""}`}>
                      <Image
                        src={item.image}
                        alt={item.alt}
                        width={500}
                        height={400}
                        className={styles.polaroidImg}
                      />
                      <div className={styles.polaroidCaption}>
                        {item.caption}
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </section>

        {/* 5. THE PRACTICAL BITS (WE'VE GOT YOU / ON YOU FROM PDF PAGE 9) */}
        <section className={styles.practicalSection}>
          <div className={styles.sectionHeadingWrapper}>
            <span className={styles.sectionPill}>THE DETAILS</span>
            <h2 className={styles.sectionMainTitle}>Transparent Island Planning</h2>
            <p className={styles.sectionSubDesc}>
              Zero hidden taxes — all prices are inclusive of GST. Exactly what we&apos;ve got covered and what is on you.
            </p>
          </div>

          <div className={styles.practicalGrid}>
            {/* WE'VE GOT YOU */}
            <div className={styles.includedCard}>
              <h3 className={`${styles.practicalHeading} ${styles.includedHeading}`}>
                <Check size={22} className={styles.checkIcon} />
                <span>WE&apos;VE GOT YOU</span>
              </h3>
              <ul className={styles.practicalList}>
                <li className={styles.practicalItem}>
                  <span className={styles.checkIcon}>✓</span>
                  <span><strong>5 nights, sharing rooms</strong> across 3 islands (Port Blair, Havelock + Neil Island)</span>
                </li>
                <li className={styles.practicalItem}>
                  <span className={styles.checkIcon}>✓</span>
                  <span><strong>3-star stays</strong> with breakfast + dinner daily</span>
                </li>
                <li className={styles.practicalItem}>
                  <span className={styles.checkIcon}>✓</span>
                  <span><strong>Packed lunch + photos</strong> on the Elephanta semi-submarine cruise</span>
                </li>
                <li className={styles.practicalItem}>
                  <span className={styles.checkIcon}>✓</span>
                  <span><strong>Airport + jetty transfers (AC)</strong> in private comfortable vehicles</span>
                </li>
                <li className={styles.practicalItem}>
                  <span className={styles.checkIcon}>✓</span>
                  <span><strong>Ferries + semi-submarine cruise</strong> (Makruzz / Green Ocean / Nautika)</span>
                </li>
                <li className={styles.practicalItem}>
                  <span className={styles.checkIcon}>✓</span>
                  <span><strong>Sightseeing + entry tickets</strong> as per the confirmed itinerary</span>
                </li>
                <li className={styles.practicalItem}>
                  <span className={styles.checkIcon}>✓</span>
                  <span><strong>Light &amp; Sound Show + crew support</strong> at airport + every jetty</span>
                </li>
              </ul>
            </div>

            {/* ON YOU */}
            <div className={styles.notIncludedCard}>
              <h3 className={`${styles.practicalHeading} ${styles.notIncludedHeading}`}>
                <X size={22} className={styles.crossIcon} />
                <span>ON YOU</span>
              </h3>
              <ul className={styles.practicalList}>
                <li className={styles.practicalItem}>
                  <span className={styles.crossIcon}>✗</span>
                  <span>Flights to + from Port Blair (we guide you on ideal arrival/departure times)</span>
                </li>
                <li className={styles.practicalItem}>
                  <span className={styles.crossIcon}>✗</span>
                  <span>Water sports: scuba, snorkelling, sea walk, kayaking, Sea Kart</span>
                </li>
                <li className={styles.practicalItem}>
                  <span className={styles.crossIcon}>✗</span>
                  <span>Personal expenses, extra meals + dinner transfers</span>
                </li>
                <li className={styles.practicalItem}>
                  <span className={styles.crossIcon}>✗</span>
                  <span>Anything not listed on the left under We&apos;ve got you</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Coastal Postcard & Good-to-Know Strip featuring 6th uploaded photo */}
          <div className={styles.coastalShowcase}>
            <Image
              src="/images/trips/andaman/real-lighthouse.jpg"
              alt="Andaman Coastal Lighthouse & Palms"
              width={220}
              height={264}
              className={styles.coastalThumb}
            />
            <div className={styles.goodToKnowRibbon}>
              <div style={{ fontSize: "0.75rem", fontWeight: 800, letterSpacing: "0.14em", textTransform: "uppercase", color: "#b8972e", marginBottom: "4px" }}>
                GOOD TO KNOW BEFORE YOU PACK
              </div>
              <strong>100% Inclusive of GST:</strong> Unlike operators that add 5% GST + 2% TCS at checkout, your Holiday Habits fare includes all taxes. A tailored packing checklist and Port Blair (IXZ) flight timing guide are shared inside our sisters WhatsApp group!
            </div>
          </div>
        </section>

        {/* 6. HOLIDAY HABITS · ISLAND PASS (TIERED FARE WINDOWS + 7/10 SISTERHOOD CIRCLE) */}
        <section className={styles.ticketSection}>
          <div className={styles.ticketContainer}>
            <div className={styles.ticketLeft}>
              <div className={styles.ticketPassTopRow}>
                <div className={styles.ticketPassHeader} style={{ marginBottom: 0 }}>
                  HOLIDAY HABITS · ISLAND PASS
                </div>
                <span className={styles.gstIncludedPill}>
                  ✓ All Prices Incl. GST (No Extra Taxes)
                </span>
              </div>
              <h2 className={styles.ticketRouteTitle}>
                PORT BLAIR → HAVELOCK → NEIL
              </h2>
              <div className={styles.ticketSpecs}>
                <div><strong>Dates:</strong> 23 – 28 January 2027 · 5 nights / 6 days</div>
                <div><strong>Group:</strong> Women-only circle · double-sharing rooms</div>
                <div><strong>Inclusions:</strong> Ferries, stays, sightseeing + breakfast &amp; dinner sorted</div>
              </div>

              {/* 3 Boarding Pass Fare Windows */}
              <div className={styles.fareWindowsSection}>
                <div className={styles.fareWindowsEyebrow}>
                  Fares step up automatically as each booking window closes
                </div>
                <div className={styles.fareWindowsGrid}>
                  {/* Tier 1: Scratched out */}
                  <div className={styles.fareStampClosed}>
                    <div className={styles.fareBadgeClosed}>Closed Window</div>
                    <div className={styles.fareDateClosed}>Before 30th November</div>
                    <div className={styles.farePriceClosed}>₹31,699/-</div>
                    <span className={styles.fareClosedTag}>Window Passed</span>
                  </div>

                  {/* Tier 2: Scratched out (15th Dec passed) */}
                  <div className={styles.fareStampClosed}>
                    <div className={styles.fareBadgeClosed}>Closed Window</div>
                    <div className={styles.fareDateClosed}>Before 15th December</div>
                    <div className={styles.farePriceClosed}>₹33,299/-</div>
                    <span className={styles.fareClosedTag}>Window Passed</span>
                  </div>

                  {/* Tier 3: Active Final Release in Bold Red */}
                  <div className={styles.fareStampActive}>
                    <span className={styles.fareBadgeActive}>★ Today&apos;s Active Fare</span>
                    <div className={styles.fareDateActive}>Till Slots Last</div>
                    <div className={styles.farePriceActiveRed}>₹34,699/-</div>
                    <div className={styles.fareSubActiveRed}>Incl. GST · Final 3 Slots</div>
                  </div>
                </div>
                <div style={{ marginTop: "10px", fontSize: "0.84rem", fontWeight: 700, color: "#44403c" }}>
                  Lock your spot today with <span style={{ color: "#b8972e" }}>₹5,000 advance</span> and remaining by <span style={{ color: "#dc2626" }}>20th December</span>.
                </div>
              </div>

              {/* Sisterhood Circle Manifest (7/10 Filled · Last 3 Left) */}
              <div className={styles.sisterhoodBox}>
                <div className={styles.sisterhoodHeader}>
                  <div>
                    <div className={styles.sisterhoodEyebrow}>THE SISTERHOOD CIRCLE</div>
                    <div className={styles.sisterhoodTitle}>7/10 Slots Filled — Last 3 Spots Left</div>
                  </div>
                  <span className={styles.sisterSpotsPill}>🔥 3 Spots Open</span>
                </div>

                <div className={styles.sisterhoodRow}>
                  {[1, 2, 3, 4, 5, 6, 7].map((num) => (
                    <div key={`filled-${num}`} className={styles.sisterAvatarFilled} title={`Sister #${num} Confirmed`}>
                      <span>✓</span>
                      <span>S{num}</span>
                    </div>
                  ))}
                  {[8, 9, 10].map((num) => (
                    <button
                      key={`open-${num}`}
                      type="button"
                      onClick={() => {
                        setBookingStep("form");
                        setModalOpen(true);
                      }}
                      className={styles.sisterAvatarOpen}
                      title="Open Spot — Click to Reserve"
                    >
                      You?
                    </button>
                  ))}
                </div>

                <div className={styles.sisterhoodFoot}>
                  Lock your spot today with <strong>₹5,000 advance</strong> and remaining (₹29,699) by <strong>20th December</strong>.
                </div>
              </div>

              <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
                <button
                  type="button"
                  onClick={() => {
                    setBookingStep("form");
                    setModalOpen(true);
                  }}
                  className={styles.primaryBookBtn}
                >
                  <Heart size={18} />
                  <span>Reserve Your Seat (₹5,000)</span>
                </button>
                <a
                  href={getWaLink("Hello Holiday Habits! I want to book 1 of the last 3 spots (INR 34,699 incl. GST) for the Andaman Women-Only Trip.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.secondaryWaBtn}
                >
                  <MessageCircle size={18} />
                  <span>Book on WhatsApp</span>
                </a>
              </div>
            </div>

            <div className={styles.ticketRight}>
              <div>
                <div className={styles.contactBoxTitle}>BOOKINGS &amp; ENQUIRIES</div>
                <div style={{ fontWeight: "800", marginBottom: "2px", color: "#382F32" }}>Holiday Habits Team</div>
                <div style={{ fontSize: "0.76rem", color: "#78716c", marginBottom: "14px" }}>(Formerly Sobhavi Travels)</div>
                <a href={`tel:${TEL_TERTIARY}`} className={styles.contactPhoneLink}>
                  📞 {PHONE_TERTIARY}
                </a>
                <a href={`tel:${WHATSAPP_PRIMARY}`} className={styles.contactPhoneLink}>
                  📞 {PHONE_PRIMARY}
                </a>
                <a href={`tel:${WHATSAPP_SECONDARY}`} className={styles.contactPhoneLink}>
                  📞 {PHONE_SECONDARY}
                </a>
                <a href={`mailto:${EMAIL}`} className={styles.contactPhoneLink} style={{ fontSize: "0.95rem", marginTop: "6px" }}>
                  ✉️ {EMAIL}
                </a>
              </div>

              <div>
                <div className={styles.contactBoxTitle} style={{ marginTop: "24px" }}>FOLLOW OUR JOURNEYS</div>
                <div className={styles.socialRowAndaman}>
                  <a
                    href="https://www.instagram.com/sobhavitravels?stkn=d3Z2Y3RtdTRqOTFj&utm_source=qr"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.socialBtnAndaman}
                  >
                    Instagram
                  </a>
                  <a
                    href="https://www.facebook.com/p/Sobhavi-Travels-61594440384684/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.socialBtnAndaman}
                  >
                    Facebook
                  </a>
                  <Link href="/" className={styles.socialBtnAndaman}>
                    Website
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 7. FREQUENTLY ASKED QUESTIONS */}
        <section className={styles.faqSection}>
          <div className={styles.sectionHeadingWrapper}>
            <span className={styles.sectionPill}>HAVE QUESTIONS?</span>
            <h2 className={styles.sectionMainTitle}>Frequently Asked Questions</h2>
          </div>

          <div>
            {faqs.map((faq, index) => (
              <div key={index} className={styles.faqItem}>
                <button
                  type="button"
                  onClick={() => setActiveFaq(activeFaq === index ? null : index)}
                  className={styles.faqQuestion}
                >
                  <span>{faq.q}</span>
                  <ChevronDown
                    size={20}
                    style={{
                      transform: activeFaq === index ? "rotate(180deg)" : "rotate(0deg)",
                      transition: "transform 0.25s ease",
                      color: "#b8972e"
                    }}
                  />
                </button>
                {activeFaq === index && (
                  <div className={styles.faqAnswer}>
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* QUICK RESERVATION MODAL */}
      <AnimatePresence>
        {modalOpen && (
          <div
            style={{
              position: "fixed",
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              backgroundColor: "rgba(28, 25, 23, 0.65)",
              backdropFilter: "blur(8px)",
              zIndex: 999,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "16px",
              overflowY: "auto"
            }}
            onClick={() => setModalOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              style={{
                background: "#ffffff",
                color: "#1c1917",
                borderRadius: "24px",
                maxWidth: "480px",
                width: "100%",
                maxHeight: "92vh",
                overflowY: "auto",
                WebkitOverflowScrolling: "touch",
                padding: "clamp(24px, 5vw, 36px) clamp(18px, 5vw, 30px)",
                boxShadow: "0 24px 60px rgba(0,0,0,0.2)",
                border: "1.5px solid rgba(180, 150, 100, 0.35)",
                position: "relative",
                boxSizing: "border-box"
              }}
            >
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                style={{
                  position: "absolute",
                  top: "16px",
                  right: "16px",
                  background: "rgba(0, 0, 0, 0.05)",
                  border: "none",
                  borderRadius: "50%",
                  width: "32px",
                  height: "32px",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#57534e",
                  zIndex: 2
                }}
              >
                ✕
              </button>

              {bookingStep === "form" ? (
                <form onSubmit={handleFormSubmit}>
                  <div style={{ fontSize: "0.78rem", fontWeight: "800", color: "#b8972e", letterSpacing: "0.15em", textTransform: "uppercase", paddingRight: "32px" }}>
                    ANDAMAN · WOMEN ONLY (23–28 JAN 2027)
                  </div>
                  <h3 style={{ fontSize: "clamp(1.25rem, 4vw, 1.5rem)", color: "#1c1917", marginTop: "4px", marginBottom: "16px", lineHeight: "1.25" }}>
                    Reserve Your Spot · ₹34,699/- <span style={{ fontSize: "0.78rem", color: "#059669", fontWeight: 700 }}>(Incl. GST)</span>
                  </h3>

                  <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                    <div>
                      <label style={{ display: "block", fontSize: "0.85rem", fontWeight: "700", marginBottom: "4px", color: "#292524" }}>
                        Your Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. Ananya Sharma"
                        style={{
                          width: "100%",
                          boxSizing: "border-box",
                          padding: "11px 14px",
                          borderRadius: "12px",
                          border: "1.5px solid rgba(180, 150, 100, 0.3)",
                          fontSize: "16px",
                          background: "#FFFFFF",
                          outline: "none"
                        }}
                      />
                    </div>

                    <div>
                      <label style={{ display: "block", fontSize: "0.85rem", fontWeight: "700", marginBottom: "4px", color: "#292524" }}>
                        WhatsApp Number *
                      </label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+91 98765 43210"
                        style={{
                          width: "100%",
                          boxSizing: "border-box",
                          padding: "11px 14px",
                          borderRadius: "12px",
                          border: "1.5px solid rgba(180, 150, 100, 0.3)",
                          fontSize: "16px",
                          background: "#FFFFFF",
                          outline: "none"
                        }}
                      />
                    </div>

                    <div>
                      <label style={{ display: "block", fontSize: "0.85rem", fontWeight: "700", marginBottom: "4px", color: "#292524" }}>
                        Email ID *
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="e.g. ananya@gmail.com"
                        style={{
                          width: "100%",
                          boxSizing: "border-box",
                          padding: "11px 14px",
                          borderRadius: "12px",
                          border: "1.5px solid rgba(180, 150, 100, 0.3)",
                          fontSize: "16px",
                          background: "#FFFFFF",
                          outline: "none"
                        }}
                      />
                    </div>

                    <div>
                      <label style={{ display: "block", fontSize: "0.85rem", fontWeight: "700", marginBottom: "4px", color: "#292524" }}>
                        Departure City
                      </label>
                      <input
                        type="text"
                        value={formData.city}
                        onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                        placeholder="e.g. Bengaluru / Delhi / Mumbai"
                        style={{
                          width: "100%",
                          boxSizing: "border-box",
                          padding: "11px 14px",
                          borderRadius: "12px",
                          border: "1.5px solid rgba(180, 150, 100, 0.3)",
                          fontSize: "16px",
                          background: "#FFFFFF",
                          outline: "none"
                        }}
                      />
                    </div>

                    <div style={{
                      background: "rgba(184, 151, 46, 0.08)",
                      border: "1px dashed #b8972e",
                      borderRadius: "12px",
                      padding: "10px 14px",
                      fontSize: "0.85rem",
                      color: "#44403c",
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      gap: "10px",
                      boxSizing: "border-box"
                    }}>
                      <div>
                        <strong>Advance to Book Seat:</strong>
                        <div style={{ fontSize: "0.75rem", color: "#78716c" }}>Remaining ₹29,699 by 20th December</div>
                      </div>
                      <div style={{ fontSize: "1.15rem", fontWeight: "800", color: "#b8972e", whiteSpace: "nowrap" }}>
                        ₹5,000
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className={styles.btnPrimaryGold}
                      style={{
                        width: "100%",
                        justifyContent: "center",
                        marginTop: "4px",
                        padding: "14px 18px",
                        fontSize: "0.95rem",
                        boxSizing: "border-box",
                        cursor: isSubmitting ? "not-allowed" : "pointer"
                      }}
                    >
                      {isSubmitting ? "Proceeding..." : "Proceed to Pay ₹5,000 Advance →"}
                    </button>

                    <div style={{ textAlign: "center", fontSize: "0.78rem", color: "#78716c", marginTop: "2px" }}>
                      🔒 Zero spam. We protect your privacy. Women-only space.
                    </div>
                  </div>
                </form>
              ) : (
                <div>
                  <div style={{ fontSize: "0.78rem", fontWeight: "800", color: "#b8972e", letterSpacing: "0.15em", textTransform: "uppercase", paddingRight: "32px" }}>
                    STEP 2: SCAN &amp; PAY ADVANCE
                  </div>
                  <h3 style={{ fontSize: "clamp(1.2rem, 3.8vw, 1.45rem)", color: "#1c1917", marginTop: "4px", marginBottom: "6px", lineHeight: "1.25" }}>
                    Pay ₹5,000 to Reserve Your Seat
                  </h3>
                  <p style={{ fontSize: "0.82rem", color: "#57534e", marginBottom: "12px", lineHeight: 1.4 }}>
                    Hi <strong>{formData.name || "there"}</strong>! Scan the official UPI QR code below using any UPI app to transfer the ₹5,000 advance.
                  </p>

                  {/* QR Code Container */}
                  <div style={{
                    background: "#ffffff",
                    border: "1.5px solid rgba(180, 150, 100, 0.35)",
                    borderRadius: "16px",
                    padding: "14px 10px",
                    textAlign: "center",
                    boxShadow: "0 6px 20px rgba(0,0,0,0.06)",
                    marginBottom: "12px"
                  }}>
                    <Image
                      src="/images/payment/upi_qr.jpg"
                      alt="Scan to pay ₹5,000 with any UPI app"
                      width={280}
                      height={280}
                      style={{
                        width: "100%",
                        maxWidth: "230px",
                        height: "auto",
                        margin: "0 auto",
                        display: "block",
                        borderRadius: "12px",
                        border: "1px solid #f1f5f9"
                      }}
                    />

                    <div style={{ marginTop: "10px", fontSize: "0.82rem", color: "#44403c" }}>
                      UPI ID: <strong style={{ color: "#b8972e" }}>sonujoshi353-1@oksbi</strong>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        navigator.clipboard.writeText("sonujoshi353-1@oksbi");
                        setCopiedUpi(true);
                        setTimeout(() => setCopiedUpi(false), 2500);
                      }}
                      style={{
                        marginTop: "6px",
                        padding: "5px 14px",
                        fontSize: "0.75rem",
                        borderRadius: "8px",
                        background: copiedUpi ? "#16a34a" : "rgba(184, 151, 46, 0.12)",
                        color: copiedUpi ? "#ffffff" : "#b8972e",
                        border: "1px solid " + (copiedUpi ? "#16a34a" : "#b8972e"),
                        fontWeight: "700",
                        cursor: "pointer",
                        transition: "all 0.2s ease"
                      }}
                    >
                      {copiedUpi ? "✓ Copied UPI ID" : "📋 Copy UPI ID"}
                    </button>

                    <div style={{ marginTop: "8px" }}>
                      <a
                        href="upi://pay?pa=sonujoshi353-1@oksbi&pn=Sonal&am=5000&cu=INR&tn=Andaman%20Trip%20Advance"
                        style={{
                          fontSize: "0.78rem",
                          color: "#b8972e",
                          fontWeight: "700",
                          textDecoration: "underline"
                        }}
                      >
                        📱 Tap to open UPI App on phone ↗
                      </a>
                    </div>
                  </div>

                  {/* Screenshot Callout Note */}
                  <div style={{
                    background: "rgba(37, 211, 102, 0.08)",
                    border: "1px solid rgba(37, 211, 102, 0.35)",
                    borderRadius: "12px",
                    padding: "10px 12px",
                    fontSize: "0.8rem",
                    color: "#166534",
                    marginBottom: "12px",
                    lineHeight: 1.4
                  }}>
                    <strong>📸 Next Step:</strong> Please pay the ₹5,000 advance and send us the payment screenshot on WhatsApp to confirm your seat!
                  </div>

                  {/* WhatsApp Screenshot Button */}
                  <a
                    href={`https://wa.me/917406994752?text=${encodeURIComponent(
                      `Hi Sobhavi Travels! I have paid the ₹5,000 advance for the Andaman Women-Only Group Trip (23-28 Jan 2027)!\n\nName: ${formData.name}\nWhatsApp: ${formData.phone}\nEmail: ${formData.email}\nCity: ${formData.city || "Not specified"}\n\nSharing my payment screenshot now!`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: "8px",
                      width: "100%",
                      padding: "13px 16px",
                      borderRadius: "12px",
                      background: "#25D366",
                      color: "#ffffff",
                      fontSize: "0.92rem",
                      fontWeight: "700",
                      textDecoration: "none",
                      boxShadow: "0 4px 14px rgba(37, 211, 102, 0.35)",
                      boxSizing: "border-box",
                      textAlign: "center"
                    }}
                  >
                    <MessageCircle size={18} />
                    <span>Send Screenshot on WhatsApp ↗</span>
                  </a>

                  <div style={{ textAlign: "center", marginTop: "10px" }}>
                    <button
                      type="button"
                      onClick={() => setBookingStep("form")}
                      style={{
                        background: "none",
                        border: "none",
                        color: "#78716c",
                        fontSize: "0.8rem",
                        textDecoration: "underline",
                        cursor: "pointer"
                      }}
                    >
                      ← Back to edit my details
                    </button>
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

