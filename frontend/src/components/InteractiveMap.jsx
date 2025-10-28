import React, { useState } from 'react';
import { mapRegions } from '../data/mock';
import ScrollModal from './ScrollModal';
import AboutExplorer from './sections/AboutExplorer';
import Skills from './sections/Skills';
import WorkExperience from './sections/WorkExperience';
import Projects from './sections/Projects';
import Legend from './sections/Legend';

const MAP_IMAGE = 'https://customer-assets.emergentagent.com/job_1c62373a-1672-4414-bbb6-cec7932dc43d/artifacts/s443e30e_empty_render.png';

const InteractiveMap = () => {
  const [activeRegion, setActiveRegion] = useState(null);
  const [hoveredRegion, setHoveredRegion] = useState(null);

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
                {/* Interactive polygon */}
                {region.isRect ? (
                  <rect
                    x={region.coords.split(',')[0]}
                    y={region.coords.split(',')[1]}
                    width={region.coords.split(',')[2] - region.coords.split(',')[0]}
                    height={region.coords.split(',')[3] - region.coords.split(',')[1]}
                    className={`cursor-pointer pointer-events-auto transition-all duration-300 ${
                      hoveredRegion === region.id
                        ? 'fill-[#d4af37]/30 stroke-[#d4af37] stroke-[3px] region-glow'
                        : 'fill-transparent stroke-transparent hover:fill-[#d4af37]/20'
                    }`}
                    onClick={() => handleRegionClick(region.id)}
                    onMouseEnter={() => setHoveredRegion(region.id)}
                    onMouseLeave={() => setHoveredRegion(null)}
                  />
                ) : (
                  <polygon
                    points={region.coords}
                    className={`cursor-pointer pointer-events-auto transition-all duration-300 ${
                      hoveredRegion === region.id
                        ? 'fill-[#d4af37]/30 stroke-[#d4af37] stroke-[3px] region-glow'
                        : 'fill-transparent stroke-transparent hover:fill-[#d4af37]/20'
                    }`}
                    onClick={() => handleRegionClick(region.id)}
                    onMouseEnter={() => setHoveredRegion(region.id)}
                    onMouseLeave={() => setHoveredRegion(null)}
                  />
                )}

                {/* Region title */}
                <text
                  x={region.centerX}
                  y={region.centerY}
                  className={`font-pirata text-2xl pointer-events-none select-none transition-all duration-300 ${
                    hoveredRegion === region.id
                      ? 'fill-[#d4af37] text-glow opacity-100'
                      : 'fill-[#8b6f47] opacity-70'
                  }`}
                  textAnchor="middle"
                  dominantBaseline="middle"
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