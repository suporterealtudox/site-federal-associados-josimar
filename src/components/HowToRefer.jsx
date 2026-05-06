import { useState } from 'react';

const WHATSAPP_MSG = `Oi! Quero te apresentar a Federal Associados. É uma opção de internet móvel 4G/5G com planos acessíveis, sem consulta SPC/Serasa e sem fidelidade. Além de usar o plano, você também pode indicar outras pessoas e receber comissão. Você pode ver os planos, entender como funciona e fazer uma simulação pelo site. Quer que eu te envie o link?`;

const steps = [
  { icon: '🧠', title: 'Entenda bem a oportunidade', desc: 'Antes de indicar, conheça os planos, benefícios, processo de cadastro e o programa de indicação. Quanto mais você souber, melhor vai explicar.' },
  { icon: '🔗', title: 'Use seu link de indicação', desc: 'Acesse o painel do associado e copie seu link personalizado. É por meio dele que suas indicações são registradas.' },
  { icon: '💬', title: 'Explique de forma simples', desc: 'Fale sobre os planos, os valores, os benefícios e a oportunidade de ganho. Seja direto e honesto.' },
  { icon: '🌐', title: 'Envie o site oficial', desc: 'Compartilhe o site da Federal Associados para que a pessoa possa ver as informações completas, os planos e usar a calculadora.' },
  { icon: '🤝', title: 'Ajude no cadastro', desc: 'Se necessário, acompanhe a pessoa no processo de cadastro para garantir que ela conclua corretamente.' },
  { icon: '📊', title: 'Acompanhe suas indicações', desc: 'Pelo painel do associado você pode acompanhar quem se cadastrou pelo seu link e o status de cada indicação.' },
];

export default function HowToRefer() {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(WHATSAPP_MSG).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    });
  };

  return (
    <section id="indicar" className="bg-white">
      <div className="container">
        <div className="section-header">
          <span className="section-label">Como indicar</span>
          <h2>Como indicar novos associados</h2>
          <div className="divider" />
          <p>Siga estes passos para indicar pessoas com clareza, responsabilidade e melhores resultados.</p>
        </div>

        <div className="refer-layout">
          <div className="refer-steps">
            {steps.map((s, i) => (
              <div key={i} className="refer-step">
                <div className="refer-step-icon">{s.icon}</div>
                <div>
                  <h4 className="refer-step-title">{s.title}</h4>
                  <p className="refer-step-desc">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="refer-msg-card">
            <div className="refer-msg-header">
              <span style={{ fontSize: '1.5rem' }}>💬</span>
              <div>
                <h4 style={{ color: 'var(--navy)', fontWeight: 700, marginBottom: 3 }}>Mensagem pronta para WhatsApp</h4>
                <p style={{ fontSize: '.8rem', color: 'var(--gray-500)' }}>Copie e envie para seus contatos</p>
              </div>
            </div>
            <div className="refer-msg-body">
              <p>{WHATSAPP_MSG}</p>
            </div>
            <button
              className={`btn btn-full mt-20 ${copied ? 'btn-copied' : 'btn-primary'}`}
              onClick={handleCopy}
            >
              {copied ? (
                <>
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>
                  Mensagem copiada!
                </>
              ) : (
                <>
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
                  Copiar mensagem
                </>
              )}
            </button>
            <p style={{ fontSize: '.78rem', color: 'var(--gray-400)', textAlign: 'center', marginTop: 12 }}>
              Clique para copiar e cole no WhatsApp
            </p>
          </div>
        </div>
      </div>

      <style>{`
        .refer-layout {
          display: grid;
          grid-template-columns: 1fr 380px;
          gap: 48px;
          align-items: start;
        }
        .refer-steps { display: flex; flex-direction: column; gap: 20px; }
        .refer-step {
          display: flex;
          gap: 18px;
          padding: 20px 22px;
          background: var(--gray-50);
          border: 1px solid var(--gray-100);
          border-radius: var(--radius-lg);
          transition: all var(--transition-md);
        }
        .refer-step:hover {
          border-color: var(--blue);
          background: var(--blue-pale);
          transform: translateX(4px);
        }
        .refer-step-icon {
          font-size: 1.5rem;
          width: 44px; height: 44px;
          display: flex; align-items: center; justify-content: center;
          background: var(--white);
          border-radius: 10px;
          border: 1px solid var(--gray-200);
          flex-shrink: 0;
        }
        .refer-step-title {
          font-size: .95rem;
          font-weight: 700;
          color: var(--navy);
          margin-bottom: 6px;
        }
        .refer-step-desc {
          font-size: .85rem;
          color: var(--gray-500);
          line-height: 1.6;
        }
        .refer-msg-card {
          background: var(--white);
          border: 2px solid var(--gray-200);
          border-radius: var(--radius-xl);
          padding: 28px 24px;
          box-shadow: var(--shadow);
          position: sticky;
          top: calc(var(--header-h) + 24px);
        }
        .refer-msg-header {
          display: flex;
          align-items: center;
          gap: 14px;
          margin-bottom: 20px;
          padding-bottom: 16px;
          border-bottom: 1px solid var(--gray-100);
        }
        .refer-msg-body {
          background: var(--gray-50);
          border: 1px solid var(--gray-200);
          border-radius: var(--radius);
          padding: 16px;
          min-height: 140px;
        }
        .refer-msg-body p {
          font-size: .875rem;
          color: var(--gray-700);
          line-height: 1.7;
        }
        .btn-copied {
          background: var(--green) !important;
          color: var(--white) !important;
          box-shadow: 0 4px 16px rgba(5,150,105,.3) !important;
        }
        @media (max-width: 1024px) {
          .refer-layout { grid-template-columns: 1fr; }
          .refer-msg-card { position: static; }
        }
      `}</style>
    </section>
  );
}
