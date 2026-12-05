import { useState } from 'react'
import { motion } from 'framer-motion'

export default function TicketCard({
  format,
  mimeType,
  description,
  href,
  filename,
  delay = 0,
  onError,
}) {
  const [downloading, setDownloading] = useState(false)

  const handleDownload = async () => {
    if (!href) {
      onError?.(`${format} file is not available for download yet.`)
      return
    }
    setDownloading(true)
    try {
      const res = await fetch(href)
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      const rawBlob = await res.blob()
      const typedBlob =
        mimeType && rawBlob.type !== mimeType ? new Blob([rawBlob], { type: mimeType }) : rawBlob
      const url = URL.createObjectURL(typedBlob)
      const a = document.createElement('a')
      a.href = url
      a.download = filename
      document.body.appendChild(a)
      a.click()
      a.remove()
      setTimeout(() => URL.revokeObjectURL(url), 1500)
    } catch (err) {
      onError?.(`Failed to download ${filename}: ${err.message || 'File unavailable'}`)
    } finally {
      setDownloading(false)
    }
  }

  return (
    <motion.div
      className="ticket-card"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5 }}
      transition={{ delay, duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="ticket-top">
        <div className="ticket-admit">CADENZA EXPORT</div>
        <div className="format">{format}</div>
        <div className="desc">{description}</div>
      </div>
      <div className="ticket-divider" aria-hidden="true" />
      <div className="ticket-bottom">
        <span className="ticket-file" title={filename}>{filename}</span>
        <button
          type="button"
          className="ticket-download"
          onClick={handleDownload}
          disabled={!href || downloading}
        >
          {downloading ? 'Preparing…' : !href ? 'Unavailable' : 'Download ↓'}
        </button>
      </div>
    </motion.div>
  )
}
