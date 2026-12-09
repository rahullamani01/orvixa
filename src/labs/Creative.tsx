import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import Chapters from './Chapters'

function Frame({time,graded}:{time:number;graded:boolean}){
  const sky=graded?'#e2a573':'#bcc3bc'
  const shift=time*8
  return <svg viewBox="0 0 480 270" aria-hidden="true"><rect width="480" height="270" fill={sky}/>
    <circle cx={330-shift} cy={69+time*3} r="33" fill={graded?'#fff0bd':'#e5e7e2'}/>
    <path transform={`translate(${-shift*.35} 0)`} d="M-10 188 106 84 203 160 300 98 515 208V280H-10Z" fill={graded?'#976954':'#89928e'}/>
    <path transform={`translate(${-shift} 0)`} d="M0 218 136 152 236 190 325 147 570 230V275H0Z" fill={graded?'#4c4140':'#646e6a'}/>
    <path d={`M0 240 Q${170+shift} 168 480 250V270H0Z`} fill={graded?'#272c2a':'#404946'}/></svg>
}
function Editor(){
  const [time,setTime]=useState(0),[playing,setPlaying]=useState(false),[grade,setGrade]=useState(50)
  const position=useRef(0)
  function seek(value:number){position.current=value;setTime(value)}
  useEffect(()=>{
    if(!playing)return
    let frame=0,last=performance.now()
    function tick(now:number){
      seek(Math.min(6,position.current+Math.min(.1,(now-last)/1000)));last=now
      if(position.current>=6)setPlaying(false)
      else frame=requestAnimationFrame(tick)
    }
    const stop=()=>{if(document.hidden)setPlaying(false)}
    document.addEventListener('visibilitychange',stop);frame=requestAnimationFrame(tick)
    return ()=>{cancelAnimationFrame(frame);document.removeEventListener('visibilitychange',stop)}
  },[playing])
  return <div className="ex-editor"><small>Original vector motion study / Dune crossing</small>
    <div className="ex-frames" role="img" aria-label="Layered dunes and a setting sun, comparing neutral and warm color grades">
      <Frame time={time} graded={false}/><div style={{clipPath:`inset(0 ${100-grade}% 0 0)`}}><Frame time={time} graded/></div><i style={{left:`${grade}%`}}/></div>
    <button onClick={()=>{if(time>=6)seek(0);setPlaying(!playing)}}>{playing?'Pause':'Play'} study</button>
    <label>Playhead · {time.toFixed(1)} / 6.0 s<input type="range" min="0" max="6" step=".05" value={time} onChange={e=>seek(+e.target.value)}/></label>
    <label>Warm grade coverage · {grade}%<input type="range" value={grade} onChange={e=>setGrade(+e.target.value)}/></label>
  </div>
}
export default function Creative(){
  return <Chapters brand="FRAME STUDY" title="Between the cuts." intro="An imaginary editor’s notebook. Six seconds of landscape, rhythm and colour, made from original vector frames." chapters={[
    {name:'Screening',body:<Editor/>},
    {name:'Selected work',body:<details><summary>Dune crossing / Sequence 01</summary><p>The foreground moves faster than the ridge behind it. Changing only those relative speeds gives the flat shapes depth. Compare the neutral pass with the amber print in the screening room.</p><div className="ex-frames"><Frame time={4} graded/></div></details>},
    {name:'Process',body:<p>Block the silhouettes. Set the relative speed of each plane. Test the rhythm without colour, then bring warmth into the highlights while holding the shadows steady.</p>},
    {name:'Booking',body:<Link className="text-link" to="/start?kind=portfolio">Sketch a creative portfolio with ORVIXA ↗</Link>},
  ]}/>
}
