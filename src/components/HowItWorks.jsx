const SIGNUP_URL = 'https://federalassociados.com.br/pbi/cadastro/56905';

const steps = [
  { icon: '🔍', title: 'Escolha o plano', desc: 'Veja os planos disponíveis e escolha o que melhor se encaixa no seu perfil de uso e necessidade.' },
  { icon: '🔗', title: 'Acesse o cadastro oficial', desc: 'Clique no link oficial da Federal Associados para iniciar seu processo de associação.' },
  { icon: '💎', title: 'Selecione o Plano Pérola', desc: 'Na plataforma, selecione o Plano Pérola de R$49,90 para iniciar sua associação.' },
  { icon: '👆', title: 'Clique em "Quero me associar"', desc: 'Confirme sua intenção de associação e avance para a próxima etapa do processo.' },
  { icon: '📶', title: 'Escolha o plano de internet', desc: 'Selecione o plano de internet desejado — Vivo, TIM ou Claro — conforme disponibilidade.' },
  { icon: '📝', title: 'Preencha seus dados', desc: 'Informe seus dados pessoais corretamente. As informações são necessárias para validação e ativação.' },
  { icon: '💳', title: 'Finalize a assinatura', desc: 'Conclua o pagamento por Pix, boleto ou cartão para ativar sua assinatura.' },
  { icon: '📄', title: 'Contrato e biometria', desc: 'Aguarde o envio do contrato digital. Será solicitada biometria facial e validação de documentos.' },
  { icon: '📦', title: 'Ativação ou envio do chip', desc: 'Após validação, a linha é ativada ou o chip é enviado conforme o plano escolhido e a operadora.' },
  { icon: '🚀', title: 'Use e indique', desc: 'Aproveite seu plano e comece a indicar pessoas para receber comissões pelo programa de indicação.' },
];

export default function HowItWorks() {
  return (
    <section id="como-funciona" className="bg-navy">
      <div className="container">
        <div className="section-header">
          <span className="section-label">Como funciona</span>
          <h2 className="text-white">Da associação à ativação</h2>
          <div className="divider" />
          <p style={{ color: 'rgba(255,255,255,.65)' }}>
            Entenda todo o processo, do cadastro até o uso do plano.
          </p>
        </div>

        <div className="hiw-notice notice info" style={{ maxWidth: 700, margin: '0 auto 56px', background: 'rgba(26,86,219,.15)', borderColor: 'rgba(59,130,246,.3)', color: 'rgba(255,255,255,.8)' }}>
          <strong style={{ color: 'var(--blue-light)' }}>Importante:</strong> A Federal Associados não funciona como uma loja física tradicional onde a pessoa sai com o chip pronto na hora. O processo é digital, com assinatura, validação, contrato, biometria e ativação ou envio do chip.
        </div>

        <div className="hiw-grid">
          {steps.map((s, i) => (
            <div key={i} className="hiw-step">
              <div className="hiw-step-num">{i + 1}</div>
              <div className="hiw-step-icon">{s.icon}</div>
              <div>
                <h4 className="hiw-step-title">{s.title}</h4>
                <p className="hiw-step-desc">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-32">
          <a href={SIGNUP_URL} target="_blank" rel="noopener noreferrer" className="btn btn-gold btn-lg">
            Iniciar meu cadastro agora
          </a>
        </div>
      </div>

      <style>{`
        .hiw-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 16px;
          max-width: 900px;
          margin: 0 auto;
        }
        .hiw-step {
          display: flex;
          align-items: flex-start;
          gap: 16px;
          padding: 20px 20px;
          background: rgba(255,255,255,.04);
          border: 1px solid rgba(255,255,255,.07);
          border-radius: var(--radius-lg);
          transition: all var(--transition-md);
          position: relative;
        }
        .hiw-step:hover {
          background: rgba(255,255,255,.07);
          border-color: rgba(201,168,76,.25);
        }
        .hiw-step-num {
          position: absolute;
          top: -10px; left: 16px;
          background: var(--gold);
          color: var(--navy);
          font-size: .7rem;
          font-weight: 800;
          width: 22px; height: 22px;
          border-radius: 50%;
          display: flex; align-items: center; justify-content: center;
          flex-shrink: 0;
        }
        .hiw-step-icon {
          font-size: 1.5rem;
          width: 44px; height: 44px;
          display: flex; align-items: center; justify-content: center;
          background: rgba(255,255,255,.06);
          border-radius: 10px;
          flex-shrink: 0;
          margin-top: 2px;
        }
        .hiw-step-title {
          font-size: .95rem;
          font-weight: 700;
          color: var(--white);
          margin-bottom: 6px;
        }
        .hiw-step-desc {
          font-size: .825rem;
          color: rgba(255,255,255,.6);
          line-height: 1.55;
        }
        @media (max-width: 640px) {
          .hiw-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </section>
  );
}
