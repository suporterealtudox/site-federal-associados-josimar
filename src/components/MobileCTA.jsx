const SIGNUP_URL = 'https://federalassociados.com.br/pbi/cadastro/56905';
const WHATSAPP_URL = 'https://wa.me/SEUNUMEROAQUI';

export default function MobileCTA() {
  return (
    <div className="mobile-cta">
      <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="mobile-cta-btn mobile-cta-btn--wa">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.940 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
          <path d="M12 0C5.373 0 0 5.373 0 12c0 2.127.558 4.122 1.532 5.852L0 24l6.335-1.611A11.945 11.945 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.818 9.818 0 01-5.006-1.371l-.36-.214-3.727.948.984-3.613-.235-.372A9.818 9.818 0 1112 21.818z"/>
        </svg>
        WhatsApp
      </a>
      <a href={SIGNUP_URL} target="_blank" rel="noopener noreferrer" className="mobile-cta-btn mobile-cta-btn--signup">
        Fazer cadastro
      </a>

      <style>{`
        .mobile-cta {
          display: none;
          position: fixed;
          bottom: 0; left: 0; right: 0;
          z-index: 900;
          background: var(--white);
          border-top: 1px solid var(--gray-200);
          padding: 12px 16px;
          gap: 10px;
          box-shadow: 0 -4px 24px rgba(0,0,0,.08);
        }
        .mobile-cta-btn {
          flex: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 7px;
          padding: 13px 0;
          border-radius: var(--radius);
          font-size: .9rem;
          font-weight: 700;
          text-decoration: none;
          transition: opacity var(--transition);
        }
        .mobile-cta-btn:active { opacity: .85; }
        .mobile-cta-btn--wa {
          background: #16a34a;
          color: var(--white);
        }
        .mobile-cta-btn--signup {
          background: var(--blue);
          color: var(--white);
        }
        @media (max-width: 768px) {
          .mobile-cta { display: flex; }
        }
      `}</style>
    </div>
  );
}
