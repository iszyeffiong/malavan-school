import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, MessageCircle, UserPlus } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import logo from '../assets/logo.jpg';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const links = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Programs', path: '/programs' },
    { name: 'Admissions', path: '/admissions' },
    { name: 'Facilities', path: '/facilities' },
    { name: 'Team', path: '/team' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Blog', path: '/blog' }, // Added Blog link
  ];

  const toggleMenu = () => setIsOpen(!isOpen);

  // Close menu when route changes
  React.useEffect(() => {
    setIsOpen(false);
  }, [location]);

  return (
    <>
      <nav className="navbar glass">
        <div className="container navbar-content">
          <Link to="/" className="brand">
            <img src={logo} alt="Malavan School Elioparanwo" className="brand-logo" />
            <div className="brand-text">
              <span className="brand-name">Malavan</span>
              <span className="brand-tagline">School Elioparanwo</span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="desktop-nav">
            {links.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`nav-link ${location.pathname === link.path ? 'active' : ''}`}
              >
                {link.name}
              </Link>
            ))}
            <Link to="/contact" className="btn btn-primary btn-sm">
              Contact Us
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button className="mobile-toggle" onClick={toggleMenu} aria-label="Toggle Menu">
            {isOpen ? <X size={24} color="var(--primary)" /> : <Menu size={24} color="var(--primary)" />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="mobile-menu glass"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            <div className="container mobile-links">
              {links.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`mobile-link ${location.pathname === link.path ? 'active' : ''}`}
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        .navbar {
          position: sticky;
          top: 0;
          z-index: 1000;
          height: 70px;
          display: flex;
          align-items: center;
          transition: all 0.3s ease;
        }

        .navbar-content {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .brand {
          display: flex;
          align-items: center;
          gap: var(--spacing-sm);
        }

        .brand-logo {
          width: 45px;
          height: 45px;
          border-radius: 50%;
          object-fit: cover;
          border: 2px solid var(--accent);
        }

        .brand-text {
          display: flex;
          flex-direction: column;
          line-height: 1;
        }

        .brand-name {
          font-family: var(--font-heading);
          font-weight: 800;
          font-size: 1.1rem;
          color: var(--primary);
        }

        .brand-tagline {
          font-size: 0.7rem;
          color: var(--text-secondary);
          letter-spacing: 0.5px;
        }

        .desktop-nav {
          display: none;
          align-items: center;
          gap: var(--spacing-md);
        }

        .nav-link {
          font-weight: 500;
          font-size: 0.95rem;
          color: var(--text-secondary);
          padding: 8px 12px;
          border-radius: var(--radius-sm);
        }

        .nav-link:hover, .nav-link.active {
          color: var(--primary);
          background-color: var(--surface-variant);
        }

        .mobile-toggle {
          display: block;
          background: transparent;
          padding: 8px;
        }

        .mobile-menu {
          position: fixed;
          top: 70px;
          left: 0;
          width: 100%;
          background: var(--surface);
          border-bottom: 1px solid var(--surface-dim);
          z-index: 999;
          padding: var(--spacing-md) 0;
          box-shadow: var(--shadow-md);
        }

        .mobile-links {
          display: flex;
          flex-direction: column;
          gap: var(--spacing-sm);
        }

        .mobile-link {
          padding: 12px;
          font-weight: 600;
          color: var(--text-primary);
          border-radius: var(--radius-md);
        }

        .mobile-link:hover, .mobile-link.active {
          background-color: var(--surface-variant);
          color: var(--primary);
        }

        @media (min-width: 900px) {
          .desktop-nav {
            display: flex;
          }
          .mobile-toggle {
            display: none;
          }
        }
      `}</style>
    </>
  );
};

export default Navbar;
