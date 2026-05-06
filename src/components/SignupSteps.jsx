const SIGNUP_URL = 'https://federalassociados.com.br/pbi/cadastro/56905';

const steps = [
  { num: 1, icon: '🔗', title: 'Acesse o link oficial', desc: 'Use o link oficial da Federal Associados para garantir que seu cadastro seja registrado corretamente.' },
  { num: 2, icon: '💎', title: 'Selecione o Plano Pérola — R$49,90', desc: 'Este é o plano de associação. Selecione-o para iniciar o processo de cadastro.' },
  { num: 3, icon: '👆', title: 'Clique em "Quero me associar"', desc: 'Confirme sua escolha e avance para a seleção do plano de internet.' },
  { num: 4, icon: '📶', title: 'Escolha seu plano de internet', desc: 'Selecione o plano de internet desejado entre Vivo, TIM e Claro, conforme cobertura e necessidade.' },
  { num: 5, icon: '📝', title: 'Preencha seus dados corretamente', desc: 'Informe nome, CPF, e-mail, telefone e endereço corretos. Erros nos dados podem atrasar a ativação.' },
  { num: 6, icon: '💳', title: 'Finalize a assinatura', desc: 'Realize o pagamento via Pix, boleto bancário ou cartão de crédito para concluir a assinatura.' },
  { num: 7, icon: '📄', title: 'Aguarde contrato digital e biometria', desc: 'Será enviado um contrato para assinatura digital. A validação inclui biometria facial e documentos.' },
  { num: 8, icon: '📦', title: 'Aguarde ativação ou envio do chip', desc: 'Após validação, a linha será ativada ou o chip enviado ao seu endereço, conforme o plano e operadora.' },
  { num: 9, icon: '✅', title: 'Use o plano corretamente', desc: 'Aguarde a confirmação antes de usar o chip. Não insira o chip antes da orientação para evitar erros.' },
];

export default function SignupSteps() {
  return (
    <section id="cadastro" className="bg-gray">
      <div className="container">
        <div className="section-header">
          <span className="section-label">Passo a passo</span>
          <h2>Como se associar</h2>
          <div className="divider" />
          <p>Siga os passos abaixo para concluir sua associação de forma correta e garantir a ativação do seu plano.</p>
        </div>

        <div className="signup-layout">
          <div className="signup-steps">
            {steps.map((s) => (
              <div key={s.num} className="signup-step">
                <div className="signup-step-left">
                  <div className="signup-step-circle">{s.num}</div>
                  {s.num < steps.length && <div className="signup-step-line" />}
                </div>
                <div className="signup-step-content">
                  <div className="signup-step-header">
                    <span className="signup-step-icon">{s.icon}</span>
                    <h4 className="signup-step-title">{s.title}</h4>
                  </div>
                  <p className="signup-step-desc">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="signup-cta-card">
            <div className="signup-cta-top">
              <span style={{ fontSize: '2.5rem' }}>🚀</span>
              <h3>Pronto para começar?</h3>
              <p>Acesse o link oficial e inicie seu processo de associação agora mesmo.</p>
            </div>

            <a href={SIGNUP_URL} target="_blank" rel="noopener noreferrer" className="btn btn-gold btn-full btn-lg">
              Acessar cadastro oficial
            </a>

            <div className="signup-cta-info">
              <div className="signup-cta-info-item">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>
                Processo 100% digital
              </div>
              <div className="signup-cta-info-item">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>
                Sem consulta SPC/Serasa
              </div>
              <div className="signup-cta-info-item">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>
                Sem fidelidade
              </div>
            </div>

            <div className="notice mt-24" style={{ fontSize: '.82rem' }}>
              <strong>Atenção:</strong> Não coloque o chip no aparelho antes da confirmação da ativação. Aguarde orientação para evitar erro no processo.
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .signup-layout {
          display: grid;
          grid-template-columns: 1fr 340px;
          gap: 48px;
          align-items: start;
        }
        .signup-steps { display: flex; flex-direction: column; }
        .signup-step {
          display: flex;
          gap: 0;
        }
        .signup-step-left {
          display: flex;
          flex-direction: column;
          align-items: center;
          flex-shrink: 0;
          margin-right: 20px;
        }
        .signup-step-circle {
          width: 36px; height: 36px;
          background: var(--blue);
          color: var(--white);
          border-radius: 50%;
          display: flex; align-items: center; justify-content: center;
          font-size: .8rem; font-weight: 700;
          flex-shrink: 0;
          box-shadow: 0 0 0 4px rgba(26,86,219,.15);
        }
        .signup-step-line {
          width: 2px;
          flex: 1;
          min-height: 24px;
          background: linear-gradient(to bottom, var(--blue), rgba(26,86,219,.15));
          margin: 4px 0;
        }
        .signup-step-content {
          padding-bottom: 28px;
          flex: 1;
        }
        .signup-step-header {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 6px;
        }
        .signup-step-icon { font-size: 1.1rem; }
        .signup-step-title {
          font-size: .975rem;
          font-weight: 700;
          color: var(--navy);
        }
        .signup-step-desc {
          font-size: .875rem;
          color: var(--gray-500);
          line-height: 1.6;
        }
        .signup-cta-card {
          background: var(--white);
          border: 2px solid var(--blue);
          border-radius: var(--radius-xl);
          padding: 32px 24px;
          box-shadow: var(--shadow-blue);
          position: sticky;
          top: calc(var(--header-h) + 24px);
        }
        .signup-cta-top {
          text-align: center;
          margin-bottom: 24px;
        }
        .signup-cta-top h3 { font-size: 1.25rem; margin: 12px 0 8px; }
        .signup-cta-top p { font-size: .875rem; color: var(--gray-500); }
        .signup-cta-info {
          display: flex;
          flex-direction: column;
          gap: 10px;
          margin-top: 20px;
        }
        .signup-cta-info-item {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: .85rem;
          font-weight: 500;
          color: var(--gray-600);
        }
        .signup-cta-info-item svg { color: var(--green); flex-shrink: 0; }
        @media (max-width: 1024px) {
          .signup-layout { grid-template-columns: 1fr; }
          .signup-cta-card { position: static; }
        }
      `}</style>
    </section>
  );
}
