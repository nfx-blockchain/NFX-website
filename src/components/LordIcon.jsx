import { useState, useEffect } from 'react'

const SCRIPT_URL = 'https://cdn.lordicon.com/lordicon.js'

export default function LordIcon({ src, size = 48, trigger = 'loop', colors = 'primary:#00f0ff,secondary:#b000ff' }) {
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    if (document.querySelector(`script[src="${SCRIPT_URL}"]`)) {
      setLoaded(true)
      return
    }
    const s = document.createElement('script')
    s.src = SCRIPT_URL
    s.onload = () => setLoaded(true)
    document.head.appendChild(s)
  }, [])

  if (!loaded) return <div style={{ width: size, height: size }} />

  return (
    <lord-icon
      src={src}
      trigger={trigger}
      colors={colors}
      style={{ width: size, height: size }}
    />
  )
}
