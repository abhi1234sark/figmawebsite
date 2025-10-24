import React from 'react';
import AboutMeWidget from './components/AboutMeWidget';
import GalleryWidget from './components/GalleryWidget';

function App() {
  return (
    <div className="min-h-screen bg-dark-bg p-8">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left side - empty but responsive */}
          <div className="hidden lg:block">
            {/* This side remains empty as per requirements */}
          </div>
          
          {/* Right side - Widgets */}
          <div className="space-y-8">
            <AboutMeWidget />
            <GalleryWidget />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
