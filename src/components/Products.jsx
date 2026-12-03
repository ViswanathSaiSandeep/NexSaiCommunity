import { motion, useReducedMotion } from 'framer-motion';
import { FiArrowRight } from 'react-icons/fi';
import nexsaiOneLogo from '../assets/nexsai_one_logo.png';

const preloadNexsaiOnePage = () => {
  import('./NexsaiOnePage');
};

export default function Products({ onNavigate }) {
  const shouldReduceMotion = Boolean(useReducedMotion());

  const handleOpenNexsaiOne = (e) => {
    if (!onNavigate) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate('/nexsaione');
  };

  return (
    <section id="products" style={{ backgroundColor: 'var(--bg-primary)', position: 'relative' }}>
      <div
        className="glow-blob"
        style={{
          left: '8%',
          top: '18%',
          opacity: 0.06,
          background: 'radial-gradient(circle, var(--accent-blue) 0%, transparent 70%)'
        }}
      />

      <div className="container">
        <div className="section-header">
          <span className="section-tag">Our Products</span>
          <h2 className="section-title">Products</h2>
          <p className="section-subtitle">
            Apps and AI tools built by NEXSAI Community to make learning and building with AI effortless.
          </p>
        </div>

        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
          style={{ maxWidth: '980px', margin: '0 auto' }}
        >
          <a
            href="/nexsaione"
            onClick={handleOpenNexsaiOne}
            onMouseEnter={preloadNexsaiOnePage}
            onFocus={preloadNexsaiOnePage}
            className="m3-card product-showcase-card"
            aria-label="Open NEXSAI One product page"
          >
            <div className="product-grid-layout">
              <div className="product-visual-col">
                <div className="product-icon-stage">
                  <div className="product-icon-glow" aria-hidden="true" />
                  <img
                    src={nexsaiOneLogo}
                    alt="NEXSAI One Android App Icon"
                    className="product-app-icon"
                  />
                </div>
                <span className="product-platform-note">Android App · Free on Google Play</span>
              </div>

              <div className="product-content-col">
                <h3 className="product-name">
                  NEXSAI <span className="product-name-accent">One</span>
                </h3>
                <p className="product-tagline">Know what&apos;s real. Learn what&apos;s next.</p>
                <div className="product-divider" />
                <p className="product-desc">
                  Our flagship AI companion bringing together NEXSAI News, NEXSAI Tools, NEXSAI Labs,
                  NEXSAI Prompts, NEXSAI Learn, PARIS AI, and NEXSAI Streak in one focused app.
                </p>

                <div className="product-cta-row">
                  <span className="btn btn-accent product-cta-btn">
                    <span>Explore NEXSAI One</span>
                    <FiArrowRight size={16} className="product-cta-arrow" aria-hidden="true" />
                  </span>
                </div>
              </div>
            </div>
          </a>
        </motion.div>
      </div>

      <style>{`
        .product-showcase-card {
          display: block;
          text-decoration: none;
          color: inherit;
          padding: 3.25rem;
          cursor: pointer;
          transition: transform 0.3s cubic-bezier(0.22, 1, 0.36, 1),
            border-color 0.3s cubic-bezier(0.22, 1, 0.36, 1),
            box-shadow 0.3s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .product-showcase-card:hover {
          border-color: var(--m3-outline-active);
          transform: translateY(-4px);
          box-shadow: 0 18px 42px var(--m3-card-shadow), 0 0 0 1px var(--m3-outline-variant);
        }

        .product-showcase-card:focus-visible {
          outline: 2px solid var(--accent-blue);
          outline-offset: 4px;
        }

        .product-grid-layout {
          display: grid;
          grid-template-columns: 0.9fr 1.55fr;
          gap: 3.25rem;
          align-items: center;
        }

        .product-visual-col {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 1.15rem;
        }

        .product-icon-stage {
          position: relative;
          width: 176px;
          height: 176px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .product-icon-glow {
          position: absolute;
          inset: -14px;
          border-radius: 48px;
          background: radial-gradient(circle, rgba(0, 123, 255, 0.35) 0%, transparent 72%);
          filter: blur(18px);
          opacity: 0.65;
          transition: opacity 0.3s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .product-showcase-card:hover .product-icon-glow {
          opacity: 0.95;
        }

        .product-app-icon {
          position: relative;
          z-index: 1;
          width: 100%;
          height: 100%;
          object-fit: cover;
          border-radius: 38px;
          border: 1px solid rgba(0, 123, 255, 0.28);
          box-shadow: 0 18px 40px rgba(0, 0, 0, 0.28);
          transition: transform 0.3s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .product-showcase-card:hover .product-app-icon {
          transform: scale(1.03);
        }

        .product-platform-note {
          font-size: 0.875rem;
          font-weight: 600;
          color: var(--text-secondary);
          text-align: center;
        }

        .product-content-col {
          display: flex;
          flex-direction: column;
          gap: 0.85rem;
          text-align: left;
        }

        .product-name {
          font-size: 2.25rem;
          font-weight: 800;
          letter-spacing: -0.035em;
          line-height: 1.08;
          color: var(--text-primary);
          margin: 0;
        }

        .product-name-accent {
          color: var(--accent-blue);
        }

        .product-tagline {
          font-size: 1.08rem;
          font-weight: 600;
          color: var(--accent-blue);
          margin: 0;
          line-height: 1.4;
        }

        .product-divider {
          height: 1px;
          width: 100%;
          background: linear-gradient(90deg, var(--m3-outline) 0%, transparent 100%);
          margin: 0.25rem 0;
        }

        .product-desc {
          font-size: 1.02rem;
          color: var(--text-secondary);
          line-height: 1.65;
          margin: 0;
          max-width: 56ch;
        }

        .product-cta-row {
          padding-top: 0.85rem;
        }

        .product-cta-btn {
          pointer-events: none;
        }

        .product-cta-arrow {
          transition: transform 0.22s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .product-showcase-card:hover .product-cta-arrow {
          transform: translateX(4px);
        }

        @media (max-width: 860px) {
          .product-showcase-card {
            padding: 2.25rem;
          }
          .product-grid-layout {
            grid-template-columns: 1fr;
            gap: 2rem;
          }
          .product-icon-stage {
            width: 148px;
            height: 148px;
          }
          .product-content-col {
            align-items: center;
            text-align: center;
          }
          .product-divider {
            background: var(--m3-outline);
          }
        }

        @media (max-width: 600px) {
          .product-name {
            font-size: 1.85rem;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .product-showcase-card,
          .product-icon-glow,
          .product-app-icon,
          .product-cta-arrow {
            transition: none;
          }
          .product-showcase-card:hover,
          .product-showcase-card:hover .product-app-icon,
          .product-showcase-card:hover .product-cta-arrow {
            transform: none;
          }
        }
      `}</style>
    </section>
  );
}
