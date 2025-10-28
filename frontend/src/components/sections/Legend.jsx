import React from 'react';
import { portfolioData } from '../../data/mock';
import { Mail, Phone, Linkedin, Github, MapPin, Scroll } from 'lucide-react';

const Legend = () => {
  const { about } = portfolioData;

  return (
    <div className="space-y-6">
      <div className="text-center mb-6">
        <Scroll className="w-12 h-12 text-[#d4af37] mx-auto mb-3" />
        <p className="text-lg italic text-[#6d5635]">
          "Every great map needs a legend - here's how to reach this explorer..."
        </p>
      </div>

      <div className="border-2 border-[#8b6f47] rounded-lg p-6 bg-gradient-to-br from-[#f9f3e8] to-[#f4e8d0] space-y-4">
        <h4 className="text-2xl font-pirata text-[#4a3520] text-center mb-4">Contact the Explorer</h4>
        
        <div className="space-y-4">
          <div className="flex items-center gap-3 p-3 bg-white/50 rounded-lg border border-[#8b6f47]/30">
            <MapPin className="w-5 h-5 text-[#8b6f47] flex-shrink-0" />
            <div>
              <p className="text-xs text-[#6d5635] font-semibold">Current Location</p>
              <p className="text-base text-[#3d2f1f]">{about.location}</p>
            </div>
          </div>
          
          <div className="flex items-center gap-3 p-3 bg-white/50 rounded-lg border border-[#8b6f47]/30">
            <Phone className="w-5 h-5 text-[#8b6f47] flex-shrink-0" />
            <div>
              <p className="text-xs text-[#6d5635] font-semibold">Signal Line</p>
              <a href={`tel:${about.phone}`} className="text-base text-[#3d2f1f] hover:text-[#d4af37] transition-colors">
                {about.phone}
              </a>
            </div>
          </div>
          
          <div className="flex items-center gap-3 p-3 bg-white/50 rounded-lg border border-[#8b6f47]/30">
            <Mail className="w-5 h-5 text-[#8b6f47] flex-shrink-0" />
            <div>
              <p className="text-xs text-[#6d5635] font-semibold">Message in a Bottle</p>
              <a 
                href={`mailto:${about.email}`} 
                className="text-base text-[#3d2f1f] hover:text-[#d4af37] transition-colors break-all"
              >
                {about.email}
              </a>
            </div>
          </div>
          
          <div className="flex items-center gap-3 p-3 bg-white/50 rounded-lg border border-[#8b6f47]/30">
            <Linkedin className="w-5 h-5 text-[#8b6f47] flex-shrink-0" />
            <div>
              <p className="text-xs text-[#6d5635] font-semibold">Professional Harbor</p>
              <a 
                href={`https://${about.linkedin}`} 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-base text-[#3d2f1f] hover:text-[#d4af37] transition-colors break-all"
              >
                {about.linkedin}
              </a>
            </div>
          </div>
          
          <div className="flex items-center gap-3 p-3 bg-white/50 rounded-lg border border-[#8b6f47]/30">
            <Github className="w-5 h-5 text-[#8b6f47] flex-shrink-0" />
            <div>
              <p className="text-xs text-[#6d5635] font-semibold">Code Repository</p>
              <a 
                href={`https://${about.github}`} 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-base text-[#3d2f1f] hover:text-[#d4af37] transition-colors break-all"
              >
                {about.github}
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="text-center pt-6 border-t-2 border-[#8b6f47]">
        <p className="text-sm text-[#6d5635] italic mb-2">
          "Ready to embark on a collaborative voyage?"
        </p>
        <a 
          href={`mailto:${about.email}?subject=Let's Chart New Territories Together`}
          className="inline-block px-6 py-3 bg-gradient-to-r from-[#8b6f47] to-[#6d5635] text-[#f4e8d0] rounded-lg font-pirata text-lg hover:from-[#d4af37] hover:to-[#8b6f47] transition-all duration-300 shadow-lg"
        >
          Send a Message
        </a>
      </div>
    </div>
  );
};

export default Legend;