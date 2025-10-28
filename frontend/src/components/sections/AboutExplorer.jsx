import React from 'react';
import { portfolioData } from '../../data/mock';
import { MapPin, Mail, Phone, Linkedin, Github } from 'lucide-react';

const AboutExplorer = () => {
  const { about } = portfolioData;

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h3 className="text-3xl font-pirata text-[#8b6f47] mb-2">{about.name}</h3>
        <p className="text-xl text-[#6d5635] italic">{about.title}</p>
        <p className="text-lg text-[#8b6f47] mt-2 font-semibold">"{about.tagline}"</p>
      </div>

      <div className="border-t-2 border-b-2 border-[#8b6f47] py-4 my-4">
        <p className="text-base leading-relaxed">{about.bio}</p>
      </div>

      <div className="space-y-3">
        <h4 className="text-2xl font-pirata text-[#8b6f47] mb-3">Contact Coordinates</h4>
        
        <div className="flex items-center gap-3">
          <MapPin className="w-5 h-5 text-[#8b6f47]" />
          <span>{about.location}</span>
        </div>
        
        <div className="flex items-center gap-3">
          <Phone className="w-5 h-5 text-[#8b6f47]" />
          <span>{about.phone}</span>
        </div>
        
        <div className="flex items-center gap-3">
          <Mail className="w-5 h-5 text-[#8b6f47]" />
          <a href={`mailto:${about.email}`} className="hover:text-[#d4af37] transition-colors">
            {about.email}
          </a>
        </div>
        
        <div className="flex items-center gap-3">
          <Linkedin className="w-5 h-5 text-[#8b6f47]" />
          <a 
            href={`https://${about.linkedin}`} 
            target="_blank" 
            rel="noopener noreferrer"
            className="hover:text-[#d4af37] transition-colors"
          >
            {about.linkedin}
          </a>
        </div>
        
        <div className="flex items-center gap-3">
          <Github className="w-5 h-5 text-[#8b6f47]" />
          <a 
            href={`https://${about.github}`} 
            target="_blank" 
            rel="noopener noreferrer"
            className="hover:text-[#d4af37] transition-colors"
          >
            {about.github}
          </a>
        </div>
      </div>

      <div className="mt-6 space-y-4">
        <h4 className="text-2xl font-pirata text-[#8b6f47]">Education Voyage</h4>
        {portfolioData.education.map((edu, index) => (
          <div key={index} className="border-l-4 border-[#8b6f47] pl-4 py-2">
            <h5 className="font-bold text-lg text-[#4a3520]">{edu.degree}</h5>
            <p className="text-[#6d5635]">{edu.university}</p>
            <div className="flex gap-4 text-sm mt-1">
              <span className="text-[#8b6f47]">📍 {edu.location}</span>
              <span className="text-[#8b6f47]">📅 {edu.graduation}</span>
              {edu.gpa && <span className="text-[#d4af37] font-semibold">⭐ GPA: {edu.gpa}</span>}
            </div>
            {edu.note && <p className="text-sm text-[#6d5635] italic mt-1">{edu.note}</p>}
          </div>
        ))}
      </div>
    </div>
  );
};

export default AboutExplorer;