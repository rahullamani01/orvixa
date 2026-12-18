import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { fixtureMode, inboxConfigured, projectUrl, publishableKey } from './inbox/config'
import { Link, Navigate, Route, Routes, useLocation, useSearchParams } from 'react-router-dom'
import { motion, useReducedMotion } from 'motion/react'
import { projects } from './work/projects'
import Lab from './Lab'
import TechText from './TechText'
import Capabilities from './capabilities/Capabilities'

const nav = [['Work','/work'],['Capabilities','/#capabilities'],['Studio','/studio'],['Contact','/contact']]
function Brand({navbar=false}: {navbar?:boolean}) { return <Link className={navbar?'brand brand-nav':'brand'} to="/" aria-label="ORVIXA home"><img src={`${import.meta.env.BASE_URL}${navbar?'assets/logo-mark.svg':'mark.svg'}`} alt=""/>{navbar?'orvixa':'ORVIXA'}<span>.</span></Link> }
function StartLink({kind}: {kind?:string}) {return <Link className="pill" to={kind?`/start?kind=${kind}`:'/start#project-form'}>Start a project <span>↗</span></Link>}
function Header() {
  const menu = useRef<HTMLDialogElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  const [solid,setSolid] = useState(false)
  const [open,setOpen] = useState(false)
  useEffect(()=>{
    const update=()=>setSolid(window.scrollY>20)
    update()
    window.addEventListener('scroll',update,{passive:true})
    return ()=>window.removeEventListener('scroll',update)
  },[])
  useEffect(()=>{
    if (!open) return
    document.body.style.overflow='hidden'
    const desktop=matchMedia('(min-width: 721px)')
    const close=()=>{if(desktop.matches)menu.current?.close()}
    desktop.addEventListener('change',close)
    return ()=>{document.body.style.overflow='';desktop.removeEventListener('change',close)}
  },[open])
  return <header className={solid?'solid':''}><div className="wrap bar">
    <Brand navbar/><nav className="desktop" aria-label="Main">{nav.map(([label,to])=><Link key={to} to={to}>{label}</Link>)}<StartLink/></nav>
    <button ref={trigger} className="menu-trigger" aria-controls="menu" aria-expanded={open} onClick={()=>{menu.current?.showModal();setOpen(true)}}>Menu ☰</button>
    <dialog id="menu" ref={menu} aria-label="Navigation" onClose={()=>{setOpen(false);trigger.current?.focus()}}>
      <button onClick={()=>menu.current?.close()}>Close ×</button>
      <nav>{[...nav,['Start a project ↗','/start#project-form']].map(([label,to])=><Link key={to} to={to} onClick={()=>menu.current?.close()}>{label}</Link>)}</nav>
    </dialog>
  </div></header>
}
function IndexLabel({n,children}:{n:string;children:React.ReactNode}) {
  return <p className="label index"><span>{n}</span> / {children}</p>
}
function Hero() {
  const reduced=useReducedMotion()
  return <section className="hero wrap">
    <div className="hero-top label"><span><i/> Independent digital studio / Est. 2026</span><span>Design / Development / Interaction</span></div>
    <div className="composition"><h1>{['BUILT TO','BE SEEN.'].map((line,i)=><motion.span key={line} className="hero-tech" initial={reduced?false:{y:24}} animate={{y:0}} transition={{duration:.75,delay:i*.08,ease:[.22,1,.36,1]}}><span className="hero-ghost" aria-hidden="true">{line}</span><TechText text={line} fontFamily="Instrument Sans Variable" fontWeight={585} fontSize={200} letterSpacing={-0.078} align="left" accentColor="#8e4053" specks={8} labels reveal="letter" dashLength={4} dashGap={2} strokeWidth={1.5} speed={0.8} intro="none" draggable sweep={false} clickKick/></motion.span>)}</h1><Lab globe hero/></div>
    <div className="hero-foot"><p>We design and engineer digital spaces for people who build, create and think differently.</p><div><StartLink/><a className="text-link" href="#work-home" onClick={e=>{e.preventDefault();document.getElementById('work-home')?.focus()}}>Explore our work ↓</a></div></div>
  </section>
}
function WorkPreview() {
  return <section id="work-home" tabIndex={-1} className="section wrap"><IndexLabel n="01">Work index</IndexLabel><h2>Work, <em>not promises.</em></h2>
    <div className="entry"><span className="label">Selected work</span><p>A selection of digital experiences designed and built by our team and collaborators.</p><Link className="text-link" to="/work">Explore the exhibition</Link></div></section>
}
function Process() {
  return <section className="section wrap"><IndexLabel n="03">Process</IndexLabel><h2>From first idea to handover.</h2><ol className="process">{[
    ['Brief','We read your request, clarify the scope and prepare a quotation.'],
    ['Design','We agree on the structure and visual direction before development.'],
    ['Build','We implement the approved design and test it across screen sizes.'],
    ['Launch','After your review, we help publish the site and hand over the files.'],
  ].map(([title,body],i)=><li key={title}><span className="label">0{i+1} /</span><h3>{title}</h3><p>{body}</p></li>)}</ol></section>
}
function Studio() {
  return <section className="section wrap"><IndexLabel n="04">The studio</IndexLabel><h2>Three people.<br/><em>One studio.</em></h2><p className="studio-copy">We’re a small team designing and building websites together. We start with what people need to do, then shape the words, layout and interactions around that.</p><Link className="text-link lab-link" to="/contact">Get in touch ↗</Link></section>
}
function Home() {
  return <><Hero/><WorkPreview/><Capabilities/><Process/><Studio/><section className="section wrap closing"><p className="label">Begin a conversation</p><h2>LET’S MAKE<br/>SOMETHING.</h2><StartLink/> <Link className="closing-contact text-link" to="/contact">Say hello ↗</Link></section></>
}
const studioEmail = 'theofficialorvixa@gmail.com'
function Contact() {
  const [composing,setComposing] = useState(false)
  return <section className="section wrap correspondence">
    <div className="postcard">
      <div className="postmark"><span className="label">ORVIXA / Studio post</span>
        <svg viewBox="0 0 54 60" width="54" height="60" aria-hidden="true">
          <rect x="2" y="2" width="50" height="56" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="3 2"/>
          <g transform="rotate(-30 27 30)" stroke="currentColor" fill="none"><circle cx="27" cy="30" r="13"/><ellipse cx="27" cy="30" rx="21" ry="7"/></g>
        </svg>
      </div>
      <h1>Welcome to<br/><em>the studio.</em></h1>
      <p>Glad you’re here. Have an idea for a site, a collaboration in mind, or just a question? Drop us a line.</p>
      <div className="post-address"><span className="label">To / ORVIXA team</span>
        <a href={`mailto:${studioEmail}`} onClick={()=>setComposing(true)}>{studioEmail} <span aria-hidden="true">↗</span></a>
      </div>
      <div className="post-note" role="status">{composing
        ? 'Thanks for saying hello. Send your note from your email app, or use the address above if it didn’t open.'
        : 'Select the address to write to us in your email app.'}</div>
    </div>
  </section>
}
const Work = lazy(()=>import('./work/Work'))
const Inbox = lazy(()=>import('./inbox/Inbox'))
const projectTypes = ['Website','Web app','Portfolio','Brand identity','UI/UX design','AI / automation','Something else']
type Draft = Record<string,string>
function Start({draft}: {draft:React.RefObject<Draft>}) {
  const [params]=useSearchParams()
  const {hash}=useLocation()
  const initialType=params.get('type')?.toLowerCase()
  const initialKind=params.get('kind')
  const reference=projects.find(project=>project.id===params.get('work'))
  // Keep the brief compatible with existing inboxes: service interest is editable design context.
  const savedNotes=draft.current['Design notes'] || ''
  const context=reference ? `Service interest: ${reference.interest}` : ''
  const userNotes=savedNotes.split('\n').filter(line=>!projects.some(project=>line===`Service interest: ${project.interest}`)).join('\n').trimStart()
  const notes=context ? [context,userNotes].filter(Boolean).join('\n') : savedNotes
  const workType=reference && (reference.id==='portfolio'?'Portfolio':reference.category==='Websites'?'Website':reference.category==='Digital products'?'Web app':'Something else')
  const selectedType=initialType==='portfolio'||initialKind==='portfolio'?'Portfolio':initialKind==='business'?'Website':initialKind==='other'?'Something else':''
  const [kind,setKind]=useState(draft.current['Project type'] || workType || selectedType)
  const [idea,setIdea]=useState(draft.current.Idea || '')
  const [name,setName]=useState(draft.current['Your name'] || '')
  const [email,setEmail]=useState(draft.current['Reply email'] || '')
  const [status,setStatus]=useState<'idle'|'sending'|'success'|'error'>('idle')
  const [error,setError]=useState('')
  const [receipt,setReceipt]=useState('')
  const sending=useRef(false)
  const attempt=useRef({payload:'',id:''})
  const emailValid=/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
  const ready=Boolean(name.trim() && emailValid && idea.trim())
  useEffect(()=>{
    if(hash==='#project-form') requestAnimationFrame(()=>document.getElementById('project-form')?.scrollIntoView())
  },[hash])
  function buildBrief(form: HTMLFormElement) {
    const details = new FormData(form)
    return [
      'ORVIXA — Project sketch',
      `Project type: ${kind || 'Not selected'}`,
      `Idea: ${idea.trim()}`,
      ...Array.from(details, ([label, value]) => {
        if(label==='botcheck' || label==='Project type' || label==='Idea') return ''
        const text = String(value).trim()
        return text ? `${label}: ${text}` : ''
      }),
    ].filter(Boolean).join('\n\n') + '\n'
  }
  function download(brief:string) {
    const url=URL.createObjectURL(new Blob([brief],{type:'text/plain;charset=utf-8'}))
    const a=document.createElement('a')
    a.href=url;a.download='orvixa-project-sketch.txt';a.click()
    setTimeout(()=>URL.revokeObjectURL(url),1000)
  }
  async function submit(form: HTMLFormElement) {
    if(sending.current || !ready || !form.reportValidity()) return
    if(!inboxConfigured) {
      setError('The form is not connected yet. Please download a copy and email it to us instead.')
      setStatus('error')
      return
    }
    const details=new FormData(form)
    if(details.get('botcheck')) return
    details.delete('botcheck')
    const fields=Object.fromEntries(Array.from(details,([key,value])=>[key,String(value).trim()]))
    const payload=JSON.stringify(fields)
    if(payload!==attempt.current.payload) attempt.current={payload,id:crypto.randomUUID()}
    sending.current=true
    setStatus('sending')
    setError('')
    try {
      const response=await fetch(`${projectUrl}/rest/v1/rpc/submit_project`,{
        method:'POST',
        headers:{'Content-Type':'application/json',apikey:publishableKey},
        body:JSON.stringify({submission:attempt.current.id,fields}),
        signal:AbortSignal.timeout(20000),
      })
      if(response.status===429){
        setError('Too many requests from this address. Please try again later or download your brief.')
        setStatus('error')
        return
      }
      const result:unknown=await response.json()
      if(!response.ok || typeof result!=='string' || !/^[\da-f]{8}-(?:[\da-f]{4}-){3}[\da-f]{12}$/i.test(result)) throw new Error('No receipt')
      setReceipt(result)
      draft.current = {}
      setStatus('success')
    } catch {
      setError('We couldn’t send your request. Please try again or download a copy and email it to us.')
      setStatus('error')
    } finally {
      sending.current=false
    }
  }
  return <section className="section wrap"><IndexLabel n="↗">Project sketch</IndexLabel><h1>Start a project.</h1><p>Tell us what you have in mind. Send your brief here or download a copy to keep.</p>
    {reference && <p className="label">Service interest / {reference.interest}</p>}
    <form id="project-form" className="sketch-form" onChange={e=>{
      setStatus('idle')
      const data=new FormData(e.currentTarget)
      data.delete('botcheck')
      draft.current=Object.fromEntries(Array.from(data,([key,value])=>[key,String(value)]))
    }} onSubmit={e=>{
       e.preventDefault()
       void submit(e.currentTarget)
    }}><label>Project type<select name="Project type" value={kind} onChange={e=>setKind(e.target.value)} required>
        <option value="" disabled>Select a project type</option>
        {projectTypes.map(type=><option key={type} value={type}>{type}</option>)}
      </select></label>
       <label>What would you like to build?<textarea name="Idea" value={idea} onChange={e=>setIdea(e.target.value)} maxLength={4000} rows={5}/></label>
       <label>Your name<input name="Your name" type="text" value={name} onChange={e=>setName(e.target.value)} autoComplete="name" maxLength={120} required/></label>
       <label>Your email address <span className="label">So we can reply to you</span><input name="Reply email" type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com" autoComplete="email" maxLength={254} required/></label>
       <fieldset>
         <legend className="label">Design direction · optional</legend>
         <label>Budget<select name="Budget" defaultValue={draft.current['Budget'] || ''}><option value="">Select a budget (optional)</option>{['Not sure','Under 25k','25k-1L','1L+'].map(value=><option key={value}>{value}</option>)}</select></label>
         <label>Timeline<select name="Timeline" defaultValue={draft.current['Timeline'] || ''}><option value="">Select a timeline (optional)</option>{['ASAP','1-2 months','Flexible'].map(value=><option key={value}>{value}</option>)}</select></label>
         <label>Preferred style<select name="Preferred style" defaultValue={draft.current['Preferred style'] || ''}>
          <option value="">Still exploring</option>
          {['Minimal & quiet','Editorial','Playful & colorful','Technical & experimental','Custom'].map(style=><option key={style}>{style}</option>)}
        </select></label>
        <label>Reference website<input name="Reference website" defaultValue={draft.current['Reference website'] || ''} type="url" pattern="https?://.+" title="Enter a full http:// or https:// website address" placeholder="https://example.com" maxLength={2048}/></label>
         <label>What look or interaction do you have in mind?<textarea className="design-notes" name="Design notes" defaultValue={notes.length<=2000 ? notes : savedNotes} rows={3} maxLength={2000} placeholder="For example: I like the large type on the reference site, but I’d prefer softer colors and less motion."/></label>
       </fieldset>
       <input className="sketch-honeypot" type="text" name="botcheck" tabIndex={-1} autoComplete="off" aria-hidden="true"/>
       {!ready && <p className="label sketch-helper" aria-live="polite">To continue, add {[
         !name.trim() && 'your name', !emailValid && 'a valid email', !idea.trim() && 'a project description',
       ].filter(Boolean).join(', ')}.</p>}
       {ready && !kind && <p className="label sketch-helper">Choose a project type before sending.</p>}
       {!inboxConfigured && <p className="label sketch-helper" role="status">Preview mode — the inbox isn’t connected yet. Sending is unavailable; download a copy to keep your brief.</p>}
       {fixtureMode && <p className="label sketch-helper" role="status">Local fixture — submissions stay in the fixture server’s memory and reset when it stops.</p>}
       <div className="sketch-actions"><button className="pill" type="submit" disabled={!ready || !inboxConfigured || status==='sending'}>{status==='sending'?'Sending…':'Send request ↗'}</button><button type="button" disabled={!ready} onClick={e=>download(buildBrief(e.currentTarget.form!))}>Download a copy ↓</button></div>
       {status==='success' && <p className="sketch-feedback" role="status">{fixtureMode ? 'Fixture submission saved locally.' : "Got it, we'll reply within 48 hours."} Request ID: <code>{receipt}</code></p>}
       {status==='error' && <p className="sketch-feedback" role="alert">{error} <a href={`mailto:${studioEmail}`}>{studioEmail}</a> <button type="button" onClick={e=>void submit(e.currentTarget.form!)}>Retry ↗</button></p>}
       <p className="label">{fixtureMode ? 'Local fixture — not connected to Supabase. Downloading still creates a copy on your device.' : inboxConfigured ? 'Submitting saves your brief in our private studio inbox. A downloaded copy stays on your device.' : 'Preview mode — nothing is sent. Download a copy to keep your brief.'}</p></form></section>
}
export default function App(){
  const {pathname,hash,key}=useLocation()
  const draft=useRef<Draft>({})
  useEffect(()=>{
    if(pathname==='/' && hash==='#capabilities') {
      const section=document.getElementById('capabilities')
      section?.focus({preventScroll:true})
      section?.scrollIntoView()
    }
  },[pathname,hash,key])
  useEffect(()=>{
    if (!hash) window.scrollTo(0,0)
    document.title=`${pathname==='/'?'Independent digital studio':pathname.slice(1).replace(/^./,s=>s.toUpperCase())} — ORVIXA.`
  },[pathname,hash])
  return <><a className="skip" href="#main" onClick={e=>{e.preventDefault();document.getElementById('main')?.focus()}}>Skip to content</a><Header/><main id="main" tabIndex={-1}><Routes>
    <Route index element={<Home/>}/><Route path="work" element={<Suspense fallback={<p className="section wrap">Opening exhibition…</p>}><Work/></Suspense>}/>{["labs/*","skills/*","capabilities"].map(path=><Route key={path} path={path} element={<Navigate replace to="/#capabilities"/>}/>)}<Route path="studio" element={<Studio/>}/><Route path="start" element={<Start draft={draft}/>}/>
    <Route path="contact" element={<Contact/>}/>
    <Route path="admin" element={<Suspense fallback={<p className="section wrap">Opening inbox…</p>}><Inbox/></Suspense>}/>
    <Route path="privacy" element={<section className="section wrap"><h1>Privacy.</h1><p>Your draft stays in page memory until you reload or close the page. Sending saves your name, email and brief in our private studio inbox on Supabase so the team can reply. Downloading creates a file on your device without submitting it. Visitors don’t need an account.</p></section>}/>
    <Route path="*" element={<section className="section wrap"><h1>Page not found.</h1><Link to="/" className="text-link">Return to the studio →</Link></section>}/>
  </Routes></main><footer className="wrap"><Brand/><span className="label">© ORVIXA. 2026</span><Link to="/contact">Contact</Link><Link to="/privacy">Privacy</Link></footer></>
}
