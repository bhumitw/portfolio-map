import React from 'react';
import { Briefcase, Calendar, MapPin, Anchor } from 'lucide-react';
import { motion } from 'framer-motion';

export default function WorkExperience() {
  const experiences = [
    {
      title: 'Senior Frontend Navigator',
      company: 'Digital Seas Inc.',
      location: 'Remote Waters',
      period: '2021 - Present',
      description: 'Leading the frontend fleet, charting new territories in React and modern web technologies. Mentoring junior sailors and architecting scalable solutions.',
      achievements: [
        'Increased ship speed by 40% through performance optimizations',
        'Led a crew of 8 developers on critical expeditions',
        'Discovered new lands of accessibility and user experience'
      ]
    },
    {
      title: 'Full-Stack Explorer',
      company: 'Code Voyage Co.',
      location: 'Tech Harbor',
      period: '2019 - 2021',
      description: 'Navigated both frontend shores and backend depths, building complete solutions from keel to crow\'s nest.',
      achievements: [
        'Built 15+ successful trading routes (web applications)',
        'Integrated payment treasuries and authentication fortresses',
        'Reduced server costs by 30% through clever navigation'
      ]
    },
    {
      title: 'Junior Developer Apprentice',
      company: 'StartUp Archipelago',
      location: 'Innovation Isle',
      period: '2017 - 2019',
      description: 'Began my voyage in the vast ocean of web development, learning the ropes and earning my sea legs.',
      achievements: [
        'Contributed to the company\'s flagship product',
        'Learned from veteran captains and master craftsmen',
        'Earned my developer\'s license and compass'
      ]
    }
  ];

  return (
    <div className="text-amber-900">
      <p className="text-lg mb-8 leading-relaxed">
        My professional journey has taken me across many seas and through countless adventures.
        Each port of call has enriched my experience and shaped me into the developer I am today.
      </p>

      <div className="space-y-6">
        {experiences.map((exp, index) => (
          <motion.div
            key={exp.title}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.2 }}
            className="relative pl-8 border-l-4 border-amber-900/30"
          >
            <div className="absolute -left-3 top-0 w-6 h-6 bg-amber-900 rounded-full border-4 border-[#f4e8d0]" />

            <div className="bg-amber-900/10 rounded-lg p-6 border-2 border-amber-900/20
                          hover:shadow-lg transition-all duration-300 hover:border-amber-900/40">
              <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                <div>
                  <h3 className="text-2xl font-pirate mb-1">{exp.title}</h3>
                  <p className="flex items-center gap-2 text-amber-800 font-semibold">
                    <Briefcase className="w-4 h-4" />
                    {exp.company}
                  </p>
                </div>
                <div className="mt-2 md:mt-0 space-y-1 md:text-right">
                  <p className="flex items-center gap-2 md:justify-end text-amber-800">
                    <Calendar className="w-4 h-4" />
                    {exp.period}
                  </p>
                  <p className="flex items-center gap-2 md:justify-end text-amber-800">
                    <MapPin className="w-4 h-4" />
                    {exp.location}
                  </p>
                </div>
              </div>

              <p className="mb-4 leading-relaxed">{exp.description}</p>

              <div className="space-y-2">
                <div className="flex items-center gap-2 text-amber-800 font-semibold">
                  <Anchor className="w-4 h-4" />
                  <span>Key Achievements:</span>
                </div>
                <ul className="list-none space-y-2 ml-6">
                  {exp.achievements.map((achievement, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-amber-900 mt-1">⚓</span>
                      <span>{achievement}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="mt-8 p-6 bg-gradient-to-r from-amber-900/20 to-amber-800/20
                      rounded-lg border-l-4 border-amber-900">
        <p className="italic text-amber-900 font-medium text-center">
          "Every voyage teaches a lesson, every storm builds character, and every port
          offers new opportunities for growth."
        </p>
      </div>
    </div>
  );
}