import React from 'react';
import { portfolioData } from '../../data/mock';
import { Rocket, Calendar, Wrench } from 'lucide-react';

const Projects = () => {
  const { projects } = portfolioData;

  return (
    <div className="space-y-6">
      <p className="text-center text-lg italic text-[#6d5635] mb-6">
        "Islands of innovation discovered during my expeditions through the AI archipelago..."
      </p>

      <div className="space-y-6">
        {projects.map((project, index) => (
          <div 
            key={index} 
            className="border-2 border-[#8b6f47] rounded-lg p-5 bg-gradient-to-br from-[#f9f3e8] to-[#f4e8d0] hover:shadow-lg transition-shadow duration-300"
          >
            {/* Project header */}
            <div className="flex items-start gap-3 mb-3">
              <Rocket className="w-6 h-6 text-[#d4af37] mt-1 flex-shrink-0" />
              <div className="flex-1">
                <h4 className="text-2xl font-pirata text-[#4a3520]">{project.name}</h4>
                <div className="flex items-center gap-2 mt-1">
                  <Calendar className="w-4 h-4 text-[#6d5635]" />
                  <span className="text-sm text-[#6d5635]">{project.date}</span>
                </div>
              </div>
            </div>

            {/* Description */}
            <p className="text-base text-[#3d2f1f] leading-relaxed mb-4">
              {project.description}
            </p>

            {/* Technologies */}
            <div className="border-t border-[#8b6f47]/30 pt-3">
              <div className="flex items-center gap-2 mb-2">
                <Wrench className="w-4 h-4 text-[#8b6f47]" />
                <span className="text-sm font-pirata text-[#8b6f47]">Tools & Technologies</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech, techIdx) => (
                  <span
                    key={techIdx}
                    className="px-2 py-1 bg-[#8b6f47]/20 border border-[#8b6f47] rounded text-xs text-[#4a3520]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 p-4 border-t-2 border-b-2 border-[#8b6f47] text-center">
        <p className="text-base text-[#6d5635] italic">
          "Each project is a treasure chest filled with lessons, innovations, and breakthroughs."
        </p>
      </div>
    </div>
  );
};

export default Projects;