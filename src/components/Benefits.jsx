const items = [
  {
    icon: '🚫',
    title: 'Sem consulta SPC/Serasa',
    text: 'A assinatura é feita de forma simples, sem análise de crédito em SPC ou Serasa.',
  },
  {
    icon: '🔓',
    title: 'Sem fidelidade',
    text: 'Você não fica preso em contrato de 12 meses e não paga multa por fidelidade.',
  },
  {
    icon: '📶',
    title: 'Planos 4G/5G',
    text: 'Opções com grandes redes como Vivo, TIM e Claro, conforme cobertura na sua região.',
  },
  {
    icon: '💰',
    title: 'Ganhos por indicação',
    text: 'Indique novos associados e receba comissão inicial e recorrência mensal, conforme regras do programa.',
  },
  {
    icon: '🎁',
    title: 'Benefícios extras',
    text: 'Associados podem ter acesso a cinema, seguros, clube de descontos e painel do associado.',
  },
  {
    icon: '💻',
    title: 'Cadastro online',
    text: 'Processo digital com assinatura, contrato, validação e orientação para ativação ou envio do chip.',
  },
];

export default function Benefits() {
  return (
    <section id="diferenciais" className="bg-gray">
      <div className="container">
        <div className="section-header">
          <span className="section-label">Diferenciais</span>
          <h2>Por que escolher a Federal Associados?</h2>
          <div className="divider" />
          <p>Uma associação pensada para oferecer acesso acessível à internet móvel com benefícios reais e oportunidade de renda por indicação.</p>
        </div>

        <div className="benefits-grid">
          {items.map((it, i) => (
            <div key={i} className="benefit-card">
              <div className="benefit-icon">{it.icon}</div>
              <h3 className="benefit-title">{it.title}</h3>
              <p className="benefit-text">{it.text}</p>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .benefits-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
        }
        .benefit-card {
          background: var(--white);
          border: 1px solid var(--gray-100);
          border-radius: var(--radius-lg);
          padding: 32px 28px;
          box-shadow: var(--shadow-sm);
          transition: all var(--transition-md);
          position: relative;
          overflow: hidden;
        }
        .benefit-card::before {
          content: '';
          position: absolute;
          top: 0; left: 0; right: 0;
          height: 3px;
          background: linear-gradient(90deg, var(--blue), var(--blue-light));
          transform: scaleX(0);
          transform-origin: left;
          transition: transform var(--transition-md);
        }
        .benefit-card:hover { transform: translateY(-6px); box-shadow: var(--shadow-md); }
        .benefit-card:hover::before { transform: scaleX(1); }
        .benefit-icon {
          font-size: 2rem;
          width: 56px; height: 56px;
          display: flex; align-items: center; justify-content: center;
          background: var(--blue-pale);
          border-radius: 14px;
          margin-bottom: 20px;
        }
        .benefit-title {
          font-size: 1.05rem;
          font-weight: 700;
          color: var(--navy);
          margin-bottom: 10px;
        }
        .benefit-text {
          font-size: .9rem;
          color: var(--gray-500);
          line-height: 1.65;
        }
        @media (max-width: 1024px) {
          .benefits-grid { grid-template-columns: repeat(2, 1fr); }
        }
        @media (max-width: 640px) {
          .benefits-grid { grid-template-columns: 1fr; }
          .benefit-card { padding: 24px 20px; }
        }
      `}</style>
    </section>
  );
}
