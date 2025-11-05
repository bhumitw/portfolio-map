import React from 'react';
import { motion } from 'framer-motion';
import { X } from 'lucide-react';

export default function ScrollModal({ children, onClose, title }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.8, rotateX: -15, opacity: 0 }}
        animate={{ scale: 1, rotateX: 0, opacity: 1 }}
        exit={{ scale: 0.8, rotateX: 15, opacity: 0 }}
        transition={{ type: 'spring', damping: 25, stiffness: 300 }}
        className="relative max-w-4xl w-full max-h-[90vh] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
        style={{
          perspective: '1000px'
        }}
      >
        {/* Scroll parchment */}
        <div
          className="relative bg-[#f4e8d0] rounded-lg shadow-2xl overflow-hidden"
          style={{
            backgroundImage: `
              linear-gradient(to bottom,
                rgba(244, 232, 208, 0.9),
                rgba(230, 218, 190, 0.9)
              ),
              url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='400'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' /%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.05'/%3E%3C/svg%3E")
            `,
            boxShadow: `
              0 20px 60px rgba(0, 0, 0, 0.5),
              inset 0 1px 0 rgba(255, 255, 255, 0.3),
              inset 0 -1px 0 rgba(0, 0, 0, 0.2)
            `
          }}
        >
          {/* Torn edges effect */}
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-b from-amber-900/20 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 h-2 bg-gradient-to-t from-amber-900/20 to-transparent" />
            <div className="absolute top-0 bottom-0 left-0 w-2 bg-gradient-to-r from-amber-900/20 to-transparent" />
            <div className="absolute top-0 bottom-0 right-0 w-2 bg-gradient-to-l from-amber-900/20 to-transparent" />
          </div>

          {/* Decorative border */}
          <div className="absolute inset-4 border-2 border-amber-900/30 pointer-events-none rounded"
               style={{ borderImage: 'repeating-linear-gradient(45deg, #78350f, #78350f 10px, transparent 10px, transparent 20px) 1' }} />

          {/* Header with title */}
          <div className="relative border-b-2 border-amber-900/30 bg-gradient-to-b from-amber-900/10 to-transparent px-8 py-6">
            <h2 className="text-3xl md:text-4xl font-pirate text-amber-900 text-center drop-shadow-lg">
              {title}
            </h2>

            {/* Close button - crossed swords style */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-2 rounded-full bg-amber-900/20
                         hover:bg-red-900/30 transition-all duration-300 group"
            >
              <div className="relative w-8 h-8">
                <X className="w-8 h-8 text-amber-900 group-hover:text-red-900
                             transition-colors duration-300 group-hover:rotate-90
                             transform transition-transform"
                   strokeWidth={3} />
              </div>
            </button>
          </div>

          {/* Content */}
          <div className="relative overflow-y-auto max-h-[calc(90vh-120px)] px-8 py-6
                          scrollbar-thin scrollbar-thumb-amber-900/50 scrollbar-track-amber-900/10">
            <div className="prose prose-amber max-w-none">
              {children}
            </div>
          </div>

          {/* Footer decoration */}
          <div className="relative border-t-2 border-amber-900/30 bg-gradient-to-t from-amber-900/10 to-transparent px-8 py-4">
            <div className="flex justify-center items-center gap-4">
              <div className="w-16 h-0.5 bg-amber-900/30" />
              <div className="w-3 h-3 rotate-45 bg-amber-900/30" />
              <div className="w-16 h-0.5 bg-amber-900/30" />
            </div>
          </div>
        </div>

        {/* Curl effect at bottom corner */}
        <div className="absolute bottom-0 right-0 w-24 h-24 pointer-events-none">
          <div
            className="absolute bottom-0 right-0 w-full h-full bg-gradient-to-tl
                       from-amber-900/40 via-amber-800/20 to-transparent"
            style={{
              clipPath: 'polygon(100% 0%, 100% 100%, 0% 100%)',
              transform: 'perspective(100px) rotateX(-5deg)',
              transformOrigin: 'bottom right'
            }}
          />
        </div>
      </motion.div>
    </motion.div>
  );
}