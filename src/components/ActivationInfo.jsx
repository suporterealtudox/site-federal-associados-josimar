const SIGNUP_URL = 'https://federalassociados.com.br/pbi/cadastro/56905';

const items = [
  {
    icon: '⏱️',
    title: 'Prazo de ativação',
    content: 'O prazo de ativação pode variar de acordo com a operadora escolhida e a complexidade da validação. Após a conclusão do contrato e biometria, o processo de ativação é iniciado. Aguarde a confirmação oficial antes de usar o chip.',
  },
  {
    icon: '📦',
    title: 'Envio do chip',
    content: 'Em alguns planos, o chip é enviado pelo correio ao endereço informado no cadastro. O prazo de entrega depende da localização e da operadora. Não insira o chip antes de receber a orientação de ativação.',
  },
  {
    icon: '✅',
    title: 'Quando usar o chip',
    content: 'Só insira o chip no aparelho após receber a confirmação de ativação. Inserir antes pode causar erros no processo. Aguarde sempre a instrução da Federal Associados ou da operadora.',
  },
  {
    icon: '📄',
    title: 'Contrato e biometria',
    content: 'Após finalizar o pagamento, será enviado um contrato digital para assinatura. O processo inclui validação por biometria facial e conferência de documentos. Fique atento ao e-mail e WhatsApp cadastrados.',
  },
  {
    icon: '💳',
    title: 'Formas de pagamento',
    content: 'O pagamento da assinatura pode ser feito via Pix, boleto bancário ou cartão de crédito. Após a confirmação do pagamento, o processo de ativação é iniciado. Boletos podem ser acessados em federalassociados.com.br/boletos.',
  },
  {
    icon: '🔄',
    title: 'Portabilidade',
    content: 'A Federal Associados não oferece portabilidade de número. Ao assinar, um novo número será atribuído. Planeje-se para comunicar o novo número aos seus contatos.',
  },
];

export default function ActivationInfo() {
  return (
    <section id="ativacao" className="bg-white">
      <div className="container">
        <div className="section-header">
          <span className="section-label">Ativação</span>
          <h2>Prazos, chip e ativação</h2>
          <div className="divider" />
          <p>Entenda como funciona o processo após a conclusão do cadastro.</p>
        </div>

        <div className="activation-grid">
          {items.map((item, i) => (
            <div key={i} className="activation-card">
              <div className="activation-icon">{item.icon}</div>
              <h4 className="activation-title">{item.title}</h4>
              <p className="activation-desc">{item.content}</p>
            </div>
          ))}
        </div>

        <div className="activation-warning">
          <div className="activation-warning-icon">⚠️</div>
          <div>
            <strong>Atenção importante:</strong> Não insira o chip no aparelho antes de receber a confirmação de ativação. Aguarde sempre a orientação da Federal Associados. Inserir o chip prematuramente pode causar falhas no processo de ativação.
          </div>
        </div>

        <div className="notice mt-24" style={{ maxWidth: 700, margin: '24px auto 0' }}>
          <strong>Sem portabilidade:</strong> A Federal Associados não realiza portabilidade de número. Ao assinar, você receberá um número novo da operadora escolhida.
        </div>

        <div className="text-center mt-32">
          <a href={SIGNUP_URL} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-lg">
            Iniciar meu cadastro
          </a>
        </div>
      </div>

      <style>{`
        .activation-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
          margin-bottom: 32px;
        }
        .activation-card {
          background: var(--gray-50);
          border: 1px solid var(--gray-100);
          border-radius: var(--radius-lg);
          padding: 28px 24px;
          transition: all var(--transition-md);
        }
        .activation-card:hover {
          border-color: var(--blue);
          background: var(--blue-pale);
          transform: translateY(-3px);
          box-shadow: var(--shadow);
        }
        .activation-icon {
          font-size: 2rem;
          margin-bottom: 14px;
        }
        .activation-title {
          font-size: .975rem;
          font-weight: 700;
          color: var(--navy);
          margin-bottom: 10px;
        }
        .activation-desc {
          font-size: .85rem;
          color: var(--gray-500);
          line-height: 1.65;
        }
        .activation-warning {
          display: flex;
          align-items: flex-start;
          gap: 16px;
          background: #fff7ed;
          border: 1.5px solid #fed7aa;
          border-left: 4px solid #f97316;
          border-radius: var(--radius-lg);
          padding: 20px 24px;
          max-width: 800px;
          margin: 0 auto;
          font-size: .9rem;
          color: #7c2d12;
          line-height: 1.6;
        }
        .activation-warning-icon { font-size: 1.4rem; flex-shrink: 0; margin-top: 1px; }
        .activation-warning strong { color: #c2410c; }
        @media (max-width: 900px) {
          .activation-grid { grid-template-columns: repeat(2, 1fr); }
        }
        @media (max-width: 600px) {
          .activation-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </section>
  );
}
