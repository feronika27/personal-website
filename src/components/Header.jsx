import React, { useState } from 'react'

export default function Header() {
  const [active, setActive] = useState('home')

  const links = [
    { id: 'about', label: 'About' },
    { id: 'experience', label: 'Experience' },
    { id: 'projects', label: 'Projects' },
    { id: 'contact', label: 'Contact' },
  ]

  return (
    <header className="sticky top-0 z-50 border-b backdrop-blur-md" style={{ borderColor: 'rgba(96, 165, 250, 0.1)', background: 'rgba(10, 26, 58, 0.7)' }}>
      <div className="container flex items-center justify-between">
        <div className="gradient-text text-2xl font-bold">Portfolio</div>
        <nav className="flex space-x-8">
          {links.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={() => setActive(link.id)}
              className="link-nav text-sm"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}
