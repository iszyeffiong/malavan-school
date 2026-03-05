import React, { useState } from 'react';
import { Phone, Mail, MapPin, Send } from 'lucide-react';

const Contact = () => {
    const [formData, setFormData] = useState({ name: '', email: '', message: '' });

    const handleSubmit = (e) => {
        e.preventDefault();
        alert("Thanks for contacting us! We'll get back to you shortly.");
        setFormData({ name: '', email: '', message: '' });
    };

    return (
        <div className="contact-page section container">
            <div className="section-header text-center">
                <h1>Contact Us</h1>
                <p>We'd love to hear from you. Get in touch with us.</p>
            </div>

            <div className="contact-grid">
                <div className="contact-info">
                    <div className="card info-group">
                        <h3>School Address</h3>
                        <p className="icon-text"><MapPin className="icon" /> NDDC (Big tree junction) road, Elioparanwo - Iwofe/ Ada George Road, Port Harcourt 500102</p>
                    </div>

                    <div className="card info-group">
                        <h3>Phone & Email</h3>
                        <p className="icon-text"><Phone className="icon" /> 09019311377</p>
                        <p className="icon-text"><Mail className="icon" /> info@malavanschool.com</p>
                    </div>

                    <div className="card map-placeholder">
                        <div className="map-bg"></div>
                        <span>Google Map Integration</span>
                    </div>
                </div>

                <div className="contact-form-wrapper">
                    <form className="card contact-form" onSubmit={handleSubmit}>
                        <h3>Send a Message</h3>
                        <div className="form-group">
                            <label>Full Name</label>
                            <input
                                type="text"
                                required
                                value={formData.name}
                                onChange={e => setFormData({ ...formData, name: e.target.value })}
                                placeholder="Parent's Name"
                            />
                        </div>
                        <div className="form-group">
                            <label>Email Address</label>
                            <input
                                type="email"
                                required
                                value={formData.email}
                                onChange={e => setFormData({ ...formData, email: e.target.value })}
                                placeholder="example@email.com"
                            />
                        </div>
                        <div className="form-group">
                            <label>Message</label>
                            <textarea
                                rows="5"
                                required
                                value={formData.message}
                                onChange={e => setFormData({ ...formData, message: e.target.value })}
                                placeholder="How can we help you?"
                            ></textarea>
                        </div>
                        <button type="submit" className="btn btn-primary full-width">
                            Send Message <Send size={18} />
                        </button>
                    </form>
                </div>
            </div>

            <style>{`
                .contact-grid {
                    display: grid;
                    gap: var(--spacing-xl);
                }

                .info-group {
                    margin-bottom: var(--spacing-lg);
                }
                
                .info-group h3 {
                    margin-bottom: var(--spacing-md);
                    color: var(--primary);
                    border-bottom: 2px solid var(--surface-dim);
                    padding-bottom: 8px;
                }
                
                .icon-text {
                    display: flex;
                    align-items: center;
                    gap: 10px;
                    margin-bottom: 12px;
                    font-size: 1.05rem;
                }
                
                .icon {
                    color: var(--accent);
                }
                
                .map-placeholder {
                    height: 250px;
                    background: #eee;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    color: #888;
                    font-weight: bold;
                    padding: 0;
                }
                
                .contact-form {
                    padding: var(--spacing-xl);
                }
                
                .form-group {
                    margin-bottom: var(--spacing-lg);
                }
                
                .form-group label {
                    display: block;
                    margin-bottom: 8px;
                    font-weight: 600;
                    color: var(--text-secondary);
                }
                
                .form-group input, .form-group textarea {
                    width: 100%;
                    padding: 12px;
                    border: 1px solid #ddd;
                    border-radius: var(--radius-sm);
                    font-family: inherit;
                }
                
                .form-group input:focus, .form-group textarea:focus {
                    border-color: var(--primary);
                    outline: none;
                }
                
                .full-width {
                    width: 100%;
                }

                @media (min-width: 768px) {
                    .contact-grid {
                        grid-template-columns: 1fr 1fr;
                    }
                }
            `}</style>
        </div>
    );
};

export default Contact;
