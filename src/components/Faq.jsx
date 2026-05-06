import { useState } from 'react';
import { faqItems } from '../data/faq';

export default function Faq() {
  const [open, setOpen] = useState(null);

  const toggle = (id) => setOpen(prev => prev === id ? null : id);

  return (
    <section id="faq" className="bg-gray">
      <div className="container">
        <div className="section-header">
          <span className="section-label">Dúvidas frequentes</span>
          <h2>Perguntas frequentes</h2>
          <div className="divider" />
          <p>Encontre respostas para as principais dúvidas sobre a Federal Associados.</p>
        </div>

        <div className="faq-list">
          {faqItems.map((item) => (
            <div
              key={item.id}
              className={`faq-item${open === item.id ? ' faq-item--open' : ''}`}
            >
              <button
                className="faq-question"
                onClick={() => toggle(item.id)}
                aria-expanded={open === item.id}
              >
                <span>{item.question}</span>
                <span className="faq-icon">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </span>
              </button>
              {open === item.id && (
                <div className="faq-answer">
                  <p>{item.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .faq-list {
          max-width: 800px;
          margin: 0 auto;
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        .faq-item {
          background: var(--white);
          border: 1.5px solid var(--gray-200);
          border-radius: var(--radius-lg);
          overflow: hidden;
          transition: border-color var(--transition);
        }
        .faq-item--open {
          border-color: var(--blue);
        }
        .faq-question {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          padding: 20px 24px;
          background: none;
          border: none;
          cursor: pointer;
          text-align: left;
          font-size: .95rem;
          font-weight: 600;
          color: var(--navy);
          font-family: var(--font);
          transition: background var(--transition);
        }
        .faq-question:hover { background: var(--gray-50); }
        .faq-icon {
          flex-shrink: 0;
          color: var(--blue);
          transition: transform var(--transition-md);
          display: flex;
        }
        .faq-item--open .faq-icon { transform: rotate(180deg); }
        .faq-answer {
          padding: 0 24px 20px;
          border-top: 1px solid var(--gray-100);
        }
        .faq-answer p {
          font-size: .9rem;
          color: var(--gray-600);
          line-height: 1.7;
          padding-top: 16px;
        }
      `}</style>
    </section>
  );
}
