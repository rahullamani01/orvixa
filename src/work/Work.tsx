import { useState } from 'react'
import { Link } from 'react-router-dom'
import { projects, type Category, type Project } from './projects'
import './work.css'

const filters: ('All works' | Category)[] = ['All works', 'Websites', 'Digital products', 'Experiments']
const number = (value: number) => String(value).padStart(2, '0')

function Arrow() {
  return <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor"><path d="M3 13 13 3M4 3h9v9"/></svg>
}

function Print({project, screen}: {project: Project; screen: 'desktop' | 'mobile' | 'detail'}) {
  const path = `${import.meta.env.BASE_URL}work/${project.id}/${screen}`
  const width = screen === 'desktop' ? 1800 : 1440
  if (screen === 'mobile') return <img className="work-inset" src={`${path}.webp`} width="780" height="1688" alt={project.alt.mobile}/>
  return <img className={`work-${screen}`} src={`${path}.webp`} srcSet={`${path}-720.webp 720w, ${path}.webp ${width}w`}
    sizes={screen === 'detail' ? '(max-width: 700px) 90vw, 54vw' : '(max-width: 700px) 96vw, 76vw'} width="1440" height="900" loading={screen === 'detail' ? 'lazy' : 'eager'} alt={project.alt[screen]}/>
}

export default function Work() {
  const [filter, setFilter] = useState<typeof filters[number]>('All works')
  const [project, setProject] = useState(projects[1])
  const [open, setOpen] = useState(false)
  const visible = projects.filter(item => filter === 'All works' || item.category === filter)
  function chooseFilter(next: typeof filter) {
    setFilter(next)
    if (next !== 'All works' && next !== project.category) setProject(projects.find(item => item.category === next)!)
  }
  const folio = number(projects.indexOf(project) + 1)
  return <section className="section wrap work-index">
    <div className="work-intro"><p className="label index"><span>01</span> / Work index</p><h1>Work, <em>not promises.</em></h1>
      <p>A selection of digital experiences designed and built by our team and collaborators.</p></div>
    <div className="work-filters" role="group" aria-label="Filter works">{filters.map(value => <button key={value} aria-pressed={filter === value} onClick={() => chooseFilter(value)}>{value} <small>({number(value === 'All works' ? projects.length : projects.filter(item => item.category === value).length)})</small></button>)}</div>
    <div className="work-names" role="group" aria-label="Select a project">{visible.map(item => <button key={item.id} aria-pressed={project === item} onClick={() => setProject(item)}>{item.name}</button>)}</div>
    <article aria-label={project.name}>
      <div className="work-folio label"><span>Exhibition / Plate {folio}</span><span>{project.category} / {project.discipline}</span></div>
      <figure key={project.id} className={`work-plate plate-${project.id}`}><Print project={project} screen="desktop"/><Print project={project} screen="mobile"/></figure>
      <div className="work-caption"><div><p className="label">{project.credit}</p><h2>{project.name}</h2><p>{project.headline}</p></div>
        <div className="work-actions"><button aria-expanded={open} aria-controls="work-detail" onClick={() => setOpen(!open)}>Project details <span aria-hidden="true">{open ? '−' : '+'}</span></button>
          <a className="text-link" href={project.live || project.repo}>{project.live ? 'Explore project' : 'View source'} <Arrow/></a></div></div>
      <div id="work-detail" className="work-disclosure" data-open={open} inert={!open}><div><div className="work-story">
        <section><h3>The project</h3><div><p>{project.description}</p>{open && <Print project={project} screen="detail"/>}</div></section>
        <section><h3>What we can build for you</h3><p>{project.service}</p></section>
        <section><h3>What we can provide</h3><div><ul>{project.deliverables.map(item => <li key={item}>{item}</li>)}</ul><p className="scope-note">Deliverables, integrations, hosting and ongoing support are agreed around your project's scope.</p></div></section>
        <section><h3>Make it yours</h3><div><Link className="pill" to={`/start?work=${project.id}`}>{project.cta} <Arrow/></Link></div></section>
      </div></div></div>
    </article>
    <div className="work-closing"><p className="label">Have something in mind?</p><Link to="/start">Let’s build it together. <Arrow/></Link></div>
  </section>
}
