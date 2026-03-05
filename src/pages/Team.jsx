import React, { useState } from 'react';
import Modal from '../components/Modal';
import { Facebook, Instagram, Linkedin, Twitter, Youtube, Globe } from 'lucide-react';

import staffWoman1 from '../assets/images/staff_woman_1.png';
import staffWoman2 from '../assets/images/staff_woman_2.png';
import staffMan1 from '../assets/images/staff_man_1.png';
import staffMan2 from '../assets/images/staff_man_2.png';

const staffData = [
  {
    category: "Administrative Staff",
    members: [
      {
        id: 1,
        name: "Mrs. Sarah Okon",
        role: "Headmistress",
        bio: "Over 20 years of experience in early childhood education.",
        image: staffWoman2,
        socials: { facebook: "https://facebook.com", linkedin: "https://linkedin.com", instagram: "https://instagram.com" }
      },
      {
        id: 2,
        name: "Mr. David Effiong",
        role: "School Administrator",
        bio: "Expert in educational management and operations.",
        image: staffMan2,
        socials: { linkedin: "https://linkedin.com", twitter: "https://twitter.com", facebook: "https://facebook.com" }
      },
      {
        id: 6,
        name: "Mrs. Eno Akpan",
        role: "Admission Officer",
        bio: "Your first point of contact for welcoming new families.",
        image: staffWoman1,
        socials: { facebook: "https://facebook.com", whatsapp: "https://whatsapp.com", instagram: "https://instagram.com" }
      },
      {
        id: 7,
        name: "Mr. Victor Etuk",
        role: "Bursar",
        bio: "Managing school finances with integrity and transparency.",
        image: staffMan1,
        socials: { linkedin: "https://linkedin.com" }
      }
    ]
  },
  {
    category: "Teaching Staff",
    members: [
      { id: 3, name: "Miss Grace Bassey", role: "Nursery 1 Teacher", bio: "Passionate about child development and play-based learning.", image: staffWoman1, socials: { facebook: "https://facebook.com", instagram: "https://instagram.com" } },
      { id: 4, name: "Mr. Emmanuel Etim", role: "Math Teacher (Primary)", bio: "Making mathematics fun and accessible for every child.", image: staffMan1, socials: { facebook: "https://facebook.com", twitter: "https://twitter.com", youtube: "https://youtube.com" } },
      { id: 5, name: "Mrs. Nse Udo", role: "English Teacher", bio: "Dedicated to fostering strong literacy skills.", image: staffWoman2, socials: { facebook: "https://facebook.com", instagram: "https://instagram.com" } },
      { id: 8, name: "Mrs. Idara Edet", role: "Nursery 2 Teacher", bio: "Focusing on social skills and early reading development.", image: staffWoman1, socials: { instagram: "https://instagram.com", tiktok: "https://tiktok.com" } },
      { id: 9, name: "Mr. Aniekan Udoh", role: "Science Teacher", bio: "Encouraging curiosity and scientific thinking.", image: staffMan2, socials: { facebook: "https://facebook.com", youtube: "https://youtube.com", twitter: "https://twitter.com" } },
      { id: 10, name: "Miss Peace Archibong", role: "Art & Creativity", bio: "Unleashing the creative potential in every student.", image: staffWoman2, socials: { instagram: "https://instagram.com", pinterest: "https://pinterest.com", facebook: "https://facebook.com" } },
      { id: 11, name: "Mrs. Blessing Ekpo", role: "Primary 1 Teacher", bio: "Building a solid academic foundation.", image: staffWoman1, socials: { facebook: "https://facebook.com" } },
      { id: 12, name: "Mr. Ubong Inyang", role: "Primary 2 Teacher", bio: "Fostering independence and critical thinking.", image: staffMan1, socials: { facebook: "https://facebook.com", twitter: "https://twitter.com" } },
      { id: 13, name: "Mrs. Glory Ekanem", role: "Primary 3 Teacher", bio: "Preparing students for higher primary education.", image: staffWoman2, socials: { instagram: "https://instagram.com", facebook: "https://facebook.com" } },
      { id: 14, name: "Miss Faith Uwem", role: "Assist. Teacher (Nursery)", bio: "Providing extra support and care for our little ones.", image: staffWoman1, socials: { facebook: "https://facebook.com", tiktok: "https://tiktok.com", instagram: "https://instagram.com" } },
      { id: 15, name: "Mr. Samuel Okon", role: "P.E. Instructor", bio: "Promoting physical fitness and team spirit.", image: staffMan2, socials: { instagram: "https://instagram.com", facebook: "https://facebook.com", youtube: "https://youtube.com" } },
      { id: 16, name: "Mrs. Uduak Akpan", role: "Music Teacher", bio: "Inspiring a love for music and rhythm.", image: staffWoman2, socials: { youtube: "https://youtube.com", facebook: "https://facebook.com" } }
    ]
  },
  {
    category: "Support Staff",
    members: [
      { id: 17, name: "Mr. Patrick Essien", role: "School Driver", bio: "Ensuring safe transportation for all students.", image: staffMan1, socials: { facebook: "https://facebook.com" } },
      { id: 18, name: "Mrs. Mary Asuquo", role: "Nurse", bio: "Taking care of the health and well-being of pupils.", image: staffWoman1, socials: { facebook: "https://facebook.com" } },
      { id: 19, name: "Mr. John Effiong", role: "Security Officer", bio: "Keeping our school environment safe and secure.", image: staffMan2, socials: {} },
      { id: 20, name: "Mrs. Alice Udoh", role: "Cleaner", bio: "Maintaining a hygienic and clean learning environment.", image: staffWoman2, socials: {} },
      { id: 21, name: "Miss Rose Etim", role: "Kitchen Staff", bio: "Preparing nutritious meals for the children.", image: staffWoman1, socials: { facebook: "https://facebook.com" } },
      { id: 22, name: "Mr. Bassey Okon", role: "Gardener", bio: "Keeping our school grounds beautiful and green.", image: staffMan1, socials: {} }
    ]
  }
];

const SocialIcon = ({ type }) => {
  switch (type) {
    case 'facebook': return <Facebook size={20} />;
    case 'instagram': return <Instagram size={20} />;
    case 'twitter': return <Twitter size={20} />;
    case 'linkedin': return <Linkedin size={20} />;
    case 'youtube': return <Youtube size={20} />;
    default: return <Globe size={20} />;
  }
};

const Team = () => {
  const [selectedMember, setSelectedMember] = useState(null);

  return (
    <div className="team-page section container">
      <div className="section-header text-center">
        <h1>Meet Our Team</h1>
        <p>The dedicated professionals behind Malavan School Elioparanwo.</p>
      </div>

      {staffData.map((category) => (
        <div key={category.category} className="staff-category">
          <h2 className="category-title">{category.category}</h2>
          <div className="team-grid">
            {category.members.map((member) => (
              <div
                key={member.id}
                className="card team-card"
                onClick={() => setSelectedMember(member)}
              >
                <img src={member.image} alt={member.name} className="team-thumb" />
                <div className="team-info">
                  <h3>{member.name}</h3>
                  <span className="team-role">{member.role}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}

      <Modal
        isOpen={!!selectedMember}
        onClose={() => setSelectedMember(null)}
        title=""
      >
        {selectedMember && (
          <div className="member-detail">
            <div className="member-header">
              <img src={selectedMember.image} alt={selectedMember.name} className="member-large-img" />
              <div>
                <h2>{selectedMember.name}</h2>
                <p className="member-role-highlight">{selectedMember.role}</p>
              </div>
            </div>
            <div className="member-bio">
              <h3>About</h3>
              <p>{selectedMember.bio}</p>

              <div className="member-meta">
                <p><strong>Responsibilities:</strong> Class Teacher, Mentoring</p>
              </div>

              {selectedMember.socials && Object.keys(selectedMember.socials).length > 0 && (
                <div className="member-socials">
                  <h4>Connect</h4>
                  <div className="social-icons">
                    {Object.entries(selectedMember.socials).map(([platform, link]) => (
                      <a key={platform} href={link} className={`social-icon ${platform}`} target="_blank" rel="noopener noreferrer">
                        <SocialIcon type={platform} />
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </Modal>

      <style>{`
        .staff-category {
          margin-bottom: var(--spacing-xxl);
        }

        .category-title {
          border-bottom: 2px solid var(--surface-dim);
          padding-bottom: var(--spacing-sm);
          margin-bottom: var(--spacing-lg);
          color: var(--text-tertiary);
          font-size: 1.2rem;
        }

        .team-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
          gap: var(--spacing-lg);
        }

        .team-card {
          padding: 0;
          overflow: hidden;
          cursor: pointer;
          border: none;
          text-align: center;
        }

        .team-thumb {
          width: 100%;
          height: 200px;
          object-fit: cover;
          background: var(--surface-variant);
        }

        .team-info {
          padding: var(--spacing-md);
        }

        .team-info h3 {
          font-size: 1.1rem;
          margin-bottom: 4px;
        }

        .team-role {
          font-size: 0.9rem;
          color: var(--secondary);
          font-weight: 600;
        }

        .member-header {
          display: flex;
          align-items: center;
          gap: var(--spacing-lg);
          margin-bottom: var(--spacing-lg);
        }

        .member-large-img {
          width: 100px;
          height: 100px;
          border-radius: 50%;
          object-fit: cover;
        }

        .member-role-highlight {
          color: var(--primary);
          font-weight: 600;
          font-size: 1.1rem;
        }
        
        .member-socials {
          margin-top: var(--spacing-lg);
          border-top: 1px solid var(--surface-dim);
          padding-top: var(--spacing-md);
        }
        
        .member-socials h4 {
          font-size: 0.9rem;
          color: var(--text-tertiary);
          margin-bottom: var(--spacing-sm);
        }
        
        .social-icons {
          display: flex;
          gap: var(--spacing-md);
        }
        
        .social-icon {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          background: var(--surface-variant);
          color: var(--text-secondary);
          transition: all 0.2s;
        }
        
        .social-icon:hover {
          transform: translateY(-2px);
          color: white;
        }
        
        .social-icon.facebook:hover { background: #1877F2; }
        .social-icon.instagram:hover { background: #E4405F; }
        .social-icon.twitter:hover { background: #1DA1F2; }
        .social-icon.linkedin:hover { background: #0A66C2; }
        .social-icon.youtube:hover { background: #FF0000; }
        .social-icon.whatsapp:hover { background: #25D366; }

        @media (max-width: 600px) {
          .member-header {
            flex-direction: column;
            text-align: center;
          }
        }
      `}</style>
    </div>
  );
};

export default Team;
