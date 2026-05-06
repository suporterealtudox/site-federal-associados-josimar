const SIGNUP_URL = 'https://federalassociados.com.br/pbi/cadastro/56905';
const PANEL_URL = 'https://federalassociados.com.br/home';
const BOLETOS_URL = 'https://federalassociados.com.br/boletos';
const WHATSAPP_URL = 'https://wa.me/SEUNUMEROAQUI';

const navLinks = [
  { label: 'Início', href: '#inicio' },
  { label: 'Diferenciais', href: '#diferenciais' },
  { label: 'Planos', href: '#planos' },
  { label: 'Como funciona', href: '#como-funciona' },
  { label: 'Como se cadastrar', href: '#cadastro' },
  { label: 'Benefícios', href: '#beneficios-associado' },
  { label: 'Programa de indicação', href: '#indicacao' },
  { label: 'Calculadora', href: '#calculadora' },
  { label: 'Como indicar', href: '#indicar' },
  { label: 'Ativação', href: '#ativacao' },
  { label: 'Perguntas frequentes', href: '#faq' },
  { label: 'Contato', href: '#contato' },
];

const officialLinks = [
  { label: 'Painel do associado', href: PANEL_URL },
  { label: 'Boletos', href: BOLETOS_URL },
  { label: 'Fazer cadastro', href: SIGNUP_URL },
  { label: 'WhatsApp', href: WHATSAPP_URL },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="footer-logo">
              <div className="footer-logo-icon">F</div>
              <span className="footer-logo-text">Federal Associados</span>
            </div>
            <p className="footer-tagline">
              Planos de internet móvel 4G/5G acessíveis, sem consulta ao SPC/Serasa e sem fidelidade. Seja associado e ainda ganhe com indicações.
            </p>
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="footer-wa-btn">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
                <path d="M12 0C5.373 0 0 5.373 0 12c0 2.127.558 4.122 1.532 5.852L0 24l6.335-1.611A11.945 11.945 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.818 9.818 0 01-5.006-1.371l-.36-.214-3.727.948.984-3.613-.235-.372A9.818 9.818 0 1112 21.818z"/>
              </svg>
              Fale no WhatsApp
            </a>
          </div>

          <div className="footer-col">
            <h4 className="footer-col-title">Navegação</h4>
            <ul className="footer-links">
              {navLinks.slice(0, 6).map((l, i) => (
                <li key={i}>
                  <a href={l.href} className="footer-link">{l.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h4 className="footer-col-title">Mais</h4>
            <ul className="footer-links">
              {navLinks.slice(6).map((l, i) => (
                <li key={i}>
                  <a href={l.href} className="footer-link">{l.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h4 className="footer-col-title">Links oficiais</h4>
            <ul className="footer-links">
              {officialLinks.map((l, i) => (
                <li key={i}>
                  <a href={l.href} target="_blank" rel="noopener noreferrer" className="footer-link footer-link--external">
                    {l.label}
                    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
                      <polyline points="15 3 21 3 21 9"/>
                      <line x1="10" y1="14" x2="21" y2="3"/>
                    </svg>
                  </a>
                </li>
              ))}
            </ul>
            <div className="footer-badge">
              <span>🔒</span>
              <span>Site seguro — sem armazenamento de dados</span>
            </div>
          </div>
        </div>

        <div className="footer-disclaimer">
          <p>
            <strong>Aviso legal:</strong> As informações apresentadas neste site são de caráter informativo e não constituem garantia de renda ou resultados financeiros. Os valores de comissão são estimativas baseadas no programa de indicação vigente e podem ser alterados a qualquer momento. A Federal Associados não realiza portabilidade de número. Os planos de internet são sujeitos à cobertura de rede das operadoras parceiras. Os prazos de ativação podem variar. Para informações atualizadas, consulte sempre o canal oficial.
          </p>
        </div>

        <div className="footer-bottom">
          <p className="footer-copy">
            © {new Date().getFullYear()} Federal Associados. Todos os direitos reservados.
          </p>
          <p className="footer-copy footer-copy--muted">
            Este site é um canal independente de divulgação. As marcas Vivo, TIM e Claro pertencem às suas respectivas empresas.
          </p>
        </div>
      </div>

      <style>{`
        .footer {
          background: var(--navy-dark);
          color: rgba(255,255,255,.75);
          padding: 72px 0 0;
          margin-top: 0;
        }
        .footer-grid {
          display: grid;
          grid-template-columns: 2fr 1fr 1fr 1.4fr;
          gap: 48px;
          padding-bottom: 56px;
          border-bottom: 1px solid rgba(255,255,255,.08);
        }
        .footer-logo {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 18px;
        }
        .footer-logo-icon {
          width: 40px; height: 40px;
          background: linear-gradient(135deg, var(--gold), #f59e0b);
          color: var(--navy-dark);
          border-radius: 10px;
          display: flex; align-items: center; justify-content: center;
          font-weight: 800;
          font-size: 1.1rem;
          flex-shrink: 0;
        }
        .footer-logo-text {
          font-weight: 700;
          font-size: 1.05rem;
          color: var(--white);
        }
        .footer-tagline {
          font-size: .85rem;
          line-height: 1.7;
          color: rgba(255,255,255,.55);
          margin-bottom: 20px;
        }
        .footer-wa-btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: #16a34a;
          color: var(--white);
          text-decoration: none;
          padding: 10px 18px;
          border-radius: var(--radius);
          font-size: .85rem;
          font-weight: 600;
          transition: background var(--transition);
        }
        .footer-wa-btn:hover { background: #15803d; }
        .footer-col-title {
          font-size: .75rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: .08em;
          color: rgba(255,255,255,.4);
          margin-bottom: 16px;
        }
        .footer-links {
          list-style: none;
          padding: 0; margin: 0;
          display: flex;
          flex-direction: column;
          gap: 8px;
        }
        .footer-link {
          font-size: .85rem;
          color: rgba(255,255,255,.6);
          text-decoration: none;
          transition: color var(--transition);
          display: inline-flex;
          align-items: center;
          gap: 5px;
        }
        .footer-link:hover { color: var(--white); }
        .footer-link--external svg { opacity: .5; }
        .footer-badge {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-top: 20px;
          padding: 10px 14px;
          background: rgba(255,255,255,.05);
          border: 1px solid rgba(255,255,255,.08);
          border-radius: var(--radius);
          font-size: .75rem;
          color: rgba(255,255,255,.45);
        }
        .footer-disclaimer {
          padding: 28px 0;
          border-bottom: 1px solid rgba(255,255,255,.06);
        }
        .footer-disclaimer p {
          font-size: .78rem;
          color: rgba(255,255,255,.35);
          line-height: 1.75;
          max-width: 900px;
        }
        .footer-disclaimer strong { color: rgba(255,255,255,.5); }
        .footer-bottom {
          padding: 24px 0 32px;
          display: flex;
          flex-direction: column;
          gap: 6px;
        }
        .footer-copy {
          font-size: .8rem;
          color: rgba(255,255,255,.35);
        }
        .footer-copy--muted { font-size: .75rem; }
        @media (max-width: 1024px) {
          .footer-grid {
            grid-template-columns: 1fr 1fr;
            gap: 36px;
          }
          .footer-brand { grid-column: 1 / -1; }
        }
        @media (max-width: 600px) {
          .footer-grid {
            grid-template-columns: 1fr 1fr;
            gap: 28px;
          }
          .footer { padding-top: 48px; }
        }
      `}</style>
    </footer>
  );
}
