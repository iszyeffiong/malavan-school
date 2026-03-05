import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { CheckCircle, BookOpen, Users, Star, ArrowRight, Phone, Play, Pause, Monitor, Trophy } from 'lucide-react';




import heroImage from '../assets/hero.png';
import classroomImage from '../assets/hero4.png';
import learningImage from '../assets/hero2.png';
import playgroundImage from '../assets/hero3.png';
import artImage from '../assets/images/kids_art.png';
import libraryImage from '../assets/library.jpg';

const HeroSlider = () => {
  const slides = [
    {
      type: 'video',
      src: 'https://assets.mixkit.co/videos/preview/mixkit-group-of-school-children-running-1647-large.mp4',
      poster: playgroundImage,
      title: "Welcome to Malavan School Elioparanwo",
      subtitle: "The Breeding Ground for Academic Excellence"
    },
    {
      type: 'image',
      src: heroImage,
      title: "Modern Facilities",
      subtitle: "A Safe and Conducive Learning Environment"
    },
    {
      type: 'image',
      src: learningImage,
      title: "Digital Learning",
      subtitle: "Empowering Students with Modern Technology"
    },
    {
      type: 'image',
      src: artImage,
      title: "Creative Expression",
      subtitle: "Nurturing Talent and Imagination"
    }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % slides.length);
    }, 8000);
    return () => clearInterval(timer);
  }, [slides.length]);

  return (
    <div className="hero-slider">
      <div className="hero-viewport">
        <AnimatePresence mode='wait'>
          {slides.map((slide, index) => (
            index === currentIndex && (
              <motion.div
                key={index}
                className="hero-slide-container"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1.5 }}
              >
                {slide.type === 'video' ? (
                  <video
                    autoPlay
                    muted
                    loop
                    playsInline
                    poster={slide.poster}
                    className="hero-media video"
                  >
                    <source src={slide.src} type="video/mp4" />
                  </video>
                ) : (
                  <div
                    className="hero-media image"
                    style={{ backgroundImage: `url(${slide.src})` }}
                  />
                )}

                <div className="hero-overlay"></div>

                <div className="container hero-content">
                  <motion.div
                    className="hero-text"
                    initial={{ y: 30, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.5, duration: 0.8 }}
                  >
                    <p className="hero-subtitle">{slide.subtitle}</p>
                    <h1 className="hero-title">{slide.title}</h1>
                    <div className="hero-actions">
                      <Link to="/admissions" className="btn btn-primary">
                        Apply Now <ArrowRight size={18} />
                      </Link>
                      <Link to="/about" className="btn btn-outline-light">
                        Learn More
                      </Link>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            )
          ))}
        </AnimatePresence>

        <div className="slider-indicators">
          {slides.map((_, idx) => (
            <button
              key={idx}
              className={`indicator ${idx === currentIndex ? 'active' : ''}`}
              onClick={() => setCurrentIndex(idx)}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      </div>

      <div className="hero-info-bar container">
        <div className="info-card">
          <div className="icon-wrapper"><BookOpen size={24} /></div>
          <div className="info-text">
            <h3>Admission Open</h3>
            <p>Join the Malavan family today.</p>
          </div>
          <ArrowRight size={20} className="arrow" />
        </div>
        <div className="info-card">
          <div className="icon-wrapper"><Users size={24} /></div>
          <div className="info-text">
            <h3>School Portal</h3>
            <p>Access results and resources.</p>
          </div>
          <ArrowRight size={20} className="arrow" />
        </div>
        <div className="info-card">
          <div className="icon-wrapper"><Phone size={24} /></div>
          <div className="info-text">
            <h3>Make an Enquiry</h3>
            <p>We are here to help you.</p>
          </div>
          <ArrowRight size={20} className="arrow" />
        </div>
      </div>

      <style>{`
                .hero-slider {
                    position: relative;
                    width: 100%;
                    background: #000;
                    margin-top: -70px;
                    padding-top: 70px;
                    display: flex;
                    flex-direction: column;
                }
                
                .hero-viewport {
                    position: relative;
                    width: 100%;
                    height: 90vh;
                    min-height: 600px;
                    overflow: hidden;
                }
                
                .hero-slide-container {
                    position: absolute;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                }

                .hero-media {
                    width: 100%;
                    height: 100%;
                    object-fit: cover;
                }
                
                .hero-media.image {
                    background-size: cover;
                    background-position: center;
                }
                
                .hero-media.video {
                    object-fit: cover;
                }

                .hero-overlay {
                    position: absolute;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                    background: linear-gradient(135deg, rgba(31, 92, 139, 0.85), rgba(0,0,0, 0.4));
                    z-index: 1;
                }

                .hero-content {
                    position: relative;
                    z-index: 2;
                    height: 100%;
                    display: flex;
                    align-items: center;
                    padding-bottom: 80px; /* Partial offset for desktop bar */
                }

                .hero-text {
                    max-width: 800px;
                    color: white;
                }

                .hero-title {
                    font-size: clamp(2.5rem, 5vw, 4rem);
                    font-weight: 800;
                    line-height: 1.1;
                    margin-bottom: var(--spacing-lg);
                    text-shadow: 0 4px 10px rgba(0,0,0,0.3);
                }

                .hero-subtitle {
                    font-size: clamp(1rem, 1.5vw, 1.3rem);
                    font-weight: 500;
                    color: var(--accent);
                    text-transform: uppercase;
                    letter-spacing: 2px;
                    margin-bottom: var(--spacing-sm);
                }

                .hero-actions {
                    display: flex;
                    gap: var(--spacing-md);
                    flex-wrap: wrap;
                }

                .btn-outline-light {
                    background: transparent;
                    border: 2px solid white;
                    color: white;
                    padding: 8px 24px;
                    border-radius: 999px;
                    font-weight: 600;
                    transition: all 0.2s;
                    text-decoration: none;
                }

                .btn-outline-light:hover {
                    background: white;
                    color: var(--primary);
                }

                .slider-indicators {
                    position: absolute;
                    bottom: 120px; /* Moved up to clear desktop bar */
                    left: 50%;
                    transform: translateX(-50%);
                    z-index: 10;
                    display: flex;
                    gap: 12px;
                }

                .indicator {
                    width: 12px;
                    height: 12px;
                    border-radius: 50%;
                    background: rgba(255,255,255,0.4);
                    transition: all 0.3s;
                    padding: 0;
                    border: none;
                    cursor: pointer;
                }

                .indicator.active {
                    background: var(--accent);
                    width: 30px;
                    border-radius: 12px;
                }
                
                .hero-info-bar {
                    position: absolute;
                    bottom: 0;
                    left: 50%;
                    transform: translateX(-50%);
                    z-index: 20;
                    width: 100%;
                    display: grid;
                    grid-template-columns: repeat(3, 1fr);
                    background: rgba(255, 255, 255, 0.95);
                    backdrop-filter: blur(10px);
                    border-top-left-radius: var(--radius-lg);
                    border-top-right-radius: var(--radius-lg);
                    overflow: hidden;
                    box-shadow: 0 -10px 30px rgba(0,0,0,0.1);
                }
                
                .info-card {
                    padding: var(--spacing-lg);
                    display: flex;
                    align-items: center;
                    gap: var(--spacing-md);
                    border-right: 1px solid rgba(0,0,0,0.05);
                    cursor: pointer;
                    transition: background 0.3s;
                }
                
                .info-card:last-child {
                    border-right: none;
                }
                
                .info-card:hover {
                    background: white;
                }
                
                .info-card .icon-wrapper {
                    width: 50px;
                    height: 50px;
                    border-radius: 50%;
                    background: var(--surface-variant);
                    color: var(--primary);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    flex-shrink: 0;
                }
                
                .info-text h3 {
                    font-size: 1.1rem;
                    margin-bottom: 2px;
                    color: var(--text-primary);
                }
                
                .info-text p {
                    font-size: 0.85rem;
                    color: var(--text-secondary);
                    margin: 0;
                }
                
                .info-card .arrow {
                    margin-left: auto;
                    color: var(--accent);
                    opacity: 0;
                    transform: translateX(-10px);
                    transition: all 0.3s;
                }
                
                .info-card:hover .arrow {
                    opacity: 1;
                    transform: translateX(0);
                }
                
                @media (max-width: 900px) {
                   .hero-viewport {
                       height: 60vh;
                       min-height: 400px;
                   }
                   
                   .hero-info-bar {
                       position: relative;
                       bottom: auto;
                       left: auto;
                       transform: none;
                       grid-template-columns: 1fr;
                       border-radius: 0;
                   }

                   .slider-indicators {
                       bottom: 20px;
                   }

                   .info-card {
                       border-right: none;
                       border-bottom: 1px solid rgba(0,0,0,0.05);
                   }
                   
                   .hero-content {
                       padding-bottom: 0;
                   }
                }
                
                @media (max-width: 768px) {
                    .hero-viewport {
                        height: 70vh;
                        min-height: unset;
                    }
                    .hero-actions {
                        flex-direction: column;
                        align-items: stretch;
                        width: 100%;
                    }
                    .hero-actions .btn, .hero-actions .btn-outline-light {
                        text-align: center;
                        justify-content: center;
                        display: flex;
                    }
                }
            `}</style>
    </div>
  );
};

const Home = () => {
  return (
    <div className="home-page">
      <HeroSlider />

      <section className="section container">
        <div className="intro-grid">
          <div className="intro-text">
            <h4 className="overline">Welcome to Malavan School Elioparanwo</h4>
            <h2>Nurturing the Leaders of Tomorrow</h2>
            <p className="lead">
              We provide a nurturing environment where children are groomed for excellence.
              Our curriculum blends academic rigor with moral instruction to raise total children
              who stand out in their generation.
            </p>
            <div className="stats-row">
              <div className="stat">
                <h3>10+</h3>
                <span>Years of Excellence</span>
              </div>
              <div className="stat">
                <h3>500+</h3>
                <span>Happy Pupils</span>
              </div>
            </div>
            <Link to="/about" className="text-link">Read more about our history &rarr;</Link>
          </div>
          <div className="intro-image-wrapper">
            <img src={libraryImage} alt="Students learning" className="intro-image" />
          </div>
        </div>
      </section>

      <section className="section bg-light">
        <div className="container">
          <div className="section-header text-center">
            <h2>Life at Malavan</h2>
            <p>A glimpse into our vibrant daily activities.</p>
          </div>

          <div className="gallery-grid">
            <motion.div
              className="gallery-item"
              whileHover={{ y: -5 }}
            >
              <img src={playgroundImage} alt="Kids playing" />
              <div className="overlay">
                <span>Play Time</span>
              </div>
            </motion.div>
            <motion.div
              className="gallery-item"
              whileHover={{ y: -5 }}
            >
              <img src={learningImage} alt="Digital Learning" />
              <div className="overlay">
                <span>Digital Learning</span>
              </div>
            </motion.div>
            <motion.div
              className="gallery-item"
              whileHover={{ y: -5 }}
            >
              <img src={classroomImage} alt="Art Class" />
              <div className="overlay">
                <span>Creative Arts</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="section bg-surface-variant">
        <div className="container">
          <div className="section-header text-center">
            <h2>Why Choose Us?</h2>
            <p>We are dedicated to building a solid foundation for your child's future.</p>
          </div>

          <div className="features-grid">
            {[
              { icon: <Star size={32} color="#F4C430" />, title: "Academic Excellence", desc: "A proven track record of outstanding performance in common entrance examinations." },
              { icon: <Users size={32} color="#E84C9A" />, title: "Experienced Staff", desc: "Qualified, passionate, and continuously trained educators dedicated to your child." },
              { icon: <BookOpen size={32} color="#1F5C8B" />, title: "Holistic Curriculum", desc: "A balanced blend of Nigerian and Montessori methods ensuring total development." },
              { icon: <CheckCircle size={32} color="#2E7D32" />, title: "Safe Environment", desc: "Secure, clean, and child-friendly facilities that stimulate learning and play." },
              { icon: <Monitor size={32} color="#00BCD4" />, title: "Modern Technology", desc: "State-of-the-art digital learning tools to prepare your child for the future." },
              { icon: <Trophy size={32} color="#FF9800" />, title: "Sports & Creativity", desc: "Ample opportunities for sports, arts, and music to nurture every talent." }
            ].map((feature, idx) => (
              <div className="card feature-card" key={idx}>
                <div className="icon-box">{feature.icon}</div>
                <h3>{feature.title}</h3>
                <p>{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section container">
        <div className="section-header text-center">
          <h2>Our Programs</h2>
          <p>Tailored learning stages for every child.</p>
        </div>
        <div className="programs-grid">
          <div className="card program-card nursery">
            <div className="content">
              <h3>Nursery</h3>
              <p>Early childhood education focusing on play-based structured learning, social skills, and foundational literacy.</p>
              <Link to="/programs" className="btn btn-accent btn-sm">Explore Nursery</Link>
            </div>
          </div>

          <div className="card program-card primary">
            <div className="content">
              <h3>Primary</h3>
              <p>Robust curriculum covering literacy, numeracy, science, and moral instruction to prepare for secondary education.</p>
              <Link to="/programs" className="btn btn-primary btn-sm">Explore Primary</Link>
            </div>
          </div>

          <div className="card program-card secondary">
            <div className="content">
              <h3>Secondary</h3>
              <p>Excellence in Secondary education. Preparing students for national and international success.</p>
              <Link to="/programs" className="btn btn-secondary btn-sm">Explore Secondary</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="call-to-action section bg-primary text-white">
        <div className="container cta-content text-center">
          <h2>Ready to Join the Malavan Family?</h2>
          <p>Admission is open for the new academic session. Secure your child's spot today.</p>
          <div className="cta-buttons">
            <Link to="/admissions" className="btn btn-accent">Apply for Admission</Link>
            <Link to="/contact" className="btn btn-secondary icon-btn"><Phone size={18} /> Contact Us</Link>
          </div>
        </div>
      </section>

      <style>{`
        .overline {
          text-transform: uppercase;
          letter-spacing: 1.5px;
          color: var(--secondary);
          font-size: 0.9rem;
          margin-bottom: var(--spacing-sm);
        }

        .lead {
          font-size: 1.1rem;
          color: var(--text-secondary);
          margin-bottom: var(--spacing-lg);
        }

        .intro-grid {
          display: grid;
          gap: var(--spacing-xl);
        }
        
        .intro-image-wrapper {
             position: relative;
        }

        .intro-image {
          border-radius: var(--radius-lg);
          box-shadow: var(--shadow-lg);
          width: 100%;
          height: auto;
          object-fit: cover;
        }

        .stats-row {
          display: flex;
          gap: var(--spacing-xl);
          margin-bottom: var(--spacing-lg);
        }

        .stat h3 {
          font-size: 2rem;
          color: var(--primary);
          margin-bottom: 0;
        }
        
        .stat span {
          font-size: 0.9rem;
          color: var(--text-tertiary);
        }

        .text-link {
          color: var(--primary);
          font-weight: 600;
          display: inline-flex;
          align-items: center;
          text-decoration: none;
        }

        .bg-surface-variant {
          background-color: var(--surface-variant);
        }
        
        .bg-light {
           background-color: #FAFAFA;
        }
        
        .gallery-grid {
           display: grid;
           grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
           gap: var(--spacing-md);
           margin-top: var(--spacing-lg);
        }
        
        .gallery-item {
           position: relative;
           border-radius: var(--radius-md);
           overflow: hidden;
           aspect-ratio: 4/3;
           cursor: pointer;
        }
        
        .gallery-item img {
           width: 100%;
           height: 100%;
           object-fit: cover;
           transition: transform 0.5s;
        }
        
        .gallery-item:hover img {
           transform: scale(1.08);
        }
        
        .gallery-item .overlay {
           position: absolute;
           bottom: 0;
           left: 0;
           width: 100%;
           padding: var(--spacing-md);
           background: linear-gradient(to top, rgba(0,0,0,0.8), transparent);
           color: white;
           font-weight: 600;
           opacity: 0;
           transform: translateY(10px);
           transition: all 0.3s;
        }
        
        .gallery-item:hover .overlay {
            opacity: 1;
            transform: translateY(0);
        }
        
        @media (max-width: 768px) {
           /* No specific large item styles needed */
        }

        .features-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
          gap: var(--spacing-lg);
          margin-top: var(--spacing-xl);
        }

        @media (min-width: 1024px) {
            .features-grid {
                grid-template-columns: repeat(3, 1fr);
            }
        }

        .feature-card {
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
          padding: var(--spacing-xl);
          height: 100%;
        }

        .icon-box {
          width: 64px;
          height: 64px;
          border-radius: 50%;
          background: rgba(31, 92, 139, 0.05);
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: var(--spacing-md);
        }

        .programs-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: var(--spacing-lg);
          margin-top: var(--spacing-lg);
        }

        .program-card {
          padding: var(--spacing-xxl);
          text-align: center;
          border: 1px solid var(--surface-dim);
        }
        
        .program-card.nursery { border-top: 4px solid var(--accent); }
        .program-card.nursery { border-top: 4px solid var(--accent); }
        .program-card.primary { border-top: 4px solid var(--primary); }
        .program-card.secondary { border-top: 4px solid var(--secondary); }

        .bg-primary {
          background-color: var(--primary);
          color: white;
        }
        
        .bg-primary h2, .bg-primary p {
          color: white;
        }
        
        .cta-content {
          max-width: 700px;
          margin: 0 auto;
        }
         
        .cta-buttons {
          display: flex;
          flex-direction: column;
          gap: var(--spacing-md);
          justify-content: center;
          margin-top: var(--spacing-lg);
        }

        @media (min-width: 768px) {
          .intro-grid {
            grid-template-columns: 1fr 1fr;
            align-items: center;
          }
          
          .programs-grid {
            grid-template-columns: repeat(3, 1fr);
          }
          
          .cta-buttons {
            flex-direction: row;
          }
        }
      `}</style>
    </div>
  );
};

export default Home;
