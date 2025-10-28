import React from 'react';
import { portfolioData } from '../../data/mock';
import { Briefcase, MapPin, Calendar, Award } from 'lucide-react';

const WorkExperience = () => {
  const { workExperience } = portfolioData;

  return (
    <div className="space-y-6">
      <p className="text-center text-lg italic text-[#6d5635] mb-6">
        "Navigating the professional seas, leaving footprints of innovation in my wake..."
      </p>

      <div className="space-y-8">
        {workExperience.map((job, index) => (
          <div key={index} className="relative">
            {/* Company header */}
            <div className="border-2 border-[#8b6f47] rounded-lg p-4 bg-gradient-to-br from-[#f9f3e8] to-[#f4e8d0]">
              <div className="flex items-start gap-3 mb-3">
                <Briefcase className="w-6 h-6 text-[#d4af37] mt-1 flex-shrink-0" />
                <div className="flex-1">
                  <h4 className="text-2xl font-pirata text-[#4a3520]">{job.role}</h4>
                  <p className="text-xl text-[#8b6f47] font-semibold">{job.company}</p>
                  <div className="flex flex-wrap gap-4 mt-2 text-sm">
                    <span className="flex items-center gap-1 text-[#6d5635]">
                      <Calendar className="w-4 h-4" />
                      {job.period}
                    </span>
                    <span className="flex items-center gap-1 text-[#6d5635]">
                      <MapPin className="w-4 h-4" />
                      {job.location}
                    </span>
                  </div>
                </div>
              </div>

              {/* Achievements */}
              <div className="mt-4 space-y-2">
                <h5 className="font-pirata text-lg text-[#8b6f47] flex items-center gap-2">
                  <Award className="w-5 h-5" />
                  Key Achievements
                </h5>
                <ul className="space-y-2 ml-4">
                  {job.achievements.map((achievement, achIdx) => (
                    <li key={achIdx} className="flex gap-2 text-sm leading-relaxed">
                      <span className="text-[#d4af37] font-bold mt-1">⚓</span>
                      <span className="text-[#3d2f1f]">{achievement}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Connector line for timeline effect */}
            {index < workExperience.length - 1 && (
              <div className="flex justify-center my-4">
                <div className="w-0.5 h-8 bg-gradient-to-b from-[#8b6f47] to-transparent" />
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="mt-8 p-4 border-t-2 border-[#8b6f47] text-center">
        <p className="text-base text-[#6d5635] italic">
          "From database fortresses to AI frontiers - every port has shaped the explorer I am today."
        </p>
      </div>
    </div>
  );
};

export default WorkExperience;