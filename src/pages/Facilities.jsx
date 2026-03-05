import React from 'react';
import { Book, Monitor, Activity, Music, Coffee, Globe, Home, Beaker } from 'lucide-react';
import classroomImage from '../assets/images/classroom.png';
import playgroundImage from '../assets/images/kids_playground.png';
import artImage from '../assets/images/kids_art.png';
import learningImage from '../assets/images/kids_learning.png';
import ictLabImage from '../assets/images/ict_lab.png';
import cafeteriaImage from '../assets/images/cafeteria.png';
import sickBayImage from '../assets/images/sick_bay.png';
import libraryImage from '../assets/images/library.png';
import scienceLabImage from '../assets/images/science_lab.png';

const FacilityCard = ({ icon, title, desc, img }) => (
    <div className="card facility-card">
        <div className="facility-img" style={{ backgroundImage: `url(${img})` }}>
            <div className="category-badge">{icon}</div>
        </div>
        <div className="facility-content">
            <h3>{title}</h3>
            <p>{desc}</p>
        </div>
    </div>
);

const Facilities = () => {
    return (
        <div className="facilities-page section container">
            <div className="section-header text-center">
                <h1>Our Facilities</h1>
                <p>World-class environment designed for comfort, safety, and learning.</p>
            </div>

            <div className="facilities-grid">
                <FacilityCard
                    icon={<Monitor />}
                    title="ICT Laboratory"
                    desc="Modern computer lab with internet access for digital literacy skills."
                    img={ictLabImage}
                />
                <FacilityCard
                    icon={<Coffee />}
                    title="School Cafeteria"
                    desc="Hygenic kitchen serving nutritious meals to students daily."
                    img={cafeteriaImage}
                />
                <FacilityCard
                    icon={<Activity />}
                    title="Sick Bay"
                    desc="Fully equipped first-aid clinic with a qualified resident nurse."
                    img={sickBayImage} // reusing
                />
                <FacilityCard
                    icon={<Book />}
                    title="Library"
                    desc="Well-stocked resource center with books and digital materials for primary and secondary research."
                    img={libraryImage} // reusing
                />

                <FacilityCard
                    icon={<Beaker />}
                    title="Science Laboratories"
                    desc="Standard Chemistry, Physics, and Biology labs for practical scientific demonstrations."
                    img={scienceLabImage}
                />
                <FacilityCard
                    icon={<Globe />}
                    title="Playground"
                    desc="Spacious outdoor area with safe play equipment."
                    img={playgroundImage}
                />
                <FacilityCard
                    icon={<Music />}
                    title="Music & Art Studio"
                    desc="Dedicated spaces for creative expression and talent discovery."
                    img={artImage}
                />
            </div>

            <style>{`
                .facilities-grid {
                   display: grid;
                   grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
                   gap: var(--spacing-xl);
                }
                
                .facility-card {
                   padding: 0;
                   overflow: hidden;
                   border: none;
                }
                
                .facility-img {
                   height: 200px;
                   background-size: cover;
                   background-position: center;
                   position: relative;
                }
                
                .facility-content {
                    padding: var(--spacing-lg);
                }
                
                .facility-content h3 {
                    margin-bottom: var(--spacing-sm);
                    color: var(--primary);
                }
                
                .category-badge {
                    position: absolute;
                    bottom: -20px;
                    right: 20px;
                    width: 50px;
                    height: 50px;
                    background: var(--accent);
                    color: white;
                    border-radius: 50%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    box-shadow: var(--shadow-md);
                }
            `}</style>
        </div>
    );
};

export default Facilities;
