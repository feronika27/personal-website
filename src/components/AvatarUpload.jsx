import React, { useState } from 'react'

export default function AvatarUpload() {
  const [file, setFile] = useState(null)
  const [preview, setPreview] = useState(null)
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')

  const handleFileChange = (e) => {
    const selectedFile = e.target.files?.[0]
    if (selectedFile) {
      setFile(selectedFile)
      const reader = new FileReader()
      reader.onload = () => setPreview(reader.result)
      reader.readAsDataURL(selectedFile)
    }
  }

  const handleUpload = async () => {
    if (!file) {
      setMessage('Pilih file terlebih dahulu')
      return
    }

    setLoading(true)
    try {
      const formData = new FormData()
      formData.append('file', file)

      const response = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      })

      if (response.ok) {
        const data = await response.json()
        setMessage('Foto berhasil diunggah!')
        setFile(null)
        setPreview(null)
      } else {
        setMessage('Gagal mengunggah foto')
      }
    } catch (err) {
      setMessage('Error: ' + err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="card mb-8" style={{ background: 'linear-gradient(135deg, rgba(37, 99, 160, 0.15) 0%, rgba(59, 130, 246, 0.08) 100%)' }}>
      <h3 className="text-lg font-bold text-blue-300 mb-4">Upload Foto Profil</h3>
      
      <div className="space-y-4">
        <div
          className="border-2 border-dashed rounded-lg p-6 text-center cursor-pointer transition-all hover:border-blue-400"
          style={{ borderColor: 'rgba(96, 165, 250, 0.3)' }}
          onClick={() => document.getElementById('file-input').click()}
        >
          {preview ? (
            <img src={preview} alt="preview" className="w-20 h-20 rounded-full mx-auto mb-2" />
          ) : (
            <div className="text-4xl mb-2">📸</div>
          )}
          <p className="text-sm text-slate-300">
            {file ? file.name : 'Klik untuk pilih foto atau drag & drop'}
          </p>
        </div>

        <input
          id="file-input"
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          className="hidden"
        />

        {preview && (
          <button
            onClick={handleUpload}
            disabled={loading}
            className="btn w-full"
          >
            {loading ? 'Uploading...' : 'Upload Foto'}
          </button>
        )}

        {message && (
          <p className={`text-sm text-center ${message.includes('berhasil') ? 'text-green-400' : 'text-red-400'}`}>
            {message}
          </p>
        )}
      </div>

      <p className="text-xs muted mt-4">
        💡 Tips: Untuk setup lokal, copy file ke folder <code>public/</code> dan set path di db.json
      </p>
    </div>
  )
}
