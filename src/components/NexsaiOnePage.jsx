import { useState, useEffect, useRef } from 'react';
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform
} from 'framer-motion';
import { FiSun, FiMoon, FiArrowLeft, FiArrowRight } from 'react-icons/fi';
import brandMark from '../assets/NexSai Logo.png';
import { PLAY_STORE_URL } from './nexsaione/nexsaiOneData';
import { EASE_OUT } from './nexsaione/nexsaiMotionConfig';
import { RevealBlock } from './nexsaione/NexsaiMotion';
import NexsaiOneHeroStage from './nexsaione/NexsaiOneHeroStage';
import NexsaiOneParisSection from './nexsaione/NexsaiOneParisSection';
import NexsaiOneSpacesSection from './nexsaione/NexsaiOneSpacesSection';
import NexsaiOneNexSection from './nexsaione/NexsaiOneNexSection';
import NexsaiOnePricingSection from './nexsaione/NexsaiOnePricingSection';
import NexsaiOneBillingSection from './nexsaione/NexsaiOneBillingSection';
import './nexsaione/nexsaiOne.css';

const NAV_ITEMS = [
  { id: 'paris-ai', label: 'PARIS AI' },
  { id: 'features', label: 'Features' },
  { id: 'nex', label: 'NEX' },
  { id: 'pricing', label: 'Plans' },
  { id: 'faq', label: 'FAQ' }
];

const HEADER_SCROLL_OFFSET = 64;

export default function NexsaiOnePage({ theme, setTheme, onNavigate }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const shouldReduceMotion = Boolean(useReducedMotion());
  const reduceMotionRef = useRef(shouldReduceMotion);
  const heroRef = useRef(null);

  useEffect(() => {
    reduceMotionRef.current = shouldReduceMotion;
  }, [shouldReduceMotion]);

  const { scrollY, scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 280,
    damping: 34,
    restDelta: 0.001
  });
  const progressOpacity = useTransform(scrollY, [0, 28], [0, 1]);

  const { scrollYProgress: heroProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start']
  });
  const skyY = useTransform(heroProgress, [0, 1], [0, 56]);
  const skyScale = useTransform(heroProgress, [0, 1], [1, 1.06]);
  const heroCopyY = useTransform(heroProgress, [0, 1], [0, 24]);

  useEffect(() => {
    const title = 'NEXSAI One · AI News, Tools, Labs, Prompts & PARIS AI App';
    const description =
      'NEXSAI One brings NEXSAI News, NEXSAI Tools, NEXSAI Labs, NEXSAI Prompts, NEXSAI Learn, PARIS AI, and NEXSAI Streak into one focused AI learning app powered by NEX credits.';
    const keywords =
      'NEXSAI One, nexsai one, nexsaione, PARIS AI, NEX credits, NEXSAI News, NEXSAI Tools, NEXSAI Labs, NEXSAI Prompts, NEXSAI Learn, NEXSAI Streak, AI learning app, AI tools directory, prompt engineering vault, Android AI app';
    const canonicalUrl = 'https://nexsaicommunity.netlify.app/nexsaione';

    document.title = title;

    const setMetaTag = (selector, attrName, attrValue, content) => {
      let tag = document.querySelector(selector);
      if (!tag) {
        tag = document.createElement('meta');
        tag.setAttribute(attrName, attrValue);
        document.head.appendChild(tag);
      }
      tag.setAttribute('content', content);
    };

    setMetaTag('meta[name="description"]', 'name', 'description', description);
    setMetaTag('meta[name="keywords"]', 'name', 'keywords', keywords);
    setMetaTag('meta[property="og:title"]', 'property', 'og:title', title);
    setMetaTag('meta[property="og:description"]', 'property', 'og:description', description);
    setMetaTag('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);

    let canonicalLink = document.querySelector('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', canonicalUrl);

    const scrollToHashTarget = (behavior = 'instant') => {
      const rawHash = window.location.hash.replace(/^#/, '');
      const targetSection =
        rawHash && !rawHash.startsWith('/') ? document.getElementById(rawHash) : null;
      if (targetSection) {
        window.requestAnimationFrame(() => {
          const y = targetSection.getBoundingClientRect().top + window.scrollY - HEADER_SCROLL_OFFSET;
          window.scrollTo({ top: Math.max(0, y), behavior });
        });
        return true;
      }
      return false;
    };

    if (!scrollToHashTarget('instant')) {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }

    let frameId = null;
    const handleScroll = () => {
      if (frameId !== null) return;
      frameId = window.requestAnimationFrame(() => {
        frameId = null;
        setScrolled(window.scrollY > 20);
      });
    };

    const handleHashChange = () => {
      scrollToHashTarget(reduceMotionRef.current ? 'instant' : 'smooth');
    };

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };

    const handleResize = () => {
      if (window.innerWidth > 768) {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('hashchange', handleHashChange);
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleResize, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('hashchange', handleHashChange);
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleResize);
      if (frameId !== null) {
        window.cancelAnimationFrame(frameId);
      }
    };
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const handleHomeClick = (e) => {
    if (!onNavigate) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    setMobileMenuOpen(false);
    onNavigate('/');
  };

  const scrollToSection = (e, id) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    if (id === 'top') {
      window.scrollTo({ top: 0, behavior: shouldReduceMotion ? 'instant' : 'smooth' });
      return;
    }
    const el = document.getElementById(id);
    if (el) {
      const y = el.getBoundingClientRect().top + window.scrollY - HEADER_SCROLL_OFFSET;
      window.scrollTo({ top: Math.max(0, y), behavior: shouldReduceMotion ? 'instant' : 'smooth' });
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div id="top" className="nexsaione-page-wrapper">
        {/* Compact Single-Line Header */}
        <header className={`ns-header ${scrolled ? 'is-scrolled' : ''}`}>
          <div className="ns-container ns-header-inner">
            <a
              href="#top"
              onClick={(e) => scrollToSection(e, 'top')}
              className="ns-brand-link"
              title="NEXSAI One"
            >
              <img src={brandMark} alt="" className="ns-brand-logo ns-logo-adaptive" />
              <span className="ns-brand-name">
                NEXSAI <span className="ns-brand-accent">One</span>
              </span>
            </a>

            <nav className="ns-nav" aria-label="NEXSAI One navigation">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => scrollToSection(e, item.id)}
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="ns-header-actions">
              <a
                href="/"
                onClick={handleHomeClick}
                className="ns-back-link"
                title="NEXSAI Community Home"
              >
                <FiArrowLeft size={15} />
                <span>Community</span>
              </a>

              <button
                type="button"
                onClick={toggleTheme}
                className="ns-icon-btn"
                title={`Switch to ${theme === 'light' ? 'Dark' : 'Light'} Mode`}
                aria-label="Toggle Theme"
              >
                {theme === 'light' ? <FiMoon size={17} /> : <FiSun size={17} />}
              </button>

              <button
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                className="ns-icon-btn ns-mobile-menu-btn"
                aria-label="Toggle Navigation Menu"
                aria-expanded={mobileMenuOpen}
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  {mobileMenuOpen ? (
                    <>
                      <line x1="5" y1="5" x2="19" y2="19" />
                      <line x1="5" y1="19" x2="19" y2="5" />
                    </>
                  ) : (
                    <>
                      <line x1="4" y1="7" x2="20" y2="7" />
                      <line x1="4" y1="12" x2="20" y2="12" />
                      <line x1="4" y1="17" x2="20" y2="17" />
                    </>
                  )}
                </svg>
              </button>
            </div>
          </div>

          {!shouldReduceMotion && (
            <motion.div
              className="ns-scroll-progress"
              style={{ scaleX: smoothProgress, opacity: progressOpacity }}
              aria-hidden="true"
            />
          )}
        </header>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <>
              <motion.div
                key="ns-mobile-backdrop"
                className="ns-mobile-backdrop"
                onClick={() => setMobileMenuOpen(false)}
                aria-hidden="true"
                initial={shouldReduceMotion ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.16, ease: EASE_OUT }}
              />
              <motion.nav
                key="ns-mobile-drawer"
                className="ns-mobile-drawer"
                aria-label="Mobile navigation"
                initial={shouldReduceMotion ? false : { opacity: 0, y: -8, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -6, scale: 0.98 }}
                transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.18, ease: EASE_OUT }}
              >
                {NAV_ITEMS.map((item) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => scrollToSection(e, item.id)}
                  >
                    {item.label}
                  </a>
                ))}
                <a href="/" onClick={handleHomeClick} className="ns-drawer-community">
                  NEXSAI Community Home
                </a>
              </motion.nav>
            </>
          )}
        </AnimatePresence>

        <main>
          {/* Open Sky Hero centered on NEXSAI One */}
          <section ref={heroRef} className="ns-hero" aria-labelledby="hero-title">
            <motion.div
              className="ns-hero-sky"
              aria-hidden="true"
              style={shouldReduceMotion ? undefined : { x: '-50%', y: skyY, scale: skyScale }}
            />

            <motion.div
              className="ns-container ns-hero-copy"
              style={shouldReduceMotion ? undefined : { y: heroCopyY }}
            >
              <img
                src={brandMark}
                alt="NEXSAI One emblem"
                className="ns-hero-emblem ns-logo-adaptive"
              />

              <h1 id="hero-title" className="ns-hero-title">
                NEXSAI <span className="ns-hero-accent">One</span>
              </h1>

              <p className="ns-hero-sub">
                Know what&apos;s real. Learn what&apos;s next. AI news, tools, labs, and PARIS AI.
              </p>

              <div className="ns-hero-cta">
                <a
                  href={PLAY_STORE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ns-btn ns-btn-primary"
                >
                  <span>Get it on Google Play</span>
                  <FiArrowRight size={17} />
                </a>
              </div>
            </motion.div>

            <div className="ns-container">
              <NexsaiOneHeroStage heroProgress={heroProgress} />
            </div>
          </section>

          {/* Interactive PARIS AI & NEX Cost Playground */}
          <NexsaiOneParisSection />

          {/* Deep Cobalt 7-Feature Overview */}
          <NexsaiOneSpacesSection />

          {/* Dual-Bucket NEX Credits & Referral Mechanics */}
          <NexsaiOneNexSection />

          {/* Free, Spark, Pro & Top-Up Packs */}
          <NexsaiOnePricingSection />

          {/* Sticky Two-Column FAQ & Legal Links */}
          <NexsaiOneBillingSection />

          {/* Clean Cobalt Closing Band */}
          <section className="ns-final" aria-labelledby="final-title">
            <RevealBlock className="ns-container ns-final-inner">
              <img src={brandMark} alt="" className="ns-final-logo" />
              <h2 id="final-title" className="ns-h2 ns-final-title">
                Start with NEXSAI One.
              </h2>
              <p className="ns-final-sub">
                Free on Android with +50 launch NEX waiting inside.
              </p>
              <a
                href={PLAY_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="ns-btn ns-btn-ink"
              >
                <span>Get it on Google Play</span>
                <FiArrowRight size={17} />
              </a>
            </RevealBlock>
          </section>
        </main>

        {/* Compact Dark Footer */}
        <footer className="ns-footer">
          <div className="ns-container ns-footer-row">
            <div className="ns-footer-brand-col">
              <div className="ns-footer-brand">
                <img src={brandMark} alt="" className="ns-footer-logo" />
                <span className="ns-footer-wordmark">NEXSAI One · NEXSAI Community</span>
              </div>
              <p className="ns-footer-copy">
                &copy; 2026 NEXSAI One · Built by{' '}
                <a href="https://vsaisandeep.netlify.app" target="_blank" rel="noopener noreferrer">
                  Viswanath Sai Sandeep
                </a>
              </p>
            </div>

            <nav className="ns-footer-links" aria-label="Footer links">
              <a href="/" onClick={handleHomeClick}>Community</a>
              <a href="/nexsaione/privacypolicy">Privacy Policy</a>
              <a href="/nexsaione/terms&conditions">Terms &amp; Conditions</a>
              <a href="/nexsaione/delete-account">Account Deletion</a>
              <a href="mailto:nexsaicommunity@gmail.com">Support</a>
            </nav>
          </div>
        </footer>
      </div>
    </MotionConfig>
  );
}
