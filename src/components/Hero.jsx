import React from 'react';
import { motion } from 'framer-motion';

const Hero = ({
    title,
    subtitle,
    image,
    primaryAction,
    secondaryAction,
    overlay = true
}) => {
    return (
        <div className="hero">
            <div className="hero-background" style={{ backgroundImage: `url(${image})` }}>
                {overlay && <div className="hero-overlay"></div>}
            </div>

            <div className="container hero-content">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="hero-text-wrapper"
                >
                    {subtitle && (
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2, duration: 0.8 }}
                            className="hero-subtitle"
                        >
                            {subtitle}
                        </motion.p>
                    )}

                    <h1 className="hero-title">{title}</h1>

                    <div className="hero-actions">
                        {primaryAction}
                        {secondaryAction}
                    </div>
                </motion.div>
            </div>

            <style>{`
        .hero {
          position: relative;
          height: 85vh;
          min-height: 500px;
          display: flex;
          align-items: center;
          color: white;
          overflow: hidden;
          margin-top: -70px; /* offset navbar height to go behind it if transparent, or just for spacing */
          padding-top: 70px;
        }

        .hero-background {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background-size: cover;
          background-position: center;
          z-index: 0;
        }

        .hero-overlay {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: linear-gradient(135deg, rgba(31, 92, 139, 0.9), rgba(232, 76, 154, 0.4));
        }

        .hero-content {
          position: relative;
          z-index: 1;
          width: 100%;
        }

        .hero-text-wrapper {
          max-width: 800px;
        }

        .hero-title {
          font-family: var(--font-heading);
          font-size: clamp(2.5rem, 5vw, 4.5rem);
          line-height: 1.1;
          margin-bottom: var(--spacing-lg);
          font-weight: 800;
          color: white;
          text-shadow: 0 2px 4px rgba(0,0,0,0.1);
        }

        .hero-subtitle {
          font-family: var(--font-body);
          font-size: clamp(1rem, 2vw, 1.5rem);
          margin-bottom: var(--spacing-sm);
          font-weight: 500;
          text-transform: uppercase;
          letter-spacing: 2px;
          color: var(--accent);
        }

        .hero-actions {
          display: flex;
          gap: var(--spacing-md);
          flex-wrap: wrap;
        }

        @media (max-width: 768px) {
          .hero {
            height: 70vh;
          }
          .hero-actions {
            flex-direction: column;
            width: 100%;
          }
          .hero-actions .btn {
            width: 100%;
          }
        }
      `}</style>
        </div>
    );
};

export default Hero;
