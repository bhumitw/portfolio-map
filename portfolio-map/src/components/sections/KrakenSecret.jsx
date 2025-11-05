import React from 'react';
import { motion } from 'framer-motion';
import { Skull, Sparkles, Trophy } from 'lucide-react';

export default function KrakenSecret() {
  return (
    <motion.div
      initial={{ scale: 0.5, rotate: -180 }}
      animate={{ scale: 1, rotate: 0 }}
      className="text-amber-900 text-center"
    >
      <div className="mb-6">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 10, -10, 0]
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            repeatType: "reverse"
          }}
          className="inline-block text-8xl mb-4"
        >
          🐙
        </motion.div>
      </div>

      <h2 className="text-4xl font-pirate mb-4 text-amber-900">
        Ahoy! You Found the Kraken!
      </h2>

      <div className="space-y-4 mb-6">
        <p className="text-lg leading-relaxed">
          Congratulations, brave explorer! You've discovered the legendary Easter Egg
          hidden in the depths of this digital ocean!
        </p>

        <div className="flex justify-center gap-4 my-8">
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 1, repeat: Infinity }}
          >
            <Sparkles className="w-12 h-12 text-yellow-500" />
          </motion.div>
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 1, repeat: Infinity, delay: 0.2 }}
          >
            <Trophy className="w-12 h-12 text-amber-600" />
          </motion.div>
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 1, repeat: Infinity, delay: 0.4 }}
          >
            <Sparkles className="w-12 h-12 text-yellow-500" />
          </motion.div>
        </div>

        <p className="text-base italic">
          The Kraken rewards the curious and the adventurous. Those who dare to explore
          every corner of the map are blessed with hidden treasures!
        </p>
      </div>

      <div className="p-6 bg-gradient-to-br from-purple-900/20 to-blue-900/20 rounded-lg
                    border-2 border-purple-900/30 mb-6">
        <h3 className="text-2xl font-pirate mb-3 flex items-center justify-center gap-2">
          <Skull className="w-6 h-6" />
          Kraken's Wisdom
        </h3>
        <p className="text-amber-900 leading-relaxed">
          "In the world of development, as in the seas, the greatest treasures are often
          found where few dare to venture. Keep exploring, keep learning, and never stop
          being curious about what lies beneath the surface!"
        </p>
      </div>

      <div className="grid grid-cols-3 gap-4 text-center">
        <div className="p-4 bg-amber-900/10 rounded-lg border border-amber-900/20">
          <div className="text-3xl mb-2">🏴‍☠️</div>
          <div className="font-semibold">Curiosity</div>
        </div>
        <div className="p-4 bg-amber-900/10 rounded-lg border border-amber-900/20">
          <div className="text-3xl mb-2">⚡</div>
          <div className="font-semibold">Discovery</div>
        </div>
        <div className="p-4 bg-amber-900/10 rounded-lg border border-amber-900/20">
          <div className="text-3xl mb-2">💎</div>
          <div className="font-semibold">Treasure</div>
        </div>
      </div>

      <motion.div
        animate={{ opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="mt-8 text-sm text-amber-800"
      >
        ✨ Achievement Unlocked: Kraken Hunter ✨
      </motion.div>
    </motion.div>
  );
}