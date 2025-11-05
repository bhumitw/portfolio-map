import React from 'react';
import { User, MapPin, Anchor, Ship } from 'lucide-react';

export default function AboutExplorer() {
  return (
    <div className="text-amber-900 space-y-6">
      <div className="flex items-start gap-4">
        <div className="w-24 h-24 rounded-full bg-amber-900/20 flex items-center justify-center border-4 border-amber-900/30">
          <User className="w-12 h-12 text-amber-900" />
        </div>
        <div className="flex-1">
          <h3 className="text-2xl font-pirate mb-2">Captain [Your Name]</h3>
          <p className="flex items-center gap-2 text-amber-800">
            <MapPin className="w-4 h-4" />
            <span>[Your Location]</span>
          </p>
        </div>
      </div>

      <div className="space-y-4 text-lg leading-relaxed">
        <p className="first-letter:text-5xl first-letter:font-pirate first-letter:float-left first-letter:mr-2 first-letter:text-amber-900">
          Ahoy there, fellow traveler! I am a seasoned explorer of the digital realms,
          charting courses through uncharted territories of code and creativity.
        </p>

        <p>
          With years of experience navigating the treacherous waters of web development,
          I've discovered treasures in React, conquered the islands of JavaScript,
          and mapped the continents of modern frameworks.
        </p>

        <p>
          My journey has taken me through storms of complex projects and calm seas of
          elegant solutions. Each voyage has strengthened my resolve and sharpened my skills.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8">
        <div className="p-4 bg-amber-900/10 rounded-lg border-2 border-amber-900/20">
          <Anchor className="w-8 h-8 text-amber-900 mb-2" />
          <h4 className="font-pirate text-xl mb-2">Mission</h4>
          <p className="text-sm">
            To craft exceptional digital experiences that inspire and empower users
            across all seas.
          </p>
        </div>

        <div className="p-4 bg-amber-900/10 rounded-lg border-2 border-amber-900/20">
          <Ship className="w-8 h-8 text-amber-900 mb-2" />
          <h4 className="font-pirate text-xl mb-2">Vision</h4>
          <p className="text-sm">
            Building bridges between imagination and reality through innovative technology
            and design.
          </p>
        </div>
      </div>

      <div className="mt-8 p-6 bg-gradient-to-r from-amber-900/20 to-amber-800/20 rounded-lg border-l-4 border-amber-900">
        <p className="italic text-amber-900 font-medium">
          "The best code is like a well-charted map - clear, purposeful, and leading
          others to treasure."
        </p>
        <p className="text-right mt-2 text-sm text-amber-800">- Ancient Developer Proverb</p>
      </div>
    </div>
  );
}