import { useState, useEffect } from 'react';
import {
  FiArrowRight,
  FiArrowUpRight,
  FiBookOpen,
  FiCheck,
  FiCpu,
  FiGlobe,
  FiGrid,
  FiMail,
  FiMoon,
  FiShare2,
  FiSliders,
  FiSun,
  FiTerminal,
  FiTrendingUp,
  FiAward
} from 'react-icons/fi';
import {
  FaFacebookF,
  FaGooglePlay,
  FaInstagram,
  FaTelegramPlane,
  FaWhatsapp,
  FaYoutube
} from 'react-icons/fa';
import communityLogo from '../assets/NexSai Logo.png';
import nexsaiOneLogo from '../assets/nexsai_one_logo.png';
import founderPhoto from '../assets/profile.jpg';
import { PLAY_STORE_URL } from './nexsaione/nexsaiOneData';
import './socialHub.css';

const SOCIAL_HUB_URL = 'https://nexsaicommunity.netlify.app/social';

const ThreadsGlyph = ({ size = 18 }) => (
  <svg viewBox="0 0 960 960" width={size} height={size} fill="currentColor" aria-hidden="true">
    <path d="M404.63 392.13c-11.92-7.93-51.53-35.49-51.53-35.49 33.4-47.88 77.46-66.52 138.36-66.52 43.07 0 79.64 14.52 105.75 42 26.12 27.49 41.02 66.8 44.41 117.07 14.48 6.07 27.85 13.22 39.99 21.4 48.96 33 75.92 82.34 75.92 138.91 0 120.23-98.34 224.67-276.35 224.67-152.84 0-311.63-89.11-311.63-354.45 0-263.83 153.81-353.92 311.2-353.92 72.68 0 243.16 10.76 307.27 222.94l-60.12 15.63C678.33 213.2 574.4 189.14 479.11 189.14c-157.52 0-246.62 96.13-246.62 300.65 0 183.38 99.59 280.8 248.71 280.8 122.68 0 214.15-63.9 214.15-157.44 0-63.66-53.37-94.14-56.1-94.14-10.42 54.62-38.36 146.5-161.01 146.5-71.46 0-133.07-49.47-133.07-114.29 0-92.56 87.61-126.06 156.8-126.06 25.91 0 57.18 1.75 73.46 5.07 0-28.21-23.81-76.49-83.96-76.49-55.15-.01-69.14 17.92-86.84 38.39zm105.8 96.25c-90.13 0-101.79 38.51-101.79 62.7 0 38.86 46.07 51.74 70.65 51.74 45.06 0 91.35-12.52 98.63-107.31-22.85-5.14-39.88-7.13-67.49-7.13z" />
  </svg>
);

const XGlyph = ({ size = 16 }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const SOCIAL_CHANNELS = [
  {
    id: 'youtube',
    name: 'YouTube',
    handle: '@NEXSAICommunity',
    url: 'https://www.youtube.com/@NEXSAICommunity',
    description: 'Tech videos, AI tool walkthroughs, and smartphone reviews.',
    accent: '#FF0000',
    icon: <FaYoutube size={20} />
  },
  {
    id: 'instagram',
    name: 'Instagram',
    handle: '@nexsaicommunity',
    url: 'https://instagram.com/nexsaicommunity',
    description: 'Daily tech reels, AI tips, and visual breakdowns.',
    accent: '#E1306C',
    icon: <FaInstagram size={20} />
  },
  {
    id: 'telegram',
    name: 'Telegram',
    handle: '@nexsaicommunity',
    url: 'https://t.me/nexsaicommunity',
    description: 'Instant tech news alerts and community discussions.',
    accent: '#0088CC',
    icon: <FaTelegramPlane size={20} />
  },
  {
    id: 'whatsapp',
    name: 'WhatsApp',
    handle: 'NEXSAI Community',
    url: 'https://whatsapp.com/channel/0029Vb80VTu2Jl8HRTu7ig1K',
    description: 'Direct mobile updates via our official broadcast channel.',
    accent: '#25D366',
    icon: <FaWhatsapp size={20} />
  },
  {
    id: 'threads',
    name: 'Threads',
    handle: '@nexsaicommunity',
    url: 'https://threads.net/@nexsaicommunity',
    description: 'Quick tech takes and conversational updates.',
    accent: '#64748B',
    icon: <ThreadsGlyph size={20} />
  },
  {
    id: 'x',
    name: 'X',
    handle: '@nexsaicommunity',
    url: 'https://x.com/nexsaicommunity',
    description: 'Real-time AI announcements and industry threads.',
    accent: '#64748B',
    icon: <XGlyph size={17} />
  },
  {
    id: 'facebook',
    name: 'Facebook',
    handle: 'NEXSAI Community',
    url: 'https://www.facebook.com/profile.php?id=61590656937726',
    description: 'Community updates, posts, and shared articles.',
    accent: '#1877F2',
    icon: <FaFacebookF size={18} />
  }
];

const NEXSAI_ONE_PILLARS = [
  {
    id: 'news',
    title: 'NEXSAI News',
    desc: 'Curated AI and tech briefings with 1-tap PARIS summaries.',
    icon: FiTrendingUp
  },
  {
    id: 'tools',
    title: 'NEXSAI Tools',
    desc: 'Vetted AI tools directory with ratings, pros, and alternatives.',
    icon: FiGrid
  },
  {
    id: 'labs',
    title: 'NEXSAI Labs',
    desc: 'Guided hands-on builds with Lab Tutor AI and daily quizzes.',
    icon: FiTerminal
  },
  {
    id: 'prompts',
    title: 'NEXSAI Prompts',
    desc: 'Before/After prompt playbooks ready to copy and test.',
    icon: FiSliders
  },
  {
    id: 'learn',
    title: 'NEXSAI Learn',
    desc: 'Structured AI tracks with ArXiv papers and concept checks.',
    icon: FiBookOpen
  },
  {
    id: 'paris',
    title: 'PARIS AI',
    desc: 'Built-in assistant delivering answers as clean UI cards.',
    icon: FiCpu
  },
  {
    id: 'streak',
    title: 'NEXSAI Streak',
    desc: 'Daily learning milestones and +50 free launch NEX credits.',
    icon: FiAward
  }
];

const SECTION_LINKS = [
  { id: 'social-media', label: 'Social Media' },
  { id: 'websites', label: 'Websites' },
  { id: 'about-founder', label: 'Founder' },
  { id: 'about-community', label: 'Community' },
  { id: 'about-nexsai-one', label: 'NEXSAI One' }
];

export default function SocialHubPage({ theme, setTheme, onNavigate }) {
  const [scrolled, setScrolled] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const title = 'NEXSAI One & Community · Official Links Hub';
    const description =
      'Download NEXSAI One on Google Play and explore all official NEXSAI Community social media channels, websites, founder profile, and app details.';
    const canonicalUrl = SOCIAL_HUB_URL;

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

    window.scrollTo({ top: 0, behavior: 'instant' });

    const handleScroll = () => {
      setScrolled(window.scrollY > 16);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleInternalRoute = (e, path) => {
    if (!onNavigate) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate(path);
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'NEXSAI One & NEXSAI Community Links',
          text: 'Download NEXSAI One on Google Play and connect with NEXSAI Community.',
          url: SOCIAL_HUB_URL
        });
        return;
      } catch {
        // Fallback to clipboard copy if share sheet was dismissed
      }
    }

    try {
      await navigator.clipboard.writeText(SOCIAL_HUB_URL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard unavailable
    }
  };

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  return (
    <div className="social-hub-wrapper">
      {/* Compact Header */}
      <header className={`sc-header ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="sc-header-inner">
          <a
            href="/"
            onClick={(e) => handleInternalRoute(e, '/')}
            className="sc-brand-link"
            title="NEXSAI Community Home"
          >
            <img src={communityLogo} alt="NEXSAI Community logo" className="sc-brand-logo" />
            <span className="sc-brand-wordmark">
              NEXSAI <span className="sc-brand-accent">Community</span>
            </span>
          </a>

          <div className="sc-header-actions">
            <button
              type="button"
              onClick={handleShare}
              className="sc-action-btn"
              aria-label="Share or copy links page URL"
            >
              {copied ? <FiCheck size={15} /> : <FiShare2 size={15} />}
              <span>{copied ? 'Link copied' : 'Share'}</span>
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              className="sc-icon-btn"
              title={`Switch to ${theme === 'light' ? 'Dark' : 'Light'} Mode`}
              aria-label="Toggle Theme"
            >
              {theme === 'light' ? <FiMoon size={16} /> : <FiSun size={16} />}
            </button>
          </div>
        </div>
      </header>

      {/* Top Hero: NEXSAI One App Promotion */}
      <section className="sc-hero" aria-labelledby="social-hero-title">
        <div className="sc-container sc-hero-inner">
          <div className="sc-app-icon-frame">
            <img
              src={nexsaiOneLogo}
              alt="NEXSAI One app icon"
              className="sc-app-icon"
            />
          </div>

          <h1 id="social-hero-title" className="sc-hero-title">
            NEXSAI <span className="sc-hero-accent">One</span>
          </h1>

          <p className="sc-hero-sub">
            Know what&apos;s real. Learn what&apos;s next. AI news, tools, labs, prompts, and PARIS AI free on Android.
          </p>

          <a
            href={PLAY_STORE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="sc-primary-cta"
          >
            <FaGooglePlay size={18} aria-hidden="true" />
            <span>Download on Google Play</span>
            <FiArrowRight size={17} aria-hidden="true" />
          </a>

          {/* Quick 1-Tap Social Icons */}
          <div className="sc-quick-socials" aria-label="Quick social links">
            {SOCIAL_CHANNELS.map((social) => (
              <a
                key={social.id}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="sc-quick-icon"
                title={`${social.name} (${social.handle})`}
                aria-label={`${social.name} ${social.handle}`}
              >
                {social.icon}
              </a>
            ))}
          </div>

          {/* Section Jump Strip */}
          <nav className="sc-anchor-nav" aria-label="Jump to section">
            {SECTION_LINKS.map((item) => (
              <a key={item.id} href={`#${item.id}`} className="sc-anchor-link">
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </section>

      {/* Custom Linktree Sections */}
      <main className="sc-main">
        <div className="sc-container sc-stack">
          {/* 1. Social Media */}
          <section id="social-media" className="sc-section" aria-labelledby="heading-social">
            <div className="sc-section-head">
              <h2 id="heading-social" className="sc-h2">Social Media</h2>
              <p className="sc-section-desc">
                Follow NEXSAI Community across your favorite platforms for daily tech updates and AI guides.
              </p>
            </div>

            <div className="sc-link-list">
              {SOCIAL_CHANNELS.map((social) => (
                <a
                  key={social.id}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sc-link-row"
                >
                  <span
                    className="sc-link-icon"
                    style={{
                      backgroundColor: `${social.accent}16`,
                      color: social.accent === '#64748B' ? 'var(--sc-ink)' : social.accent
                    }}
                    aria-hidden="true"
                  >
                    {social.icon}
                  </span>

                  <div className="sc-link-body">
                    <div className="sc-link-title-line">
                      <span className="sc-link-title">{social.name}</span>
                      <span className="sc-link-handle">{social.handle}</span>
                    </div>
                    <div className="sc-link-meta">{social.description}</div>
                  </div>

                  <FiArrowUpRight size={18} className="sc-link-arrow" aria-hidden="true" />
                </a>
              ))}
            </div>
          </section>

          {/* 2. Websites */}
          <section id="websites" className="sc-section" aria-labelledby="heading-websites">
            <div className="sc-section-head">
              <h2 id="heading-websites" className="sc-h2">Websites</h2>
              <p className="sc-section-desc">
                Explore our official websites, app hub, and founder portfolio.
              </p>
            </div>

            <div className="sc-link-list">
              <a
                href="/nexsaione"
                onClick={(e) => handleInternalRoute(e, '/nexsaione')}
                className="sc-link-row"
              >
                <span className="sc-link-icon is-img" aria-hidden="true">
                  <img src={nexsaiOneLogo} alt="" />
                </span>
                <div className="sc-link-body">
                  <div className="sc-link-title-line">
                    <span className="sc-link-title">NEXSAI One Web Hub</span>
                    <span className="sc-link-handle">/nexsaione</span>
                  </div>
                  <div className="sc-link-meta">
                    Explore PARIS AI, NEX credits, features, plans, and Android download.
                  </div>
                </div>
                <FiArrowUpRight size={18} className="sc-link-arrow" aria-hidden="true" />
              </a>

              <a
                href="/"
                onClick={(e) => handleInternalRoute(e, '/')}
                className="sc-link-row"
              >
                <span className="sc-link-icon is-img" aria-hidden="true">
                  <img src={communityLogo} alt="" />
                </span>
                <div className="sc-link-body">
                  <div className="sc-link-title-line">
                    <span className="sc-link-title">NEXSAI Community</span>
                    <span className="sc-link-handle">nexsaicommunity.netlify.app</span>
                  </div>
                  <div className="sc-link-meta">
                    Main website for tech news, AI guides, YouTube showcase, and contact.
                  </div>
                </div>
                <FiArrowUpRight size={18} className="sc-link-arrow" aria-hidden="true" />
              </a>

              <a
                href="https://vsaisandeep.netlify.app"
                target="_blank"
                rel="noopener noreferrer"
                className="sc-link-row"
              >
                <span className="sc-link-icon" aria-hidden="true">
                  <FiGlobe size={20} />
                </span>
                <div className="sc-link-body">
                  <div className="sc-link-title-line">
                    <span className="sc-link-title">Founder Portfolio</span>
                    <span className="sc-link-handle">vsaisandeep.netlify.app</span>
                  </div>
                  <div className="sc-link-meta">
                    Personal portfolio and projects by Viswanath Sai Sandeep.
                  </div>
                </div>
                <FiArrowUpRight size={18} className="sc-link-arrow" aria-hidden="true" />
              </a>

              <a
                href="mailto:nexsaicommunity@gmail.com"
                className="sc-link-row"
              >
                <span className="sc-link-icon" aria-hidden="true">
                  <FiMail size={20} />
                </span>
                <div className="sc-link-body">
                  <div className="sc-link-title-line">
                    <span className="sc-link-title">Contact &amp; Collaborations</span>
                    <span className="sc-link-handle">Email</span>
                  </div>
                  <div className="sc-link-meta">nexsaicommunity@gmail.com</div>
                </div>
                <FiArrowUpRight size={18} className="sc-link-arrow" aria-hidden="true" />
              </a>
            </div>
          </section>

          {/* 3. About Founder */}
          <section id="about-founder" className="sc-section" aria-labelledby="heading-founder">
            <div className="sc-section-head">
              <h2 id="heading-founder" className="sc-h2">About Founder</h2>
            </div>

            <div className="sc-about-surface">
              <div className="sc-founder-layout">
                <img
                  src={founderPhoto}
                  alt="Viswanath Sai Sandeep, Founder of NEXSAI Community"
                  className="sc-founder-photo"
                />
                <div>
                  <h3 className="sc-about-name">VISWANATH SAI SANDEEP</h3>
                  <p className="sc-about-role">Founder, NEXSAI Community · CSE AI &amp; DS</p>
                  <p className="sc-about-copy" style={{ marginTop: '10px' }}>
                    Computer Science Engineering student specializing in Artificial Intelligence and Data Science, building software and content at the intersection of AI and consumer technology.
                  </p>
                  <a
                    href="https://vsaisandeep.netlify.app"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="sc-section-cta"
                  >
                    <span>Visit Portfolio</span>
                    <FiArrowUpRight size={15} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </section>

          {/* 4. About Community */}
          <section id="about-community" className="sc-section" aria-labelledby="heading-community">
            <div className="sc-section-head">
              <h2 id="heading-community" className="sc-h2">About Community</h2>
            </div>

            <div className="sc-about-surface">
              <div className="sc-about-header-row">
                <img
                  src={communityLogo}
                  alt="NEXSAI Community logo"
                  className="sc-about-logo"
                />
                <div>
                  <h3 className="sc-about-name">NEXSAI Community</h3>
                  <p className="sc-about-role">Where Tech Meets Tomorrow</p>
                </div>
              </div>

              <p className="sc-about-copy">
                NEXSAI Community is a technology-focused platform sharing insights, updates, and practical discussions on artificial intelligence, smartphones, Android, and emerging innovations.
              </p>
              <p className="sc-about-copy">
                Our mission is to turn fast-moving tech news and complex AI developments into clear, useful knowledge for learners and builders.
              </p>

              <a
                href="/"
                onClick={(e) => handleInternalRoute(e, '/')}
                className="sc-section-cta"
              >
                <span>Open NEXSAI Community</span>
                <FiArrowRight size={15} aria-hidden="true" />
              </a>
            </div>
          </section>

          {/* 5. About NEXSAI One */}
          <section id="about-nexsai-one" className="sc-section" aria-labelledby="heading-nexsai-one">
            <div className="sc-section-head">
              <h2 id="heading-nexsai-one" className="sc-h2">About NEXSAI One</h2>
            </div>

            <div className="sc-about-surface">
              <div className="sc-about-header-row">
                <img
                  src={nexsaiOneLogo}
                  alt="NEXSAI One app icon"
                  className="sc-about-logo"
                />
                <div>
                  <h3 className="sc-about-name">NEXSAI One</h3>
                  <p className="sc-about-role">All-in-One Android AI Companion</p>
                </div>
              </div>

              <p className="sc-about-copy">
                Built for calm daily AI learning with zero banner ads and +50 Free Launch NEX waiting on signup. Everything lives inside one focused Android app:
              </p>

              <ul className="sc-feature-list">
                {NEXSAI_ONE_PILLARS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <li key={item.id} className="sc-feature-item">
                      <Icon size={18} className="sc-feature-icon" aria-hidden="true" />
                      <div>
                        <div className="sc-feature-title">{item.title}</div>
                        <div className="sc-feature-desc">{item.desc}</div>
                      </div>
                    </li>
                  );
                })}
              </ul>

              <a
                href="/nexsaione"
                onClick={(e) => handleInternalRoute(e, '/nexsaione')}
                className="sc-section-cta"
              >
                <span>Explore NEXSAI One Page</span>
                <FiArrowRight size={15} aria-hidden="true" />
              </a>
            </div>
          </section>
        </div>
      </main>

      {/* Footer */}
      <footer className="sc-footer">
        <div className="sc-container">
          <p className="sc-footer-copy">
            &copy; 2026 NEXSAI Community · Founded by{' '}
            <a
              href="https://vsaisandeep.netlify.app"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: 'inherit', textDecoration: 'underline' }}
            >
              Viswanath Sai Sandeep
            </a>
          </p>
          <nav className="sc-footer-links" aria-label="Footer navigation">
            <a href="/" onClick={(e) => handleInternalRoute(e, '/')}>Home</a>
            <a href="/nexsaione" onClick={(e) => handleInternalRoute(e, '/nexsaione')}>NEXSAI One</a>
            <a href="/nexsaione/privacypolicy" onClick={(e) => handleInternalRoute(e, '/nexsaione/privacypolicy')}>Privacy Policy</a>
            <a href="/nexsaione/terms&conditions" onClick={(e) => handleInternalRoute(e, '/nexsaione/terms&conditions')}>Terms &amp; Conditions</a>
            <a href="mailto:nexsaicommunity@gmail.com">Support</a>
          </nav>
        </div>
      </footer>
    </div>
  );
}
