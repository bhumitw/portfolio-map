import { useState } from 'react'

const MapArea = ({ id, title, coords, shape, onClick }) => {
  const handleClick = (e) => {
    e.preventDefault()
    playClickSound()
    onClick()
  }

  const playClickSound = () => {
    const audio = new Audio('data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvmcfBTGH0fPTgjEELYPM7+CVTAYRY7Dp7q1aGAg+ltryxnkpBSl+zPLaizsIGGS57+OdTgwLTKXh8LhjHgU2jdXzzn0vBC2Bzu/gkEELElyx6OyrWBUIQ5zd8sFuIAUug8jv35ZFCRZiturqpVITC0ml4O+2ZB4GM4nU8tGAMQQtg87w4JBBDBJY')
    audio.volume = 0.1
    audio.play().catch(() => {})
  }

  const handleMouseEnter = () => {
    const audio = new Audio('data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvmcfBTGH0fPTgjEELYPM7+CVTAYRY7Dp7q1aGAg+ltryxnkpBSl+zPLaizsIGGS57+OdTgwLTKXh8LhjHgU2jdXzzn0vBC2Bzu/gkEELElyx6OyrWBUIQ5zd8sFuIAUug8jv35ZFCRZiturqpVITC0ml4O+2ZB4GM4nU8tGAMQQtg87w4JBBDBJY')
    audio.volume = 0.05
    audio.play().catch(() => {})
  }

  return (
    <area
      coords={coords}
      shape={shape}
      alt={title}
      title={title}
      onClick={handleClick}
      onMouseEnter={handleMouseEnter}
      style={{ cursor: 'pointer' }}
    />
  )
}

export default MapArea