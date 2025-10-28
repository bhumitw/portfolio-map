import React, { useState, useRef, useEffect } from 'react';
import { mapRegions } from '../data/mock';
import ScrollModal from './ScrollModal';
import AboutExplorer from './sections/AboutExplorer';
import Skills from './sections/Skills';
import WorkExperience from './sections/WorkExperience';
import Projects from './sections/Projects';
import Legend from './sections/Legend';
import { Volume2, VolumeX } from 'lucide-react';

const MAP_IMAGE = 'https://customer-assets.emergentagent.com/job_1c62373a-1672-4414-bbb6-cec7932dc43d/artifacts/s443e30e_empty_render.png';

const InteractiveMap = () => {
  const [activeRegion, setActiveRegion] = useState(null);
  const [hoveredRegion, setHoveredRegion] = useState(null);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const audioRef = useRef(null);

  useEffect(() => {
    // Initialize audio element
    audioRef.current = new Audio('https://cdn.pixabay.com/download/audio/2022/03/10/audio_4a468e7eb8.mp3');
    audioRef.current.loop = true;
    audioRef.current.volume = 0.3;

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  const toggleMusic = () => {
    if (audioRef.current) {
      if (isMusicPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play().catch(err => console.log('Audio play failed:', err));
      }
      setIsMusicPlaying(!isMusicPlaying);
    }
  };

  const handleRegionClick = (regionId) => {
    setActiveRegion(regionId);
  };

  const handleCloseModal = () => {
    setActiveRegion(null);
  };

  const renderModalContent = () => {
    const region = mapRegions.find(r => r.id === activeRegion);
    if (!region) return null;

    const contentMap = {
      about: <AboutExplorer />,
      skills: <Skills />,
      work: <WorkExperience />,
      projects: <Projects />,
      legend: <Legend />
    };

    return (
      <ScrollModal
        isOpen={!!activeRegion}
        onClose={handleCloseModal}
        title={region.title}
      >
        {contentMap[activeRegion]}
      </ScrollModal>
    );
  };

  return (
    <div className="relative w-full h-screen overflow-hidden bg-[#2d2416]">
      {/* Music toggle button */}
      <button
        onClick={toggleMusic}
        className="fixed top-6 right-6 z-30 p-3 rounded-full bg-[#8b6f47] hover:bg-[#6d5635] transition-all duration-200 shadow-lg border-2 border-[#f4e8d0] hover:scale-110"
        aria-label="Toggle Music"
        title={isMusicPlaying ? 'Mute Music' : 'Play Music'}
      >
        {isMusicPlaying ? (
          <Volume2 className="w-6 h-6 text-[#f4e8d0]" />
        ) : (
          <VolumeX className="w-6 h-6 text-[#f4e8d0]" />
        )}
      </button>

      {/* Map container */}
      <div className="relative w-full h-full flex items-center justify-center">
        <div className="relative max-w-full max-h-full">
          {/* Map image */}
          <img
            src={MAP_IMAGE}
            alt="Fantasy Treasure Map"
            className="w-full h-auto max-h-screen object-contain"
            useMap="#treasure-map"
          />

          {/* SVG overlay for polygons */}
          <svg
            className="absolute top-0 left-0 w-full h-full pointer-events-none"
            viewBox="0 0 1500 1100"
            preserveAspectRatio="xMidYMid meet"
          >
            {mapRegions.map((region) => (
              <g key={region.id}>
                {/* Interactive polygon - invisible, only for click/hover detection */}
                {region.isRect ? (
                  <rect
                    x={region.coords.split(',')[0]}
                    y={region.coords.split(',')[1]}
                    width={region.coords.split(',')[2] - region.coords.split(',')[0]}
                    height={region.coords.split(',')[3] - region.coords.split(',')[1]}
                    className="cursor-pointer pointer-events-auto transition-all duration-300 fill-transparent stroke-transparent hover:fill-transparent"
                    onClick={() => handleRegionClick(region.id)}
                    onMouseEnter={() => setHoveredRegion(region.id)}
                    onMouseLeave={() => setHoveredRegion(null)}
                  />
                ) : (
                  <polygon
                    points={region.coords}
                    className="cursor-pointer pointer-events-auto transition-all duration-300 fill-transparent stroke-transparent hover:fill-transparent"
                    onClick={() => handleRegionClick(region.id)}
                    onMouseEnter={() => setHoveredRegion(region.id)}
                    onMouseLeave={() => setHoveredRegion(null)}
                  />
                )}

                {/* Region title - brown wood color */}
                <text
                  x={region.centerX}
                  y={region.centerY}
                  className={`font-pirata pointer-events-none select-none transition-all duration-300 ${
                    hoveredRegion === region.id
                      ? 'fill-[#d4af37] text-glow-bright opacity-100'
                      : 'fill-[#4a3520] opacity-95'
                  }`}
                  textAnchor="middle"
                  dominantBaseline="middle"
                  style={{ fontSize: '32px', fontWeight: 600 }}
                >
                  {region.title}
                </text>
              </g>
            ))}
          </svg>
        </div>
      </div>

      {/* Render modal */}
      {renderModalContent()}
    </div>
  );
};

export default InteractiveMap;