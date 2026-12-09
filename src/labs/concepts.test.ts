import {describe,expect,it} from 'vitest'
import {conceptQuery,findConcept} from './concepts'

describe('Labs gallery history',()=>{
  it('opens a concept without mutating the source entry',()=>{
    const gallery=new URLSearchParams('source=studio')
    const viewer=conceptQuery(gallery,'professional')
    expect(findConcept(viewer)?.title).toBe('Alex Morgan')
    expect(viewer.get('source')).toBe('studio')
    expect(gallery.has('concept')).toBe(false)
  })
  it('closes a direct link while retaining unrelated parameters',()=>{
    expect(conceptQuery(new URLSearchParams('concept=creative&source=work')).toString()).toBe('source=work')
  })
  it('treats unknown concept ids as the index',()=>{
    expect(findConcept(new URLSearchParams('concept=unknown'))).toBeUndefined()
  })
})
