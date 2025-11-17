import React, { useEffect, useState } from 'react'

export default function Contact() {
  const [contact, setContact] = useState(null)
  const [form, setForm] = useState({ name: '', email: '', message: '' })

  useEffect(() => {
    fetch('http://localhost:4000/contact')
      .then((r) => r.json())
      .then(setContact)
      .catch(() => setContact(null))
  }, [])

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('Form submitted:', form)
    setForm({ name: '', email: '', message: '' })
  }

  return (
    <section id="contact" className="card">
      <h2 className="gradient-text text-2xl font-bold mb-6">Get in Touch</h2>
      
      <div className="grid md:grid-cols-2 gap-8">
        {/* Contact Info */}
        <div className="space-y-4">
          <div className="card" style={{ background: 'linear-gradient(135deg, rgba(37, 99, 160, 0.1) 0%, rgba(59, 130, 246, 0.05) 100%)' }}>
            <p className="text-sm muted mb-2">Email</p>
            <p className="font-semibold text-blue-300">{contact?.email ?? 'email@example.com'}</p>
          </div>
          <div className="card" style={{ background: 'linear-gradient(135deg, rgba(37, 99, 160, 0.1) 0%, rgba(59, 130, 246, 0.05) 100%)' }}>
            <p className="text-sm muted mb-2">Phone</p>
            <p className="font-semibold text-blue-300">{contact?.phone ?? '-'}</p>
          </div>
          {/* LinkedIn removed per request */}
        </div>

        {/* Contact Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={form.name}
            onChange={handleChange}
            className="w-full px-4 py-2 rounded-lg"
            style={{
              background: 'rgba(15, 40, 71, 0.5)',
              border: '1px solid rgba(96, 165, 250, 0.2)',
              color: '#e0e7ff'
            }}
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={form.email}
            onChange={handleChange}
            className="w-full px-4 py-2 rounded-lg"
            style={{
              background: 'rgba(15, 40, 71, 0.5)',
              border: '1px solid rgba(96, 165, 250, 0.2)',
              color: '#e0e7ff'
            }}
            required
          />
          <textarea
            name="message"
            placeholder="Your Message"
            value={form.message}
            onChange={handleChange}
            rows="4"
            className="w-full px-4 py-2 rounded-lg"
            style={{
              background: 'rgba(15, 40, 71, 0.5)',
              border: '1px solid rgba(96, 165, 250, 0.2)',
              color: '#e0e7ff'
            }}
            required
          ></textarea>
          <button type="submit" className="btn w-full">Send Message</button>
        </form>
      </div>
    </section>
  )
}
