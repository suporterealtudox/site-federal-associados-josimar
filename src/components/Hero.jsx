const SIGNUP_URL = 'https://federalassociados.com.br/pbi/cadastro/56905';

const steps = [
  'Escolha seu plano',
  'Faça sua assinatura',
  'Passe pela validação',
  'Ative ou receba seu chip',
  'Indique pessoas e ganhe comissões',
];

export default function Hero() {
  return (
    <section id="inicio" className="hero">
      <div className="hero__bg" />
      <div className="hero__grid-overlay" />

      <div className="container hero__inner">
        <div className="hero__content">
          <div className="badge badge-white hero__badge">
            <span className="hero__badge-dot" />
            Planos 4G/5G para todo o Brasil
          </div>

          <h1 className="hero__title">
            Internet móvel com economia, benefícios e{' '}
            <span className="hero__title-highlight">possibilidade de ganhos</span> por indicação.
          </h1>

          <p className="hero__sub">
            A Federal Associados conecta você a planos de internet móvel 4G/5G com valores
            acessíveis, sem consulta SPC/Serasa, sem fidelidade e com oportunidade de ganhar
            indicando novos associados.
          </p>

          <div className="hero__cta">
            <a href={SIGNUP_URL} target="_blank" rel="noopener noreferrer" className="btn btn-gold btn-lg">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><line x1="19" y1="8" x2="19" y2="14"/><line x1="22" y1="11" x2="16" y2="11"/></svg>
              Quero me associar
            </a>
            <a href="#calculadora" className="btn btn-outline btn-lg">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><rect x="4" y="2" width="16" height="20" rx="2"/><line x1="8" y1="10" x2="16" y2="10"/><line x1="8" y1="14" x2="16" y2="14"/><line x1="8" y1="18" x2="12" y2="18"/></svg>
              Simular meus ganhos
            </a>
          </div>

          <div className="hero__trust">
            <div className="hero__trust-item">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>
              Sem consulta SPC/Serasa
            </div>
            <div className="hero__trust-item">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>
              Sem fidelidade
            </div>
            <div className="hero__trust-item">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>
              Cadastro 100% online
            </div>
          </div>
        </div>

        <div className="hero__card">
          <div className="hero__card-header">
            <span className="hero__card-icon">🚀</span>
            <div>
              <p className="hero__card-label">Como funciona</p>
              <p className="hero__card-sub">Em 5 passos simples</p>
            </div>
          </div>
          <ol className="hero__steps">
            {steps.map((s, i) => (
              <li key={i} className="hero__step">
                <span className="hero__step-num">{i + 1}</span>
                <span className="hero__step-text">{s}</span>
              </li>
            ))}
          </ol>
          <a href={SIGNUP_URL} target="_blank" rel="noopener noreferrer" className="btn btn-gold btn-full mt-24">
            Começar agora
          </a>
        </div>
      </div>

      <div className="hero__scroll">
        <a href="#diferenciais">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="6 9 12 15 18 9"/></svg>
        </a>
      </div>

      <style>{`
        .hero {
          position: relative;
          min-height: 100vh;
          display: flex;
          align-items: center;
          padding-top: var(--header-h);
          overflow: hidden;
        }
        .hero__bg {
          position: absolute;
          inset: 0;
          background: linear-gradient(135deg, #040d1e 0%, #0a1628 40%, #0d2248 70%, #0a1f3e 100%);
          z-index: 0;
        }
        .hero__grid-overlay {
          position: absolute;
          inset: 0;
          z-index: 1;
          background-image:
            linear-gradient(rgba(26,86,219,.07) 1px, transparent 1px),
            linear-gradient(90deg, rgba(26,86,219,.07) 1px, transparent 1px);
          background-size: 48px 48px;
          mask-image: radial-gradient(ellipse 80% 70% at 50% 50%, black 0%, transparent 100%);
        }
        .hero__inner {
          position: relative;
          z-index: 2;
          display: grid;
          grid-template-columns: 1fr 420px;
          gap: 64px;
          align-items: center;
          padding-top: 60px;
          padding-bottom: 60px;
        }
        .hero__badge {
          margin-bottom: 28px;
          font-size: .8rem;
          padding: 7px 14px;
        }
        .hero__badge-dot {
          width: 8px; height: 8px;
          background: #4ade80;
          border-radius: 50%;
          box-shadow: 0 0 8px #4ade80;
          animation: pulse 2s infinite;
        }
        @keyframes pulse {
          0%,100% { opacity: 1; }
          50% { opacity: .4; }
        }
        .hero__title {
          color: var(--white);
          margin-bottom: 24px;
          letter-spacing: -.03em;
        }
        .hero__title-highlight {
          background: linear-gradient(90deg, var(--gold), var(--gold-light));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        .hero__sub {
          color: rgba(255,255,255,.72);
          font-size: 1.1rem;
          line-height: 1.7;
          max-width: 580px;
          margin-bottom: 36px;
        }
        .hero__cta {
          display: flex;
          flex-wrap: wrap;
          gap: 14px;
          margin-bottom: 32px;
        }
        .hero__trust {
          display: flex;
          flex-wrap: wrap;
          gap: 16px 24px;
        }
        .hero__trust-item {
          display: flex;
          align-items: center;
          gap: 7px;
          font-size: .85rem;
          font-weight: 500;
          color: rgba(255,255,255,.75);
        }
        .hero__trust-item svg { color: #4ade80; flex-shrink: 0; }
        .hero__card {
          background: rgba(255,255,255,.04);
          border: 1px solid rgba(255,255,255,.10);
          border-radius: var(--radius-xl);
          padding: 32px;
          backdrop-filter: blur(12px);
          box-shadow: 0 24px 64px rgba(0,0,0,.35);
        }
        .hero__card-header {
          display: flex;
          align-items: center;
          gap: 14px;
          margin-bottom: 28px;
          padding-bottom: 20px;
          border-bottom: 1px solid rgba(255,255,255,.08);
        }
        .hero__card-icon {
          font-size: 1.75rem;
          width: 48px; height: 48px;
          display: flex; align-items: center; justify-content: center;
          background: rgba(201,168,76,.15);
          border-radius: 12px;
          border: 1px solid rgba(201,168,76,.25);
          flex-shrink: 0;
        }
        .hero__card-label {
          font-size: .7rem;
          font-weight: 700;
          letter-spacing: .1em;
          text-transform: uppercase;
          color: var(--gold);
          margin-bottom: 2px;
        }
        .hero__card-sub {
          font-size: .95rem;
          font-weight: 600;
          color: var(--white);
        }
        .hero__steps { display: flex; flex-direction: column; gap: 14px; }
        .hero__step {
          display: flex;
          align-items: center;
          gap: 14px;
          padding: 12px 14px;
          background: rgba(255,255,255,.04);
          border-radius: var(--radius);
          border: 1px solid rgba(255,255,255,.06);
        }
        .hero__step-num {
          width: 28px; height: 28px;
          background: linear-gradient(135deg, var(--blue), #3b82f6);
          border-radius: 50%;
          display: flex; align-items: center; justify-content: center;
          font-size: .75rem; font-weight: 700;
          color: var(--white);
          flex-shrink: 0;
        }
        .hero__step-text {
          font-size: .875rem;
          font-weight: 500;
          color: rgba(255,255,255,.85);
          line-height: 1.4;
        }
        .hero__scroll {
          position: absolute;
          bottom: 36px;
          left: 50%;
          transform: translateX(-50%);
          z-index: 2;
        }
        .hero__scroll a {
          display: flex;
          width: 40px; height: 40px;
          align-items: center; justify-content: center;
          border: 1px solid rgba(255,255,255,.15);
          border-radius: 50%;
          color: rgba(255,255,255,.5);
          animation: bounce 2.5s infinite;
          transition: all var(--transition);
        }
        .hero__scroll a:hover { border-color: var(--gold); color: var(--gold); }
        @keyframes bounce {
          0%,100% { transform: translateY(0); }
          50% { transform: translateY(5px); }
        }
        @media (max-width: 1024px) {
          .hero__inner { grid-template-columns: 1fr; gap: 48px; }
          .hero__card { max-width: 480px; }
        }
        @media (max-width: 640px) {
          .hero__inner { padding-top: 40px; padding-bottom: 80px; }
          .hero__cta { flex-direction: column; }
          .hero__cta .btn { width: 100%; justify-content: center; }
          .hero__scroll { display: none; }
        }
      `}</style>
    </section>
  );
}
