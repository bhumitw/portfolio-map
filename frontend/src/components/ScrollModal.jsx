import React from 'react';
import { X } from 'lucide-react';

const ScrollModal = ({ isOpen, onClose, title, children }) => {
  if (!isOpen) return null;

  return (
    <>
      <div 
        className="fixed inset-0 bg-black/60 z-40 backdrop-blur-sm"
        onClick={onClose}
        style={{ animation: 'fadeIn 0.3s ease-out' }}
      />
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none">
        <div className="w-full h-full flex items-center justify-center py-8">
          <div 
            className="relative w-full max-w-3xl max-h-[85vh] overflow-y-auto scroll-parchment pointer-events-auto"
            onClick={(e) => e.stopPropagation()}
            style={{ animation: 'scrollUnfurl 0.5s ease-out' }}
          >
            {/* Parchment background */}
            <div className="relative bg-gradient-to-br from-[#f4e8d0] via-[#e8d5b7] to-[#d9c4a0] rounded-lg shadow-2xl border-8 border-[#8b6f47] p-8">
              {/* Aged texture overlay */}
              <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMDAiIGhlaWdodD0iMzAwIj48ZmlsdGVyIGlkPSJhIj48ZmVUdXJidWxlbmNlIGJhc2VGcmVxdWVuY3k9Ii43NSIgc3RpdGNoVGlsZXM9InN0aXRjaCIgdHlwZT0iZnJhY3RhbE5vaXNlIi8+PGZlQ29sb3JNYXRyaXggdHlwZT0ic2F0dXJhdGUiIHZhbHVlcz0iMCIvPjwvZmlsdGVyPjxwYXRoIGQ9Ik0wIDBoMzAwdjMwMEgweiIgZmlsdGVyPSJ1cmwoI2EpIiBvcGFjaXR5PSIuMDUiLz48L3N2Zz4=')] opacity-40 rounded-lg pointer-events-none" />
              
              {/* Close button - Enhanced visibility and positioned better */}
              <button
                onClick={onClose}
                className="sticky top-0 float-right -mt-2 -mr-2 z-10 p-3 rounded-full bg-[#8b6f47] hover:bg-[#d4af37] transition-all duration-200 shadow-2xl border-4 border-[#f4e8d0] hover:scale-110"
                aria-label="Close"
                title="Return to Map"
              >
                <X className="w-6 h-6 text-[#f4e8d0] stroke-[3]" />
              </button>

              {/* Title */}
              <h2 className="font-pirata text-4xl md:text-5xl text-[#4a3520] mb-6 text-center drop-shadow-md clear-both">
                {title}
              </h2>

              {/* Content */}
              <div className="relative font-uncial text-[#3d2f1f] leading-relaxed">
                {children}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ScrollModal;