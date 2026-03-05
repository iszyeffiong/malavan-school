import React from 'react';
import { Check, Calendar, Download, Phone } from 'lucide-react';
import admissionImage from '../assets/addmission.jpg';

const Admissions = () => {
  return (
    <div className="admissions-page section container">
      <div className="section-header text-center">
        <h1>Admission Process</h1>
        <p>Join the Malavan family in a few simple steps.</p>
      </div>

      <div className="admissions-grid">
        <div className="content-col">
          <div className="card step-card">
            <span className="step-number">1</span>
            <h3>Purchase Form</h3>
            <p>Visit the school administrative office to purchase the admission form or call 09019311377.</p>
          </div>

          <div className="card step-card">
            <span className="step-number">2</span>
            <h3>Submit Requirements</h3>
            <ul className="requirements-list">
              <li><Check size={16} /> 2 recent passport photographs</li>
              <li><Check size={16} /> Photocopy of birth certificate</li>
              <li><Check size={16} /> Last school report card (if applicable)</li>
              <li><Check size={16} /> Medical report/Immunization card</li>
            </ul>
          </div>

          <div className="card step-card">
            <span className="step-number">3</span>
            <h3>Entrance Assessment</h3>
            <p>Child undergoes a friendly assessment to determine appropriate class placement.</p>
          </div>
        </div>

        <div className="sidebar-col">
          <img src={admissionImage} alt="Admission at Malavan" className="admission-hero-img" />
          <div className="card info-card bg-primary text-white">
            <h3>Age Categories</h3>
            <ul className="age-list">
              <li>
                <span>Creche</span>
                <strong>3 months - 1.5 years</strong>
              </li>
              <li>
                <span>Nursery</span>
                <strong>1.5 - 5 years</strong>
              </li>
              <li>
                <span>Primary</span>
                <strong>5 - 10 years</strong>
              </li>
              <li>
                <span>Secondary</span>
                <strong>10 - 16+ years</strong>
              </li>
            </ul>
          </div>

          <div className="card contact-card">
            <h3>Have Questions?</h3>
            <p>Our admissions team is ready to guide you.</p>
            <a href="tel:+2347065636412" className="btn btn-secondary full-width">
              <Phone size={18} /> Call Admission Office
            </a>
          </div>
        </div>
      </div>

      <style>{`
        .admissions-grid {
          display: grid;
          gap: var(--spacing-xl);
          margin-top: var(--spacing-xl);
        }

        .admission-hero-img {
          width: 100%;
          border-radius: var(--radius-lg);
          margin-bottom: var(--spacing-lg);
          box-shadow: var(--shadow-md);
        }

        .step-card {
          position: relative;
          margin-bottom: var(--spacing-lg);
          padding-left: 80px;
        }

        .step-number {
          position: absolute;
          left: 20px;
          top: 20px;
          width: 40px;
          height: 40px;
          background: var(--accent);
          color: var(--on-accent);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 800;
          font-size: 1.2rem;
        }

        .requirements-list {
          list-style: none;
          margin-top: var(--spacing-md);
        }

        .requirements-list li {
          display: flex;
          align-items: center;
          gap: var(--spacing-sm);
          margin-bottom: 8px;
        }

        .age-list {
          list-style: none;
          margin-top: var(--spacing-md);
        }

        .age-list li {
          display: flex;
          justify-content: space-between;
          padding: 12px 0;
          border-bottom: 1px solid rgba(255,255,255,0.2);
        }

        .age-list li:last-child {
          border-bottom: none;
        }

        .bg-primary {
          background-color: var(--primary);
          color: white;
        }

        .contact-card {
          text-align: center;
        }
        
        .full-width {
          width: 100%;
          margin-top: var(--spacing-md);
        }

        @media (min-width: 768px) {
          .admissions-grid {
            grid-template-columns: 2fr 1fr;
          }
        }
      `}</style>
    </div>
  );
};

export default Admissions;
