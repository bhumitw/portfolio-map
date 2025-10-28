import React from 'react';
import { portfolioData } from '../../data/mock';
import { Code, Brain, Database, Compass } from 'lucide-react';

const Skills = () => {
  const { skills } = portfolioData;

  const skillCategories = [
    {
      title: 'Languages & Scripting',
      icon: Code,
      items: skills.languages,
      color: '#8b6f47'
    },
    {
      title: 'AI/ML Arsenal',
      icon: Brain,
      items: skills.aiml,
      color: '#d4af37'
    },
    {
      title: 'Data & Cloud Mastery',
      icon: Database,
      items: skills.dataCloud,
      color: '#6d5635'
    },
    {
      title: 'Domain Expertise',
      icon: Compass,
      items: skills.domains,
      color: '#a0826d'
    }
  ];

  return (
    <div className="space-y-6">
      <p className="text-center text-lg italic text-[#6d5635] mb-6">
        "Treasures collected from countless expeditions across the digital seas..."
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {skillCategories.map((category, idx) => {
          const IconComponent = category.icon;
          return (
            <div key={idx} className="border-2 border-[#8b6f47] rounded-lg p-4 bg-[#f9f3e8]/50">
              <div className="flex items-center gap-3 mb-3">
                <IconComponent className="w-6 h-6" style={{ color: category.color }} />
                <h4 className="text-xl font-pirata" style={{ color: category.color }}>
                  {category.title}
                </h4>
              </div>
              <div className="flex flex-wrap gap-2">
                {category.items.map((skill, skillIdx) => (
                  <span
                    key={skillIdx}
                    className="px-3 py-1 bg-[#8b6f47]/20 border border-[#8b6f47] rounded-full text-sm text-[#4a3520] hover:bg-[#d4af37]/30 hover:border-[#d4af37] transition-all duration-200"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-8 p-4 border-t-2 border-b-2 border-[#8b6f47] text-center">
        <p className="text-lg text-[#6d5635] italic">
          "Each skill is a compass point guiding me through uncharted territories of innovation."
        </p>
      </div>
    </div>
  );
};

export default Skills;