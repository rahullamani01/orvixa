import { useState } from 'react'
import Chapters from './Chapters'

const services=[
  ['Site planning','Start with daylight, access and the shape of the plot. A measured plan places the quietest rooms away from the street.'],
  ['Interiors','A room is a sequence of thresholds. Built-in storage and a narrow palette let daylight do most of the work.'],
  ['Material studies','Test clay, timber and lime against the same opening, then compare the surfaces as the light changes.'],
]
export default function Business(){
  const [selected,setSelected]=useState(0)
  const [interest,setInterest]=useState(services[0][0])
  const [review,setReview]=useState(false)
  return <Chapters brand="FORM & FIELD" title="Rooms for slow living." intro="An imagined architecture practice exploring light, restraint and the spaces in between." chapters={[
    {name:'Studio',body:<p>Our starting point is a walk through the site. Where does afternoon light enter? What does the street sound like behind the first wall? These fictional studies begin with those two questions.</p>},
    {name:'Services',body:<><div className="ex-options">{services.map(([name],i)=><button key={name} aria-pressed={i===selected} onClick={()=>setSelected(i)}>{name}</button>)}</div>
      <div className={`ex-plan plan-${selected}`} role="img" aria-label={`${services[selected][0]} geometric study`}/><p aria-live="polite">{services[selected][1]}</p></>},
    {name:'Projects',body:<>{[['Courtyard House','A deep opening in the south wall shelters a garden bench. Two angled screens filter views from the lane.'],['Reading Room','A high clerestory lights the desk without glare. The wall thickens into shelving around the window seat.']].map(([name,note],i)=><details key={name}><summary>Plate 0{i+1} — {name}</summary><p>{note}</p></details>)}</>},
    {name:'Enquire',body:<><p>Try a fictional enquiry. Choose a topic to preview a brief; nothing is sent or stored.</p><form onSubmit={e=>{e.preventDefault();setReview(true)}}><label>Project interest<select value={interest} onChange={e=>{setInterest(e.target.value);setReview(false)}}>{services.map(([name])=><option key={name}>{name}</option>)}</select></label><button>Preview enquiry</button></form>{review&&<p role="status">Sample brief / {interest}. Next discussion: site conditions, available drawings and scope.</p>}</>},
  ]}/>
}
