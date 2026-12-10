import React from "react";
import { createRoot } from "react-dom/client";
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  NavLink,
  useLocation,
  useParams,
} from "react-router-dom";
import {
  ArrowUpRight,
  ArrowRight,
  Menu,
  X,
  MapPin,
  Waves,
  Fish,
  Mountain,
  Bird,
  Compass,
  Phone,
  Mail,
  ChevronDown,
  Clock,
  TentTree,
  Flame,
  Coffee,
  ShieldCheck,
  PawPrint,
  Plane,
  CalendarDays,
  Instagram,
  Facebook,
} from "lucide-react";
import "./styles.css";

const featuredVideos = [
  {
    title: "Surviving Indias DEADLIEST Jungle...",
    url: "https://www.youtube.com/watch?v=Csa2dAY7PBs",
  },
  {
    title: "HIMALAYA - LAND OF GIANTS | GOONCH EXPEDITION",
    url: "https://www.youtube.com/watch?v=P_x_w1eDz2s",
  },
  {
    title: "I Caught India’s MAN EATER…",
    url: "https://www.youtube.com/watch?v=fSE0hMy3byA",
  },
  {
    title: "Chasing Goonch | My Journey Into India for One Fish",
    url: "https://www.youtube.com/watch?v=IUCwm-L645k",
  },
];

function getYouTubeVideoId(url) {
  try {
    const parsedUrl = new URL(url);
    const host = parsedUrl.hostname.replace(/^www\./, "").toLowerCase();
    let videoId = "";

    if (host === "youtu.be") {
      videoId = parsedUrl.pathname.split("/").filter(Boolean)[0] || "";
    } else if (
      host === "youtube.com" ||
      host === "m.youtube.com" ||
      host === "youtube-nocookie.com"
    ) {
      videoId =
        parsedUrl.searchParams.get("v") ||
        parsedUrl.pathname.match(/^\/(?:embed|shorts|live)\/([^/]+)/)?.[1] ||
        "";
    }

    return /^[\w-]{11}$/.test(videoId) ? videoId : "";
  } catch {
    return "";
  }
}

function VideoGallery() {
  const trackRef = React.useRef(null);
  const videos = featuredVideos.flatMap((video) => {
    const videoId = getYouTubeVideoId(video.url);
    return videoId ? [{ ...video, videoId }] : [];
  });

  const moveCarousel = (direction) => {
    const track = trackRef.current;
    const card = track?.querySelector(".video-card");
    if (!track || !card) return;
    const gap = parseFloat(window.getComputedStyle(track).columnGap) || 0;
    track.scrollBy({
      left: direction * (card.clientWidth + gap),
      behavior: "smooth",
    });
  };

  return (
    <section className="video-section">
      <div className="video-heading">
        <div>
          <Eyebrow>WILD WATER CREEK FILMS</Eyebrow>
          <h2>Stories from the wild.</h2>
          <p>River days, camp life and adventures from the Kumaon Himalayas.</p>
        </div>
        {videos.length > 1 && (
          <div className="video-carousel-controls">
            <button
              type="button"
              onClick={() => moveCarousel(-1)}
              aria-label="Previous videos"
            >
              ←
            </button>
            <button
              type="button"
              onClick={() => moveCarousel(1)}
              aria-label="Next videos"
            >
              →
            </button>
          </div>
        )}
      </div>
      {videos.length > 0 ? (
        <div
          className="video-track"
          ref={trackRef}
          aria-label="Featured YouTube videos"
        >
          {videos.map((video) => (
            <a
              className="video-card"
              key={video.videoId}
              href={video.url}
              target="_blank"
              rel="noreferrer"
            >
              <div className="video-thumbnail">
                <img
                  src={`https://img.youtube.com/vi/${video.videoId}/hqdefault.jpg`}
                  alt=""
                  loading="lazy"
                />
                <span className="video-play" aria-hidden="true">
                  ▶
                </span>
              </div>
              <div className="video-card-copy">
                <h3>{video.title}</h3>
                <span>
                  Watch on YouTube <ArrowUpRight size={15} />
                </span>
              </div>
            </a>
          ))}
        </div>
      ) : (
        <div className="video-empty">
          <img
            src={P.river}
            alt="The river flowing through the Kumaon Himalayas"
          />
          <div>
            <h3>Your river stories, in motion.</h3>
            <p>
              Add up to five YouTube URLs to the <code>featuredVideos</code>{" "}
              list at the top of <code>src/main.jsx</code>. Their thumbnails
              will load automatically.
            </p>
          </div>
        </div>
      )}
    </section>
  );
}

const guestReviews = [
  {
    id: "mathys-muller",
    author: "Mathys Muller",
    location: "Bhikiyasain",
    source: "Google review",
    rating: 5,
    quote:
      "Wild Water Creek Bhikiyasen was by far the best experience I have ever had.",
    url: "https://maps.app.goo.gl/1TqPAYr9scKQxD6K6",
  },
  {
    id: "arjun",
    author: "Arjun",
    source: "Google review",
    quote:
      "My wife and I spent three wonderful nights at Wild Water Creek. It was easily one of the best holidays we've had.",
    url: "https://maps.app.goo.gl/1TqPAYr9scKQxD6K6",
  },
  {
    id: "davidgi871gn",
    author: "davidgI871GN",
    source: "Google review",
    quote:
      "I chose Wild Water Creek as my operator for goonch catfish because they were the most eager and enthusiastic I spoke to.",
    url: "https://maps.app.goo.gl/1TqPAYr9scKQxD6K6",
  },
  {
    id: "amanda-ward",
    author: "Amanda Ward",
    source: "Google review",
    quote:
      "An absolutely magical experience! The food was wonderful and the fishing some of the best in the world.",
    url: "https://maps.app.goo.gl/1TqPAYr9scKQxD6K6",
  },
  {
    id: "malini-pant",
    author: "Malini Pant",
    source: "Google review",
    quote:
      "The location is magnificent no doubt, but the welcome by the host was too good.",
    url: "https://maps.app.goo.gl/1TqPAYr9scKQxD6K6",
  },
];

function ReviewSection() {
  const [activeIndex, setActiveIndex] = React.useState(0);
  const reviews = guestReviews.filter(
    (review) => review.author && review.quote && review.source
  );
  const activeReview = reviews[activeIndex];

  React.useEffect(() => {
    if (
      reviews.length < 2 ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return undefined;
    const timer = window.setInterval(() => {
      setActiveIndex((index) => (index + 1) % reviews.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [reviews.length]);

  const changeReview = (direction) => {
    setActiveIndex(
      (index) => (index + direction + reviews.length) % reviews.length
    );
  };

  return (
    <section
      className="reviews-section section-pad"
      aria-labelledby="guest-review-title"
    >
      <div className="section-title">
        <Eyebrow>REAL WORDS · REAL ADVENTURES</Eyebrow>
        <h2 id="guest-review-title">A few stories from the river.</h2>
        <p>
          Kind words shared by guests after their time with Wild Water Creek.
        </p>
      </div>
      <div className="review-carousel">
        <article
          className="review-card"
          key={activeReview.id}
          aria-live="polite"
        >
          <div className="review-card__top">
            <div className="review-card__avatar" aria-hidden="true">
              {activeReview.author.charAt(0)}
            </div>
            <div className="review-card__author">
              <strong>{activeReview.author}</strong>
              <span>
                {activeReview.location ? `${activeReview.location} · ` : ""}
                {activeReview.source}
              </span>
            </div>
            {activeReview.rating && (
              <span
                className="review-card__stars"
                aria-label={`${activeReview.rating} out of 5 stars`}
              >
                {"★".repeat(activeReview.rating)}
              </span>
            )}
          </div>
          <blockquote>“{activeReview.quote}”</blockquote>
          {activeReview.url && (
            <a
              className="review-card__link"
              href={activeReview.url}
              target="_blank"
              rel="noreferrer"
            >
              Read the review on {activeReview.source}{" "}
              <ArrowUpRight size={16} />
            </a>
          )}
        </article>
        <div
          className="review-controls"
          role="group"
          aria-label="Review carousel controls"
        >
          <button
            type="button"
            onClick={() => changeReview(-1)}
            disabled={reviews.length < 2}
            aria-label="Previous review"
          >
            ←
          </button>
          <span aria-live="polite">
            {String(activeIndex + 1).padStart(2, "0")} /{" "}
            {String(reviews.length).padStart(2, "0")}
          </span>
          <button
            type="button"
            onClick={() => changeReview(1)}
            disabled={reviews.length < 2}
            aria-label="Next review"
          >
            →
          </button>
        </div>
      </div>
    </section>
  );
}

const PHONE = "919711530411";
const EMAIL = "wild@wildwatercreek.com";
const wa = (
  message = "Hello Wild Water Creek, I would like to enquire about a stay."
) => `https://wa.me/${PHONE}?text=${encodeURIComponent(message)}`;
const IMG = "/images/";
const P = {
  hero: IMG + "home-hero-tent.jpeg",
  river: IMG + "home-river-panorama.jpeg",
  bhiki: IMG + "bhikiyasain-riverside-camp.jpeg",
  bhikiValley: IMG + "bhikiyasain-river-valley.jpeg",
  bhikiNight: IMG + "bhikiyasain-night-camp.jpeg",
  bhikiDay: IMG + "bhikiyasain-camp-day.jpeg",
  panch: IMG + "pancheshwar-riverside-camps.jpeg",
  panchTent: IMG + "pancheshwar-tent-exterior.jpeg",
  panchInside: IMG + "pancheshwar-tent-interior.jpeg",
  fire: IMG + "pancheshwar-campfire.jpeg",
  mahseer: IMG + "golden-mahseer-river-catch.jpeg",
  mahseerTeam: IMG + "golden-mahseer-angling-team.jpeg",
  mahseerCatch: IMG + "golden-mahseer-family-catch.jpeg",
  goonch: IMG + "goonch-expedition-large-catch.jpeg",
  goonchTeam: IMG + "goonch-expedition-team-catch.jpeg",
  goonchAngler: IMG + "goonch-expedition-angler-closeup.jpeg",
  bird: "https://images.unsplash.com/photo-1444464666168-49d633b86797?auto=format&fit=crop&w=1200&q=85",
  forest:
    "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1400&q=85",
  trek: "https://images.unsplash.com/photo-1551632811-561732d1e306?auto=format&fit=crop&w=1400&q=85",
};
const camps = [
  {
    slug: "bhikiyasain",
    name: "Bhikiyasain",
    eyebrow: "THE QUIETER RIVER CAMP",
    image: P.bhikiValley,
    desc: "Hidden in the remote folds of Bhikiyasain, this is a basecamp for those who want to push past the edge of the map.",
    body: "Sleep in comfortable river-view tents with heaters and hot water, fuelled by hearty, farm-fresh meals. By day, forge through hidden valleys, chase waterfalls and track wildlife. By night, gather around roaring bonfires under a sky thick with stars. This camp is the launchpad for multi-day Goonch expeditions.",
    facilities:
      "River-view tents · Attached bathrooms · Heaters · Hot water · In-house kitchen",
    map: "https://maps.app.goo.gl/neE7oUiH6dm3nZNs8",
  },
  {
    slug: "pancheshwar",
    name: "Pancheshwar",
    eyebrow: "WHERE TWO RIVERS MEET",
    image: P.panch,
    desc: "At the dramatic Saryu–Kali confluence, Pancheshwar stands its ground in one of the boldest river landscapes of the Himalayas.",
    body: "Expect comfortable river-view tents, hot water and good food. The untamed water at your doorstep is the real draw: this is the launch point for Kali River rafting and fishing excursions targeting the legendary Golden Mahseer. Hike rugged confluence trails or explore deep riverine forests between river adventures.",
    facilities:
      "River-view tents · Detached bathrooms · Air coolers · Hot water · In-house kitchen",
    map: "https://maps.app.goo.gl/fTD4CFkqKYB7pbSo8",
  },
];
const activities = [
  {
    title: "Golden Mahseer Angling",
    tag: "THE TIGER OF THE RIVER",
    icon: Fish,
    image: P.mahseer,
    desc: "The Golden Mahseer is the heavyweight of Himalayan freshwater — a ferocious, elusive fighter thriving in fast, oxygen-rich rapids.",
    detail:
      "Our guides have spent decades reading the river. We handle the logistics, permits, gear, guides and riverside camp so you can focus on the fight.",
    season: "March to mid-June · October to November",
  },
  {
    title: "Goonch Expeditions",
    tag: "CHASE THE RIVER GHOST",
    icon: Waves,
    image: P.goonch,
    desc: "A multi-day test of grit, patience and adventure in remote, unforgiving river terrain.",
    detail:
      "We recommend a 10-day expedition, sleeping in fully equipped mobile camps under the open sky. We coordinate permits, logistics, camp setup and hot meals.",
    season: "March to mid-June · October to November",
  },
  {
    title: "Trekking",
    tag: "TRAILS BEYOND THE RIVER",
    icon: Mountain,
    image: P.trek,
    desc: "Follow steep, pine-scented paths to ridge-top viewpoints and quiet forest clearings most travellers never find.",
    detail:
      "Routes range from brisk morning climbs to full-day pushes through rugged terrain, led by local guides who grew up navigating these hills.",
    season: "Plan around seasonal trail conditions",
  },
  {
    title: "Birding",
    tag: "LOOK UP. LISTEN CLOSELY.",
    icon: Bird,
    image: P.bird,
    desc: "Explore dense riverine forests and wild scrub alive with kingfishers, forktails and raptors.",
    detail:
      "Local naturalists help you explore the habitats and look for resident and migratory species without disturbing the wildlife.",
    season: "October to June",
  },
];
const faqs = [
  [
    "Where are the camps located?",
    `We have two camp locations in Uttarakhand, India - Bhikiyasen and
Pancheshwar.`,
  ],
  [
    "What is the best time to visit Wild Water Creek?",
    `The best time to visit is from March to June and Mid September to November ,
when the weather is pleasant and ideal for outdoor activities. Our camps are
operational in the months of November to February too. We are closed during
monsoons.`,
  ],
  [
    "What type of accommodation do the camps offer?",
    `We offer comfortable and rustic tented accommodations. Our tents at
Bhikiyasen have attached bathrooms while the camp at Pancheshwar has
detached bathrooms. Air coolers and hot water are available at both locations.`,
  ],
  [
    "Do you provide meals?",
    `We have our own kitchens and in-house chef and provide meals as per the type
of booking which includes - Morning tea/coffee, Breakfast, Lunch, Evening
tea/snacks, Dinner. Guests need to inform us of any dietary restrictions, allergies
or meal preferences at the time of booking`,
  ],
  [
    "How do I book a stay at Wild Water Creek?",
    `You can book by contacting us directly via whatsapp or email us`,
  ],
  [
    "What is the check-in and check-out time?",
    `Check-in time is 2 pm, and check-out time is 12 noon.`,
  ],
  [
    "What activities are available at the camp?",
    `We offer a range of activities, including fishing, hiking, birdwatching, and
relaxation`,
  ],
  [
    "Do you provide fishing equipment and guides?",
    `Yes, we provide fishing equipment and expert guides to ensure a memorable
fishing experience at an additional cost.`,
  ],
  [
    "Are there any age restrictions for activities?",
    `Yes, some activities may have age restrictions. Please contact us for more
information. We provide safety guidelines and participants have to sign a consent
form informing them of these.`,
  ],
  [
    "How do I get to the camps?",
    `Please refer to our contact and location page. We provide pickup and drop-off
services from Delhi Airport/Railway station (at an additional cost to your overall
billing).`,
  ],
  [
    "Do you accept credit/debit cards or online payments?",
    `Presently, we accept online payments via UPI and bank transfer.`,
  ],
  [
    "Is the camp safe and secure?",
    `Yes, the campsites are safe and secure. However, as we are located close to the
forest areas, we recommend using caution when moving within and beyond
campgrounds.
Please read the following safety Regulations:
    • Any type of fire arm or large knives are not allowed inside camp premises.
    • Drugs are strictly prohibited within the camp premises, other than any
       prescribed medication (please carry your valid prescription for the same)
    • Use of satellite phones are not allowed in India`,
  ],
  [
    "What medical facilities are available at the camp?",
    `We have a first-aid kit at each camp.`,
  ],
  [
    "Are your camps pet-friendly?",
    `We are pet-friendly and welcome your furry friends to join you on your stay at
Wild Water Creek! However, please note that due to our locations near the forest,
there is a risk of leopard/tiger/wild elephant sightings in the area. We appreciate
your understanding and cooperation in ensuring a safe and enjoyable stay for all
our guests, including the four-legged ones! For the safety of both your pets and
our wildlife, we require that:
   • All pets are kept on a leash or under close supervision at all times.
   • Owners take full responsibility for their pets' safety and well-being.
   • Pets are not left unattended in the camp or surrounding areas.
   • If you would like us to provide meals for your pet, please inform us at least
       24 hours in advance. We will be happy to arrange for pet meals at an
       additional charge which will be added to your overall billing.`,
  ],
];
const bookingNotes = [
  "Prices are subject to change at any given time without any prior notice.",
  "GST would be applicable as per Government of India regulations.",
  "Check-in/Check-out: Check-in time is 14:00 pm and check-out time is 12:00 noon. We can accommodate early check-in and late check-outs depending on availability of tents and preferably on prior notice.",
  "Maximum 3 adults or 2 adults with two children below 5 years would be allowed per room. We can provide an extra mattress for an extra adult/child per room. Check with the management at the time of booking.",
  "Minimum Stay: We have a minimum stay requirement of 2 nights.",
  "Guest Information: We require accurate guest information, including names, ages, and contact details, to ensure a smooth check-in process. Please provide a copy of your aadhar card or passport for our records. NRIs/foreigners are required to show their passport at the time of check-in.Indian citizens are required to show their valid identity proof at the time of check-in.",
  "We reserve the right to cancel the booking in case the identity is not verified because of lack of proper documents or submission of false documents. No refund would be given in such a case.",
];
function Eyebrow({ children }) {
  return <div className="eyebrow">{children}</div>;
}
function SectionTitle({ eyebrow, title, copy, light = false }) {
  return (
    <div className={`section-title ${light ? "light" : ""}`}>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2>{title}</h2>
      {copy && <p>{copy}</p>}
    </div>
  );
}
function Header() {
  const [open, setOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);
  const loc = useLocation();
  const isHome = loc.pathname === "/";

  React.useEffect(() => setOpen(false), [loc]);
  React.useEffect(() => {
    const updateScrollState = () => setScrolled(window.scrollY > 40);
    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    return () => window.removeEventListener("scroll", updateScrollState);
  }, []);

  return (
    <>
      <div className={`topline${isHome ? " home-topline" : ""}`}>
        <span>
          <Phone size={13} /> +91 97115 30411
        </span>
        <span>
          <Mail size={13} /> wild@wildwatercreek.com
        </span>
        <a href={wa()}>
          Plan your river escape <ArrowUpRight size={13} />
        </a>
      </div>
      <header
        className={`header${isHome ? ` home-header${scrolled ? " home-header-scrolled" : ""}` : ""
          }`}
      >
        <div className="nav-wrap">
          <Link to="/" className="brand">
            <img
              src={IMG + "wild-water-creek-logo.png"}
              alt="Wild Water Creek"
            />
          </Link>
          <button
            className="menu-toggle"
            onClick={() => setOpen(!open)}
            aria-label="Toggle navigation"
            aria-expanded={open}
          >
            {open ? <X /> : <Menu />}
          </button>
          <nav className={open ? "nav open" : "nav"}>
            <NavLink to="/">Home</NavLink>
            <NavLink to="/about">About</NavLink>
            <div className="nav-dropdown">
              <NavLink to="/camps" aria-haspopup="true">
                Our Camps <ChevronDown size={12} />
              </NavLink>
              <div className="nav-submenu">
                <NavLink to="/camps/bhikiyasain">Bhikiyasain</NavLink>
                <NavLink to="/camps/pancheshwar">Pancheshwar</NavLink>
              </div>
            </div>
            <NavLink to="/activities">Activities</NavLink>
            <NavLink to="/journal">Journal</NavLink>
            <NavLink to="/faq">FAQs</NavLink>
            <Link className="nav-cta" to="/contact">
              Enquire now <ArrowUpRight size={16} />
            </Link>
          </nav>
        </div>
      </header>
    </>
  );
}
function TripadvisorIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M3.5 8.5c2.1-2.2 4.8-3.3 8.5-3.3s6.4 1.1 8.5 3.3M5.2 7.3 3.5 5.5m15.3 1.8 1.7-1.8" />
      <circle cx="8.5" cy="12" r="4.1" />
      <circle cx="15.5" cy="12" r="4.1" />
      <circle cx="8.5" cy="12" r="1.1" className="tripadvisor-pupil" />
      <circle cx="15.5" cy="12" r="1.1" className="tripadvisor-pupil" />
      <path d="m11 15.4 1 1 1-1M5.5 18l-2 2m15-2 2 2" />
    </svg>
  );
}
function Footer() {
  return (
    <footer className="footer">
      <div className="footer-logos">
        <span>THE KUMAON HIMALAYA</span>
        <span>RIVERSIDE CAMPS</span>
        <span>RAW ADVENTURE · REAL COMFORT</span>
      </div>
      <div className="footer-main">
        <div className="footer-brandcol">
          <img src={IMG + "wild-water-creek-logo.png"} alt="Wild Water Creek" />
          <p>
            Raw Himalayan adventure, without roughing it. Two off-beat riverside
            camps in the rugged Kumaon Himalayas.
          </p>
          <a
            className="footer-map"
            href="https://maps.app.goo.gl/neE7oUiH6dm3nZNs8"
            target="_blank"
            rel="noreferrer"
          >
            Find us on map <MapPin size={15} />
          </a>
          <div className="footer-socials">
            <span>FOLLOW &amp; REVIEW</span>
            <div
              className="footer-social-links"
              aria-label="Social media and review links"
            >
              <a
                href="https://www.instagram.com/wildwatercreek/"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                title="Instagram"
              >
                <Instagram size={16} />
              </a>
              <a
                href="https://www.facebook.com/wildwatercreek/"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                title="Facebook"
              >
                <Facebook size={16} />
              </a>
              <a
                href="https://www.tripadvisor.in/Hotel_Review-g10779113-d33059473-Reviews-Wild_Water_Creek_Bhikiyasain-Almora_District_Uttarakhand.html"
                target="_blank"
                rel="noreferrer"
                aria-label="Tripadvisor"
                title="Tripadvisor"
              >
                <TripadvisorIcon />
              </a>
            </div>
          </div>
        </div>
        <div>
          <h4>EXPLORE</h4>
          <Link to="/about">About us</Link>
          <Link to="/camps">Our camps</Link>
          <Link to="/activities">Activities</Link>
          <Link to="/journal">Journal</Link>
          <Link to="/faq">FAQs</Link>
        </div>
        <div>
          <h4>OUR CAMPS</h4>
          <Link to="/camps/bhikiyasain">Bhikiyasain</Link>
          <Link to="/camps/pancheshwar">Pancheshwar</Link>
          <a
            href="https://maps.app.goo.gl/neE7oUiH6dm3nZNs8"
            target="_blank"
            rel="noreferrer"
          >
            Bhikiyasain map
          </a>
          <a
            href="https://maps.app.goo.gl/fTD4CFkqKYB7pbSo8"
            target="_blank"
            rel="noreferrer"
          >
            Pancheshwar map
          </a>
        </div>
        <div>
          <h4>GET IN TOUCH</h4>
          <a href={`tel:+${PHONE}`}>+91 97115 30411</a>
          <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          <a href={wa()} target="_blank" rel="noreferrer">
            WhatsApp enquiries
          </a>
        </div>
      </div>
      <div className="footer-bottom">
        <span>
          © {new Date().getFullYear()} Wild Water Creek. All rights reserved.
        </span>
        <span>Travel gently. Leave no trace.</span>
      </div>
    </footer>
  );
}
function WhatsApp() {
  return (
    <a className="wa-float" href={wa()} target="_blank" rel="noreferrer">
      <Phone size={18} />
      <span>Enquire on WhatsApp</span>
    </a>
  );
}
function Layout({ children }) {
  return (
    <>
      <Header />
      {children}
      <Footer />
      <WhatsApp />
      <MotionObserver />
    </>
  );
}
function MotionObserver() {
  React.useEffect(() => {
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    )
      return undefined;

    const motionGroups = [
      { selector: ".section-title", direction: "up" },
      {
        selector:
          ".video-heading > div, .recommended-copy, .destination-copy, .offer-panel, .contact-details",
        direction: "left",
      },
      {
        selector:
          ".packs-copy, .about-copy > div, .camp-row-copy, .activity-detail-copy, .contact-form",
        direction: "right",
      },
    ];
    const targets = [];

    motionGroups.forEach(({ selector, direction }) => {
      document.querySelectorAll(selector).forEach((element) => {
        element.classList.add("motion-reveal", `motion-reveal--${direction}`);
        targets.push(element);
      });
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -36px 0px" }
    );

    targets.forEach((element) => observer.observe(element));

    return () => {
      observer.disconnect();
      targets.forEach((element) =>
        element.classList.remove(
          "motion-reveal",
          "motion-reveal--up",
          "motion-reveal--left",
          "motion-reveal--right",
          "is-visible"
        )
      );
    };
  }, []);

  return null;
}
function Torn() {
  return (
    <svg
      className="torn"
      viewBox="0 0 1907 170"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id="torn-divider-gradient"
          x1="0"
          y1="0"
          x2="0.08"
          y2="1"
        >
          <stop offset="0%" stopColor="#e9e9e4" />
          <stop offset="78%" stopColor="var(--paper)" />
        </linearGradient>
      </defs>
      <path
        fill="url(#torn-divider-gradient)"
        d={createPageTearPath("divider")}
      />
    </svg>
  );
}

const heroTearPath =
  "M0 111 L5 113 11 113 18 110 28 109 33 107 45 107 50 109 54 109 56 107 72 106 75 108 92 107 98 113 124 113 126 102 129 100 136 100 145 109 149 109 154 106 163 106 174 103 176 104 187 104 192 102 200 96 220 92 231 92 250 96 264 97 287 102 294 102 308 99 335 100 336 101 363 103 372 105 409 105 417 102 425 102 441 105 452 105 453 104 467 104 468 103 478 102 485 105 496 104 505 113 666 113 672 104 676 104 680 106 691 101 693 99 696 99 703 104 712 106 717 102 727 102 732 97 734 97 741 101 747 101 755 99 759 96 779 94 788 91 794 91 798 95 805 99 821 100 824 99 827 96 829 96 836 101 840 101 848 97 855 91 865 91 876 94 891 95 892 96 916 95 921 97 927 102 937 106 945 106 948 104 953 106 959 103 968 101 972 102 976 106 982 106 993 102 1002 95 1005 95 1012 98 1026 107 1030 107 1033 103 1036 104 1048 103 1055 105 1074 106 1092 110 1106 111 1108 113 1274 113 1278 109 1293 102 1294 100 1304 104 1310 104 1322 100 1324 98 1327 98 1337 103 1349 103 1358 108 1366 109 1370 101 1389 96 1398 96 1407 101 1416 102 1426 107 1438 107 1441 106 1456 91 1459 86 1471 81 1477 81 1492 87 1503 86 1507 88 1514 87 1522 82 1527 82 1529 84 1539 88 1546 88 1555 84 1565 87 1572 87 1577 85 1586 92 1594 96 1609 96 1610 97 1618 97 1628 91 1641 88 1649 88 1657 91 1673 81 1679 82 1688 79 1700 79 1701 80 1708 79 1712 77 1721 69 1727 66 1742 62 1749 54 1752 54 1756 58 1762 60 1780 61 1789 58 1794 58 1797 57 1800 54 1806 53 1810 50 1811 46 1827 47 1831 44 1834 44 1838 42 1844 37 1853 34 1871 33 1900 25 L1907 25 L1907 170 L0 170 Z";

const tearVariations = {
  divider: { scaleX: 1.04, offsetX: -16, depth: 1, roughness: 6, seed: 1 },
  homeCategories: { scaleX: 1.045, offsetX: -19, depth: 1, roughness: 7, seed: 2 },
  homeRecommended: { scaleX: 1.06, offsetX: -24, depth: 0.94, roughness: 7, seed: 3 },
  homeActivities: { scaleX: 1.08, offsetX: -32, depth: 1.08, roughness: 7, seed: 4 },
  homeFaq: { scaleX: 1.05, offsetX: -20, depth: 0.9, roughness: 7, seed: 5 },
  about: { scaleX: 1.03, offsetX: -12, depth: 1, roughness: 6, seed: 6 },
  camps: { scaleX: 1.05, offsetX: -18, depth: 1, roughness: 6, seed: 7 },
  campDetail: { scaleX: 1.07, offsetX: -25, depth: 1, roughness: 6, seed: 8 },
  activitiesPage: { scaleX: 1.04, offsetX: -14, depth: 1, roughness: 6, seed: 9 },
  faqPage: { scaleX: 1.06, offsetX: -22, depth: 1, roughness: 6, seed: 10 },
  contact: { scaleX: 1.08, offsetX: -30, depth: 1, roughness: 6, seed: 11 },
  journal: { scaleX: 1.05, offsetX: -19, depth: 1, roughness: 6, seed: 12 },
};

const heroTearEdgeCoordinates = heroTearPath
  .slice(0, heroTearPath.lastIndexOf(" L1907 170"))
  .match(/\d+/g)
  .map(Number);
const heroTearEdgePoints = Array.from(
  { length: heroTearEdgeCoordinates.length / 2 },
  (_, index) => [
    heroTearEdgeCoordinates[index * 2],
    heroTearEdgeCoordinates[index * 2 + 1],
  ]
);

function pointsToPath(points, firstCommand = "M") {
  return points
    .map(([x, y], index) => `${index === 0 ? firstCommand : "L"}${x} ${y}`)
    .join(" ");
}

function tearRoughness(index, seed) {
  let value = Math.imul(index + seed * 101 + 1, 0x45d9f3b);
  value = Math.imul(value ^ (value >>> 16), 0x45d9f3b);
  value = (value ^ (value >>> 16)) >>> 0;
  return (value / 0xffffffff) * 2 - 1;
}

function createPageTearPath(variant) {
  const { scaleX, offsetX, roughness, seed } = tearVariations[variant];
  const translateX = offsetX * 1.907;
  const points = heroTearEdgePoints.map(([x, y], index) => [
    x * scaleX + translateX,
    y + tearRoughness(index, seed) * roughness,
  ]);
  const startX = translateX;
  const endX = 1907 * scaleX + translateX;

  return `${pointsToPath(points)} L${endX} 170 L${startX} 170 Z`;
}

function createSectionTearPath(variant) {
  const { scaleX, offsetX, depth, roughness, seed } = tearVariations[variant];
  const topPoints = heroTearEdgePoints.map(([x, y], index) => [
    (x / 1907) * 1000 * scaleX + offsetX,
    ((y - 25) / 88) * 45 * depth + tearRoughness(index, seed) * roughness,
  ]);
  const bottomPoints = topPoints
    .map(([x, y]) => [x, 1000 - y])
    .reverse();

  return `${pointsToPath(topPoints)} ${pointsToPath(bottomPoints, "L")} Z`;
}

function TearShape({ variant, className, edge = "both", fill = "#e9e9e4" }) {
  const isPageEdge = edge === "bottom";
  return (
    <svg
      className={className}
      viewBox={isPageEdge ? "0 0 1907 170" : "0 0 1000 1000"}
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path
        fill={fill}
        d={isPageEdge ? createPageTearPath(variant) : createSectionTearPath(variant)}
      />
    </svg>
  );
}
function Hero() {
  const slides = [
    {
      image: P.hero,
      kicker: "RAW HIMALAYAN ADVENTURE · UTTARAKHAND",
      script: "For the restless",
      line: "Two riverside camps. Countless ways to go wild.",
    },
    {
      image: P.river,
      kicker: "FOLLOW THE RIVER · FIND YOUR WILD",
      script: "Where the rivers run free",
      line: "Untamed landscapes. Real comfort. Local know-how.",
    },
    {
      image: P.panch,
      kicker: "THE KUMAON HIMALAYA · INDIA",
      script: "The wild is calling",
      line: "Choose your camp and plan your next river escape.",
    },
  ];
  const [index, setIndex] = React.useState(0);
  const slide = slides[index];
  const change = (step) =>
    setIndex((current) => (current + step + slides.length) % slides.length);
  React.useEffect(() => {
    const timer = window.setInterval(
      () => setIndex((current) => (current + 1) % slides.length),
      6000
    );
    return () => window.clearInterval(timer);
  }, [slides.length]);
  return (
    <div className="hero-shell">
      <section
        className="hero"
        style={{
          backgroundImage: `linear-gradient(90deg,rgba(9,28,26,.78),rgba(9,28,26,.16)),url(${slide.image})`,
        }}
      >
        {/* <svg
          className="hero-filter-defs"
          aria-hidden="true"
          focusable="false"
        >
          <defs>
            <filter
              id="hero-torn-edge"
              x="-5%"
              y="-30%"
              width="110%"
              height="160%"
              colorInterpolationFilters="sRGB"
            >
              <feTurbulence
                type="fractalNoise"
                baseFrequency="0.025 0.8"
                numOctaves="1"
                seed="8"
                result="turbulence"
              />
              <feDisplacementMap
                in="SourceGraphic"
                in2="turbulence"
                scale="18"
                xChannelSelector="R"
                yChannelSelector="G"
              />
            </filter>
          </defs>
        </svg> */}
        <div className="hero-copy">
          <Eyebrow>{slide.kicker}</Eyebrow>
          <p className="script">{slide.script}</p>
          <h1>
            Wild Water
            <br />
            <span>Creek</span>
          </h1>
          <p className="hero-sub">
            Raw Himalayan adventure,
            <br />
            without roughing it.
          </p>
          <div className="hero-actions">
            <Link className="pill-btn" to="/camps">
              Explore our camps <ArrowUpRight size={17} />
            </Link>
            <a className="hero-link" href={wa()} target="_blank" rel="noreferrer">
              Plan your adventure <ArrowRight size={16} />
            </a>
          </div>
          <div className="hero-search">
            <span>{slide.line}</span>
            <Link to="/contact">
              START EXPLORING <ArrowUpRight size={15} />
            </Link>
          </div>
        </div>
        <div className="hero-bottom">
          <span>29° N · KUMAON HIMALAYA</span>
          <div className="hero-controls">
            <button onClick={() => change(-1)} aria-label="Previous slide">
              ←
            </button>
            {slides.map((s, i) => (
              <button
                key={s.kicker}
                className={index === i ? "selected" : ""}
                onClick={() => setIndex(i)}
                aria-label={`Show slide ${i + 1}`}
              />
            ))}
            <button onClick={() => change(1)} aria-label="Next slide">
              →
            </button>
          </div>
          <span>RIVER / WILDERNESS / YOU</span>
        </div>


        <svg
          className="hero-tear"
          viewBox="0 0 1907 170"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            fill="var(--paper)"
            d={heroTearPath}
          />
        </svg>


      </section>
      <div className="hero-sidecards">
        <Link to="/camps/bhikiyasain" className="hero-card">
          <img src={P.bhiki} />
          <strong>Bhikiyasain</strong>
          <small>River hideaway</small>
        </Link>
        <Link to="/camps/pancheshwar" className="hero-card">
          <img src={P.panch} />
          <strong>Pancheshwar</strong>
          <small>Where rivers meet</small>
        </Link>
      </div>
    </div>
  );
}
function Home() {
  return (
    <Layout>
      <main>
        <Hero />
        {/* <Torn /> */}
        <section className="partner-strip">
          <span className="partner-word">TWO CAMPS</span>
          <span className="partner-word">ONE WILD HIMALAYA</span>
          <span className="partner-word">RIVER-LED EXPERIENCES</span>
          <span className="partner-word">LOCAL KNOW-HOW</span>
        </section>
        <section className="categories section-pad">
          <TearShape className="section-tear" variant="homeCategories" />
          <SectionTitle
            eyebrow="CHOOSE YOUR KIND OF WILD"
            title={
              <>
                Find your <em>river rhythm.</em>
              </>
            }
            copy="A place for anglers, explorers and anyone who feels at home in the outdoors."
          />
          <div className="category-links">
            <Link to="/activities">
              Golden Mahseer <span>Fishing</span>
              <img src={P.mahseer} />
            </Link>
            <Link to="/activities">
              Goonch <span>Expeditions</span>
              <img src={P.goonch} />
            </Link>
            <Link to="/activities">
              Forest trails <span>Trekking</span>
              <img src={P.trek} />
            </Link>
            <Link to="/activities">
              Riverlife <span>Birding</span>
              <img src={P.bird} />
            </Link>
          </div>
        </section>
        <section className="activity-cards">
          <Link
            to="/activities"
            className="activity-tile tile-small"
            style={{
              backgroundImage: `linear-gradient(0deg,rgba(5,22,19,.72),transparent 65%),url(${P.bhikiNight})`,
            }}
          >
            <span>01 / STAY</span>
            <h3>
              Riverside
              <br />
              camp life
            </h3>
            <u>Explore more</u>
          </Link>
          <Link
            to="/activities"
            className="activity-tile tile-large"
            style={{
              backgroundImage: `linear-gradient(0deg,rgba(5,22,19,.75),transparent 70%),url(${P.mahseerTeam})`,
            }}
          >
            <span>02 / ANGLING</span>
            <h3>
              Golden Mahseer
              <br />
              Angling
            </h3>
            <u>Explore more</u>
          </Link>
          <Link
            to="/activities"
            className="activity-tile tile-small"
            style={{
              backgroundImage: `linear-gradient(0deg,rgba(5,22,19,.72),transparent 65%),url(${P.goonchTeam})`,
            }}
          >
            <span>03 / EXPEDITION</span>
            <h3>
              Chase the
              <br />
              Goonch
            </h3>
            <u>Explore more</u>
          </Link>
        </section>
        <section className="recommended section-pad">
          <TearShape className="section-tear" variant="homeRecommended" />
          <div className="recommended-images">
            <img className="rec-img-one" src={P.bhikiValley} />
            <img className="rec-img-two" src={P.panchInside} />
            <div className="image-stamp">
              WILD
              <br />
              BY NATURE
            </div>
          </div>
          <div className="recommended-copy">
            <Eyebrow>BUILT FOR THE RESTLESS</Eyebrow>
            <h2>
              Adventure at the edge.
              <br />
              <em>Comfort at the end.</em>
            </h2>
            <p>
              We didn't build Wild Water Creek for the faint of heart. We built
              it for travellers who want to push past the edge of the map and
              still enjoy a hot shower and a real bed at the end of the day.
            </p>
            <p>
              We're not a luxury resort, but we're a long way from a bare-bones
              trekking camp. Think untamed Himalaya, comfortable river-view
              tents, reliable hot water and hearty camp meals.
            </p>
            <h3>Our way of doing wild</h3>
            <div className="awards-row">
              <span>
                <TentTree /> Riverside tents
              </span>
              <span>
                <Flame /> Bonfire nights
              </span>
              <span>
                <Coffee /> Hearty meals
              </span>
            </div>
            <Link className="text-button" to="/about">
              Discover our story <ArrowUpRight size={16} />
            </Link>
          </div>
        </section>
        <Torn />
        <section className="packs section-pad">
          <div className="packs-copy">
            <p className="script">Just relax and enjoy</p>
            <h2>
              What makes
              <br />
              <em>the experience.</em>
            </h2>
            <div className="pack-item">
              <img src={P.fire} />
              <div>
                <h3>Hearty camp meals</h3>
                <p>
                  Our in-house kitchen and chef serve meals as per your booking,
                  from morning tea to dinner.
                </p>
              </div>
            </div>
            <div className="pack-item">
              <img src={P.bhiki} />
              <div>
                <h3>Comfortable camp stays</h3>
                <p>
                  Rustic river-view tents, hot water and the comforts that make
                  a wilderness stay enjoyable.
                </p>
              </div>
            </div>
            <div className="pack-item">
              <img src={P.mahseer} />
              <div>
                <h3>Local guides & know-how</h3>
                <p>
                  Decades of river knowledge and local guides who know the
                  terrain.
                </p>
              </div>
            </div>
            <div className="pack-item">
              <img src={P.goonch} />
              <div>
                <h3>Expedition logistics</h3>
                <p>
                  For fishing journeys, we coordinate permits, gear, guides and
                  camp logistics.
                </p>
              </div>
            </div>
          </div>
          <div className="packs-photo">
            <img
              src={P.panchInside}
              alt="Comfortable riverside tent at Wild Water Creek"
            />
            <div className="photo-note">THE WILD, WITH A WARM WELCOME</div>
          </div>
        </section>
        <section className="holiday section-pad">
          <SectionTitle
            eyebrow="TWO RIVERSIDE WORLDS"
            title={
              <>
                Pick the camp <em>you prefer.</em>
              </>
            }
            copy="Two distinct landscapes in the Kumaon Himalayas. Choose your base and let the river set the pace."
          />
          <div className="camp-grid">
            {camps.map((c, i) => (
              <article className="camp-card" key={c.slug}>
                <div className="camp-image">
                  <img src={c.image} />
                  <span>0{i + 1} / 02</span>
                </div>
                <div className="camp-info">
                  <Eyebrow>{c.eyebrow}</Eyebrow>
                  <h3>
                    Wild Water Creek
                    <br />
                    <em>{c.name}</em>
                  </h3>
                  <p>{c.desc}</p>
                  <Link className="text-button" to={`/camps/${c.slug}`}>
                    Explore camp <ArrowUpRight size={16} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>
        <section className="home-locations section-pad">
          <SectionTitle
            eyebrow="FIND YOUR WAY TO THE RIVER"
            title={
              <>
                Two places. <em>One wild welcome.</em>
              </>
            }
            copy="Choose your riverside base in the Kumaon Himalayas and open directions to the camp."
          />
          <div className="map-cards">
            {camps.map((c) => (
              <a
                className="map-card"
                key={c.slug}
                href={c.map}
                target="_blank"
                rel="noreferrer"
              >
                <div
                  className="map-card-image"
                  style={{ backgroundImage: `url(${c.image})` }}
                >
                  <MapPin />
                </div>
                <div>
                  <Eyebrow>UTTARAKHAND, INDIA</Eyebrow>
                  <h3>
                    Wild Water Creek
                    <br />
                    <em>{c.name}</em>
                  </h3>
                  <span>
                    Open in Google Maps <ArrowUpRight size={15} />
                  </span>
                </div>
              </a>
            ))}
          </div>
        </section>
        <VideoGallery />
        <section className="activities section-pad">
          <TearShape className="section-tear" variant="homeActivities" />
          <SectionTitle
            eyebrow="GO BEYOND THE RIVERBANK"
            title={
              <>
                Adventure comes in <em>many forms.</em>
              </>
            }
            copy="From powerful Himalayan fish to quiet forest trails, find the experience that calls to you."
          />
          <div className="activity-grid">
            {activities.map((a, i) => (
              <Link to="/activities" className="activity-card" key={a.title}>
                <div className="activity-img">
                  <img src={a.image} />
                  <span>0{i + 1}</span>
                </div>
                <div className="activity-meta">
                  <a.icon size={18} />
                  <span>{a.tag}</span>
                </div>
                <h3>{a.title}</h3>
                <p>{a.desc}</p>
                <span className="text-button">
                  Discover more <ArrowUpRight size={15} />
                </span>
              </Link>
            ))}
          </div>
        </section>
        <section className="destination section-pad">
          <div className="destination-copy">
            <p className="script">Find your way here</p>
            <h2>
              Explore the
              <br />
              <em>Kumaon wild.</em>
            </h2>
            <p>
              Our two camps are tucked into the rugged Kumaon Himalayas, each
              with its own river, landscape and character.
            </p>
            <div className="destination-list">
              {camps.map((c) => (
                <a href={c.map} target="_blank" rel="noreferrer" key={c.slug}>
                  <MapPin />
                  <span>
                    <b>{c.name}</b>
                    <small>Uttarakhand, India</small>
                  </span>
                  <ArrowUpRight />
                </a>
              ))}
            </div>
            <p className="airport-note">
              <Plane size={16} /> Nearest domestic airport: Pantnagar
              <br />
              <Plane size={16} /> Nearest international airport: Indira Gandhi
              International Airport, New Delhi
            </p>
          </div>
          <div className="destination-map">
            <div className="map-lines" />
            <div className="map-pin pin-one">
              <MapPin />
              <b>Bhikiyasain</b>
            </div>
            <div className="map-pin pin-two">
              <MapPin />
              <b>Pancheshwar</b>
            </div>
            <span className="map-label">
              KUMAON
              <br />
              HIMALAYA
            </span>
          </div>
        </section>
        <section className="team section-pad">
          <SectionTitle
            eyebrow="LIFE ALONG THE RIVER."
            title={
              <>
                A few moments in <em>the wild.</em>
              </>
            }
            copy="Fishing days, riverside evenings and camp life across our two Himalayan locations."
          />
          <div className="team-photo-grid">
            <img src={P.mahseerTeam} />
            <img src={P.goonchAngler} />
            <img src={P.fire} />
            <img src={P.bhiki} />
          </div>
        </section>
        <section className="offers">
          <div className="offer-panel">
            <Eyebrow>PLAN YOUR NEXT ESCAPE</Eyebrow>
            <h2>
              Make time for
              <br />
              <em>the untamed.</em>
            </h2>
            <p>
              Tell us what kind of river journey you have in mind. Our team will
              help you plan your stay.
            </p>
            <Link className="pill-btn" to="/contact">
              Enquire about a trip <ArrowUpRight size={17} />
            </Link>
          </div>
          <div
            className="offer-image"
            style={{
              backgroundImage: `linear-gradient(rgba(5,20,18,.15),rgba(5,20,18,.2)),url(${P.goonch})`,
            }}
          />
        </section>
        <section className="faq-preview section-pad">
          <TearShape className="section-tear" variant="homeFaq" />
          <div>
            <SectionTitle
              eyebrow="GOOD TO KNOW BEFORE YOU GO"
              title={
                <>
                  A few things to <em>know.</em>
                </>
              }
              copy="Find quick answers about camp life, bookings and planning your trip."
            />
            <Link className="text-button" to="/faq">
              Read all FAQs <ArrowUpRight size={16} />
            </Link>
          </div>
          <FAQList items={faqs.slice(0, 5)} />
        </section>
        <ReviewSection />
        <section className="contact-cta">
          <Eyebrow>THE RIVER IS CALLING</Eyebrow>
          <h2>Ready to go a little further?</h2>
          <p>Start with a message. We’ll help you take it from there.</p>
          <Link className="pill-btn" to="/contact">
            Get in touch <ArrowUpRight size={17} />
          </Link>
        </section>
      </main>
    </Layout>
  );
}
function About() {
  return (
    <Layout>
      <PageHero
        tearVariant="about"
        image={P.bhikiNight}
        script="The story behind the wild"
        title={
          <>
            Raw Himalayan
            <br />
            <em>adventure.</em>
          </>
        }
        text="Wild Water Creek — raw Himalayan adventure, without roughing it."
      />
      <section className="about-copy section-pad">
        <div>
          <Eyebrow>OUR PHILOSOPHY</Eyebrow>
          <h2>
            For the restless,
            <br />
            <em>not the faint of heart.</em>
          </h2>
        </div>
        <div>
          <p>
            We run two off-beat riverside camps deep in the rugged Kumaon
            Himalayas: one hidden in the wild folds of Bhikiyasain, and another
            standing its ground at the dramatic Saryu–Kali confluence in
            Pancheshwar.
          </p>
          <p>
            Out here, the tarmac turns to dirt and the wild rivers take over. We
            give you steep trails, ferocious currents and skies thick with stars
            — backed by comfortable river-view tents, reliable hot water and
            hearty camp meals.
          </p>
          <p>
            No crowds. Just a roaring bonfire, the sound of the river and an
            unfiltered disconnect.
          </p>
        </div>
      </section>
      <section className="about-wide">
        <img src={P.river} />
        <div>
          <p className="script">The middle ground, done right</p>
          <h2>
            Genuine wilderness.
            <br />
            <em>Comfort that counts.</em>
          </h2>
        </div>
      </section>
      <section className="section-pad values-grid">
        <div>
          <TentTree />
          <h3>Comfortable camps</h3>
          <p>
            Rustic river-view tents, hot water and the essentials after a day
            outdoors.
          </p>
        </div>
        <div>
          <Compass />
          <h3>Local knowledge</h3>
          <p>Guides who know the river, terrain and seasonal conditions.</p>
        </div>
        <div>
          <Waves />
          <h3>Wild landscapes</h3>
          <p>
            Two distinctive riverside settings in the rugged Kumaon Himalayas.
          </p>
        </div>
      </section>
    </Layout>
  );
}
function PageHero({ image, script, title, text, tearVariant }) {
  return (
    <section
      className="page-hero"
      style={{
        backgroundImage: `linear-gradient(90deg,rgba(8,27,25,.78),rgba(8,27,25,.12)),url(${image})`,
      }}
    >
      <TearShape
        className="page-hero-tear"
        variant={tearVariant}
        edge="bottom"
        fill="var(--paper)"
      />
      <div>
        <p className="script">{script}</p>
        <h1>{title}</h1>
        <p>{text}</p>
      </div>
    </section>
  );
}
function Camps() {
  return (
    <Layout>
      <PageHero
        tearVariant="camps"
        image={P.panch}
        script="Two riverside worlds"
        title={
          <>
            Find your
            <br />
            <em>river escape.</em>
          </>
        }
        text="Two off-beat camps in the rugged Kumaon Himalayas, each with a different story to tell."
      />
      <section className="camp-directory section-pad">
        {camps.map((c, i) => (
          <article
            className={`camp-row ${i % 2 ? "reverse" : ""}`}
            key={c.slug}
          >
            <div className="camp-row-image">
              <img src={c.image} />
              <span>0{i + 1} / 02</span>
            </div>
            <div className="camp-row-copy">
              <Eyebrow>{c.eyebrow}</Eyebrow>
              <h2>
                Wild Water Creek
                <br />
                <em>{c.name}</em>
              </h2>
              <p>{c.body}</p>
              <p className="facility-note">{c.facilities}</p>
              <div className="camp-actions">
                <Link className="pill-btn dark" to={`/camps/${c.slug}`}>
                  Discover this camp <ArrowUpRight size={16} />
                </Link>
                <a
                  className="text-button"
                  href={c.map}
                  target="_blank"
                  rel="noreferrer"
                >
                  View map <MapPin size={15} />
                </a>
              </div>
            </div>
          </article>
        ))}
      </section>
    </Layout>
  );
}
function CampDetail() {
  const { slug } = useParams();
  const c = camps.find((x) => x.slug === slug) || camps[0];
  const highlights =
    c.slug === "bhikiyasain"
      ? [
        "Explore hidden valleys and waterfalls",
        "Track local wildlife",
        "Set out on multi-day Goonch expeditions",
      ]
      : [
        "Raft the Kali River and fish for Golden Mahseer",
        "Hike rugged confluence trails",
        "Explore deep riverine forests",
      ];
  return (
    <Layout>
      <PageHero
        tearVariant="campDetail"
        image={c.image}
        script={c.eyebrow}
        title={
          <>
            {c.name}
            <br />
            <em>Wild Water Creek</em>
          </>
        }
        text={c.desc}
      />
      <section className="about-copy section-pad">
        <div>
          <Eyebrow>YOUR BASE BY THE WATER</Eyebrow>
          <h2>
            Come for the river.
            <br />
            <em>Stay for the wild.</em>
          </h2>
        </div>
        <div>
          <p>{c.body}</p>
          <p>{c.facilities}</p>
          <a
            className="text-button"
            href={c.map}
            target="_blank"
            rel="noreferrer"
          >
            Open location map <ArrowUpRight size={16} />
          </a>
        </div>
      </section>
      <section className="camp-highlights section-pad">
        <div>
          <Eyebrow>MAKE THE MOST OF YOUR STAY</Eyebrow>
          <h2>
            Riverside days,
            <br />
            <em>your way.</em>
          </h2>
        </div>
        <div className="camp-highlight-content">
          <ul>
            {highlights.map((item) => (
              <li key={item}>
                <Waves size={17} />
                {item}
              </li>
            ))}
          </ul>
          <p className="facility-note">
            <TentTree size={17} />
            {c.facilities}
          </p>
          <a
            className="text-button"
            href={c.map}
            target="_blank"
            rel="noreferrer"
          >
            Get directions to {c.name} <MapPin size={16} />
          </a>
        </div>
      </section>
      <section className="camp-gallery">
        <img src={c.image} />
        <img src={c.slug === "bhikiyasain" ? P.bhikiNight : P.panchInside} />
        <img src={c.slug === "bhikiyasain" ? P.bhiki : P.fire} />
      </section>
      <section className="contact-cta">
        <Eyebrow>PLAN YOUR STAY AT {c.name.toUpperCase()}</Eyebrow>
        <h2>Let's get you to the river.</h2>
        <p>Ask us about availability, activities and seasonal conditions.</p>
        <a
          className="pill-btn"
          href={wa(
            `Hello, I would like to enquire about staying at Wild Water Creek ${c.name}.`
          )}
          target="_blank"
          rel="noreferrer"
        >
          Enquire on WhatsApp <ArrowUpRight size={17} />
        </a>
      </section>
    </Layout>
  );
}
function Activities() {
  const [filter, setFilter] = React.useState("All");
  const filters = ["All", "Fishing", "Expeditions", "Trekking", "Birding"];
  const visible = activities.filter(
    (a) =>
      filter === "All" ||
      (filter === "Fishing" && a.title.includes("Angling")) ||
      (filter === "Expeditions" && a.title.includes("Goonch")) ||
      filter === a.title
  );
  return (
    <Layout>
      <PageHero
        tearVariant="activitiesPage"
        image={P.mahseer}
        script="Go beyond the riverbank"
        title={
          <>
            Find your kind
            <br />
            <em>of adventure.</em>
          </>
        }
        text="The Kumaon Himalayas are best explored at river level, on the trail and with your eyes open."
      />
      <section className="activity-details section-pad">
        <div className="activity-filters" aria-label="Filter experiences">
          {filters.map((f) => (
            <button
              key={f}
              className={filter === f ? "active" : ""}
              onClick={() => setFilter(f)}
            >
              {f}
            </button>
          ))}
        </div>
        {visible.map((a, i) => (
          <article
            className={`activity-detail ${i % 2 ? "reverse" : ""}`}
            key={a.title}
          >
            <div className="activity-detail-image">
              <img src={a.image} />
            </div>
            <div className="activity-detail-copy">
              <Eyebrow>{a.tag}</Eyebrow>
              <h2>{a.title}</h2>
              <p>{a.desc}</p>
              <p>{a.detail}</p>
              <div className="season">
                <CalendarDays size={17} />
                <span>{a.season}</span>
              </div>
              <a
                className="text-button"
                href={wa(
                  `Hello, I would like to enquire about ${a.title} at Wild Water Creek.`
                )}
                target="_blank"
                rel="noreferrer"
              >
                Plan this experience <ArrowUpRight size={16} />
              </a>
            </div>
          </article>
        ))}
      </section>
      <section className="section-pad photo-mosaic">
        <SectionTitle
          eyebrow="MOMENTS FROM THE WATER"
          title={
            <>
              The river is the <em>real story.</em>
            </>
          }
        />
        <div>
          <img src={P.mahseerTeam} />
          <img src={P.goonchTeam} />
          <img src={P.mahseerCatch} />
          <img src={P.goonchAngler} />
        </div>
      </section>
    </Layout>
  );
}
function FAQList({ items }) {
  const [active, setActive] = React.useState(0);
  return (
    <div className="faq-list">
      {items.map(([q, a], i) => (
        <div className={`faq-item ${active === i ? "active" : ""}`} key={q}>
          <button
            onClick={() => setActive(active === i ? -1 : i)}
            aria-expanded={active === i}
          >
            <span>{q}</span>
            <ChevronDown size={18} />
          </button>
          {active === i && <div className="faq-answer">{a}</div>}
        </div>
      ))}
    </div>
  );
}
function FAQ() {
  return (
    <Layout>
      <PageHero
        tearVariant="faqPage"
        image={P.bhiki}
        script="Before you head out"
        title={
          <>
            Good to
            <br />
            <em>know.</em>
          </>
        }
        text="A few useful details to help you plan your Wild Water Creek stay."
      />
      <section className="faq-page section-pad">
        <div>
          <Eyebrow>FREQUENTLY ASKED QUESTIONS</Eyebrow>
          <h2>
            Plan with
            <br />
            <em>confidence.</em>
          </h2>
          <p>Still have a question? Reach out to our team directly.</p>
          <a
            className="pill-btn dark"
            href={wa()}
            target="_blank"
            rel="noreferrer"
          >
            Ask us on WhatsApp <ArrowUpRight size={16} />
          </a>
        </div>
        <FAQList items={faqs} />
      </section>
      <section className="policy section-pad">
        <Eyebrow>BOOKING INFORMATION</Eyebrow>
        <h2>Booking</h2>
        <ul>
          {bookingNotes.map((n, i) => (
            <li key={i}>{n}</li>
          ))}
        </ul>
      </section>
    </Layout>
  );
}
function Contact() {
  return (
    <Layout>
      <PageHero
        tearVariant="contact"
        image={P.river}
        script="Start planning"
        title={
          <>
            Get in touch
            <br />
            <em>with the wild.</em>
          </>
        }
        text="Tell us what brings you to the river. We’ll help you plan the details."
      />
      <section className="contact-page section-pad">
        <div className="contact-details">
          <Eyebrow>COME FIND US</Eyebrow>
          <h2>
            Two camps.
            <br />
            <em>One wild welcome.</em>
          </h2>
          <p>
            Wild Water Creek operates two riverside camps in Uttarakhand, India.
          </p>
          <div className="contact-line">
            <Phone />
            <div>
              <small>CALL OR WHATSAPP</small>
              <a href={`tel:+${PHONE}`}>+91 97115 30411</a>
            </div>
          </div>
          <div className="contact-line">
            <Mail />
            <div>
              <small>EMAIL</small>
              <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            </div>
          </div>
          <div className="contact-line">
            <Plane />
            <div>
              <small>NEAREST AIRPORTS</small>
              <span>
                Pantnagar (domestic)
                <br />
                Indira Gandhi International Airport, New Delhi
              </span>
            </div>
          </div>
          <a
            className="text-button"
            href="https://instagram.com/wildwatercreek/links"
            target="_blank"
            rel="noreferrer"
          >
            Watch our videos & stories <ArrowUpRight size={16} />
          </a>
        </div>
        <div className="contact-form">
          <p className="script">Submit an enquiry</p>
          <h2>
            Where should
            <br />
            <em>we begin?</em>
          </h2>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              const d = new FormData(e.currentTarget);
              const msg = `Hello Wild Water Creek, my name is ${d.get(
                "name"
              )}. Email: ${d.get("email")}. Camp: ${d.get(
                "camp"
              )}. Dates: ${d.get("dates")}. Guests: ${d.get(
                "guests"
              )}. Interested in: ${d.get("interest")}. Message: ${d.get(
                "message"
              )}`;
              window.open(wa(msg), "_blank", "noopener,noreferrer");
            }}
          >
            <label>
              Name
              <input name="name" required placeholder="Your name" />
            </label>
            <label>
              Email
              <input
                name="email"
                type="email"
                placeholder="Your email address"
              />
            </label>
            <div className="form-two">
              <label>
                Preferred camp
                <select name="camp">
                  <option>Not sure yet</option>
                  <option>Bhikiyasain</option>
                  <option>Pancheshwar</option>
                </select>
              </label>
              <label>
                Travel dates
                <input name="dates" placeholder="Your preferred dates" />
              </label>
            </div>
            <div className="form-two">
              <label>
                Guests
                <input name="guests" placeholder="Number of guests" />
              </label>
              <label>
                Interested in
                <select name="interest">
                  <option>Stay / camp experience</option>
                  <option>Golden Mahseer angling</option>
                  <option>Goonch expedition</option>
                  <option>Trekking</option>
                  <option>Birding</option>
                  <option>Other</option>
                </select>
              </label>
            </div>
            <label>
              Message
              <textarea
                name="message"
                rows="3"
                placeholder="Tell us a little about your trip"
              />
            </label>
            <button className="pill-btn dark" type="submit">
              Send enquiry on WhatsApp <ArrowUpRight size={16} />
            </button>
            <small>
              Submitting opens WhatsApp with your enquiry details. No payment is
              collected on this website.
            </small>
          </form>
        </div>
      </section>
      <section className="map-cards section-pad">
        {camps.map((c) => (
          <a
            className="map-card"
            key={c.slug}
            href={c.map}
            target="_blank"
            rel="noreferrer"
          >
            <div
              className="map-card-image"
              style={{ backgroundImage: `url(${c.image})` }}
            >
              <MapPin />
            </div>
            <div>
              <Eyebrow>UTTARAKHAND, INDIA</Eyebrow>
              <h3>
                Wild Water Creek
                <br />
                <em>{c.name}</em>
              </h3>
              <span>
                Open in Google Maps <ArrowUpRight size={15} />
              </span>
            </div>
          </a>
        ))}
      </section>
    </Layout>
  );
}
const blogPosts = [
  {
    title: "The Golden Mahseer: A legendary fish of Himalayan rivers",
    date: "From the Wild Water Creek journal",
    image: P.mahseer,
    desc: "Stories from the waters that draw anglers to the Kumaon Himalayas.",
  },
  {
    title: "Planning a Goonch expedition",
    date: "Expedition notes",
    image: P.goonch,
    desc: "A multi-day journey into remote river terrain calls for preparation and patience.",
  },
  {
    title: "Life beside the river",
    date: "Camp stories",
    image: P.fire,
    desc: "The small moments around the campfire are part of every river escape.",
  },
];
function Journal() {
  return (
    <Layout>
      <PageHero
        tearVariant="journal"
        image={P.fire}
        script="Field notes & river stories"
        title={
          <>
            Stories from
            <br />
            <em>the wild.</em>
          </>
        }
        text="Explore the existing Wild Water Creek stories and videos from the river."
      />
      <section className="journal-page section-pad">
        <div className="journal-intro">
          <Eyebrow>THE JOURNAL</Eyebrow>
          <h2>
            From the river,
            <br />
            <em>with stories.</em>
          </h2>
          <p>
            The existing Wild Water Creek blog is hosted externally. Visit it to
            read the original stories and updates.
          </p>
          <a
            className="pill-btn dark"
            href="https://campwildwatercreekstories.blogspot.com/"
            target="_blank"
            rel="noreferrer"
          >
            Visit the original blog <ArrowUpRight size={16} />
          </a>
        </div>
        <div className="blog-cards">
          {blogPosts.map((p) => (
            <a
              className="blog-preview"
              href="https://campwildwatercreekstories.blogspot.com/"
              target="_blank"
              rel="noreferrer"
              key={p.title}
            >
              <img src={p.image} />
              <small>{p.date}</small>
              <h3>{p.title}</h3>
              <p>{p.desc}</p>
              <span>
                Read on the journal <ArrowUpRight size={15} />
              </span>
            </a>
          ))}
        </div>
      </section>
    </Layout>
  );
}
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/camps" element={<Camps />} />
        <Route path="/camps/:slug" element={<CampDetail />} />
        <Route path="/activities" element={<Activities />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/journal" element={<Journal />} />
        <Route path="*" element={<Home />} />
      </Routes>
    </BrowserRouter>
  );
}

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
