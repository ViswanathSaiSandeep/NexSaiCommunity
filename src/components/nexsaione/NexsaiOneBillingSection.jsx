import { FiArrowUpRight } from 'react-icons/fi';
import { FAQ_ITEMS, LEGAL_LINKS } from './nexsaiOneData';
import { RevealBlock, RevealStagger, RevealStaggerItem } from './NexsaiMotion';

export default function NexsaiOneBillingSection() {
  return (
    <section id="faq" className="ns-section ns-band-neutral" aria-labelledby="faq-title">
      <div className="ns-container ns-faq-layout">
        <div className="ns-faq-head">
          <RevealBlock className="ns-faq-head-inner">
            <h2 id="faq-title" className="ns-h2">
              Quick answers.
            </h2>
            <p className="ns-sub">
              Built by Viswanath Sai Sandeep (NEXSAI Community). Write to{' '}
              <a href="mailto:nexsaicommunity@gmail.com" className="ns-inline-link">
                nexsaicommunity@gmail.com
              </a>{' '}
              for help.
            </p>

            <ul className="ns-legal-list" aria-label="Legal documents">
              {LEGAL_LINKS.map((doc) => (
                <li key={doc.href}>
                  <a href={doc.href} className="ns-legal-item">
                    <span>{doc.label}</span>
                    <FiArrowUpRight size={15} aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </RevealBlock>
        </div>

        <RevealStagger as="div" className="ns-faq-list" stagger={0.04}>
          {FAQ_ITEMS.map((item) => (
            <RevealStaggerItem as="details" key={item.id} className="ns-faq-item" duration={0.38}>
              <summary className="ns-faq-q">
                <span>{item.q}</span>
              </summary>
              <p className="ns-faq-a">{item.a}</p>
            </RevealStaggerItem>
          ))}
        </RevealStagger>
      </div>
    </section>
  );
}
