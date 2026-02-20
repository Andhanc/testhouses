import React from 'react'
import './BuildingCard.css'

function BuildingCard({ name, status, apartments, price, position }) {
  const statusClass = status === 'В продаже' ? 'status-available' : 'status-sold'
  const statusColor = status === 'В продаже' ? '#FFEB3B' : '#F44336'

  const cardStyle = {
    position: 'absolute',
    left: `${position.x}px`,
    top: `${position.y}px`,
    zIndex: 1000,
  }

  return (
    <div className="building-card" style={cardStyle}>
      <div className="building-card-content">
        <h3 className="building-card-name">{name}</h3>
        <div className={`building-card-status ${statusClass}`} style={{ backgroundColor: statusColor }}>
          {status}
        </div>
        <div className="building-card-info">
          <p className="building-card-apartments">{apartments}</p>
          <p className="building-card-price">{price}</p>
        </div>
      </div>
    </div>
  )
}

export default BuildingCard
