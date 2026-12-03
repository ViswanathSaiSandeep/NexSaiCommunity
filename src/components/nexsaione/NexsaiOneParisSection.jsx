import { useState } from 'react';
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from 'framer-motion';
import { FiLayers, FiCompass, FiShield, FiGlobe, FiCpu } from 'react-icons/fi';
import parisLogo from '../../assets/paris_ai_logo.png';
import nexCreditLogo from '../../assets/nex_credit_logo.png';
import {
  PARIS_DEMO_PROMPTS,
  PARIS_HIGHLIGHTS,
  PARIS_THINKING_LEVELS,
  PARIS_TONES
} from './nexsaiOneData';
import { EASE_OUT, PILL_SPRING } from './nexsaiMotionConfig';
import {
  RevealBlock,
  RevealStagger,
  RevealStaggerItem
} from './NexsaiMotion';

const HIGHLIGHT_ICONS = {
  adaptive: FiLayers,
  contextual: FiCompass,
  protected: FiShield
};

function computeNexCost(supportsOptions, webSearch, thinkingId) {
  if (!supportsOptions) return 0;
  const effort = PARIS_THINKING_LEVELS.find((lvl) => lvl.id === thinkingId);
  if (effort && effort.cost > 0) {
    return effort.cost + (webSearch ? 2 : 0);
  }
  return webSearch ? 2 : 1;
}

export default function NexsaiOneParisSection() {
  const [selectedPromptId, setSelectedPromptId] = useState('summary');
  const [webSearch, setWebSearch] = useState(false);
  const [thinkingId, setThinkingId] = useState('off');
  const [activeTone, setActiveTone] = useState(PARIS_TONES[0]);
  const shouldReduceMotion = Boolean(useReducedMotion());

  const activePrompt =
    PARIS_DEMO_PROMPTS.find((item) => item.id === selectedPromptId) || PARIS_DEMO_PROMPTS[0];
  const activeEffort =
    PARIS_THINKING_LEVELS.find((lvl) => lvl.id === thinkingId) || PARIS_THINKING_LEVELS[0];
  const nexCost = computeNexCost(activePrompt.supportsOptions, webSearch, thinkingId);
  const optionsEnabled = activePrompt.supportsOptions;

  const costNote = !optionsEnabled
    ? 'Instant 0 NEX'
    : [
        thinkingId !== 'off' ? `Think ${activeEffort.label}` : 'Standard',
        webSearch ? 'Web Search' : null
      ]
        .filter(Boolean)
        .join(' + ');

  return (
    <section id="paris-ai" className="ns-section ns-band-night" aria-labelledby="paris-title">
      <div className="ns-container ns-try-grid">
        <RevealBlock className="ns-try-copy">
          <h2 id="paris-title" className="ns-h2">
            Ask PARIS. <span className="ns-sky-hl">See clearly.</span>
          </h2>
          <p className="ns-sub">
            Powered by Gemini 3.5 Flash Lite, PARIS formats answers as clean UI cards instead of text walls.
          </p>
        </RevealBlock>

        <RevealBlock
          className="ns-try-card"
          delay={0.05}
          aria-label="Interactive PARIS AI and NEX cost demo"
        >
          <LayoutGroup id="paris-studio">
            <div className="ns-try-card-head">
              <div className="ns-try-brand">
                <img src={parisLogo} alt="" className="ns-try-logo" />
                <div>
                  <div className="ns-try-title">PARIS AI Studio</div>
                  <div className="ns-try-meta">{activePrompt.metaLabel}</div>
                </div>
              </div>

              <div className="ns-nex-readout" aria-live="polite">
                <img src={nexCreditLogo} alt="" className="ns-mini-coin" />
                <span>{nexCost} NEX</span>
              </div>
            </div>

            <div className="ns-seg-bar" role="tablist" aria-label="Sample PARIS AI prompt">
              {PARIS_DEMO_PROMPTS.map((item) => {
                const active = item.id === selectedPromptId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedPromptId(item.id)}
                    className={`ns-seg-btn ${active ? 'is-active' : ''}`}
                  >
                    {active && (
                      <motion.span
                        layoutId="paris-prompt-pill"
                        className="ns-seg-pill"
                        aria-hidden="true"
                        transition={shouldReduceMotion ? { duration: 0 } : PILL_SPRING}
                      />
                    )}
                    <span className="ns-seg-label">{item.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="ns-try-prompt-box">
              <div className="ns-try-prompt-label">Prompt</div>
              <p className="ns-try-prompt-text">{activePrompt.prompt}</p>
            </div>

            <div className={`ns-try-controls ${!optionsEnabled ? 'is-muted' : ''}`}>
              <div className="ns-control-row">
                <span className="ns-control-label">
                  <FiGlobe size={15} />
                  <span>Web Search (+2 NEX)</span>
                </span>
                <button
                  type="button"
                  role="switch"
                  aria-checked={optionsEnabled && webSearch}
                  disabled={!optionsEnabled}
                  onClick={() => setWebSearch((prev) => !prev)}
                  className={`ns-switch ${optionsEnabled && webSearch ? 'is-on' : ''}`}
                >
                  <span className="ns-switch-thumb" />
                  <span className="ns-sr">
                    {optionsEnabled && webSearch ? 'Web search enabled' : 'Web search disabled'}
                  </span>
                </button>
              </div>

              <div className="ns-control-stack">
                <div className="ns-control-label">
                  <FiCpu size={15} />
                  <span>Thinking Mode ({optionsEnabled ? activeEffort.tierNote : 'Bypassed'})</span>
                </div>
                <div className="ns-seg-bar ns-seg-five" role="radiogroup" aria-label="Thinking effort">
                  {PARIS_THINKING_LEVELS.map((lvl) => {
                    const selected = optionsEnabled && thinkingId === lvl.id;
                    return (
                      <button
                        key={lvl.id}
                        type="button"
                        role="radio"
                        aria-checked={selected}
                        disabled={!optionsEnabled}
                        onClick={() => setThinkingId(lvl.id)}
                        className={`ns-seg-btn ${selected ? 'is-active' : ''}`}
                      >
                        {selected && (
                          <motion.span
                            layoutId="paris-thinking-pill"
                            className="ns-seg-pill"
                            aria-hidden="true"
                            transition={shouldReduceMotion ? { duration: 0 } : PILL_SPRING}
                          />
                        )}
                        <span className="ns-seg-label">{lvl.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="ns-try-output" aria-live="polite">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={activePrompt.id}
                  className="ns-try-output-inner"
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
                  transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.16, ease: EASE_OUT }}
                >
                  <div className="ns-try-output-head">
                    <strong>{activePrompt.title}</strong>
                    <span>{costNote}</span>
                  </div>

                  {activePrompt.outputType === 'list' && (
                    <ul className="ns-try-bullets">
                      {(activePrompt.toneReplies[activeTone] || activePrompt.toneReplies.Professional).map(
                        (pt, i) => (
                          <li key={i}>{pt}</li>
                        )
                      )}
                    </ul>
                  )}

                  {activePrompt.outputType === 'compare' && (
                    <div className="ns-compare-stack">
                      <div className="ns-compare-grid">
                        {activePrompt.items.map((item) => (
                          <div key={item.name} className="ns-compare-col">
                            <div className="ns-compare-head">
                              <strong>{item.name}</strong>
                              <span className="ns-num">{item.meta}</span>
                            </div>
                            <ul className="ns-compare-points">
                              {item.points.map((pt) => (
                                <li key={pt}>{pt}</li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                      <p className="ns-try-reply">
                        {activePrompt.toneNotes[activeTone] || activePrompt.toneNotes.Professional}
                      </p>
                    </div>
                  )}

                  {activePrompt.outputType === 'text' && (
                    <p className="ns-try-reply">
                      {activePrompt.toneText[activeTone] || activePrompt.toneText.Professional}
                    </p>
                  )}

                  {optionsEnabled ? (
                    <AnimatePresence initial={false}>
                      {webSearch && (
                        <motion.p
                          key="web-extra"
                          className="ns-try-extra"
                          initial={shouldReduceMotion ? false : { opacity: 0, y: 4 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0 }}
                          transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.15, ease: EASE_OUT }}
                        >
                          {activePrompt.webExtra}
                        </motion.p>
                      )}
                      {thinkingId !== 'off' && (
                        <motion.p
                          key="thinking-extra"
                          className="ns-try-extra"
                          initial={shouldReduceMotion ? false : { opacity: 0, y: 4 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0 }}
                          transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.15, ease: EASE_OUT }}
                        >
                          {activePrompt.thinkingExtra}
                        </motion.p>
                      )}
                    </AnimatePresence>
                  ) : (
                    <p className="ns-try-extra">{activePrompt.note}</p>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="ns-try-foot">
              <label htmlFor="paris-tone-select" className="ns-tone-label">
                AI Tone
              </label>
              <select
                id="paris-tone-select"
                value={activeTone}
                onChange={(e) => setActiveTone(e.target.value)}
                className="ns-tone-select"
              >
                {PARIS_TONES.map((tone) => (
                  <option key={tone} value={tone}>
                    {tone}
                  </option>
                ))}
              </select>
            </div>
          </LayoutGroup>
        </RevealBlock>

        <RevealStagger as="ul" className="ns-ladder-notes" delay={0.08} stagger={0.065}>
          {PARIS_HIGHLIGHTS.map((item) => {
            const IconComp = HIGHLIGHT_ICONS[item.id] || FiLayers;
            return (
              <RevealStaggerItem as="li" key={item.id}>
                <span className={`ns-tile-icon ns-tile-${item.tone}`} aria-hidden="true">
                  <IconComp size={20} />
                </span>
                <div>
                  <h3 className="ns-note-title">{item.title}</h3>
                  <p className="ns-note-copy">{item.body}</p>
                </div>
              </RevealStaggerItem>
            );
          })}
        </RevealStagger>
      </div>
    </section>
  );
}
