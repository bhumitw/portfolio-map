import React from 'react';
import { Code, Palette, Database, Zap, Shield, Compass } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Skills() {
  const skillCategories = [
    {
      title: 'Frontend Mastery',
      icon: Code,
      skills: ['React', 'JavaScript/TypeScript', 'Tailwind CSS', 'HTML5/CSS3', 'Vue.js', 'Next.js'],
      color: 'from-blue-900/20 to-blue-800/20',
      border: 'border-blue-900/30'
    },
    {
      title: 'Design & UX',
      icon: Palette,
      skills: ['UI/UX Design', 'Figma', 'Adobe XD', 'Responsive Design', 'Animation', 'Prototyping'],
      color: 'from-purple-900/20 to-purple-800/20',
      border: 'border-purple-900/30'
    },
    {
      title: 'Backend Voyage',
      icon: Database,
      skills: ['Node.js', 'Express', 'MongoDB', 'PostgreSQL', 'REST APIs', 'GraphQL'],
      color: 'from-green-900/20 to-green-800/20',
      border: 'border-green-900/30'
    },
    {
      title: 'Tools & Magic',
      icon: Zap,
      skills: ['Git/GitHub', 'Docker', 'CI/CD', 'Webpack', 'Vite', 'Testing (Jest)'],
      color: 'from-yellow-900/20 to-yellow-800/20',
      border: 'border-yellow-900/30'
    },
    {
      title: 'Security Fortress',
      icon: Shield,
      skills: ['Authentication', 'JWT', 'OAuth', 'HTTPS', 'Data Encryption', 'Security Best Practices'],
      color: 'from-red-900/20 to-red-800/20',
      border: 'border-red-900/30'
    },
    {
      title: 'Soft Skills',
      icon: Compass,
      skills: ['Team Leadership', 'Agile/Scrum', 'Problem Solving', 'Communication', 'Mentoring', 'Project Management'],
      color: 'from-amber-900/20 to-amber-800/20',
      border: 'border-amber-900/30'
    }
  ];

  return (
    <div className="text-amber-900">
      <p className="text-lg mb-8 leading-relaxed">
        Throughout my voyages across the digital seas, I have collected a treasure trove
        of skills and knowledge. Each island visited has granted me new abilities to
        conquer even greater challenges.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {skillCategories.map((category, index) => (
          <motion.div
            key={category.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className={`p-6 bg-gradient-to-br ${category.color} rounded-lg border-2 ${category.border}
                       hover:shadow-xl transition-all duration-300 hover:scale-105`}
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-amber-900/20 rounded-full">
                <category.icon className="w-6 h-6 text-amber-900" />
              </div>
              <h3 className="text-xl font-pirate">{category.title}</h3>
            </div>

            <div className="flex flex-wrap gap-2">
              {category.skills.map(skill => (
                <span
                  key={skill}
                  className="px-3 py-1 bg-amber-900/20 rounded-full text-sm border border-amber-900/30
                           hover:bg-amber-900/30 transition-colors duration-200"
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      <div className="mt-8 p-6 bg-gradient-to-r from-amber-900/20 via-yellow-900/20 to-amber-900/20
                      rounded-lg border-2 border-amber-900/30">
        <h3 className="text-2xl font-pirate mb-4 text-center">Legendary Abilities</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
          <div>
            <div className="text-3xl font-bold text-amber-900">5+</div>
            <div className="text-sm text-amber-800">Years Experience</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-amber-900">50+</div>
            <div className="text-sm text-amber-800">Projects Completed</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-amber-900">20+</div>
            <div className="text-sm text-amber-800">Technologies Mastered</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-amber-900">∞</div>
            <div className="text-sm text-amber-800">Passion for Learning</div>
          </div>
        </div>
      </div>
    </div>
  );
}