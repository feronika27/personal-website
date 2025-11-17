import React, { useEffect, useState } from 'react'

export default function Experience() {
  const [items, setItems] = useState([])

  useEffect(() => {
    fetch('http://localhost:4000/experience')
      .then((r) => r.json())
      .then(setItems)
      .catch(() => setItems([]))
  }, [])

  return (
    <section id="experience" className="card">
      <h2 className="gradient-text text-2xl font-bold mb-6">Experience</h2>
      <div className="space-y-4">
        {items.length === 0 && <p className="muted">No experience found.</p>}
        {items.map((it, idx) => (
          <div 
            key={it.id}
            className="card"
            style={{
              background: `linear-gradient(135deg, rgba(37, 99, 160, ${0.1 + idx * 0.05}) 0%, rgba(59, 130, 246, ${0.05 + idx * 0.03}) 100%)`,
              borderLeft: '3px solid #3b82f6'
            }}
          >
            <div className="flex justify-between items-start mb-2">
              <div>
                <div className="font-bold text-lg">{it.role}</div>
                <p className="text-blue-400 font-semibold">{it.company}</p>
              </div>
              <span className="badge">{it.start} — {it.end}</span>
            </div>
            <p className="muted text-sm">{it.description}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
