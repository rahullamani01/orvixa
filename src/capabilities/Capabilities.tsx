import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import type HalftoneReveal from './HalftoneReveal'
import { Wordmark } from './Wordmark'
import './capabilities.css'

const services = [
  {id:'web', title:'Websites & business', description:'A clear, credible digital presence.', examples:'Company sites, landing pages, service catalogues and enquiry flows.', kind:'business'},
  {id:'identity', title:'Personal identity', description:'A digital space that tells your story.', examples:'Portfolios, professional profiles, career timelines and showreels.', kind:'portfolio'},
  {id:'creative', title:'Creative direction', description:'Visual storytelling shaped around your work.', examples:'Art direction, galleries, visual identity and editorial layouts.', kind:'other'},
  {id:'products', title:'Digital products', description:'Useful experiences built around real workflows.', examples:'Web applications, dashboards, online stores and booking systems.', kind:'other'},
  {id:'motion', title:'Motion & interaction', description:'Interfaces that communicate through movement.', examples:'Scroll narratives, interactive visualizations and transitions.', kind:'other'},
  {id:'custom', title:'Custom solutions', description:'Bring an idea, not a technical specification.', examples:'Bespoke integrations, prototypes and unusual web experiences.', kind:'other'},
] as const

function CapabilityVisual({src,wordmark}: {src:string;wordmark:boolean}) {
  const stage = useRef<HTMLDivElement>(null)
  const [texture,setTexture] = useState('')
  const [drift,setDrift] = useState(false)
  const [Renderer,setRenderer] = useState<typeof HalftoneReveal | null>(null)
  const [ready,setReady] = useState('')
  const [failed,setFailed] = useState('')
  const [missing,setMissing] = useState('')
  useEffect(()=>{
    const motion = matchMedia('(prefers-reduced-motion:no-preference)')
    const pointer = matchMedia('(pointer:fine) and (hover:hover)')
    let near = false
    let generation = 0
    function update() {
      const current = ++generation
      setDrift(wordmark && !pointer.matches)
      if (!near || !motion.matches || (!wordmark && !pointer.matches)) {
        setRenderer(null)
        setReady('')
        return
      }
      import('./HalftoneReveal').then(module=>{
        if (generation===current) setRenderer(()=>module.default)
      }).catch(()=>{ /* The color plate remains visible if the chunk is unavailable. */ })
    }
    const observer = new IntersectionObserver(([entry])=>{
      near = entry.isIntersecting
      update()
    },{rootMargin:'160px'})
    observer.observe(stage.current!)
    motion.addEventListener('change',update)
    pointer.addEventListener('change',update)
    return ()=>{
      generation++
      observer.disconnect()
      motion.removeEventListener('change',update)
      pointer.removeEventListener('change',update)
    }
  },[wordmark])
  const image = wordmark ? texture : src
  return <div className={`capability-stage${wordmark?' wordmark-stage':''}`} ref={stage} aria-hidden="true">
    {wordmark ? <Wordmark onTexture={setTexture}/> : missing!==src && <img key={src} src={src} width="800" height="500" loading="lazy" alt="" onError={()=>setMissing(src)}/>}
    {Renderer && image && failed!==src && missing!==src && <Renderer src={image} cellSize={5} revealRadius={150}
      wordmark={wordmark} wander={wordmark && drift} inkColor={wordmark?'#1F1D1B':'#201c19'} paperColor="#f6e6be" accentColor="#8e4053" linger={0.85} clickBurst={false}
      intro={false} className={ready===src?'ready':''} onReady={()=>setReady(src)} onFailure={()=>{setFailed(src);setReady('')}}/>}
  </div>
}

export default function Capabilities() {
  const [selected,setSelected] = useState(0)
  const service = services[selected]
  const number = (index:number)=>String(index+1).padStart(2,'0')
  return <section id="capabilities" tabIndex={-1} className="section wrap capabilities" aria-labelledby="capabilities-title">
    <p className="label index"><span>02</span> / What we do / Capabilities</p>
    <h2 id="capabilities-title">Designed with intention.<br/><em>Engineered to work.</em></h2>
    <p>From a personal identity to a business platform, we build digital experiences around your needs.</p>
    <div className="capabilities-layout">
      <div role="group" aria-label="Choose a capability">{services.map((item,index)=>
        <button key={item.id} type="button" className="capability-row" aria-pressed={index===selected} onClick={()=>setSelected(index)}>
          <span className="label">{number(index)}</span><span><strong>{item.title}</strong><small>{item.description}</small></span>
          <span aria-hidden="true">↗</span>
        </button>)}</div>
      <figure>
        <CapabilityVisual key={service.id==='web'?'wordmark':'illustration'} wordmark={service.id==='web'} src={service.id==='web'?'wordmark':`${import.meta.env.BASE_URL}images/capabilities/${service.id}.svg`}/>
        <figcaption aria-live="polite"><span className="label">Plate {number(selected)} / {service.title}</span>
          <p>{service.examples}</p></figcaption>
        <Link className="text-link" to={`/start?kind=${service.kind}`}>Start a project ↗</Link>
        <small className="capability-note">We’ll review the scope and feasibility with you.</small>
      </figure>
    </div>
  </section>
}
