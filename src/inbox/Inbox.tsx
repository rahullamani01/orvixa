import { useEffect, useState, type FormEvent } from 'react'
import { createClient, type Session } from '@supabase/supabase-js'
import { fixtureMode, inboxConfigured, projectUrl, publishableKey } from './config'
import './inbox.css'

const db = inboxConfigured ? createClient(projectUrl, publishableKey, {
  auth: { storage: sessionStorage, detectSessionInUrl: false },
}) : null
const statuses = ['New','Reviewing','Contacted','Closed']
type RequestRow = {id:string; created_at:string; status:string; brief:Record<string,string>}
type Note = {id:string; created_at:string; body:string}
const pageSize = 20

function SignIn() {
  const [email,setEmail] = useState('')
  const [code,setCode] = useState('')
  const [sent,setSent] = useState(false)
  const [busy,setBusy] = useState(false)
  const [error,setError] = useState('')
  async function submit(event:FormEvent) {
    event.preventDefault()
    setBusy(true)
    setError('')
    try {
      const result = sent
        ? await db!.auth.verifyOtp({email:email.trim(),token:code.trim(),type:'email'})
        : await db!.auth.signInWithOtp({email:email.trim(),options:{shouldCreateUser:false}})
      if(result.error) throw result.error
      setSent(true)
    } catch {
      setError(sent?'That code could not be verified. Try again or request a new code.':'Could not request a code. Check your staff address and try again.')
    } finally { setBusy(false) }
  }
  return <form className="sketch-form" onSubmit={submit}>
    <p>Staff sign-in · Use your approved studio email address.</p>
    <label>Email<input type="email" autoComplete="email" required readOnly={sent} value={email} onChange={e=>setEmail(e.target.value)}/></label>
    {sent && <label>Email sign-in code<input inputMode="numeric" autoComplete="one-time-code" required value={code} onChange={e=>setCode(e.target.value)}/></label>}
    <button disabled={busy}>{sent?'Open inbox':'Email a sign-in code'}</button>
    {sent && <button type="button" disabled={busy} onClick={()=>{setSent(false);setCode('');setError('')}}>Request another code</button>}
    {error && <p role="alert">{error}</p>}
  </form>
}

function Detail({row,onStatus}:{row:RequestRow;onStatus:(status:string)=>void}) {
  const [notes,setNotes] = useState<Note[]>([])
  const [body,setBody] = useState('')
  const [noteId,setNoteId] = useState(()=>crypto.randomUUID())
  const [revision,refresh] = useState(0)
  const [busy,setBusy] = useState(false)
  const [error,setError] = useState('')
  const [noteError,setNoteError] = useState(false)
  useEffect(()=>{
    let active=true
    db!.from('request_notes').select('id,created_at,body').eq('request_id',row.id).order('created_at')
      .then(({data,error})=>{if(active){setNoteError(Boolean(error));setNotes(error?[]:data)}})
    return ()=>{active=false}
  },[row.id,revision])
  async function changeStatus(status:string) {
    setBusy(true)
    setError('')
    try {
      const result=await db!.from('project_requests').update({status}).eq('id',row.id).eq('status',row.status).select('status').single()
      if(result.error) throw result.error
      onStatus(result.data.status)
    } catch { setError('Status was not confirmed. Refresh the inbox before trying again.') }
    finally {setBusy(false)}
  }
  async function addNote(event:FormEvent) {
    event.preventDefault()
    setBusy(true)
    setError('')
    try {
      const {error}=await db!.from('request_notes').insert({id:noteId,request_id:row.id,body:body.trim()})
      if(error && error.code!=='23505') throw error
      setBody('')
      setNoteId(crypto.randomUUID())
      refresh(n=>n+1)
    } catch {setError('Note was not confirmed. Your text is still here; try again.')}
    finally {setBusy(false)}
  }
  return <article className="inbox-detail">
    <p className="label">Request / {row.id}</p>
    <h2>{row.brief['Your name']}</h2>
    <dl>{Object.entries(row.brief).filter(([,value])=>value).map(([label,value])=>
      <div key={label}><dt className="label">{label}</dt><dd>{value}</dd></div>)}</dl>
    <label htmlFor="request-status">Status</label>
    <select id="request-status" value={row.status} disabled={busy} onChange={e=>void changeStatus(e.target.value)}>
      {statuses.map(status=><option key={status}>{status}</option>)}</select>
    <h3>Internal notes</h3>
    {noteError ? <button onClick={()=>refresh(n=>n+1)}>Retry loading notes</button>
      : notes.map(note=><p className="inbox-note" key={note.id}><small>{new Date(note.created_at).toLocaleString()}</small>{note.body}</p>)}
    <form onSubmit={addNote}><label htmlFor="note-body">Add a team-only note</label><textarea id="note-body" required maxLength={4000} value={body} disabled={busy} onChange={e=>{setBody(e.target.value);setNoteId(crypto.randomUUID())}}/>
      <button disabled={busy || !body.trim()}>Save note</button></form>
    {error && <p role="alert">{error}</p>}
  </article>
}

function Requests({userId}:{userId:string}) {
  const [rows,setRows] = useState<RequestRow[]>([])
  const [selected,select] = useState('')
  const [page,setPage] = useState(0)
  const [next,setNext] = useState(false)
  const [revision,refresh] = useState(0)
  const [loading,setLoading] = useState(true)
  const [error,setError] = useState('')
  useEffect(()=>{
    let active=true
    async function load(){
      setLoading(true)
      setError('')
      try {
        const staff=await db!.from('inbox_staff').select('user_id').eq('user_id',userId).maybeSingle()
        if(staff.error) throw staff.error
        if(!staff.data){if(active)setError('This account has no inbox access.');return}
        const result=await db!.from('project_requests').select('id,created_at,status,brief')
          .order('created_at',{ascending:false}).order('id').range(page*pageSize,(page+1)*pageSize)
        if(result.error) throw result.error
        if(active){setRows(result.data.slice(0,pageSize));setNext(result.data.length>pageSize)}
      } catch {if(active)setError('Could not load the inbox. Please retry.')}
      finally {if(active)setLoading(false)}
    }
    void load()
    return ()=>{active=false}
  },[userId,page,revision])
  const row=rows.find(item=>item.id===selected)
  return <>
    <button onClick={()=>refresh(n=>n+1)} disabled={loading}>Refresh inbox</button>
    {loading?<p role="status">Loading requests…</p>:error?<p role="alert">{error}</p>:<>
      {rows.length===0 && <p>No requests on this page.</p>}
      <div className="inbox-grid"><div>{rows.map(item=><button className="inbox-row" key={item.id} aria-pressed={selected===item.id} onClick={()=>select(item.id)}>
        <small>{new Date(item.created_at).toLocaleDateString()} · {item.status}</small>
        <strong>{item.brief['Your name']}</strong>{item.brief['Project type']}</button>)}
        <div className="inbox-pages"><button disabled={!page} onClick={()=>setPage(page-1)}>Previous</button>
          <span>Page {page+1}</span><button disabled={!next} onClick={()=>setPage(page+1)}>Next</button></div></div>
        {row && <Detail key={row.id} row={row} onStatus={status=>setRows(items=>items.map(item=>item.id===row.id?{...item,status}:item))}/>}
      </div></>}
  </>
}

export default function Inbox() {
  const [session,setSession]=useState<Session|null>(null)
  const [loading,setLoading]=useState(true)
  const [error,setError]=useState('')
  useEffect(()=>{
    if(!db)return
    const {data}=db.auth.onAuthStateChange((_event,session)=>{setSession(session);setLoading(false)})
    return ()=>data.subscription.unsubscribe()
  },[])
  return <section className="section wrap inbox"><p className="label index">ORVIXA / Staff</p><h1>Project inbox.</h1>
    {fixtureMode && <p className="label" role="status">Local fixture — sample data only. This is not Supabase.</p>}
    {!db?<p>The studio inbox hasn’t been connected yet.</p>:loading?<p role="status">Checking session…</p>:!session?<SignIn/>:<>
      <div className="inbox-session"><span>{session.user.email}</span><button onClick={async()=>{
        const {error}=await db.auth.signOut({scope:'local'})
        setError(error?'Could not sign out. Please try again.':'')
      }}>Sign out</button></div>
      <Requests key={session.user.id} userId={session.user.id}/>
    </>}
    {error && <p role="alert">{error}</p>}
  </section>
}
