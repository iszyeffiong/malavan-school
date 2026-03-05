import React from 'react';
import { BookOpen, Users, Clock, Award } from 'lucide-react';

const ProgramSection = ({ title, subtitle, desc, icon, level, size = 20 }) => (
    <div className="card program-row">
        <div className="icon-col">
            <div className={`level-badge ${level}`}>
                {icon}
            </div>
        </div>
        <div className="text-col">
            <span className="sub-tag">{subtitle}</span>
            <h2>{title}</h2>
            <p>{desc}</p>
            <div className="tags">
                <span className="tag"><Clock size={14} /> 7:30 AM - 1:30 PM</span>
                <span className="tag"><Users size={14} /> Max {size} Pupils</span>
            </div>
        </div>
    </div>
);

const Programs = () => {
    return (
        <div className="programs-page section container">
            <div className="section-header text-center">
                <h1>Academic Programs</h1>
                <p>Curriculum designed for every stage of your child's growth.</p>
            </div>

            <div className="programs-section">
                <h2 className="section-title">Early Years & Primary</h2>
                <div className="programs-list">
                    <ProgramSection
                        level="nursery"
                        size={12}
                        icon={<BookOpen size={32} />}
                        title="Creche & Playgroup"
                        subtitle="Ages 3 months - 2 years"
                        desc="A home away from home. Our creche provides expert care, sensory play, and a safe, stimulating environment for babies and toddlers to explore their world."
                    />

                    <ProgramSection
                        level="nursery"
                        size={15}
                        icon={<Users size={32} />}
                        title="Nursery School"
                        subtitle="Ages 3 - 5 years"
                        desc="We focus on literacy, numeracy, and social skills through play-based learning. Children learn to read, write, and interact confidently with peers."
                    />

                    <ProgramSection
                        level="primary"
                        icon={<Award size={32} />}
                        title="Lower Primary"
                        subtitle="Basic 1 - 3"
                        desc="Building a solid foundation in core subjects. We introduce independent reading, critical thinking, and structured problem-solving skills."
                    />

                    <ProgramSection
                        level="primary"
                        icon={<Award size={32} />}
                        title="Upper Primary"
                        subtitle="Basic 4 - 6"
                        desc="Preparation for secondary education. Advanced curriculum with focus on science, technology, arts, and leadership development."
                    />
                </div>
            </div>
            <div className="programs-section">
                <h2 className="section-title">Secondary School</h2>
                <div className="programs-list">
                    <ProgramSection
                        level="secondary"
                        size={25}
                        icon={<Award size={32} />}
                        title="Junior Secondary School"
                        subtitle={<>JSS 1 - JSS 3</>}
                        desc="A robust foundation for students, focusing on academic excellence, character building, and preparation for the Basic Education Certificate Examination (BECE)."
                    />
                    <ProgramSection
                        level="secondary"
                        size={25}
                        icon={<Award size={32} />}
                        title="Senior Secondary School"
                        subtitle={<>SSS 1 - SSS 3</>}
                        desc="Advanced curriculum preparing students for WAEC, NECO, and JAMB. We emphasize leadership, specialized subject mastery, and readiness for tertiary education."
                    />
                </div>
            </div>
            <style>{`
                .programs-section {
                    margin-bottom: var(--spacing-xxl);
                }

                .section-title {
                    font-size: 1.5rem;
                    color: var(--primary);
                    margin-bottom: var(--spacing-lg);
                    border-bottom: 2px solid var(--surface-dim);
                    padding-bottom: 8px;
                    display: inline-block;
                }

                .programs-list {
                    display: flex;
                    flex-direction: column;
                    gap: var(--spacing-lg);
                    max-width: 900px;
                    margin: 0 auto;
                }
                
                .program-row {
                    display: flex;
                    gap: var(--spacing-xl);
                    align-items: flex-start;
                    padding: var(--spacing-xl);
                }
                
                .icon-col {
                    flex-shrink: 0;
                }
                
                .level-badge {
                    width: 80px;
                    height: 80px;
                    border-radius: var(--radius-md);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    color: white;
                    font-weight: bold;
                }
                
                .level-badge.nursery { background: var(--accent); }
                .level-badge.primary { background: var(--primary); }
                .level-badge.secondary { background: var(--secondary); }
                
                
                .text-col h2 {
                    margin-bottom: var(--spacing-sm);
                    color: var(--text-primary);
                }
                
                .sub-tag {
                    text-transform: uppercase;
                    font-size: 0.8rem;
                    letter-spacing: 1px;
                    color: var(--secondary);
                    font-weight: 700;
                    display: block;
                    margin-bottom: 4px;
                }
                
                .text-col p {
                    font-size: 1.05rem;
                    line-height: 1.6;
                    margin-bottom: var(--spacing-md);
                }
                
                .tags {
                    display: flex;
                    gap: var(--spacing-sm);
                }
                
                .tag {
                    background: var(--surface-variant);
                    padding: 4px 12px;
                    border-radius: 20px;
                    font-size: 0.85rem;
                    display: flex;
                    align-items: center;
                    gap: 6px;
                    color: var(--text-secondary);
                }
                
                @media (max-width: 600px) {
                    .program-row {
                        flex-direction: column;
                        gap: var(--spacing-md);
                    }
                }
            `}</style>
        </div >
    );
};

export default Programs;
