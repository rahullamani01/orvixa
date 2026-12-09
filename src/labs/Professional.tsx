import Chapters from './Chapters'

export default function Professional(){
  return <Chapters brand="AM / FIELD NOTES" title="Alex Morgan." intro="Teacher, curriculum designer and collector of good questions. A fictional professional profile in four chapters." chapters={[
    {name:'Experience',body:<div className="ex-timeline">{[
      ['2023—present','Curriculum lead','Build shared reading units with classroom teachers. Facilitate lesson reviews and translate observations into revisions.','Facilitation / Curriculum planning'],
      ['2019—2023','Classroom teacher','Develop small-group reading exercises and adapt the pacing to different learners.','Teaching / Inclusive design'],
      ['2017—2019','Learning assistant','Prepare accessible materials and document which activities invite quieter learners to participate.','Observation / Collaboration'],
    ].map(([year,role,description,skills])=><details key={year}><summary><small>{year}</small> {role}</summary><p>{description}</p><small>{skills}</small></details>)}</div>},
    {name:'Skills',body:<dl>{[['Listening','Turn student questions into prompts for the next lesson.'],['Workshop design','Plan short exercises that alternate individual reflection and group practice.']].map(([term,definition])=><div key={term}><dt>{term}</dt><dd>{definition}</dd></div>)}</dl>},
    {name:'Work',body:<details><summary>Inside the reading circle</summary><p>A fictional classroom case study. Instead of assigning speaking turns, Alex introduced annotated passage cards. Students could contribute a question in writing before discussing it in pairs. The revised lesson leaves space for both kinds of participation.</p></details>},
    {name:'Contact',body:<p>This profile illustrates how an educator could introduce their work. Alex is fictional. Use “Start a similar project” above to sketch your own profile with ORVIXA.</p>},
  ]}/>
}
