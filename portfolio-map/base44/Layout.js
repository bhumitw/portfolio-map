import React from "react";

export default function Layout({ children }) {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Pirata+One&family=Uncial+Antiqua&display=swap');
        
        .font-pirate {
          font-family: 'Pirata One', cursive;
        }
        
        .font-uncial {
          font-family: 'Uncial Antiqua', cursive;
        }
        
        * {
          cursor: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24'%3E%3Cpath fill='%238B4513' d='M12 2l3 7h7l-5.5 4 2 7L12 16l-6.5 4 2-7L2 9h7z'/%3E%3C/svg%3E"), auto;
        }
        
        a, button {
          cursor: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24'%3E%3Cpath fill='%23FFD700' d='M13.5 2l2 5 5.5 1-4 4 1 6-4.5-3-4.5 3 1-6-4-4 5.5-1z'/%3E%3C/svg%3E"), pointer !important;
        }

        /* Custom scrollbar */
        ::-webkit-scrollbar {
          width: 12px;
        }

        ::-webkit-scrollbar-track {
          background: rgba(139, 69, 19, 0.1);
        }

        ::-webkit-scrollbar-thumb {
          background: rgba(139, 69, 19, 0.5);
          border-radius: 6px;
        }

        ::-webkit-scrollbar-thumb:hover {
          background: rgba(139, 69, 19, 0.7);
        }

        /* Thin scrollbar utility */
        .scrollbar-thin {
          scrollbar-width: thin;
          scrollbar-color: rgba(120, 53, 15, 0.5) rgba(120, 53, 15, 0.1);
        }

        .scrollbar-thin::-webkit-scrollbar {
          width: 8px;
        }

        .scrollbar-thumb-amber-900\/50::-webkit-scrollbar-thumb {
          background: rgba(120, 53, 15, 0.5);
        }

        .scrollbar-track-amber-900\/10::-webkit-scrollbar-track {
          background: rgba(120, 53, 15, 0.1);
        }
      `}</style>
      
      <div className="font-uncial">
        {children}
      </div>
    </>
  );
}