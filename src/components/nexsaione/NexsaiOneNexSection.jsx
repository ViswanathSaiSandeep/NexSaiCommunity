import { useState } from 'react';
import { FiCheck, FiRotateCcw } from 'react-icons/fi';
import nexCreditLogo from '../../assets/nex_credit_logo.png';
import { NEX_MECHANICS } from './nexsaiOneData';
import { RevealBlock, RevealStagger, RevealStaggerItem } from './NexsaiMotion';

const INIT_MONTHLY = 50;
const INIT_TOPUP = 75;

export default function NexsaiOneNexSection() {
  const [monthly, setMonthly] = useState(INIT_MONTHLY);
  const [topup, setTopup] = useState(INIT_TOPUP);

  const spend = (cost) => {
    const fromMonthly = Math.min(monthly, cost);
    const rem = cost - fromMonthly;
    const fromTopup = Math.min(topup, rem);
    setMonthly(monthly - fromMonthly);
    setTopup(topup - fromTopup);
  };

  const reset = () => {
    setMonthly(INIT_MONTHLY);
    setTopup(INIT_TOPUP);
  };

  const total = monthly + topup;
  const monthlyPct = (monthly / INIT_MONTHLY) * 100;
  const topupPct = (topup / INIT_TOPUP) * 100;

  return (
    <section id="nex" className="ns-section ns-band-neutral" aria-labelledby="nex-title">
      <div className="ns-container ns-split-audience">
        <RevealBlock className="ns-audience-copy">
          <h2 id="nex-title" className="ns-h2">
            Credits that never <span className="ns-accent-ink">go to waste.</span>
          </h2>
          <p className="ns-sub">
            Monthly subscription NEX spends first across a 30-day cycle. Launch credits, referrals, and top-up packs stay for life.
          </p>

          <div className="ns-bucket-sim" aria-label="Interactive NEX credit priority simulator">
            <div className="ns-bucket-head">
              <div className="ns-bucket-title-row">
                <img src={nexCreditLogo} alt="" className="ns-mini-coin" />
                <span>Priority simulator</span>
              </div>
              <span className="ns-bucket-total" aria-live="polite">{total} NEX total</span>
            </div>

            <div className="ns-bucket-row">
              <div className="ns-bucket-labels">
                <span>Monthly plan NEX</span>
                <span className="ns-num">{monthly} / {INIT_MONTHLY}</span>
              </div>
              <div className="ns-track">
                <div className="ns-fill ns-fill-cobalt" style={{ width: `${monthlyPct}%` }} />
              </div>
            </div>

            <div className="ns-bucket-row">
              <div className="ns-bucket-labels">
                <span>Lifetime top-up NEX</span>
                <span className="ns-num">{topup} / {INIT_TOPUP}</span>
              </div>
              <div className="ns-track">
                <div className="ns-fill ns-fill-emerald" style={{ width: `${topupPct}%` }} />
              </div>
            </div>

            <div className="ns-bucket-actions">
              <div className="ns-sim-btn-row" role="group" aria-label="Simulate spending NEX">
                <button
                  type="button"
                  onClick={() => spend(1)}
                  disabled={total === 0}
                  className="ns-sim-btn"
                >
                  Spend 1 NEX
                </button>
                <button
                  type="button"
                  onClick={() => spend(6)}
                  disabled={total === 0}
                  className="ns-sim-btn"
                >
                  Spend 6 NEX
                </button>
                <button
                  type="button"
                  onClick={() => spend(25)}
                  disabled={total === 0}
                  className="ns-sim-btn"
                >
                  Spend 25 NEX
                </button>
              </div>
              <button
                type="button"
                onClick={reset}
                className="ns-reset-link"
                aria-label="Reset NEX simulator"
              >
                <FiRotateCcw size={14} />
                <span>Reset</span>
              </button>
            </div>
          </div>
        </RevealBlock>

        <RevealStagger as="ul" className="ns-ticks-card" stagger={0.06} delay={0.06}>
          {NEX_MECHANICS.map((item) => (
            <RevealStaggerItem as="li" key={item.title}>
              <span className="ns-tick-box" aria-hidden="true">
                <FiCheck size={15} />
              </span>
              <div>
                <h3 className="ns-tick-title">{item.title}</h3>
                <p className="ns-tick-copy">{item.body}</p>
              </div>
            </RevealStaggerItem>
          ))}
        </RevealStagger>
      </div>
    </section>
  );
}
