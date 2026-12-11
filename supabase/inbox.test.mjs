import {readFile} from 'node:fs/promises'
import {randomUUID} from 'node:crypto'
import {PGlite} from '@electric-sql/pglite'
import {expect,it} from 'vitest'

it('enforces private intake, retry receipts and staff-only triage in Postgres', async()=>{
  const db=new PGlite()
  const user=randomUUID()
  const other=randomUUID()
  const key=randomUUID()
  const fields={'Your name':'Fixture','Reply email':'fixture@example.test','Project type':'Portfolio',Idea:'Fixture brief'}
  const submit=(id,brief)=>db.query('select public.submit_project($1,$2) as receipt',[id,JSON.stringify(brief)])
  try {
    // Only the Supabase-managed roles/users and JWT identity accessor are stand-ins.
    await db.exec(`create role anon; create role authenticated; create schema auth;
      grant usage on schema auth to authenticated;
      create table auth.users(id uuid primary key);
      create function auth.uid() returns uuid language sql stable as
      $$select current_setting('request.jwt.claim.sub', true)::uuid$$;`)
    await db.exec(await readFile(new URL('./migrations/202612110001_inbox.sql',import.meta.url),'utf8'))
    await db.query('insert into auth.users values ($1)',[user])
    await db.query('insert into auth.users values ($1)',[other])
    await db.exec('set role anon')
    const {rows:[{receipt}]}=await submit(key,fields)
    expect((await submit(key,fields)).rows[0].receipt).toBe(receipt)
    await expect(submit(randomUUID(),{...fields,Idea:' '})).rejects.toThrow()
    await expect(submit(randomUUID(),{...fields,'Project type':'Anything'})).rejects.toThrow()
    await expect(submit(randomUUID(),{...fields,'Reply email':'not-an-email'})).rejects.toThrow()
    await expect(submit(randomUUID(),{...fields,status:'Closed'})).rejects.toThrow()
    await expect(db.query('select brief from public.project_requests')).rejects.toThrow()
    await expect(db.query('insert into public.project_requests(submission_key,brief) values ($1,$2)',[randomUUID(),JSON.stringify(fields)])).rejects.toThrow()
    await expect(db.query('select body from public.request_notes')).rejects.toThrow()
    for(let n=0;n<4;n++)await submit(randomUUID(),fields)
    await expect(submit(randomUUID(),fields)).rejects.toThrow('Too many submissions')
    expect((await submit(key,fields)).rows[0].receipt).toBe(receipt)

    await db.exec('reset role; set role authenticated')
    await db.query("select set_config('request.jwt.claim.sub',$1,false)",[user])
    expect((await db.query('select id from public.project_requests')).rows).toEqual([])
    await expect(db.query('insert into public.inbox_staff values ($1)',[user])).rejects.toThrow()
    await expect(db.query('insert into public.project_requests(submission_key,brief) values ($1,$2)',[randomUUID(),JSON.stringify(fields)])).rejects.toThrow()
    await db.exec('reset role')
    await db.query('insert into public.inbox_staff values ($1)',[user])
    await db.query('insert into public.inbox_staff values ($1)',[other])
    await db.exec('set role authenticated')
    expect((await db.query('select user_id from public.inbox_staff')).rows).toEqual([{user_id:user}])
    expect((await db.query('select brief from public.project_requests where id=$1',[receipt])).rows[0].brief).toEqual(fields)
    expect((await db.query("update public.project_requests set status='Contacted' where id=$1 returning status",[receipt])).rows[0].status).toBe('Contacted')
    await expect(db.query("update public.project_requests set brief='{}'")).rejects.toThrow()
    await db.query('insert into public.request_notes(id,request_id,body) values ($1,$2,$3)',[randomUUID(),receipt,'Internal fixture'])
    expect((await db.query('select author_id from public.request_notes')).rows[0].author_id).toBe(user)
    await db.exec('reset role')
    await db.query('delete from public.inbox_staff where user_id = $1',[user])
    await db.exec('set role authenticated')
    expect((await db.query('select user_id from public.inbox_staff')).rows).toEqual([])
    expect((await db.query('select body from public.request_notes')).rows).toEqual([])
    await expect(db.query('insert into public.request_notes(id,request_id,body) values ($1,$2,$3)',[randomUUID(),receipt,'Denied'])).rejects.toThrow()
  } finally {await db.close()}
},30000)
