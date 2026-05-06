const SIGNUP_URL = 'https://federalassociados.com.br/pbi/cadastro/56905';

const benefits = [
  {
    icon: '🎬',
    title: 'Cinema com desconto',
    desc: 'Associados têm acesso a ingressos de cinema com valores reduzidos em redes parceiras. Aproveite sessões com desconto para você e sua família.',
  },
  {
    icon: '🛡️',
    title: 'Seguro de vida',
    desc: 'Proteção para você e seus dependentes. O benefício de seguro de vida está incluso na associação, oferecendo mais tranquilidade no dia a dia.',
  },
  {
    icon: '🏷️',
    title: 'Clube de descontos',
    desc: 'Acesso a um clube de vantagens com descontos em farmácias, restaurantes, serviços e muito mais. Economize em compras do cotidiano.',
  },
  {
    icon: '📱',
    title: 'Plano de internet acessível',
    desc: 'Planos de internet móvel 4G/5G com franquia de dados em operadoras como Vivo, TIM e Claro, sem consulta ao SPC/Serasa e sem fidelidade.',
  },
  {
    icon: '💰',
    title: 'Programa de indicação',
    desc: 'Ganhe comissões indicando novos associados. Receba 87% sobre a primeira assinatura e 10% de recorrência mensal enquanto o indicado permanecer ativo.',
  },
  {
    icon: '📊',
    title: 'Painel do associado',
    desc: 'Acompanhe suas indicações, comissões e status de cada cadastro pelo painel online. Acesso fácil e transparente às suas informações.',
  },
];

export default function AssociateBenefits() {
  return (
    <section id="beneficios-associado" className="bg-gray">
      <div className="container">
        <div className="section-header">
          <span className="section-label">Benefícios</span>
          <h2>Vantagens de ser associado</h2>
          <div className="divider" />
          <p>Além do plano de internet, associados têm acesso a benefícios exclusivos do programa.</p>
        </div>

        <div className="ab-grid">
          {benefits.map((b, i) => (
            <div key={i} className="ab-card">
              <div className="ab-icon">{b.icon}</div>
              <h4 className="ab-title">{b.title}</h4>
              <p className="ab-desc">{b.desc}</p>
            </div>
          ))}
        </div>

        <div className="ab-cta">
          <div className="ab-cta-text">
            <h3>Tudo isso por R$49,90/mês</h3>
            <p>Plano Pérola — associação com benefícios + plano de internet à sua escolha</p>
          </div>
          <a href={SIGNUP_URL} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-lg">
            Quero ser associado
          </a>
        </div>
      </div>

      <style>{`
        .ab-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
          margin-bottom: 48px;
        }
        .ab-card {
          background: var(--white);
          border: 1px solid var(--gray-200);
          border-radius: var(--radius-xl);
          padding: 32px 26px;
          transition: all var(--transition-md);
          position: relative;
          overflow: hidden;
        }
        .ab-card::before {
          content: '';
          position: absolute;
          top: 0; left: 0; right: 0;
          height: 3px;
          background: linear-gradient(90deg, var(--blue), var(--blue-light));
          transform: scaleX(0);
          transform-origin: left;
          transition: transform var(--transition-md);
        }
        .ab-card:hover::before { transform: scaleX(1); }
        .ab-card:hover {
          box-shadow: var(--shadow-md);
          transform: translateY(-4px);
          border-color: transparent;
        }
        .ab-icon {
          font-size: 2.25rem;
          margin-bottom: 16px;
        }
        .ab-title {
          font-size: 1rem;
          font-weight: 700;
          color: var(--navy);
          margin-bottom: 10px;
        }
        .ab-desc {
          font-size: .875rem;
          color: var(--gray-500);
          line-height: 1.65;
        }
        .ab-cta {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 32px;
          background: linear-gradient(135deg, var(--navy), var(--navy-mid));
          border-radius: var(--radius-xl);
          padding: 40px 48px;
          flex-wrap: wrap;
        }
        .ab-cta-text h3 {
          font-size: 1.5rem;
          color: var(--white);
          margin-bottom: 6px;
        }
        .ab-cta-text p {
          font-size: .9rem;
          color: rgba(255,255,255,.65);
        }
        @media (max-width: 900px) {
          .ab-grid { grid-template-columns: repeat(2, 1fr); }
          .ab-cta { flex-direction: column; text-align: center; padding: 32px 24px; }
        }
        @media (max-width: 600px) {
          .ab-grid { grid-template-columns: 1fr; }
          .ab-cta .btn { width: 100%; }
        }
      `}</style>
    </section>
  );
}
