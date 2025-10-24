import React, { useState } from 'react';

const GalleryWidget = () => {
  const [images, setImages] = useState([
    {
      id: 1,
      src: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=300&h=200&fit=crop&auto=format&q=80',
      alt: 'Modern building facade'
    },
    {
      id: 2,
      src: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=300&h=200&fit=crop&auto=format&q=80',
      alt: 'Architectural building'
    },
    {
      id: 3,
      src: 'https://images.unsplash.com/photo-1511818966892-d7d671e672a2?w=300&h=200&fit=crop&auto=format&q=80',
      alt: 'Contemporary building'
    }
  ]);
  const [currentIndex, setCurrentIndex] = useState(0);

  const addImage = () => {
    const newImage = {
      id: images.length + 1,
      src: `https://images.unsplash.com/photo-${1500000000000 + images.length}?w=300&h=200&fit=crop&auto=format&q=80`,
      alt: `Gallery image ${images.length + 1}`
    };
    setImages([...images, newImage]);
  };

  const nextImage = () => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  const prevImage = () => {
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const getVisibleImages = () => {
    const visible = [];
    for (let i = 0; i < 3; i++) {
      const index = (currentIndex + i) % images.length;
      visible.push(images[index]);
    }
    return visible;
  };

  return (
    <div className="bg-dark-card rounded-2xl p-6 shadow-2xl border border-dark-border">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-dark-hover rounded-full flex items-center justify-center">
            <span className="text-dark-text-secondary text-sm">?</span>
          </div>
          <div className="w-8 h-8 bg-dark-hover rounded-full flex items-center justify-center">
            <div className="w-4 h-4 grid grid-cols-2 gap-0.5">
              <div className="w-1.5 h-1.5 bg-dark-text-secondary rounded-sm"></div>
              <div className="w-1.5 h-1.5 bg-dark-text-secondary rounded-sm"></div>
              <div className="w-1.5 h-1.5 bg-dark-text-secondary rounded-sm"></div>
              <div className="w-1.5 h-1.5 bg-dark-text-secondary rounded-sm"></div>
            </div>
          </div>
          <h2 className="text-xl font-semibold text-dark-text">Gallery</h2>
        </div>
        
        {/* Controls */}
        <div className="flex items-center space-x-2">
          <button
            onClick={addImage}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200"
          >
            + ADD IMAGE
          </button>
          <button
            onClick={prevImage}
            className="w-8 h-8 bg-dark-hover hover:bg-dark-border rounded-lg flex items-center justify-center transition-colors duration-200"
          >
            <svg className="w-4 h-4 text-dark-text" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button
            onClick={nextImage}
            className="w-8 h-8 bg-dark-hover hover:bg-dark-border rounded-lg flex items-center justify-center transition-colors duration-200"
          >
            <svg className="w-4 h-4 text-dark-text" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>

      {/* Image Gallery */}
      <div className="grid grid-cols-3 gap-4">
        {getVisibleImages().map((image, index) => (
          <div
            key={`${image.id}-${index}`}
            className="relative group overflow-hidden rounded-lg bg-dark-bg border border-dark-border"
          >
            <img
              src={image.src}
              alt={image.alt}
              className="w-full h-32 object-cover filter grayscale hover:grayscale-0 transition-all duration-300"
            />
            <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300 flex items-center justify-center">
              <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Image Counter */}
      <div className="mt-4 text-center">
        <span className="text-dark-text-secondary text-sm">
          {currentIndex + 1} of {images.length} images
        </span>
      </div>
    </div>
  );
};

export default GalleryWidget;
