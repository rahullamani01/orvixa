import { useEffect, useRef, useState, type ReactNode } from 'react'
import { motion, useReducedMotion } from 'motion/react'

export type Chapter={name:string;body:ReactNode}
export default function Chapters({brand,title,intro,chapters}:{brand:string;title:string;intro:string;chapters:Chapter[]}) {
  const root=useRef<HTMLDivElement>(null)
  const [active,setActive]=useState(0)
  const [progress,setProgress]=useState(0)
  const reduced=useReducedMotion()
  useEffect(()=>{
    const host=root.current!
    const scroll=host.closest<HTMLElement>('.ex-scroll')!
    const sections=Array.from(host.querySelectorAll<HTMLElement>('[data-chapter]'))
    function update(){
      const line=scroll.getBoundingClientRect().top+Math.min(180,scroll.clientHeight*.4)
      let index=0
      sections.forEach((s,i)=>{if(s.getBoundingClientRect().top<=line)index=i})
      const total=scroll.scrollHeight-scroll.clientHeight
      const fraction=total?scroll.scrollTop/total:0
      const rail=host.querySelector<HTMLElement>('.ex-timeline')
      if(rail){
        const bounds=rail.getBoundingClientRect()
        rail.style.setProperty('--rail',String(Math.max(0,Math.min(1,(line-bounds.top)/bounds.height))))
      }
      setActive(fraction>=.995?sections.length-1:index)
      setProgress(fraction)
    }
    const observer=new IntersectionObserver(entries=>{
      entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('chapter-in');observer.unobserve(entry.target)}})
    },{root:scroll,threshold:.08})
    sections.forEach(s=>observer.observe(s))
    update();scroll.addEventListener('scroll',update,{passive:true})
    const sizing=new ResizeObserver(update);sizing.observe(host);sizing.observe(scroll)
    return ()=>{observer.disconnect();sizing.disconnect();scroll.removeEventListener('scroll',update)}
  },[])
  function jump(i:number){
    const section=root.current!.querySelectorAll<HTMLElement>('[data-chapter]')[i]
    section.focus({preventScroll:true});section.scrollIntoView({block:'start',behavior:reduced?'instant':'smooth'})
  }
  return <div ref={root} className="ex-site">
    <div className="ex-mast"><b>{brand}</b><nav aria-label={`${brand} sections`}>{chapters.map((c,i)=><button key={c.name} onClick={()=>jump(i)} aria-label={c.name} aria-current={active===i?'location':undefined}><span className="ex-roll"><span>{c.name}</span><span aria-hidden="true">{c.name}</span></span></button>)}</nav>
      <i className="ex-progress" style={{transform:`scaleX(${progress})`}}/></div>
    <div className="ex-lead"><small>Studio concept / Interactive preview</small>
      <h2 aria-label={title}>{title.split(' ').map((word,i)=><span key={i}><motion.span initial={reduced?false:{y:'90%'}} animate={{y:0}} transition={{duration:.5,delay:.04*i,ease:[.16,1,.3,1]}}>{word}</motion.span></span>)}</h2>
      <p>{intro}</p><i className="ex-illustration" aria-hidden="true"/></div>
    {chapters.map((c,i)=><section key={c.name} tabIndex={-1} data-chapter="" className="ex-chapter"><small>0{i+1} / {brand}</small><h3>{c.name}</h3>{c.body}</section>)}
  </div>
}
