import { Component, Suspense, lazy, useLayoutEffect, useRef, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion, useIsPresent, useReducedMotion } from 'motion/react'
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import { concepts, conceptQuery, findConcept, type Concept } from './concepts'
import './exhibition.css'

const previews=Object.fromEntries(concepts.map(c=>[c.id,lazy(c.load)]))
class PreviewBoundary extends Component<{children:ReactNode},{failed:boolean}> {
  state={failed:false}
  static getDerivedStateFromError(){return {failed:true}}
  render(){return this.state.failed?<p role="alert">This preview couldn’t load. <button onClick={()=>location.reload()}>Reload preview</button></p>:this.props.children}
}
function Viewer({concept,tile,close}:{concept:Concept;tile:HTMLElement|null;close:()=>void}){
  const dialog=useRef<HTMLDialogElement>(null)
  const present=useIsPresent()
  const reduced=useReducedMotion()
  useLayoutEffect(()=>{
    const el=dialog.current!
    const y=window.scrollY
    const overflow=document.body.style.overflow
    const padding=document.body.style.paddingRight
    const gap=window.innerWidth-document.documentElement.clientWidth
    if(gap) document.body.style.paddingRight=`${gap}px`
    document.body.style.overflow='hidden'
    el.showModal()
    return ()=>{
      el.close()
      document.body.style.overflow=overflow
      document.body.style.paddingRight=padding
      if(tile?.isConnected){window.scrollTo(0,y);tile.focus({preventScroll:true})}
    }
  },[tile])
  const rect=tile?.querySelector('.concept-print')?.getBoundingClientRect()
  const crop=rect?`inset(${Math.max(0,rect.top)}px ${Math.max(0,innerWidth-rect.right)}px ${Math.max(0,innerHeight-rect.bottom)}px ${Math.max(0,rect.left)}px)`:'inset(0px 0px 0px 0px)'
  const Preview=previews[concept.id]
  return createPortal(<motion.dialog className={`ex-viewer theme-${concept.id}`} aria-labelledby="ex-title" ref={dialog}
    initial={{opacity:reduced||!rect?0:1,clipPath:reduced?undefined:crop}}
    animate={{opacity:1,clipPath:reduced?undefined:'inset(0px 0px 0px 0px)'}}
    exit={{opacity:0,clipPath:reduced?undefined:crop}}
    transition={{duration:reduced?.1:.46,ease:[.16,1,.3,1]}}
    onCancel={e=>{e.preventDefault();if(present)close()}}>
    <div className="ex-surface" inert={!present}>
      <div className="ex-tools"><button autoFocus onClick={close}>← Back to Labs</button><span id="ex-title">{concept.title} / Fictional concept</span><Link to={`/start?kind=${concept.kind}`}>Start a similar project ↗</Link></div>
      <div className="ex-scroll"><PreviewBoundary><Suspense fallback={<p role="status">Opening {concept.title}…</p>}><Preview/></Suspense></PreviewBoundary></div>
    </div>
  </motion.dialog>,document.body)
}
function Print({item}:{item:Concept}){
  return <div className={`concept-print theme-${item.id}`} aria-hidden="true"><small>Plate {item.number} / ORVIXA</small><i className="ex-illustration"/><strong>{item.title}</strong></div>
}
export default function Exhibition({studies}:{studies:ReactNode}){
  const [params]=useSearchParams()
  const nav=useNavigate(), location=useLocation()
  const active=findConcept(params)
  const origin=useRef<HTMLElement|null>(null)
  const title=useRef<HTMLHeadingElement>(null)
  const reduced=useReducedMotion()
  if(!active && ['loom','sphere','globe'].includes(params.get('study')||'')) return <>{studies}<div className="wrap"><Link className="text-link" to="/labs">Explore the concept index ↗</Link></div></>
  function close(){
    if(location.state?.fromExhibition) nav(-1)
    else nav({pathname:'/labs',search:conceptQuery(params).toString()},{replace:true})
  }
  return <section className="wrap section exhibition">
    <p className="label index"><span>03</span> / Digital labs</p><h1 ref={title} tabIndex={-1}>A space for <em>every idea.</em></h1>
    <p>A business, a career, a creative practice or something entirely your own. Explore how different ideas become digital experiences.</p>
    <div className="ex-index">{concepts.map(item=><motion.button key={item.id} className="ex-tile"
      initial={false} whileInView={reduced?undefined:{y:[8,0]}} viewport={{once:true}}
      onFocus={()=>void item.load().catch(()=>{})} onPointerEnter={()=>void item.load().catch(()=>{})}
      onClick={e=>{origin.current=e.currentTarget;nav({search:conceptQuery(params,item.id).toString()},{state:{fromExhibition:true}})}}
      aria-label={`Explore ${item.title}`}><Print item={item}/><span className="ex-meta">{item.number} / {item.category} · Studio concept / interactive preview</span>
      <span className="ex-name">{item.title}<b>↗</b></span><span>{item.note}</span></motion.button>)}
      <Link className="ex-custom" to="/start?kind=other"><span className="ex-meta">04 / Custom · Open brief</span><strong>Something entirely <em>different.</em></strong><span>These are examples. Bring your own idea for review ↗</span></Link>
    </div>
    <AnimatePresence mode="wait" onExitComplete={()=>{if(!origin.current)title.current?.focus({preventScroll:true})}}>
      {active && <Viewer key={active.id} tile={origin.current} concept={active} close={close}/>}
    </AnimatePresence>
  </section>
}
