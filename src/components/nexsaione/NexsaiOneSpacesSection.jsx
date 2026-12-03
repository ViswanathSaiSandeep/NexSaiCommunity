import {
  FiArrowRight,
  FiTrendingUp,
  FiGrid,
  FiTerminal,
  FiSliders,
  FiBookOpen,
  FiCpu,
  FiAward
} from 'react-icons/fi';
import { APP_FEATURES, PLAY_STORE_URL } from './nexsaiOneData';
import { RevealBlock, RevealStagger, RevealStaggerItem } from './NexsaiMotion';

const FEATURE_TILE_ICONS = {
  news: FiTrendingUp,
  tools: FiGrid,
  labs: FiTerminal,
  prompts: FiSliders,
  learn: FiBookOpen,
  paris: FiCpu,
  streak: FiAward
};

export default function NexsaiOneSpacesSection() {
  return (
    <section id="features" className="ns-section ns-band-cobalt" aria-labelledby="spaces-title">
      <div className="ns-container ns-split-cobalt">
        <RevealBlock className="ns-cobalt-copy">
          <h2 id="spaces-title" className="ns-h2">
            Seven features. <span className="ns-cobalt-hl">Zero noise.</span>
          </h2>
          <p className="ns-sub">
            Explore NEXSAI News, Tools, Labs, Prompts, Learn, PARIS AI, and NEXSAI Streak in one calm app with zero banner ads.
          </p>
          <div className="ns-cta-wrap">
            <a
              href={PLAY_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="ns-btn ns-btn-light"
            >
              <span>Get NEXSAI One</span>
              <FiArrowRight size={17} />
            </a>
          </div>
        </RevealBlock>

        <RevealStagger as="ul" className="ns-cobalt-grid" stagger={0.055} delay={0.05}>
          {APP_FEATURES.map((feature, index) => {
            const Icon = FEATURE_TILE_ICONS[feature.id] || FiGrid;
            const isWide = APP_FEATURES.length % 2 === 1 && index === APP_FEATURES.length - 1;
            return (
              <RevealStaggerItem
                as="li"
                key={feature.id}
                className={`ns-cobalt-card ${isWide ? 'ns-cobalt-card-wide' : ''}`}
              >
                <span className="ns-cobalt-tile" aria-hidden="true">
                  <Icon size={20} />
                </span>
                <h3 className="ns-cobalt-card-title">{feature.title}</h3>
                <p className="ns-cobalt-card-copy">{feature.body}</p>
              </RevealStaggerItem>
            );
          })}
        </RevealStagger>
      </div>
    </section>
  );
}
