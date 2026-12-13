// Local-only fake of the Supabase endpoints the inbox uses.
// It exists so the UI can be reviewed without a Supabase project.
// It is not authentication, persistence or a security boundary.
import {createServer} from 'node:http'
import {randomUUID} from 'node:crypto'
import {pathToFileURL} from 'node:url'

const statuses = ['New','Reviewing','Contacted','Closed']
const requests = new Map()
const receipts = new Map()
const notes = []
let lastEmail = 'staff@orvixa.test'
let fixtureUserId = randomUUID()

const cors = {
  'access-control-allow-origin': '*',
  'access-control-allow-methods': 'GET,POST,PATCH,DELETE,OPTIONS',
  'access-control-allow-headers': 'authorization,apikey,content-type,accept,prefer,accept-profile,content-profile,x-client-info,x-retry-count,x-supabase-api-version,x-supabase-client-platform,x-supabase-client-platform-version,x-supabase-client-runtime,x-supabase-client-runtime-version',
  'access-control-expose-headers': 'content-range,content-profile',
  'access-control-max-age': '86400',
}

function send(res, status, data) {
  res.writeHead(status, {...cors, 'content-type': 'application/json; charset=utf-8'})
  res.end(data === undefined ? '' : JSON.stringify(data))
}

async function readJson(req) {
  const chunks = []
  for await (const chunk of req) chunks.push(chunk)
  const text = Buffer.concat(chunks).toString('utf8')
  if (!text) return {}
  return JSON.parse(text)
}

function seed() {
  const first = randomUUID()
  const second = randomUUID()
  const now = Date.now()
  requests.set(first, {
    id: first,
    created_at: new Date(now - 90 * 60_000).toISOString(),
    status: 'New',
    brief: {
      'Your name': 'Avery Stone',
      'Reply email': 'avery@example.test',
      'Project type': 'Website',
      Idea: 'A quiet editorial site for an independent architecture practice, with a project index and a short studio note.',
      Budget: '25k-1L',
      Timeline: '1-2 months',
      'Preferred style': 'Editorial',
      'Reference website': 'https://example.com',
      'Design notes': 'Large type, warm paper, restrained motion.',
    },
  })
  requests.set(second, {
    id: second,
    created_at: new Date(now - 26 * 60 * 60_000).toISOString(),
    status: 'Reviewing',
    brief: {
      'Your name': 'Jordan Lee',
      'Reply email': 'jordan@example.test',
      'Project type': 'Portfolio',
      Idea: 'A portfolio for a film editor, built around a reel and a small selected-work index.',
      Budget: 'Under 25k',
      Timeline: 'Flexible',
      'Preferred style': 'Minimal & quiet',
    },
  })
  notes.push({
    id: randomUUID(),
    request_id: first,
    created_at: new Date(now - 60 * 60_000).toISOString(),
    body: 'Called back on Tuesday. Sending the scope template.',
    author_id: fixtureUserId,
  })
}
seed()

function session(email) {
  const now = new Date().toISOString()
  return {
    access_token: 'fixture-access-token',
    token_type: 'bearer',
    expires_in: 3600,
    expires_at: Math.floor(Date.now() / 1000) + 3600,
    refresh_token: 'fixture-refresh-token',
    user: {
      id: fixtureUserId,
      aud: 'authenticated',
      role: 'authenticated',
      email,
      email_confirmed_at: now,
      phone: '',
      confirmed_at: now,
      last_sign_in_at: now,
      app_metadata: {provider: 'email', providers: ['email']},
      user_metadata: {},
      identities: [],
      created_at: now,
      updated_at: now,
      is_anonymous: false,
    },
  }
}

function wantsObject(req) {
  return String(req.headers.accept || '').includes('vnd.pgrst.object')
}

function eq(value) {
  return value?.replace(/^eq\./, '')
}

async function handler(req, res) {
  if (req.method === 'OPTIONS') {
    res.writeHead(204, cors)
    res.end()
    return
  }
  const url = new URL(req.url, 'http://fixture')
  const path = url.pathname
  try {
    if (req.method === 'GET' && path === '/auth/v1/settings') {
      return send(res, 200, {external: {email: true}, disable_signup: true, mailer_autoconfirm: false})
    }
    if (req.method === 'POST' && path === '/auth/v1/otp') {
      const input = await readJson(req)
      if (typeof input.email === 'string') lastEmail = input.email
      console.log(`[fixture] code requested for ${lastEmail} (any 6 digits work)`)
      return send(res, 200, {})
    }
    if (req.method === 'POST' && path === '/auth/v1/verify') {
      const input = await readJson(req)
      if (typeof input.email === 'string') lastEmail = input.email
      if (!input.token) return send(res, 400, {message: 'Invalid token'})
      return send(res, 200, session(lastEmail))
    }
    if (req.method === 'GET' && path === '/auth/v1/user') {
      return send(res, 200, session(lastEmail).user)
    }
    if (req.method === 'POST' && path === '/auth/v1/logout') {
      return send(res, 204)
    }
    if (req.method === 'POST' && path === '/rest/v1/rpc/submit_project') {
      const input = await readJson(req)
      if (typeof input.submission !== 'string' || !input.fields || typeof input.fields !== 'object') {
        return send(res, 400, {message: 'Invalid brief'})
      }
      if (receipts.has(input.submission)) return send(res, 200, receipts.get(input.submission))
      const id = randomUUID()
      requests.set(id, {id, created_at: new Date().toISOString(), status: 'New', brief: input.fields})
      receipts.set(input.submission, id)
      return send(res, 200, id)
    }
    if (req.method === 'GET' && path === '/rest/v1/inbox_staff') {
      const wanted = eq(url.searchParams.get('user_id'))
      const row = wanted === fixtureUserId ? {user_id: fixtureUserId} : null
      return send(res, 200, wantsObject(req) ? row : row ? [row] : [])
    }
    if (path === '/rest/v1/project_requests' && req.method === 'GET') {
      const rows = [...requests.values()].sort((a, b) =>
        b.created_at.localeCompare(a.created_at) || a.id.localeCompare(b.id))
      const offset = Number(url.searchParams.get('offset') || 0)
      const limit = Number(url.searchParams.get('limit') || rows.length)
      return send(res, 200, rows.slice(offset, offset + limit))
    }
    if (path === '/rest/v1/project_requests' && req.method === 'PATCH') {
      const id = eq(url.searchParams.get('id'))
      const expected = eq(url.searchParams.get('status'))
      const row = id ? requests.get(id) : null
      if (!row || (expected && row.status !== expected)) {
        return send(res, 406, {code: 'PGRST116', message: 'JSON object requested, multiple (or no) rows returned'})
      }
      const input = await readJson(req)
      if (statuses.includes(input.status)) row.status = input.status
      return send(res, 200, wantsObject(req) ? {status: row.status} : [row])
    }
    if (path === '/rest/v1/request_notes' && req.method === 'GET') {
      const id = eq(url.searchParams.get('request_id'))
      const rows = notes.filter(note => note.request_id === id)
        .sort((a, b) => a.created_at.localeCompare(b.created_at))
      return send(res, 200, rows)
    }
    if (path === '/rest/v1/request_notes' && req.method === 'POST') {
      const input = await readJson(req)
      const rows = Array.isArray(input) ? input : [input]
      const inserted = []
      for (const note of rows) {
        if (!note.id || !note.request_id || typeof note.body !== 'string') {
          return send(res, 400, {message: 'Invalid note'})
        }
        if (notes.some(item => item.id === note.id)) {
          return send(res, 409, {code: '23505', message: 'duplicate key value violates unique constraint'})
        }
        const row = {
          id: note.id,
          request_id: note.request_id,
          created_at: new Date().toISOString(),
          body: note.body,
          author_id: fixtureUserId,
        }
        notes.push(row)
        inserted.push(row)
      }
      return send(res, 201, inserted)
    }
    return send(res, 404, {message: `Fixture has no route for ${req.method} ${path}`})
  } catch (error) {
    console.error('[fixture]', error)
    return send(res, 500, {message: 'Fixture error'})
  }
}

export async function startFixture(port = Number(process.env.FIXTURE_PORT || 54321)) {
  const server = createServer((req, res) => void handler(req, res))
  await new Promise((resolve, reject) => {
    server.once('error', reject)
    server.listen(port, '127.0.0.1', resolve)
  })
  return {server, port: server.address().port}
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const {port} = await startFixture()
  console.log(`Fixture backend on http://127.0.0.1:${port}`)
  console.log('Use any email and any 6-digit code at /#/admin. Sample data resets on exit.')
}
