import { commissionTable } from '../data/plans';

const SIGNUP_URL = 'https://federalassociados.com.br/pbi/cadastro/56905';

function fmt(n) {
  return n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

const examples = [
  { qty: 10, plan: 69.90, label: '10 indicações' },
  { qty: 20, plan: 69.90, label: '20 indicações' },
  { qty: 50, plan: 69.90, label: '50 indicações' },
  { qty: 100, plan: 69.90, label: '100 indicações' },
];

export default function ReferralProgram() {
  return (
    <section id="ganhos" className="bg-navy">
      <div className="container">
        <div className="section-header">
          <span className="section-label">Programa de indicação</span>
          <h2 className="text-white">Ganhe indicando novos associados</h2>
          <div className="divider" />
          <p style={{ color: 'rgba(255,255,255,.65)' }}>
            A Federal Associados permite que o associado indique outras pessoas. Quando uma pessoa
            entra pelo seu link, escolhe um plano e conclui a assinatura, você pode receber comissão
            sobre a primeira assinatura e recorrência mensal enquanto ela permanecer ativa.
          </p>
        </div>

        <div className="referral-highlights">
          <div className="referral-highlight">
            <div className="referral-highlight-value">87%</div>
            <div className="referral-highlight-label">Comissão inicial</div>
            <div className="referral-highlight-desc">sobre a primeira assinatura do indicado</div>
          </div>
          <div className="referral-highlight referral-highlight--gold">
            <div className="referral-highlight-value">10%</div>
            <div className="referral-highlight-label">Recorrência mensal</div>
            <div className="referral-highlight-desc">enquanto o indicado permanecer ativo</div>
          </div>
        </div>

        <div className="referral-tables">
          <div className="referral-table-wrap">
            <h3 className="referral-table-title">Comissões por plano</h3>
            <table className="referral-table">
              <thead>
                <tr>
                  <th>Plano</th>
                  <th>Comissão inicial</th>
                  <th>Recorrência/mês</th>
                </tr>
              </thead>
              <tbody>
                {commissionTable.map((r, i) => (
                  <tr key={i}>
                    <td><strong>{r.plan}</strong></td>
                    <td className="text-green">{fmt(r.initial)}</td>
                    <td>{fmt(r.monthly)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="referral-table-wrap">
            <h3 className="referral-table-title">Exemplos no plano R$69,90</h3>
            <table className="referral-table">
              <thead>
                <tr>
                  <th>Indicações</th>
                  <th>Comissão inicial</th>
                  <th>Recorrência/mês</th>
                </tr>
              </thead>
              <tbody>
                {examples.map((ex, i) => (
                  <tr key={i}>
                    <td><strong>{ex.label}</strong></td>
                    <td className="text-green">{fmt(ex.qty * ex.plan * 0.87)}</td>
                    <td>{fmt(ex.qty * ex.plan * 0.10)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="referral-callout">
          <span className="referral-callout-icon">💡</span>
          <p>
            <strong>Exemplo prático:</strong> Com 10 indicações ativas no plano de R$69,90, a
            recorrência mensal pode ajudar sua internet a sair praticamente de graça.
          </p>
        </div>

        <div className="notice mt-24" style={{ maxWidth: 720, margin: '24px auto 0', background: 'rgba(255,255,255,.05)', borderColor: 'rgba(255,255,255,.1)', color: 'rgba(255,255,255,.65)', borderLeftColor: 'var(--gold)' }}>
          Ganhos dependem da assinatura do indicado, permanência ativa e regras do programa. Não representam garantia ou promessa de renda.
        </div>

        <div className="text-center mt-32">
          <a href={SIGNUP_URL} target="_blank" rel="noopener noreferrer" className="btn btn-gold btn-lg">
            Quero participar do programa
          </a>
        </div>
      </div>

      <style>{`
        .referral-highlights {
          display: flex;
          justify-content: center;
          gap: 32px;
          flex-wrap: wrap;
          margin-bottom: 56px;
        }
        .referral-highlight {
          background: rgba(255,255,255,.05);
          border: 1px solid rgba(255,255,255,.10);
          border-radius: var(--radius-xl);
          padding: 40px 48px;
          text-align: center;
          min-width: 240px;
          transition: all var(--transition-md);
        }
        .referral-highlight:hover { border-color: rgba(59,130,246,.4); transform: translateY(-4px); }
        .referral-highlight--gold {
          border-color: rgba(201,168,76,.3);
          background: rgba(201,168,76,.07);
        }
        .referral-highlight--gold:hover { border-color: rgba(201,168,76,.6); }
        .referral-highlight-value {
          font-size: 3.5rem;
          font-weight: 900;
          color: var(--white);
          line-height: 1;
          letter-spacing: -.04em;
          background: linear-gradient(135deg, var(--blue-light), #93c5fd);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        .referral-highlight--gold .referral-highlight-value {
          background: linear-gradient(135deg, var(--gold), var(--gold-light));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        .referral-highlight-label {
          font-size: 1rem;
          font-weight: 700;
          color: var(--white);
          margin: 10px 0 6px;
        }
        .referral-highlight-desc {
          font-size: .82rem;
          color: rgba(255,255,255,.55);
        }
        .referral-tables {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 24px;
          margin-bottom: 32px;
        }
        .referral-table-wrap {
          background: rgba(255,255,255,.04);
          border: 1px solid rgba(255,255,255,.08);
          border-radius: var(--radius-lg);
          overflow: hidden;
        }
        .referral-table-title {
          font-size: .9rem;
          font-weight: 700;
          color: var(--gold);
          padding: 16px 20px;
          border-bottom: 1px solid rgba(255,255,255,.07);
          letter-spacing: .02em;
        }
        .referral-table {
          width: 100%;
          border-collapse: collapse;
        }
        .referral-table th {
          text-align: left;
          padding: 12px 20px;
          font-size: .75rem;
          font-weight: 700;
          letter-spacing: .06em;
          text-transform: uppercase;
          color: rgba(255,255,255,.45);
          border-bottom: 1px solid rgba(255,255,255,.06);
        }
        .referral-table td {
          padding: 13px 20px;
          font-size: .875rem;
          color: rgba(255,255,255,.8);
          border-bottom: 1px solid rgba(255,255,255,.04);
        }
        .referral-table tr:last-child td { border-bottom: none; }
        .referral-table tr:hover td { background: rgba(255,255,255,.03); }
        .referral-table td.text-green { color: #4ade80; font-weight: 600; }
        .referral-callout {
          display: flex;
          align-items: flex-start;
          gap: 16px;
          background: rgba(201,168,76,.10);
          border: 1px solid rgba(201,168,76,.25);
          border-radius: var(--radius-lg);
          padding: 20px 24px;
          max-width: 720px;
          margin: 0 auto;
        }
        .referral-callout-icon { font-size: 1.5rem; flex-shrink: 0; margin-top: 2px; }
        .referral-callout p { font-size: .9rem; color: rgba(255,255,255,.75); line-height: 1.65; }
        .referral-callout strong { color: var(--gold-light); }
        @media (max-width: 768px) {
          .referral-tables { grid-template-columns: 1fr; }
          .referral-highlight { min-width: unset; width: 100%; padding: 32px 24px; }
        }
      `}</style>
    </section>
  );
}
