import { motion } from 'framer-motion'

const EasterEgg = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.8 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.6 }}
      className="space-y-6 text-center"
    >
      <motion.div
        className="text-8xl mb-6"
        animate={{
          rotate: [0, 10, -10, 0],
          scale: [1, 1.1, 1]
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          repeatType: "reverse"
        }}
      >
        🐙
      </motion.div>

      <motion.h3
        className="text-3xl font-pirate text-gold-700 mb-4"
        initial={{ x: -50 }}
        animate={{ x: 0 }}
        transition={{ delay: 0.3, type: "spring", stiffness: 100 }}
      >
        🏴‍☠️ You Found the Kraken! 🏴‍☠️
      </motion.h3>

      <motion.div
        className="prose prose-lg text-parchment-800 max-w-2xl mx-auto"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
      >
        <p className="text-lg leading-relaxed mb-4">
          Ahoy there, eagle-eyed explorer! You've discovered the legendary Kraken's lair hidden within these waters!
        </p>

        <p className="text-lg leading-relaxed mb-6">
          Legend says that those who find the Kraken are blessed with exceptional attention to detail
          and curiosity - exactly the qualities I value in both code and collaboration.
        </p>

        <div className="bg-parchment-200 border-2 border-gold-600 rounded-lg p-6 mb-6">
          <h4 className="font-pirate text-gold-700 text-xl mb-3">🏆 Treasure Unlocked! 🏆</h4>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
            <div className="bg-gold-200 border border-gold-400 rounded p-3">
              <div className="text-2xl mb-1">🔍</div>
              <div className="text-sm font-medium">Keen Observer</div>
            </div>
            <div className="bg-gold-200 border border-gold-400 rounded p-3">
              <div className="text-2xl mb-1">🧩</div>
              <div className="text-sm font-medium">Problem Solver</div>
            </div>
            <div className="bg-gold-200 border border-gold-400 rounded p-3">
              <div className="text-2xl mb-1">⚡</div>
              <div className="text-sm font-medium">Detail Oriented</div>
            </div>
          </div>
        </div>

        <p className="text-base text-parchment-700 italic">
          "Not all treasures are silver and gold, mate. Some are hidden in the smallest details
          and found by those who dare to explore every corner." - Captain Jack Sparrow... probably
        </p>
      </motion.div>

      <motion.div
        className="flex flex-col sm:flex-row gap-4 justify-center mt-8"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.9 }}
      >
        <motion.button
          className="bg-gold-500 hover:bg-gold-600 text-white py-3 px-6 rounded-lg border-2 border-gold-600 font-medium transition-colors duration-200"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => {
            navigator.clipboard.writeText("🐙 I found the Kraken on your portfolio! Impressive attention to detail in your work.")
            alert("💬 Secret message copied to clipboard! Share your discovery!")
          }}
        >
          🎯 Share Discovery
        </motion.button>

        <motion.a
          href="mailto:captain@yourname.com?subject=🐙 I Found the Kraken!&body=Hey! I discovered the hidden Easter egg on your portfolio. Clearly you appreciate attention to detail - let's chat!"
          className="bg-parchment-300 hover:bg-parchment-400 text-parchment-800 py-3 px-6 rounded-lg border-2 border-gold-600 font-medium transition-colors duration-200 text-center"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          📧 Claim Your Reward
        </motion.a>
      </motion.div>

      <motion.div
        className="mt-8 p-4 bg-gradient-to-r from-parchment-300 to-parchment-400 border-2 border-gold-600 rounded-lg"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
      >
        <p className="text-sm text-parchment-700">
          <strong>Developer's Note:</strong> You've just proven you have the curiosity and persistence
          that makes great developers. These are exactly the qualities I bring to every project!
        </p>
      </motion.div>

      <motion.div
        className="flex justify-center space-x-4 text-4xl"
        animate={{
          y: [0, -5, 0]
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          repeatType: "reverse",
          delay: 1.5
        }}
      >
        <span>⚓</span>
        <span>🗡️</span>
        <span>🏴‍☠️</span>
        <span>⚔️</span>
        <span>🗺️</span>
      </motion.div>
    </motion.div>
  )
}

export default EasterEgg