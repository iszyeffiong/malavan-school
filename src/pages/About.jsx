import React from 'react';
import { MapPin, History, School, GraduationCap, Heart, Target, Eye } from 'lucide-react';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <div className="about-page section container">
      <div className="section-header text-center">
        <h1>About Malavan School Elioparanwo</h1>
        <p>Nurturing Potential, Building Futures.</p>
      </div>

      <div className="about-content">
        <motion.div
          className="card intro-card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="icon-wrapper primary">
            <MapPin size={32} />
          </div>
          <p className="intro-text">
            <strong>Malavan School Elioparanwo</strong> is a private institution offering Early Years, Primary, Junior and Senior Secondary education located at
            NDDC (Big tree junction) road, Elioparanwo - Iwofe/ Ada George Road, Port Harcourt 500102. We serve children
            within the city, offering a structured and nurturing environment dedicated to functional learning.
          </p>
        </motion.div>

        <div className="mission-vision-grid">
          <div className="card mv-card">
            <div className="mv-icon"><Target size={28} /></div>
            <h3>Our Mission</h3>
            <p>To provide a solid educational foundation that empowers children to excel academically and morally.</p>
          </div>
          <div className="card mv-card">
            <div className="mv-icon"><Eye size={28} /></div>
            <h3>Our Vision</h3>
            <p>To be the preferred breeding ground for future leaders and academic giants in Port Harcourt and beyond.</p>
          </div>
        </div>

        <div className="details-grid">
          <section className="detail-section">
            <div className="detail-header">
              <History className="detail-icon" />
              <h2>Our Background</h2>
            </div>
            <p>
              The school operates as a comprehensive educational citadel, providing services from crèche to secondary school levels.
              Our community fosters independence and living while maintaining rigorous academic standards.
            </p>
          </section>

          <section className="detail-section">
            <div className="detail-header">
              <School className="detail-icon" />
              <h2>Facilities & Environment</h2>
            </div>
            <p>
              Located along the NDDC road in Port Harcourt, the campus benefits from accessibility and a serene environment suitable for learning.
              Our classrooms and play areas are designed to support an engaging and safe atmosphere that balances academic rigor with creative exploration.
            </p>
          </section>

          <section className="detail-section">
            <div className="detail-header">
              <GraduationCap className="detail-icon" />
              <h2>Educational Approach</h2>
            </div>
            <p>
              Malavan School Elioparanwo places importance on early learning outcomes through experienced instructors and small class sizes.
              Instruction blends formal classroom teaching with interactive methods to build students’ curiosity and confidence, preparing them for progression to secondary education.
            </p>
          </section>

          <section className="detail-section">
            <div className="detail-header">
              <Heart className="detail-icon" />
              <h2>Community Role</h2>
            </div>
            <p>
              The school contributes to the educational landscape of Rivers State by offering excellence in functional learning.
              Its presence in Port Harcourt supports families seeking high-quality private education that prepares students for global challenges.
            </p>
          </section>
        </div>
      </div>

      <style>{`
        .intro-card {
          margin-bottom: var(--spacing-xxl);
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          padding: var(--spacing-xl);
          border-left: 4px solid var(--primary);
        }

        .icon-wrapper {
          width: 60px;
          height: 60px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: var(--spacing-md);
        }

        .icon-wrapper.primary {
          background-color: var(--surface-variant);
          color: var(--primary);
        }

        .intro-text {
          font-size: 1.1rem;
          max-width: 800px;
          line-height: 1.8;
        }

        .mission-vision-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: var(--spacing-lg);
          margin-bottom: var(--spacing-xxl);
        }

        .mv-card {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          padding: var(--spacing-lg);
          background: linear-gradient(135deg, var(--surface) 0%, var(--surface-variant) 100%);
        }

        .mv-icon {
          color: var(--accent);
          background: var(--surface);
          padding: 12px;
          border-radius: 50%;
          margin-bottom: var(--spacing-md);
          box-shadow: var(--shadow-sm);
        }
        
        .mv-card h3 {
          margin-bottom: var(--spacing-sm);
          color: var(--primary);
        }

        .details-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: var(--spacing-xxl);
        }

        .detail-section {
          background: var(--surface);
          padding: var(--spacing-lg);
          border-radius: var(--radius-lg);
          border: 1px solid var(--surface-dim);
        }

        .detail-header {
          display: flex;
          align-items: center;
          gap: var(--spacing-md);
          margin-bottom: var(--spacing-md);
          border-bottom: 2px solid var(--surface-variant);
          padding-bottom: var(--spacing-sm);
        }

        .detail-icon {
          color: var(--secondary);
        }

        .detail-header h2 {
          font-size: 1.5rem;
          margin: 0;
          color: var(--text-primary);
        }

        @media (min-width: 768px) {
          .mission-vision-grid {
            grid-template-columns: 1fr 1fr;
          }
          
          .details-grid {
            grid-template-columns: 1fr 1fr;
          }
        }
      `}</style>
    </div>
  );
};

export default About;
