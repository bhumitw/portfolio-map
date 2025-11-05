import React from 'react';
import { ExternalLink, Github, Award, Star } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Projects() {
  const projects = [
    {
      title: 'E-Commerce Galleon',
      description: 'A full-featured trading vessel for modern merchants. Built with React, Node.js, and MongoDB.',
      technologies: ['React', 'Node.js', 'MongoDB', 'Stripe', 'Redux'],
      link: 'https://example.com',
      github: 'https://github.com',
      image: 'https://images.unsplash.com/photo-1557821552-17105176677c?w=600&h=400&fit=crop',
      highlight: 'Featured Project',
      stats: { users: '10k+', rating: '4.9/5' }
    },
    {
      title: 'Social Network Archipelago',
      description: 'Connecting islands of people across the digital seas. Real-time messaging and content sharing.',
      technologies: ['Vue.js', 'Firebase', 'WebSockets', 'Tailwind'],
      link: 'https://example.com',
      github: 'https://github.com',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop',
      stats: { users: '5k+', rating: '4.7/5' }
    },
    {
      title: 'Task Management Fleet',
      description: 'Organize your crew and missions with this powerful project management tool.',
      technologies: ['React', 'TypeScript', 'PostgreSQL', 'GraphQL'],
      link: 'https://example.com',
      github: 'https://github.com',
      image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&h=400&fit=crop',
      stats: { teams: '500+', rating: '4.8/5' }
    },
    {
      title: 'Weather Navigator',
      description: 'Real-time weather tracking for sailors and landlubbers alike. Beautiful visualizations.',
      technologies: ['React', 'D3.js', 'Weather API', 'Mapbox'],
      link: 'https://example.com',
      github: 'https://github.com',
      image: 'https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?w=600&h=400&fit=crop',
      stats: { cities: '1000+', updates: 'Hourly' }
    }
  ];

  return (
    <div className="text-amber-900">
      <p className="text-lg mb-8 leading-relaxed">
        Behold the treasures I've discovered and crafted during my adventures! Each project
        represents a unique voyage, filled with challenges overcome and lessons learned.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {projects.map((project, index) => (
          <motion.div
            key={project.title}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
            className="bg-amber-900/10 rounded-lg border-2 border-amber-900/20 overflow-hidden
                     hover:shadow-2xl transition-all duration-300 hover:border-amber-900/40
                     hover:-translate-y-2"
          >
            {project.highlight && (
              <div className="bg-gradient-to-r from-yellow-600 to-amber-600 px-4 py-2 flex items-center gap-2">
                <Award className="w-4 h-4 text-white" />
                <span className="text-white font-semibold text-sm">{project.highlight}</span>
              </div>
            )}

            <div className="relative h-48 overflow-hidden bg-amber-900/20">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-amber-900/60 to-transparent" />
            </div>

            <div className="p-6">
              <h3 className="text-2xl font-pirate mb-2">{project.title}</h3>
              <p className="mb-4 leading-relaxed">{project.description}</p>

              <div className="flex flex-wrap gap-2 mb-4">
                {project.technologies.map(tech => (
                  <span
                    key={tech}
                    className="px-2 py-1 bg-amber-900/20 rounded text-xs border border-amber-900/30"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {project.stats && (
                <div className="flex gap-4 mb-4 text-sm">
                  {Object.entries(project.stats).map(([key, value]) => (
                    <div key={key} className="flex items-center gap-1">
                      <Star className="w-4 h-4 text-amber-600 fill-amber-600" />
                      <span className="font-semibold">{value}</span>
                      <span className="text-amber-800">{key}</span>
                    </div>
                  ))}
                </div>
              )}

              <div className="flex gap-3">
                {project.link && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 bg-amber-900 text-amber-50
                             rounded hover:bg-amber-800 transition-colors duration-200"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span>Visit</span>
                  </a>
                )}
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 border-2 border-amber-900
                             text-amber-900 rounded hover:bg-amber-900/10 transition-colors duration-200"
                  >
                    <Github className="w-4 h-4" />
                    <span>Code</span>
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="mt-8 p-6 bg-gradient-to-r from-amber-900/20 to-amber-800/20
                      rounded-lg border-2 border-amber-900/30 text-center">
        <p className="text-lg mb-4">
          Want to see more treasures from my voyages?
        </p>
        <a
          href="https://github.com"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-6 py-3 bg-amber-900 text-amber-50
                   rounded-lg hover:bg-amber-800 transition-all duration-300 font-pirate text-lg
                   hover:scale-105"
        >
          <Github className="w-5 h-5" />
          <span>Explore My GitHub</span>
        </a>
      </div>
    </div>
  );
}