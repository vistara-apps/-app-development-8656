import React from 'react'

const Card = ({ children, className = '', hoverable = false }) => {
  return (
    <div className={`
      bg-surface rounded-lg p-4 shadow-card border border-gray-800
      ${hoverable ? 'hover:bg-gray-800 transition-colors cursor-pointer' : ''}
      ${className}
    `}>
      {children}
    </div>
  )
}

export default Card