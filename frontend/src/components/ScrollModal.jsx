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
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
        <div 
          className="relative w-full max-w-3xl my-8 scroll-parchment"
          onClick={(e) => e.stopPropagation()}
          style={{ animation: 'scrollUnfurl 0.5s ease-out' }}
        >
          {/* Parchment background */}
          <div className="relative bg-gradient-to-br from-[#f4e8d0] via-[#e8d5b7] to-[#d9c4a0] rounded-lg shadow-2xl border-8 border-[#8b6f47] p-8">
            {/* Aged texture overlay */}
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMDAiIGhlaWdodD0iMzAwIj48ZmlsdGVyIGlkPSJhIj48ZmVUdXJidWxlbmNlIGJhc2VGcmVxdWVuY3k9Ii43NSIgc3RpdGNoVGlsZXM9InN0aXRjaCIgdHlwZT0iZnJhY3RhbE5vaXNlIi8+PGZlQ29sb3JNYXRyaXggdHlwZT0ic2F0dXJhdGUiIHZhbHVlcz0iMCIvPjwvZmlsdGVyPjxwYXRoIGQ9Ik0wIDBoMzAwdjMwMEgweiIgZmlsdGVyPSJ1cmwoI2EpIiBvcGFjaXR5PSIuMDUiLz48L3N2Zz4=')] opacity-40 rounded-lg pointer-events-none" />
            
            {/* Close button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 z-10 p-2 rounded-full bg-[#8b6f47] hover:bg-[#6d5635] transition-colors shadow-lg"
              aria-label="Close"
            >
              <X className="w-5 h-5 text-[#f4e8d0]" />
            </button>

            {/* Title */}
            <h2 className="font-pirata text-4xl md:text-5xl text-[#4a3520] mb-6 text-center drop-shadow-md">
              {title}
            </h2>

            {/* Content */}
            <div className="relative font-uncial text-[#3d2f1f] leading-relaxed">
              {children}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ScrollModal;