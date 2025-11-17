import React, { useEffect, useState } from 'react'

export default function Projects() {
  const [items, setItems] = useState([])

  useEffect(() => {
    fetch('http://localhost:4000/projects')
      .then((r) => r.json())
      .then(setItems)
      .catch(() => setItems([]))
  }, [])

  return (
    <section id="projects" className="card">
      <h2 className="gradient-text text-2xl font-bold mb-6">Projects</h2>
      <div className="grid gap-4 md:grid-cols-2">
        {items.length === 0 && <p className="muted">No projects found.</p>}
        {items.map((p) => (
          <div 
            key={p.id}
            className="card group"
            style={{
              background: 'linear-gradient(135deg, rgba(37, 99, 160, 0.15) 0%, rgba(59, 130, 246, 0.08) 100%)',
            }}
          >
            <div className="flex items-start justify-between mb-3">
              <h3 className="font-bold text-lg group-hover:text-blue-300 transition-colors">{p.title}</h3>
              {p.link && (
                <a 
                  href={p.link}
                  target="_blank"
                  rel="noreferrer"
                  className="text-blue-400 hover:text-blue-200 transition-colors"
                >
                  →
                </a>
              )}
            </div>
            <p className="muted text-sm mb-3">{p.description}</p>
            <div className="flex gap-2 flex-wrap">
              <span className="badge">React</span>
              <span className="badge">Web</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
