const WHATSAPP_URL = 'https://wa.me/SEUNUMEROAQUI';
const PANEL_URL = 'https://federalassociados.com.br/home';
const BOLETOS_URL = 'https://federalassociados.com.br/boletos';
const SIGNUP_URL = 'https://federalassociados.com.br/pbi/cadastro/56905';

const links = [
  { icon: '📊', label: 'Painel do associado', desc: 'Acesse seu painel para acompanhar indicações e comissões', url: PANEL_URL, btn: 'Acessar painel' },
  { icon: '💳', label: 'Boletos', desc: 'Visualize e pague seus boletos online', url: BOLETOS_URL, btn: 'Ver boletos' },
  { icon: '🔗', label: 'Cadastro', desc: 'Acesse o link oficial para iniciar sua associação', url: SIGNUP_URL, btn: 'Fazer cadastro' },
];

export default function Contact() {
  return (
    <section id="contato" className="bg-white">
      <div className="container">
        <div className="section-header">
          <span className="section-label">Contato</span>
          <h2>Fale conosco</h2>
          <div className="divider" />
          <p>Entre em contato pelo WhatsApp ou acesse os links úteis abaixo.</p>
        </div>

        <div className="contact-layout">
          <div className="contact-main">
            <div className="contact-whatsapp-card">
              <div className="contact-wa-icon">
                <svg width="36" height="36" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
                  <path d="M12 0C5.373 0 0 5.373 0 12c0 2.127.558 4.122 1.532 5.852L0 24l6.335-1.611A11.945 11.945 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.818 9.818 0 01-5.006-1.371l-.36-.214-3.727.948.984-3.613-.235-.372A9.818 9.818 0 1112 21.818z"/>
                </svg>
              </div>
              <div className="contact-wa-text">
                <h3>Atendimento via WhatsApp</h3>
                <p>Tire suas dúvidas, receba suporte ou inicie seu cadastro pelo WhatsApp. Nosso time está disponível para ajudar.</p>
              </div>
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-lg">
                Falar no WhatsApp
              </a>
            </div>

            <div className="notice info mt-24">
              <strong>Atenção:</strong> Não compartilhe senhas, dados de cartão ou informações sensíveis por mensagem. O atendimento oficial é sempre pelo canal acima.
            </div>
          </div>

          <div className="contact-links">
            <h3 className="contact-links-title">Links úteis</h3>
            {links.map((l, i) => (
              <a key={i} href={l.url} target="_blank" rel="noopener noreferrer" className="contact-link-card">
                <span className="contact-link-icon">{l.icon}</span>
                <div className="contact-link-info">
                  <strong>{l.label}</strong>
                  <span>{l.desc}</span>
                </div>
                <svg className="contact-link-arrow" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <polyline points="9 18 15 12 9 6"/>
                </svg>
              </a>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        .contact-layout {
          display: grid;
          grid-template-columns: 1fr 360px;
          gap: 40px;
          align-items: start;
        }
        .contact-whatsapp-card {
          background: linear-gradient(135deg, #f0fdf4, #dcfce7);
          border: 1.5px solid #86efac;
          border-radius: var(--radius-xl);
          padding: 40px 36px;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 20px;
        }
        .contact-wa-icon {
          width: 68px; height: 68px;
          background: #16a34a;
          color: white;
          border-radius: 18px;
          display: flex; align-items: center; justify-content: center;
          box-shadow: 0 8px 24px rgba(22,163,74,.3);
        }
        .contact-wa-text h3 {
          font-size: 1.25rem;
          color: #14532d;
          margin-bottom: 8px;
        }
        .contact-wa-text p {
          font-size: .9rem;
          color: #166534;
          line-height: 1.65;
        }
        .contact-wa-text { flex: 1; }
        .contact-whatsapp-card .btn-primary {
          background: #16a34a;
          box-shadow: 0 4px 16px rgba(22,163,74,.3);
        }
        .contact-whatsapp-card .btn-primary:hover {
          background: #15803d;
        }
        .contact-links-title {
          font-size: 1rem;
          font-weight: 700;
          color: var(--navy);
          margin-bottom: 16px;
        }
        .contact-link-card {
          display: flex;
          align-items: center;
          gap: 14px;
          padding: 18px 20px;
          background: var(--gray-50);
          border: 1px solid var(--gray-200);
          border-radius: var(--radius-lg);
          text-decoration: none;
          transition: all var(--transition);
          margin-bottom: 10px;
        }
        .contact-link-card:hover {
          border-color: var(--blue);
          background: var(--blue-pale);
          transform: translateX(4px);
        }
        .contact-link-icon { font-size: 1.5rem; flex-shrink: 0; }
        .contact-link-info {
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 2px;
        }
        .contact-link-info strong {
          font-size: .9rem;
          font-weight: 700;
          color: var(--navy);
        }
        .contact-link-info span {
          font-size: .78rem;
          color: var(--gray-500);
        }
        .contact-link-arrow { color: var(--gray-400); flex-shrink: 0; }
        .contact-link-card:hover .contact-link-arrow { color: var(--blue); }
        @media (max-width: 1024px) {
          .contact-layout { grid-template-columns: 1fr; }
        }
      `}</style>
    </section>
  );
}
