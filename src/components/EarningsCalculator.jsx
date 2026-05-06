import { useState, useMemo } from 'react';
import { planSelectOptions } from '../data/plans';

function fmt(n) {
  return n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

function Slider({ value, onChange, min = 0, max = 100, step = 1 }) {
  return (
    <div className="calc-slider-wrap">
      <input
        type="range"
        min={min} max={max} step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="calc-slider"
      />
      <span className="calc-slider-val">{value}%</span>
    </div>
  );
}

export default function EarningsCalculator() {
  const [planIdx, setPlanIdx] = useState(1);
  const [qty, setQty] = useState(10);
  const [completion, setCompletion] = useState(100);
  const [retention, setRetention] = useState(100);
  const [months, setMonths] = useState(3);

  const plan = planSelectOptions[planIdx];

  const results = useMemo(() => {
    const planValue = plan.value;
    const signed = Math.max(0, Math.round(qty * (completion / 100)));
    const active = Math.max(0, Math.round(signed * (retention / 100)));
    const initPerPerson = planValue * 0.87;
    const initTotal = signed * initPerPerson;
    const recurPerPerson = planValue * 0.10;
    const recurMonthly = active * recurPerPerson;
    const recurPeriod = recurMonthly * months;
    const total = initTotal + recurPeriod;
    return { signed, active, initPerPerson, initTotal, recurPerPerson, recurMonthly, recurPeriod, total };
  }, [plan, qty, completion, retention, months]);

  return (
    <section id="calculadora" className="bg-gray">
      <div className="container">
        <div className="section-header">
          <span className="section-label">Simulação</span>
          <h2>Calculadora de ganhos</h2>
          <div className="divider" />
          <p>Simule quanto você poderia ganhar com o programa de indicação. Os valores atualizam em tempo real.</p>
        </div>

        <div className="calc-layout">
          <div className="calc-inputs">
            <h3 className="calc-panel-title">Configurar simulação</h3>

            <div className="calc-field">
              <label className="calc-label">Plano escolhido pelo indicado</label>
              <select
                className="calc-select"
                value={planIdx}
                onChange={(e) => setPlanIdx(Number(e.target.value))}
              >
                {planSelectOptions.map((p, i) => (
                  <option key={i} value={i}>{p.label}</option>
                ))}
              </select>
            </div>

            <div className="calc-field">
              <label className="calc-label">
                Pessoas indicadas
                <span className="calc-label-hint">quantidade total</span>
              </label>
              <input
                type="number"
                min={1} max={9999}
                value={qty}
                onChange={(e) => setQty(Math.max(1, Number(e.target.value)))}
                className="calc-input"
              />
            </div>

            <div className="calc-field">
              <label className="calc-label">
                Taxa de conclusão de assinatura
                <span className="calc-label-hint">% que concluem o cadastro</span>
              </label>
              <Slider value={completion} onChange={setCompletion} />
            </div>

            <div className="calc-field">
              <label className="calc-label">
                Taxa de permanência ativa
                <span className="calc-label-hint">% que continuam ativos</span>
              </label>
              <Slider value={retention} onChange={setRetention} />
            </div>

            <div className="calc-field">
              <label className="calc-label">
                Meses para simular recorrência
                <span className="calc-label-hint">período de recorrência</span>
              </label>
              <input
                type="number"
                min={1} max={60}
                value={months}
                onChange={(e) => setMonths(Math.max(1, Number(e.target.value)))}
                className="calc-input"
              />
            </div>

            <div className="calc-rates">
              <div className="calc-rate">
                <span className="calc-rate-label">Comissão inicial</span>
                <span className="calc-rate-val">87%</span>
              </div>
              <div className="calc-rate">
                <span className="calc-rate-label">Recorrência mensal</span>
                <span className="calc-rate-val">10%</span>
              </div>
            </div>
          </div>

          <div className="calc-results">
            <h3 className="calc-panel-title">Resultado estimado</h3>

            <div className="calc-result-grid">
              <div className="calc-result-card">
                <span className="calc-result-label">Assinaturas concluídas</span>
                <span className="calc-result-value">{results.signed}</span>
              </div>
              <div className="calc-result-card">
                <span className="calc-result-label">Pessoas ativas</span>
                <span className="calc-result-value">{results.active}</span>
              </div>
              <div className="calc-result-card">
                <span className="calc-result-label">Comissão inicial / pessoa</span>
                <span className="calc-result-value calc-result-value--green">{fmt(results.initPerPerson)}</span>
              </div>
              <div className="calc-result-card">
                <span className="calc-result-label">Comissão inicial total</span>
                <span className="calc-result-value calc-result-value--green">{fmt(results.initTotal)}</span>
              </div>
              <div className="calc-result-card">
                <span className="calc-result-label">Recorrência / pessoa / mês</span>
                <span className="calc-result-value">{fmt(results.recurPerPerson)}</span>
              </div>
              <div className="calc-result-card">
                <span className="calc-result-label">Recorrência mensal estimada</span>
                <span className="calc-result-value">{fmt(results.recurMonthly)}</span>
              </div>
              <div className="calc-result-card calc-result-card--wide">
                <span className="calc-result-label">Recorrência em {months} {months === 1 ? 'mês' : 'meses'}</span>
                <span className="calc-result-value">{fmt(results.recurPeriod)}</span>
              </div>
            </div>

            <div className="calc-total">
              <span className="calc-total-label">Total estimado (inicial + recorrência)</span>
              <span className="calc-total-value">{fmt(results.total)}</span>
            </div>

            <div className="notice mt-20" style={{ fontSize: '.8rem' }}>
              <strong>Aviso:</strong> Esta é uma simulação. Não representa promessa ou garantia de ganhos. Os valores dependem de indicações reais, assinatura concluída, permanência ativa dos associados e regras oficiais do programa.
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .calc-layout {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 32px;
          align-items: start;
        }
        .calc-inputs, .calc-results {
          background: var(--white);
          border: 1px solid var(--gray-200);
          border-radius: var(--radius-xl);
          padding: 32px 28px;
          box-shadow: var(--shadow-sm);
        }
        .calc-panel-title {
          font-size: 1.05rem;
          font-weight: 700;
          color: var(--navy);
          margin-bottom: 28px;
          padding-bottom: 16px;
          border-bottom: 1px solid var(--gray-100);
        }
        .calc-field { margin-bottom: 24px; }
        .calc-label {
          display: flex;
          align-items: baseline;
          gap: 8px;
          font-size: .85rem;
          font-weight: 600;
          color: var(--gray-700);
          margin-bottom: 10px;
        }
        .calc-label-hint {
          font-size: .75rem;
          font-weight: 400;
          color: var(--gray-400);
        }
        .calc-select, .calc-input {
          width: 100%;
          padding: 11px 14px;
          border: 1.5px solid var(--gray-200);
          border-radius: var(--radius);
          font-size: .9rem;
          font-family: var(--font);
          color: var(--gray-800);
          background: var(--white);
          transition: border-color var(--transition);
          outline: none;
          appearance: none;
          -webkit-appearance: none;
        }
        .calc-select {
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%2394a3b8' stroke-width='2'%3E%3Cpolyline points='6 9 12 15 18 9'/%3E%3C/svg%3E");
          background-repeat: no-repeat;
          background-position: right 12px center;
          padding-right: 36px;
          cursor: pointer;
        }
        .calc-select:focus, .calc-input:focus {
          border-color: var(--blue);
          box-shadow: 0 0 0 3px rgba(26,86,219,.1);
        }
        .calc-slider-wrap {
          display: flex;
          align-items: center;
          gap: 14px;
        }
        .calc-slider {
          flex: 1;
          height: 6px;
          border-radius: 99px;
          accent-color: var(--blue);
          cursor: pointer;
        }
        .calc-slider-val {
          font-size: .875rem;
          font-weight: 700;
          color: var(--blue);
          min-width: 42px;
          text-align: right;
        }
        .calc-rates {
          display: flex;
          gap: 12px;
          margin-top: 8px;
        }
        .calc-rate {
          flex: 1;
          background: var(--blue-pale);
          border: 1px solid #bfdbfe;
          border-radius: var(--radius);
          padding: 12px 16px;
          text-align: center;
        }
        .calc-rate-label { display: block; font-size: .73rem; color: var(--gray-500); font-weight: 500; margin-bottom: 4px; }
        .calc-rate-val { font-size: 1.25rem; font-weight: 800; color: var(--blue); }
        .calc-result-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 12px;
          margin-bottom: 16px;
        }
        .calc-result-card {
          background: var(--gray-50);
          border: 1px solid var(--gray-100);
          border-radius: var(--radius);
          padding: 16px;
          display: flex;
          flex-direction: column;
          gap: 6px;
        }
        .calc-result-card--wide { grid-column: span 2; }
        .calc-result-label { font-size: .75rem; font-weight: 600; color: var(--gray-500); line-height: 1.35; }
        .calc-result-value { font-size: 1.25rem; font-weight: 800; color: var(--navy); }
        .calc-result-value--green { color: var(--green); }
        .calc-total {
          background: linear-gradient(135deg, var(--navy), var(--navy-mid));
          border-radius: var(--radius-lg);
          padding: 24px;
          display: flex;
          flex-direction: column;
          gap: 8px;
          align-items: center;
          text-align: center;
          margin-top: 4px;
        }
        .calc-total-label { font-size: .8rem; font-weight: 600; color: rgba(255,255,255,.65); letter-spacing: .03em; text-transform: uppercase; }
        .calc-total-value { font-size: 2.25rem; font-weight: 900; color: var(--gold-light); letter-spacing: -.03em; }
        @media (max-width: 900px) {
          .calc-layout { grid-template-columns: 1fr; }
        }
        @media (max-width: 480px) {
          .calc-inputs, .calc-results { padding: 24px 18px; }
          .calc-result-grid { grid-template-columns: 1fr; }
          .calc-result-card--wide { grid-column: span 1; }
        }
      `}</style>
    </section>
  );
}
