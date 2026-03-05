import React from 'react';
import { Phone, MessageCircle, FileText } from 'lucide-react';
import { Link } from 'react-router-dom';

const MobileBottomBar = () => {
    return (
        <>
            <div className="mobile-bottom-bar">
                <a href="tel:+2348035079084" className="bar-item">
                    <div className="icon-wrapper secondary">
                        <Phone size={20} />
                    </div>
                    <span className="label">Call</span>
                </a>

                <a href="https://wa.me/2349019311377" target="_blank" rel="noopener noreferrer" className="bar-item">
                    <div className="icon-wrapper secondary">
                        <MessageCircle size={20} />
                    </div>
                    <span className="label">WhatsApp</span>
                </a>

                <Link to="/admissions" className="bar-item">
                    <div className="icon-wrapper primary">
                        <FileText size={20} />
                    </div>
                    <span className="label">Enroll</span>
                </Link>
            </div>

            <style>{`
        .mobile-bottom-bar {
          position: fixed;
          bottom: 0;
          left: 0;
          width: 100%;
          height: 65px;
          background: var(--surface);
          border-top: 1px solid var(--surface-dim);
          display: flex;
          justify-content: space-around;
          align-items: center;
          z-index: 1000;
          box-shadow: 0 -4px 10px rgba(0,0,0,0.05);
          padding-bottom: env(safe-area-inset-bottom);
        }

        .bar-item {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 4px;
          text-decoration: none;
          color: var(--text-secondary);
          flex: 1;
        }

        .icon-wrapper {
          width: 36px;
          height: 36px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: transform 0.2s;
        }

        .icon-wrapper.primary {
          background-color: var(--primary);
          color: white;
        }

        .icon-wrapper.secondary {
          background-color: var(--surface-variant);
          color: var(--primary);
        }

        .label {
          font-size: 0.75rem;
          font-weight: 600;
        }

        .bar-item:active .icon-wrapper {
          transform: scale(0.9);
        }

        @media (min-width: 768px) {
          .mobile-bottom-bar {
            display: none;
          }
        }
      `}</style>
        </>
    );
};

export default MobileBottomBar;
