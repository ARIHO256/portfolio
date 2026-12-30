import { useEffect, useRef, useState } from 'react'
import first from './assets/cv-1.webp'
import second from './assets/cv-2.webp'
import firstText from './assets/cv-1.txt?raw'
import secondText from './assets/cv-2.txt?raw'

const pages = [first, second]

export default function PdfPages({zoom}: {zoom: number}) {
  const container = useRef<HTMLDivElement>(null)
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading')

  useEffect(() => {
    let cancelled = false
    const canvases = container.current!.querySelectorAll('canvas')
    Promise.all(pages.map(async (src, index) => {
      const image = new Image()
      image.src = src
      await image.decode()
      if (cancelled) return
      const canvas = canvases[index]
      canvas.width = image.naturalWidth
      canvas.height = image.naturalHeight
      const context = canvas.getContext('2d')
      if (!context) throw new Error('Canvas unavailable')
      context.drawImage(image, 0, 0)
    })).then(() => {
      if (!cancelled) setStatus('ready')
    }).catch(() => {
      if (!cancelled) setStatus('error')
    })
    return () => { cancelled = true }
  }, [])

  return <div className="pdf-pages" ref={container} tabIndex={0} onContextMenu={event => event.preventDefault()}>
    {status === 'loading' && <p role="status">Loading CV…</p>}
    {status === 'error' && <p role="alert">Could not display the CV. Please close and reopen the viewer.</p>}
    <div style={{width: zoom + '%'}} hidden={status !== 'ready'}>
      <canvas role="img" aria-label={firstText}/>
      <canvas role="img" aria-label={secondText}/>
    </div>
  </div>
}
