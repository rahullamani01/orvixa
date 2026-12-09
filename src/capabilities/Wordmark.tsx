import { useEffect, useRef } from 'react'

// Rasterize the typeset plate once for the existing WebGL image sampler. The
// layout scales uniformly at 8:5, so resizing doesn't require another upload.
export function Wordmark({onTexture}: {onTexture:(src:string)=>void}) {
  const label = useRef<HTMLSpanElement>(null)
  useEffect(()=>{
    let mounted = true
    const text = label.current!
    const style = getComputedStyle(text)
    document.fonts.load(`${style.fontWeight} 100px ${style.fontFamily}`, 'ORVIXA').then(()=>{
      if (!mounted) return
      const frame = text.parentElement!.getBoundingClientRect()
      if (!frame.width) return
      const scale = 1600 / frame.width
      const canvas = document.createElement('canvas')
      canvas.width = 1600
      canvas.height = 1000
      const ctx = canvas.getContext('2d')
      if (!ctx) return
      const period = text.lastElementChild!.getBoundingClientRect()
      const baseline = (period.bottom - frame.top) * scale
      const fontSize = parseFloat(style.fontSize) * scale
      ctx.font = `${style.fontWeight} ${fontSize}px ${style.fontFamily}`
      ctx.letterSpacing = `${parseFloat(style.letterSpacing) * scale}px`
      ctx.fillStyle = style.color
      ctx.fillText('ORVIXA', (text.getBoundingClientRect().left-frame.left)*scale, baseline)
      ctx.fillStyle = '#8B3A55'
      ctx.fillRect((period.left-frame.left)*scale, (period.top-frame.top)*scale, period.width*scale, period.height*scale)
      onTexture(canvas.toDataURL())
    }).catch(()=>{ /* The HTML wordmark is also the font-loading fallback. */ })
    return ()=>{mounted=false}
  },[onTexture])
  return <span className="plate-wordmark" ref={label}>ORVIXA<i/></span>
}
