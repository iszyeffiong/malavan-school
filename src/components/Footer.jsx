import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Facebook } from 'lucide-react';

const Footer = () => {
  return (
    <>
      <footer className="footer">
        <div className="container footer-grid">
          <div className="footer-col brand-col">
            <h3 className="footer-brand">Malavan School Elioparanwo</h3>
            <p className="footer-tagline">The breeding ground for academic excellence.</p>
            <div className="social-links">
              <a href="https://www.facebook.com/profile.php?id=100075887127083" className="social-link" aria-label="Facebook">
                <Facebook size={20} />
              </a>
            </div>
          </div>

          <div className="footer-col">
            <h4>Quick Links</h4>
            <ul className="footer-links">
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/programs">Our Programs</Link></li>
              <li><Link to="/admissions">Admissions</Link></li>
              <li><Link to="/contact">Contact Us</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Contact Info</h4>
            <ul className="contact-list">
              <li>
                <MapPin size={18} className="icon" />
                <span>NDDC (Big tree junction) road, Elioparanwo - Iwofe/ Ada George Road, Port Harcourt 500102</span>
              </li>
              <li>
                <Phone size={18} className="icon" />
                <span>09019311377</span>
              </li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <div className="container">
            <p>&copy; {new Date().getFullYear()} Malavan School Elioparanwo. All rights reserved.</p>
          </div>
        </div>
      </footer>

      <style>{`
        .footer {
          background-color: var(--primary-dark);
          color: var(--on-primary);
          padding-top: var(--spacing-xxl);
          margin-top: auto;
        }

        .footer-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: var(--spacing-xl);
          padding-bottom: var(--spacing-xxl);
        }

        .footer-brand {
          color: var(--on-primary);
          margin-bottom: var(--spacing-xs);
        }

        .footer-tagline {
          opacity: 0.8;
          margin-bottom: var(--spacing-md);
          font-size: 0.9rem;
        }

        .social-links {
          display: flex;
          gap: var(--spacing-md);
        }

        .social-link {
          width: 36px;
          height: 36px;
          border-radius: 50%;
          background: rgba(255,255,255,0.1);
          display: flex;
          align-items: center;
          justify-content: center;
          transition: background 0.2s;
        }

        .social-link:hover {
          background: var(--accent);
          color: var(--on-accent);
        }

        .footer h4 {
          color: var(--accent);
          font-size: 1.1rem;
          margin-bottom: var(--spacing-md);
        }

        .footer-links {
          list-style: none;
          padding: 0;
        }

        .footer-links li {
          margin-bottom: var(--spacing-sm);
        }

        .footer-links a {
          opacity: 0.8;
          font-size: 0.95rem;
        }

        .footer-links a:hover {
          opacity: 1;
          color: var(--accent);
        }

        .contact-list {
          list-style: none;
          padding: 0;
        }

        .contact-list li {
          display: flex;
          gap: var(--spacing-sm);
          margin-bottom: var(--spacing-md);
          font-size: 0.95rem;
          opacity: 0.8;
        }

        .contact-list .icon {
          flex-shrink: 0;
          color: var(--accent);
        }

        .footer-bottom {
          background: rgba(0,0,0,0.2);
          padding: var(--spacing-md) 0;
          text-align: center;
          font-size: 0.85rem;
          opacity: 0.7;
        }

        /* Mobile specific bottom padding to account for sticky bar */
        @media (max-width: 768px) {
          .footer {
            padding-bottom: 70px; 
          }
        }

        @media (min-width: 768px) {
          .footer-grid {
            grid-template-columns: repeat(3, 1fr);
          }
        }
      `}</style>
    </>
  );
};

export default Footer;
