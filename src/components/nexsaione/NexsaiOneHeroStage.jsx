import { useState } from 'react';
import {
  AnimatePresence,
  LayoutGroup,
  motion,
  useReducedMotion,
  useScroll,
  useTransform
} from 'framer-motion';
import {
  FiHome,
  FiFileText,
  FiGrid,
  FiTerminal,
  FiBookOpen
} from 'react-icons/fi';
import parisLogo from '../../assets/paris_ai_logo.png';
import nexCreditLogo from '../../assets/nex_credit_logo.png';
import { HERO_BUBBLES, HERO_SPACE_PREVIEWS } from './nexsaiOneData';
import { EASE_OUT, PILL_SPRING } from './nexsaiMotionConfig';

const SPACE_ICONS = {
  home: FiHome,
  news: FiFileText,
  tools: FiGrid,
  labs: FiTerminal,
  learn: FiBookOpen
};

export default function NexsaiOneHeroStage({ heroProgress }) {
  const [activeSpace, setActiveSpace] = useState('home');
  const [parisIdx, setParisIdx] = useState(0);
  const [nexIdx, setNexIdx] = useState(0);
  const shouldReduceMotion = Boolean(useReducedMotion());

  const { scrollYProgress: fallbackProgress } = useScroll();
  const progress = heroProgress || fallbackProgress;

  const phoneY = useTransform(progress, [0, 1], [0, 18]);
  const leftCompanionY = useTransform(progress, [0, 1], [0, -28]);
  const rightCompanionY = useTransform(progress, [0, 1], [0, -38]);

  const preview =
    HERO_SPACE_PREVIEWS.find((item) => item.id === activeSpace) || HERO_SPACE_PREVIEWS[0];
  const isBrief = preview.id === 'home';

  return (
    <div className="ns-hero-ground">
      {/* Left Interactive Companion: PARIS AI */}
      <motion.div
        className="ns-companion ns-companion-left"
        style={shouldReduceMotion ? undefined : { y: leftCompanionY }}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={parisIdx}
            className="ns-speech-bubble"
            aria-live="polite"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 6, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -4, scale: 0.97 }}
            transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.16, ease: EASE_OUT }}
          >
            {HERO_BUBBLES.paris[parisIdx]}
          </motion.div>
        </AnimatePresence>
        <motion.button
          type="button"
          className="ns-companion-btn ns-companion-paris"
          onClick={() => setParisIdx((prev) => (prev + 1) % HERO_BUBBLES.paris.length)}
          aria-label="PARIS AI preview. Click for next tip."
          whileHover={shouldReduceMotion ? undefined : { y: -3 }}
          whileTap={shouldReduceMotion ? undefined : { scale: 0.95 }}
          transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.16, ease: EASE_OUT }}
        >
          <span className="ns-companion-aura ns-aura-cobalt" aria-hidden="true" />
          <img src={parisLogo} alt="PARIS AI" className="ns-companion-img ns-paris-adaptive" />
        </motion.button>
      </motion.div>

      {/* Center Cropped App Horizon Frame (mirrors Flutter MainNavigationShell + HomeScreen) */}
      <motion.div
        className="ns-hero-phone"
        style={shouldReduceMotion ? undefined : { y: phoneY }}
      >
        <div className="ns-hero-phone-top">
          <span className="ns-hero-phone-greeting">
            NEXSAI <span className="ns-brand-accent">One</span>
          </span>
          <span className="ns-hero-phone-nex">
            <img src={nexCreditLogo} alt="" className="ns-mini-coin" />
            <span>50 NEX</span>
          </span>
        </div>

        <div className={`ns-hero-phone-card ${isBrief ? 'is-brief' : ''}`}>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={preview.id}
              className="ns-hero-phone-card-inner"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -3 }}
              transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.15, ease: EASE_OUT }}
            >
              <div className="ns-hero-phone-card-head">
                <div className="ns-hero-phone-card-title">{preview.title}</div>
                <span className="ns-hero-phone-card-meta">{preview.badge}</span>
              </div>
              <p className="ns-hero-phone-card-copy">{preview.line}</p>
            </motion.div>
          </AnimatePresence>
        </div>

        <LayoutGroup id="hero-dock">
          <div className="ns-hero-phone-dock" role="tablist" aria-label="App spaces">
            {HERO_SPACE_PREVIEWS.map((space) => {
              const Icon = SPACE_ICONS[space.id] || FiHome;
              const selected = activeSpace === space.id;
              return (
                <button
                  key={space.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveSpace(space.id)}
                  className={`ns-dock-tab ${selected ? 'is-active' : ''}`}
                >
                  {selected && (
                    <motion.span
                      layoutId="hero-dock-pill"
                      className="ns-dock-pill"
                      aria-hidden="true"
                      transition={shouldReduceMotion ? { duration: 0 } : PILL_SPRING}
                    />
                  )}
                  <span className="ns-dock-tab-content">
                    <Icon size={16} />
                    <span>{space.label}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </LayoutGroup>
      </motion.div>

      {/* Right Interactive Companion: NEX Coin */}
      <motion.div
        className="ns-companion ns-companion-right"
        style={shouldReduceMotion ? undefined : { y: rightCompanionY }}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={nexIdx}
            className="ns-speech-bubble"
            aria-live="polite"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 6, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -4, scale: 0.97 }}
            transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.16, ease: EASE_OUT }}
          >
            {HERO_BUBBLES.nex[nexIdx]}
          </motion.div>
        </AnimatePresence>
        <motion.button
          type="button"
          className="ns-companion-btn ns-companion-nex"
          onClick={() => setNexIdx((prev) => (prev + 1) % HERO_BUBBLES.nex.length)}
          aria-label="NEX credits preview. Click for next tip."
          whileHover={shouldReduceMotion ? undefined : { y: -3 }}
          whileTap={shouldReduceMotion ? undefined : { scale: 0.95 }}
          transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.16, ease: EASE_OUT }}
        >
          <span className="ns-companion-aura ns-aura-gold" aria-hidden="true" />
          <img src={nexCreditLogo} alt="NEX Credit" className="ns-companion-img" />
        </motion.button>
      </motion.div>
    </div>
  );
}
