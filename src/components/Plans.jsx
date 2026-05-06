import { useState } from 'react';
import { plans } from '../data/plans';

const SIGNUP_URL = 'https://federalassociados.com.br/pbi/cadastro/56905';

const operators = ['Todos', 'Vivo', 'TIM', 'Claro'];

const operatorColors = {
  Vivo: { bg: '#f3e8ff', text: '#7B2FBE', border: '#d8b4fe' },
  TIM: { bg: '#dbeafe', text: '#1d4ed8', border: '#93c5fd' },
  Claro: { bg: '#fee2e2', text: '#b91c1c', border: '#fca5a5' },
};

function fmt(n) {
  return n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

export default function Plans() {
  const [active, setActive] = useState('Todos');

  const filtered = active === 'Todos' ? plans : plans.filter((p) => p.operator === active);

  return (
    <section id="planos" className="bg-white">
      <div className="container">
        <div className="section-header">
          <span className="section-label">Planos disponíveis</span>
          <h2>Escolha o plano ideal para você</h2>
          <div className="divider" />
          <p>Planos de internet móvel 4G/5G com Vivo, TIM e Claro. Verifique a cobertura da operadora na sua região antes de escolher.</p>
        </div>

        <div className="plans-filter">
          {operators.map((op) => (
            <button
              key={op}
              className={`plans-filter-btn ${active === op ? 'active' : ''}`}
              onClick={() => setActive(op)}
            >
              {op}
            </button>
          ))}
        </div>

        <div className="plans-grid">
          {filtered.map((plan) => {
            const col = operatorColors[plan.operator];
            return (
              <div key={plan.id} className={`plan-card ${plan.highlighted ? 'plan-card--highlighted' : ''}`}>
                {plan.badge && <div className="plan-badge">{plan.badge}</div>}
                <div className="plan-operator" style={{ background: col.bg, color: col.text, border: `1px solid ${col.border}` }}>
                  {plan.operator}
                </div>
                <h3 className="plan-name">{plan.name}</h3>
                <div className="plan-price">
                  <span className="plan-price-currency">R$</span>
                  <span className="plan-price-value">{plan.price.toFixed(2).replace('.', ',')}</span>
                  <span className="plan-price-period">/mês</span>
                </div>
                <div className="plan-gb">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M1 6l5 5 5-5 5 5 5-5"/><path d="M1 12l5 5 5-5 5 5 5-5"/></svg>
                  <strong>{plan.gb}GB</strong> de internet móvel
                </div>
                <div className="plan-profile">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                  {plan.profile}
                </div>
                <p className="plan-desc">{plan.description}</p>
                <a href={SIGNUP_URL} target="_blank" rel="noopener noreferrer"
                  className={`btn btn-full mt-24 ${plan.highlighted ? 'btn-primary' : 'btn-outline-navy'}`}>
                  Assinar este plano
                </a>
              </div>
            );
          })}
        </div>

        <div className="plans-notices">
          <div className="notice mt-32">
            <strong>Importante:</strong> Alguns planos possuem ligações e apps ilimitados, conforme a operadora escolhida e a modalidade disponível. Antes de contratar, confirme o que acompanha o plano desejado.
          </div>
          <div className="notice mt-16">
            Os planos TIM 200GB e TIM 300GB são indicados principalmente para quem precisa de planos maiores ou tem uso muito pesado de internet.
          </div>
        </div>
      </div>

      <style>{`
        .plans-filter {
          display: flex;
          justify-content: center;
          gap: 10px;
          flex-wrap: wrap;
          margin-bottom: 48px;
        }
        .plans-filter-btn {
          padding: 9px 24px;
          border-radius: 99px;
          font-size: .875rem;
          font-weight: 600;
          border: 2px solid var(--gray-200);
          color: var(--gray-600);
          background: var(--white);
          transition: all var(--transition);
          cursor: pointer;
        }
        .plans-filter-btn:hover { border-color: var(--blue); color: var(--blue); }
        .plans-filter-btn.active { background: var(--blue); border-color: var(--blue); color: var(--white); }
        .plans-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
        }
        .plan-card {
          background: var(--white);
          border: 2px solid var(--gray-100);
          border-radius: var(--radius-lg);
          padding: 28px 24px 24px;
          position: relative;
          transition: all var(--transition-md);
          display: flex;
          flex-direction: column;
        }
        .plan-card:hover { transform: translateY(-6px); box-shadow: var(--shadow-md); }
        .plan-card--highlighted {
          border-color: var(--blue);
          box-shadow: 0 0 0 1px var(--blue), var(--shadow-blue);
        }
        .plan-badge {
          position: absolute;
          top: -13px;
          left: 50%;
          transform: translateX(-50%);
          background: linear-gradient(90deg, var(--gold), var(--gold-light));
          color: var(--navy);
          font-size: .72rem;
          font-weight: 700;
          letter-spacing: .06em;
          text-transform: uppercase;
          padding: 4px 14px;
          border-radius: 99px;
          white-space: nowrap;
        }
        .plan-operator {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 4px 12px;
          border-radius: 99px;
          font-size: .75rem;
          font-weight: 700;
          letter-spacing: .06em;
          text-transform: uppercase;
          margin-bottom: 14px;
          width: fit-content;
        }
        .plan-name {
          font-size: 1.2rem;
          font-weight: 700;
          color: var(--navy);
          margin-bottom: 8px;
        }
        .plan-price {
          display: flex;
          align-items: baseline;
          gap: 3px;
          margin-bottom: 16px;
        }
        .plan-price-currency {
          font-size: .9rem;
          font-weight: 700;
          color: var(--gray-500);
          margin-top: 4px;
        }
        .plan-price-value {
          font-size: 2.4rem;
          font-weight: 800;
          color: var(--navy);
          line-height: 1;
          letter-spacing: -.03em;
        }
        .plan-price-period {
          font-size: .85rem;
          color: var(--gray-400);
        }
        .plan-gb {
          display: flex;
          align-items: center;
          gap: 7px;
          font-size: .9rem;
          color: var(--gray-700);
          background: var(--blue-pale);
          padding: 8px 12px;
          border-radius: var(--radius-sm);
          margin-bottom: 10px;
        }
        .plan-gb svg { color: var(--blue); flex-shrink: 0; }
        .plan-profile {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: .8rem;
          color: var(--gray-500);
          font-weight: 500;
          margin-bottom: 12px;
        }
        .plan-desc {
          font-size: .875rem;
          color: var(--gray-500);
          line-height: 1.6;
          flex: 1;
        }
        .plans-notices { max-width: 800px; margin: 0 auto; }
        @media (max-width: 1024px) {
          .plans-grid { grid-template-columns: repeat(2, 1fr); }
        }
        @media (max-width: 640px) {
          .plans-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </section>
  );
}
