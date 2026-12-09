export const concepts = [
  {id:'business', number:'01', category:'Business', title:'Form & Field', note:'Walk through a design practice, from site plan to threshold.', kind:'business', load:()=>import('./Business')},
  {id:'professional', number:'02', category:'Professional', title:'Alex Morgan', note:'An illustrated field guide to a career in teaching.', kind:'portfolio', load:()=>import('./Professional')},
  {id:'creative', number:'03', category:'Creative', title:'Frame Study', note:'Step into an edit suite. Set the cut and choose the grade.', kind:'portfolio', load:()=>import('./Creative')},
] as const
export type Concept = typeof concepts[number]
export function findConcept(params: URLSearchParams) {
  return concepts.find(item=>item.id===params.get('concept'))
}
export function conceptQuery(params: URLSearchParams, id?:Concept['id']) {
  const next=new URLSearchParams(params)
  if(id) next.set('concept',id)
  else next.delete('concept')
  return next
}
