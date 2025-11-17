import React from 'react'

export default function Hero({ profile }) {
  const getAvatarSrc = () => {
    if (!profile?.avatar) return null
    // if path starts with / assume public root
    if (profile.avatar.startsWith('/')) return profile.avatar
    // otherwise resolve from src/assets using Vite import.meta.url
    try {
      return new URL(`../assets/${profile.avatar}`, import.meta.url).href
    } catch (err) {
      return profile.avatar
    }
  }

  const avatarSrc = getAvatarSrc()

  return (
    <section className="card mb-8" style={{ background: 'linear-gradient(135deg, rgba(37, 99, 160, 0.2) 0%, rgba(59, 130, 246, 0.1) 100%)' }}>
      <div className="flex flex-col md:flex-row items-start gap-6">
        <div 
          className="w-24 h-24 rounded-full flex-shrink-0 flex items-center justify-center text-4xl font-bold overflow-hidden"
          style={{
            background: 'linear-gradient(135deg, #2563a0, #3b82f6)',
            boxShadow: '0 8px 32px rgba(96, 165, 250, 0.3)'
          }}
        >
          {avatarSrc ? (
            <img src={avatarSrc} alt={profile.name} className="w-full h-full object-cover" />
          ) : (
            profile?.name?.[0] ?? 'A'
          )}
        </div>
        <div className="flex-1">
          <h1 className="gradient-text text-4xl font-bold mb-2">{profile?.name ?? 'Nama Anda'}</h1>
          <p className="text-blue-400 font-semibold mb-3">{profile?.title ?? 'Frontend Developer'}</p>
          <p className="muted text-base leading-relaxed">{profile?.summary ?? 'Ringkasan singkat tentang Anda.'}</p>
          <div className="mt-4 flex gap-3">
            <span className="badge">React</span>
            <span className="badge">Vite</span>
            <span className="badge">Tailwind</span>
          </div>
        </div>
      </div>
    </section>
  )
}
