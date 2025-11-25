import { useEffect, useState } from 'react'

export default function MouseTracker() {
  const [position, setPosition] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const handleMove = (event) => {
      const coords = { x: event.clientX, y: event.clientY }
      setPosition(coords)
      console.log('Mouse moved to:', coords.x, coords.y)
    }

    window.addEventListener('mousemove', handleMove)

    return () => {
      window.removeEventListener('mousemove', handleMove)
    }
  }, [])

  return (
    <div className="panel">
      <h2>Theo dõi chuột</h2>
      <p>Di chuyển chuột quanh cửa sổ để xem tọa độ thay đổi.</p>
      <div className="coords">
        <span>Tung độ X: {position.x}</span>
        <span>Tung độ Y: {position.y}</span>
      </div>
    </div>
  )
}
