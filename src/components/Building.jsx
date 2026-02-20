import React, { useState } from 'react'
import './Building.css'
import BuildingCard from './BuildingCard'

function Building({ image, x, y, width, height, polygon, id, onClick, zIndex, buildingData }) {
  const [isHovered, setIsHovered] = useState(false)

  const style = {
    position: 'absolute',
    left: '0px',
    top: '0px',
    transform: `translate(${x}px, ${y}px)`,
    clipPath: polygon ? `polygon(${polygon})` : 'none',
    zIndex: zIndex || 10,
  }

  const imageStyle = {
    width: width ? `${width}px` : 'auto',
    height: height ? `${height}px` : 'auto',
  }

  // Позиция карточки относительно центра дома
  // Учитываем границы экрана
  const cardWidth = 250
  const cardHeight = 150
  let cardX = x + width / 2 - cardWidth / 2
  let cardY = y - cardHeight - 10 // Показываем выше дома с отступом

  // Если карточка выходит за левую границу, выравниваем по левому краю
  if (cardX < 10) {
    cardX = 10
  }
  // Если карточка выходит за правую границу, выравниваем по правому краю
  if (cardX + cardWidth > window.innerWidth - 10) {
    cardX = window.innerWidth - cardWidth - 10
  }
  // Если карточка выходит за верхнюю границу, показываем ниже дома
  if (cardY < 10) {
    cardY = y + height + 10
  }

  const cardPosition = {
    x: cardX,
    y: cardY,
  }

  // Определяем класс в зависимости от статуса
  const isSold = buildingData?.status === 'Продан'
  const buildingClasses = [
    'building',
    id === 'building-4' ? 'building-expanded-hover' : '',
    isSold ? 'building-sold' : ''
  ].filter(Boolean).join(' ')

  return (
    <>
      <div
        className={buildingClasses}
        style={style}
        onClick={onClick}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        data-building-id={id}
      >
        <img 
          src={image} 
          alt={`Building ${id}`} 
          className="building-image"
          style={imageStyle}
        />
      </div>
      {isHovered && buildingData && (
        <BuildingCard
          name={buildingData.name}
          status={buildingData.status}
          apartments={buildingData.apartments}
          price={buildingData.price}
          position={cardPosition}
        />
      )}
    </>
  )
}

export default Building
