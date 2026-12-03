import { FiCheck } from 'react-icons/fi';
import nexCreditLogo from '../../assets/nex_credit_logo.png';
import { SUBSCRIPTION_PLANS, TOPUP_PACKS } from './nexsaiOneData';
import { RevealBlock, RevealStagger, RevealStaggerItem } from './NexsaiMotion';

export default function NexsaiOnePricingSection() {
  return (
    <section id="pricing" className="ns-section ns-band-surface" aria-labelledby="pricing-title">
      <div className="ns-container">
        <RevealBlock className="ns-section-head">
          <h2 id="pricing-title" className="ns-h2">
            Start free. <span className="ns-accent-ink">Upgrade anytime.</span>
          </h2>
          <p className="ns-sub">
            Claim +50 Free Launch NEX on signup today. Paid monthly plans and top-up packs roll out via Google Play in INR.
          </p>
        </RevealBlock>

        <RevealStagger as="div" className="ns-plans-grid" stagger={0.07}>
          {SUBSCRIPTION_PLANS.map((plan) => (
            <RevealStaggerItem
              as="article"
              key={plan.id}
              className={`ns-plan-card ${plan.id === 'free' ? 'is-live-card' : ''}`}
            >
              <div className="ns-plan-head">
                <h3 className="ns-plan-name">{plan.name}</h3>
                <span className={`ns-plan-status ${plan.id === 'free' ? 'is-live' : ''}`}>
                  {plan.status}
                </span>
              </div>

              <div className="ns-plan-price">
                <span className="ns-price-val ns-num">{plan.price}</span>
                <span className="ns-price-period">{plan.period}</span>
              </div>

              <p className="ns-plan-summary">{plan.summary}</p>

              <ul className="ns-plan-list">
                {plan.bullets.map((line) => (
                  <li key={line}>
                    <FiCheck size={16} className="ns-list-check" aria-hidden="true" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </RevealStaggerItem>
          ))}
        </RevealStagger>

        <div className="ns-topup-block">
          <RevealBlock className="ns-topup-head">
            <h3 className="ns-topup-title">Lifetime top-up NEX packs</h3>
            <span className="ns-topup-note">Coming soon · Never expire across billing cycles</span>
          </RevealBlock>

          <RevealStagger as="div" className="ns-topup-row" stagger={0.055} delay={0.04}>
            {TOPUP_PACKS.map((pack) => (
              <RevealStaggerItem as="div" key={pack.id} className="ns-topup-tile">
                <div className="ns-topup-credits">
                  <img src={nexCreditLogo} alt="" className="ns-mini-coin" />
                  <strong className="ns-num">{pack.credits} NEX</strong>
                </div>
                <div className="ns-topup-price ns-num">{pack.price}</div>
                <div className="ns-topup-rate ns-num">{pack.rate}</div>
              </RevealStaggerItem>
            ))}
          </RevealStagger>
        </div>
      </div>
    </section>
  );
}
