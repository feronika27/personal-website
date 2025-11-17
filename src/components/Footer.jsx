import React from 'react'

export default function Footer() {
  const year = new Date().getFullYear()
  
  return (
    <footer 
      className="border-t mt-10 py-8"
      style={{
        background: 'linear-gradient(135deg, rgba(10, 26, 58, 0.8) 0%, rgba(15, 40, 71, 0.6) 100%)',
        borderTopColor: 'rgba(96, 165, 250, 0.1)'
      }}
    >
      <div className="container text-center">
        <p className="muted text-sm mb-2">
          ✨ Built with React + Vite + Tailwind + JSON Server
        </p>
        <p className="text-xs text-slate-500">
          © {year} | Designed with 💙 Navy Blue Theme
        </p>
      </div>
    </footer>
  )
}
