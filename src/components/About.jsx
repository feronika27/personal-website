import React, { useEffect, useState } from 'react'

export default function About() {
  const [about, setAbout] = useState(null)

  useEffect(() => {
    fetch('http://localhost:4000/about')
      .then((r) => r.json())
      .then(setAbout)
      .catch(() => setAbout(null))
  }, [])

  return (
    <section id="about" className="card">
      <h2 className="text-lg font-semibold">About</h2>
      <p className="mt-3 muted">{about?.text ?? 'Loading...'}</p>
    </section>
  )
}
