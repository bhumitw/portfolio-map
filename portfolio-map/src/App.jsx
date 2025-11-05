import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Volume2, VolumeX, Compass } from 'lucide-react';
import ScrollModal from './components/ScrollModal';
import AboutExplorer from './components/sections/AboutExplorer';
import Skills from './components/sections/Skills';
import WorkExperience from './components/sections/WorkExperience';
import Projects from './components/sections/Projects';
import Legend from './components/sections/Legend';
import KrakenSecret from './components/sections/KrakenSecret';

export default function FantasyMap() {
  const [activeSection, setActiveSection] = useState(null);
  const [hoveredArea, setHoveredArea] = useState(null);
  const [audioEnabled, setAudioEnabled] = useState(false);
  const [mapDimensions, setMapDimensions] = useState({ width: 0, height: 0 });
  const mapRef = useRef(null);
  const audioRef = useRef(null);

  // Map areas with exact coordinates from HTML
  const mapAreas = [
    {
      id: 'about',
      name: 'About the Explorer',
      coords: '703,181,665,245,649,285,681,308,733,289,761,302,811,291,837,255,836,226,792,165',
      component: AboutExplorer,
      position: { top: '15%', left: '55%' }
    },
    {
      id: 'work',
      name: 'Work Experience Bay',
      coords: '1167,573,1217,599,1233,639,1256,657,1286,672,1299,658,1332,658,1349,653,1358,632,1380,631,1384,618,1391,605,1411,585,1422,563,1202,554',
      component: WorkExperience,
      position: { top: '45%', left: '85%' }
    },
    {
      id: 'skills',
      name: 'Isle of Skills',
      coords: '1037,806,985,824,995,866,1039,901,1088,916,1136,894,1185,859,1195,835,1110,803,1056,793',
      component: Skills,
      position: { top: '65%', left: '75%' }
    },
    {
      id: 'projects',
      name: 'Project Archipelago',
      coords: '529,547,559,536,588,495,616,521,655,486,699,525,779,578,725,589,733,611,750,615,734,626,715,628,716,639,719,647,727,657,733,661,703,660,684,658,672,657,665,666,655,672,646,680,632,683,621,685,611,685,598,683,581,679,564,677,554,669,545,664,537,658,526,642,516,632,499,631,491,631,482,627,491,616,486,597,501,586',
      component: Projects,
      position: { top: '50%', left: '42%' }
    },
    {
      id: 'legend',
      name: 'Legend',
      coords: '80,493,341,684',
      rect: true,
      component: Legend,
      position: { top: '50%', left: '15%' }
    },
    {
      id: 'kraken',
      name: '🐙',
      coords: '50,400,180,580',
      rect: true,
      component: KrakenSecret,
      position: { top: '48%', left: '7%' },
      hidden: true
    }
  ];

  useEffect(() => {
    const updateDimensions = () => {
      if (mapRef.current) {
        const rect = mapRef.current.getBoundingClientRect();
        setMapDimensions({ width: rect.width, height: rect.height });
      }
    };

    updateDimensions();
    window.addEventListener('resize', updateDimensions);
    return () => window.removeEventListener('resize', updateDimensions);
  }, []);

  const handleAreaClick = (areaId) => {
    setActiveSection(areaId);
    playSound('scroll');
  };

  const closeModal = () => {
    setActiveSection(null);
    playSound('close');
  };

  const playSound = (type) => {
    if (!audioEnabled) return;
    // Sound effects would be played here
    const audio = new Audio();
    if (type === 'scroll') {
      audio.src = 'data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvmcfBTGH0fPTgjEELYPM7+CVTAYRY7Dp7q1aGAg+ltryxnkpBSl+zPLaizsIGGS57+OdTgwLTKXh8LhjHgU2jdXzzn0vBC2Bzu/gkEELElyx6OyrWBUIQ5zd8sFuIAUug8jv35ZFCRZiturqpVITC0ml4O+2ZB4GM4nU8tGAMQQtg87w4JBBDBJY';
    }
    if (type === 'close') {
      audio.src = 'data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvmcfBTGH0fPTgjEELYPM7+CVTAYRY7Dp7q1aGAg+ltryxnkpBSl+zPLaizsIGGS57+OdTgwLTKXh8LhjHgU2jdXzzn0vBC2Bzu/gkEELElyx6OyrWBUIQ5zd8sFuIAUug8jv35ZFCRZiturqpVITC0ml4O+2ZB4GM4nU8tGAMQQtg87w4JBBDBJY';
    }
    audio.volume = 0.3;
    audio.play().catch(() => {});
  };

  const toggleAudio = () => {
    setAudioEnabled(!audioEnabled);
    if (audioRef.current) {
      if (!audioEnabled) {
        audioRef.current.play().catch(() => {});
      } else {
        audioRef.current.pause();
      }
    }
  };

  const isPointInPolygon = (point, polygon) => {
    const coords = polygon.split(',').map(Number);
    const x = point.x;
    const y = point.y;
    let inside = false;

    for (let i = 0, j = coords.length - 2; i < coords.length; i += 2, j = i - 2) {
      const xi = coords[i], yi = coords[i + 1];
      const xj = coords[j], yj = coords[j + 1];

      const intersect = ((yi > y) !== (yj > y)) &&
        (x < (xj - xi) * (y - yi) / (yj - yi) + xi);
      if (intersect) inside = !inside;
    }

    return inside;
  };

  const handleMapClick = (e) => {
    const rect = mapRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 1600;
    const y = ((e.clientY - rect.top) / rect.height) * 1067;

    for (const area of mapAreas) {
      if (area.rect) {
        const coords = area.coords.split(',').map(Number);
        if (x >= coords[0] && x <= coords[2] && y >= coords[1] && y <= coords[3]) {
          handleAreaClick(area.id);
          return;
        }
      } else {
        if (isPointInPolygon({ x, y }, area.coords)) {
          handleAreaClick(area.id);
          return;
        }
      }
    }
  };

  const handleMapHover = (e) => {
    const rect = mapRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 1600;
    const y = ((e.clientY - rect.top) / rect.height) * 1067;

    let found = false;
    for (const area of mapAreas) {
      if (area.hidden) continue;

      if (area.rect) {
        const coords = area.coords.split(',').map(Number);
        if (x >= coords[0] && x <= coords[2] && y >= coords[1] && y <= coords[3]) {
          setHoveredArea(area.id);
          found = true;
          return;
        }
      } else {
        if (isPointInPolygon({ x, y }, area.coords)) {
          setHoveredArea(area.id);
          found = true;
          return;
        }
      }
    }

    if (!found) setHoveredArea(null);
  };

  const activeArea = mapAreas.find(area => area.id === activeSection);

  return (
    <div className="relative w-full h-screen overflow-hidden bg-[#2b2416]">
      {/* Background ambient audio */}
      <audio ref={audioRef} loop>
        <source src="/Leave Her Johnny.mp3" type="audio/mpeg" />
      </audio>

      {/* Map container */}
      <div
        ref={mapRef}
        className="absolute inset-0 w-full h-full cursor-crosshair"
        onClick={handleMapClick}
        onMouseMove={handleMapHover}
        style={{
          backgroundImage: 'url(/empty_render.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}
      >
        {/* Area labels - now without polygon overlays */}
        {mapAreas.map(area => (
          !area.hidden && (
            <motion.div
              key={area.id}
              className="absolute pointer-events-none"
              style={area.position}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
            >
              <div
                className={`
                  text-lg md:text-xl font-pirate text-black
                  drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]
                  transition-all duration-300 transform -translate-x-1/2 -translate-y-1/2
                  ${hoveredArea === area.id ? 'scale-110 text-yellow-500 drop-shadow-[0_0_15px_rgba(255,215,0,0.8)]' : ''}
                `}
                style={{
                  textShadow: hoveredArea === area.id
                    ? '0 0 20px rgba(255, 215, 0, 0.8), 0 0 30px rgba(255, 215, 0, 0.5)'
                    : '2px 2px 4px rgba(0,0,0,0.9)'
                }}
              >
                {area.name}
              </div>
            </motion.div>
          )
        ))}

        {/* Animated compass - positioned to not overlap with map compass */}
        <motion.div
          className="absolute top-8 right-8 pointer-events-none"
          animate={{ rotate: 360 }}
          transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
        >
          <Compass className="w-16 h-16 text-amber-700 opacity-40" />
        </motion.div>
      </div>

      {/* Audio control */}
      <button
        onClick={toggleAudio}
        className="absolute top-6 left-6 z-50 p-3 bg-amber-900/80 rounded-full
                   hover:bg-amber-800 transition-all duration-300 backdrop-blur-sm
                   border-2 border-amber-700 shadow-lg"
      >
        {audioEnabled ? (
          <Volume2 className="w-6 h-6 text-amber-100" />
        ) : (
          <VolumeX className="w-6 h-6 text-amber-100" />
        )}
      </button>

      {/* Modals */}
      <AnimatePresence>
        {activeSection && activeArea && (
          <ScrollModal onClose={closeModal} title={activeArea.name}>
            <activeArea.component />
          </ScrollModal>
        )}
      </AnimatePresence>
    </div>
  );
}