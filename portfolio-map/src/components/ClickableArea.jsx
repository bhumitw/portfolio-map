import { motion } from 'framer-motion'

const ClickableArea = ({ id, title, position, size, onClick }) => {
  const handleClick = () => {
    const audio = new Audio('data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvmcfBTGH0fPTgjEELYPM7+CVTAYRY7Dp7q1aGAg+ltryxnkpBSl+zPLaizsIGGS57+OdTgwLTKXh8LhjHgU2jdXzzn0vBC2Bzu/gkEELElyx6OyrWBUIQ5zd8sFuIAUug8jv35ZFCRZiturqpVITC0ml4O+2ZB4GM4nU8tGAMQQtg87w4JBBDBJY')
    audio.volume = 0.1
    audio.play().catch(() => {})
    onClick()
  }

  const handleMouseEnter = () => {
    const audio = new Audio('data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvmcfBTGH0fPTgjEELYPM7+CVTAYRY7Dp7q1aGAg+ltryxnkpBSl+zPLaizsIGGS57+OdTgwLTKXh8LhjHgU2jdXzzn0vBC2Bzu/gkEELElyx6OyrWBUIQ5zd8sFuIAUug8jv35ZFCRZiturqpVITC0ml4O+2ZB4GM4nU8tGAMQQtg87w4JBBDBJY')
    audio.volume = 0.05
    audio.play().catch(() => {})
  }

  return (
    <motion.div
      className="absolute cursor-pointer z-20 bg-transparent border-2 border-transparent hover:border-gold-400 hover:bg-gold-400 hover:bg-opacity-20 transition-all duration-300"
      style={{
        top: position.top,
        left: position.left,
        width: size.width,
        height: size.height,
      }}
      onClick={handleClick}
      onMouseEnter={handleMouseEnter}
      whileHover={{
        scale: 1.05,
        boxShadow: "0 0 20px rgba(251, 191, 36, 0.6)"
      }}
      whileTap={{ scale: 0.95 }}
      title={title}
    />
  )
}

export default ClickableArea