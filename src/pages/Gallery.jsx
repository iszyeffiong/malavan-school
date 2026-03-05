import React, { useState } from 'react';
import { Folder, Image as ImageIcon, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

import classroomImage from '../assets/images/classroom.png';
import playgroundImage from '../assets/images/kids_playground.png';
import artImage from '../assets/images/kids_art.png';
import learningImage from '../assets/images/kids_learning.png';
import libraryImage from '../assets/images/library.png';
import sickBayImage from '../assets/images/sick_bay.png';
import cafeteriaImage from '../assets/images/cafeteria.png';
import admissionImage from '../assets/addmission.jpg';

// Import images from folders
const christmasGlobs = import.meta.glob('../assets/images/christmas party/*.{jpg,jpeg,png}', { eager: true });
const christmasImages = Object.values(christmasGlobs).map(mod => mod.default);

const fruitGlobs = import.meta.glob('../assets/images/fruit day/*.{jpg,jpeg,png}', { eager: true });
const fruitImages = Object.values(fruitGlobs).map(mod => mod.default);

const creativeArtsGlobs = import.meta.glob('../assets/images/Creative Arts Day/*.{jpg,jpeg,png}', { eager: true });
const creativeArtsImages = Object.values(creativeArtsGlobs).map(mod => mod.default);

const paramilitaryGlobs = import.meta.glob('../assets/images/Paramilitary parade/*.{jpg,jpeg,png}', { eager: true });
const paramilitaryImages = Object.values(paramilitaryGlobs).map(mod => mod.default);
const childrenDayGlobs = import.meta.glob('../assets/images/children\'s Day/*.{jpg,jpeg,png}', { eager: true });
const childrenDayImages = Object.values(childrenDayGlobs).map(mod => mod.default);


// Data for albums
const albums = [
  {
    id: 'creative-arts',
    title: 'Creative Arts Day',
    count: creativeArtsImages.length || 1,
    cover: creativeArtsImages[0] || admissionImage,
    images: creativeArtsImages.length > 0 ? creativeArtsImages : [admissionImage]
  },
  {
    id: 'paramilitary',
    title: 'Paramilitary Parade',
    count: paramilitaryImages.length || 1,
    cover: paramilitaryImages[0] || admissionImage,
    images: paramilitaryImages.length > 0 ? paramilitaryImages : [admissionImage]
  },
  {
    id: 'christmas',
    title: 'Christmas Party',
    count: christmasImages.length || 1,
    cover: christmasImages[0] || admissionImage,
    images: christmasImages.length > 0 ? christmasImages : [admissionImage]
  },
  {
    id: 'fruit',
    title: 'Fruit Day',
    count: fruitImages.length || 1,
    cover: fruitImages[0] || admissionImage,
    images: fruitImages.length > 0 ? fruitImages : [admissionImage]
  },
  {
    id: 'childrens-day',
    title: 'Children\'s Day',
    count: childrenDayImages.length || 1,
    cover: childrenDayImages[0] || admissionImage,
    images: childrenDayImages.length > 0 ? childrenDayImages : [admissionImage]
  },
  {
    id: 1,
    title: 'Classroom Activities',
    count: 12,
    cover: classroomImage,
    images: [classroomImage, learningImage, artImage]
  },
  {
    id: 2,
    title: 'Inter-House Sports',
    count: 24,
    cover: playgroundImage,
    images: [playgroundImage, classroomImage]
  },

  {
    id: 4,
    title: 'Digital Learning',
    count: 15,
    cover: learningImage,
    images: [learningImage, classroomImage]
  },
  {
    id: 'library',
    title: 'School Library',
    count: 5,
    cover: libraryImage,
    images: [libraryImage, learningImage]
  },
  {
    id: 'sickbay',
    title: 'Sick Bay',
    count: 4,
    cover: sickBayImage,
    images: [sickBayImage]
  },
  {
    id: 'dining',
    title: 'Dining Hall',
    count: 6,
    cover: cafeteriaImage,
    images: [cafeteriaImage]
  }
];

const Gallery = () => {
  const [selectedAlbum, setSelectedAlbum] = useState(null);
  const [selectedImage, setSelectedImage] = useState(null);

  return (
    <div className="gallery-page section container">
      <div className="section-header text-center">
        <h1>School Gallery</h1>
        <p>Capturing moments and memories at Malavan.</p>
      </div>

      {!selectedAlbum ? (
        <div className="albums-grid">
          {albums.map((album) => (
            <motion.div
              key={album.id}
              className="card album-card"
              whileHover={{ y: -5 }}
              onClick={() => setSelectedAlbum(album)}
            >
              <div className="album-cover">
                <img src={album.cover} alt={album.title} />
                <div className="album-overlay">
                  <Folder size={32} />
                  <span>{album.count} Photos</span>
                </div>
              </div>
              <div className="album-info">
                <h3>{album.title}</h3>
              </div>
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="album-view">
          <button className="btn btn-outline" onClick={() => setSelectedAlbum(null)}>
            &larr; Back to Albums
          </button>
          <h2 className="album-title">{selectedAlbum.title}</h2>

          <div className="photos-grid">
            {selectedAlbum.images.map((img, idx) => (
              <motion.div
                key={idx}
                className="photo-item"
                whileHover={{ scale: 1.02 }}
                onClick={() => setSelectedImage(img)}
              >
                <img src={img} alt="Gallery item" />
              </motion.div>
            ))}
            {/* Dummy fillers to make it look full if needed */}
            {[1, 2, 3, 4].map(i => (
              <div key={`dummy-${i}`} className="photo-item dummy">
                <ImageIcon size={32} className="text-muted" />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            className="lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
          >
            <button className="close-btn"><X size={32} /></button>
            <img src={selectedImage} alt="Full view" onClick={(e) => e.stopPropagation()} />
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        .albums-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
          gap: var(--spacing-lg);
        }

        .album-card {
          padding: 0;
          overflow: hidden;
          cursor: pointer;
          border: none;
        }

        .album-cover {
          height: 200px;
          position: relative;
          background: #eee;
        }

        .album-cover img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .album-overlay {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: rgba(0,0,0,0.4);
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          color: white;
          opacity: 0;
          transition: opacity 0.3s;
        }

        .album-card:hover .album-overlay {
          opacity: 1;
        }

        .album-info {
          padding: var(--spacing-md);
          text-align: center;
        }

        .album-info h3 {
          font-size: 1.1rem;
          margin: 0;
          color: var(--text-primary);
        }

        .photos-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
          gap: var(--spacing-md);
          margin-top: var(--spacing-lg);
        }

        .photo-item {
          border-radius: var(--radius-md);
          overflow: hidden;
          height: 200px;
          cursor: pointer;
          background: #f0f0f0;
        }

        .photo-item img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        
        .photo-item.dummy {
          display: flex;
          align-items: center;
          justify-content: center;
          background: var(--surface-variant);
        }
        
        .album-title {
          margin-top: var(--spacing-md);
        }
        
        .lightbox {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: rgba(0,0,0,0.9);
          z-index: 1000;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: var(--spacing-xl);
        }
        
        .lightbox img {
          max-width: 100%;
          max-height: 90vh;
          border-radius: var(--radius-sm);
        }
        
        .close-btn {
          position: absolute;
          top: 20px;
          right: 20px;
          background: transparent;
          border: none;
          color: white;
          cursor: pointer;
        }
        
        .btn-outline {
          background: transparent;
          border: 1px solid var(--primary);
          color: var(--primary);
          padding: 8px 16px;
          border-radius: var(--radius-sm);
          cursor: pointer;
        }
        
        .text-muted { color: #ccc; }
      `}</style>
    </div>
  );
};

export default Gallery;
