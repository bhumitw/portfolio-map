import React from 'react';
import { Mail, Github, Linkedin, Twitter, MessageSquare, Phone, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Legend() {
  const contactMethods = [
    {
      icon: Mail,
      label: 'Send a Message by Carrier Pigeon',
      value: 'your.email@example.com',
      link: 'mailto:your.email@example.com',
      color: 'text-blue-600'
    },
    {
      icon: Phone,
      label: 'Signal by Lighthouse',
      value: '+1 (555) 123-4567',
      link: 'tel:+15551234567',
      color: 'text-green-600'
    },
    {
      icon: MapPin,
      label: 'Current Harbor',
      value: 'Your City, Your Country',
      color: 'text-red-600'
    }
  ];

  const socialLinks = [
    {
      icon: Github,
      label: 'GitHub',
      link: 'https://github.com',
      color: 'hover:bg-gray-800'
    },
    {
      icon: Linkedin,
      label: 'LinkedIn',
      link: 'https://linkedin.com',
      color: 'hover:bg-blue-700'
    },
    {
      icon: Twitter,
      label: 'Twitter',
      link: 'https://twitter.com',
      color: 'hover:bg-blue-500'
    },
    {
      icon: MessageSquare,
      label: 'Discord',
      link: 'https://discord.com',
      color: 'hover:bg-indigo-600'
    }
  ];

  return (
    <div className="text-amber-900">
      <p className="text-lg mb-8 leading-relaxed first-letter:text-5xl first-letter:font-pirate
                    first-letter:float-left first-letter:mr-2">
        Here lies the Legend - your map to contacting this explorer. Whether you seek to
        embark on a new adventure together, trade tales of code, or simply exchange greetings
        across the digital seas, all paths lead here.
      </p>

      {/* Contact Methods */}
      <div className="space-y-4 mb-8">
        <h3 className="text-2xl font-pirate mb-4 flex items-center gap-2">
          <span>📜</span> Contact Methods
        </h3>
        {contactMethods.map((method, index) => (
          <motion.div
            key={method.label}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className="p-4 bg-amber-900/10 rounded-lg border-2 border-amber-900/20
                     hover:border-amber-900/40 transition-all duration-300"
          >
            {method.link ? (
              <a href={method.link} className="flex items-start gap-4 group">
                <div className={`p-3 bg-amber-900/20 rounded-full group-hover:scale-110 transition-transform`}>
                  <method.icon className={`w-6 h-6 ${method.color}`} />
                </div>
                <div>
                  <div className="font-semibold text-amber-900 group-hover:text-amber-700 transition-colors">
                    {method.label}
                  </div>
                  <div className="text-amber-800 underline">{method.value}</div>
                </div>
              </a>
            ) : (
              <div className="flex items-start gap-4">
                <div className="p-3 bg-amber-900/20 rounded-full">
                  <method.icon className={`w-6 h-6 ${method.color}`} />
                </div>
                <div>
                  <div className="font-semibold text-amber-900">{method.label}</div>
                  <div className="text-amber-800">{method.value}</div>
                </div>
              </div>
            )}
          </motion.div>
        ))}
      </div>

      {/* Social Links */}
      <div className="mb-8">
        <h3 className="text-2xl font-pirate mb-4 flex items-center gap-2">
          <span>⚓</span> Social Harbors
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {socialLinks.map((social, index) => (
            <motion.a
              key={social.label}
              href={social.link}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              className={`p-4 bg-amber-900/10 rounded-lg border-2 border-amber-900/20
                       hover:text-white ${social.color} transition-all duration-300
                       hover:scale-105 flex flex-col items-center gap-2 text-center
                       hover:border-transparent`}
            >
              <social.icon className="w-8 h-8" />
              <span className="font-semibold text-sm">{social.label}</span>
            </motion.a>
          ))}
        </div>
      </div>

      {/* Map Symbols Guide */}
      <div className="p-6 bg-gradient-to-br from-amber-900/20 to-amber-800/20 rounded-lg
                    border-2 border-amber-900/30">
        <h3 className="text-2xl font-pirate mb-4 flex items-center gap-2">
          <span>🗺️</span> Map Symbols Guide
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex items-center gap-3">
            <span className="text-2xl">🏝️</span>
            <div>
              <div className="font-semibold">Isle of Skills</div>
              <div className="text-sm text-amber-800">Technical abilities & expertise</div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-2xl">⚓</span>
            <div>
              <div className="font-semibold">Work Experience Bay</div>
              <div className="text-sm text-amber-800">Professional journey & roles</div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-2xl">🏴‍☠️</span>
            <div>
              <div className="font-semibold">Project Archipelago</div>
              <div className="text-sm text-amber-800">Portfolio of adventures</div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-2xl">🧭</span>
            <div>
              <div className="font-semibold">About the Explorer</div>
              <div className="text-sm text-amber-800">Personal background & story</div>
            </div>
          </div>
        </div>
      </div>

      {/* Call to Action */}
      <div className="mt-8 p-6 bg-gradient-to-r from-amber-600 via-yellow-600 to-amber-600
                    rounded-lg text-white text-center border-4 border-amber-900/30">
        <h3 className="text-3xl font-pirate mb-3">Ready to Set Sail?</h3>
        <p className="mb-4 text-amber-50">
          Whether you're seeking a skilled navigator for your next voyage or just want to
          share tales over grog, I'm always eager for new adventures!
        </p>
        <a
          href="mailto:your.email@example.com"
          className="inline-flex items-center gap-2 px-8 py-4 bg-amber-900 hover:bg-amber-800
                   rounded-lg font-pirate text-xl transition-all duration-300 hover:scale-105
                   shadow-lg"
        >
          <Mail className="w-6 h-6" />
          <span>Send Message</span>
        </a>
      </div>
    </div>
  );
}