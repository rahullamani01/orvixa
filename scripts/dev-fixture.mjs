// Starts the fake inbox backend and Vite together for local UI review.
import {spawn} from 'node:child_process'
import {fileURLToPath} from 'node:url'
import {startFixture} from './fixture-server.mjs'

const fixturePort = Number(process.env.FIXTURE_PORT || 54321)
const webPort = process.env.FIXTURE_WEB_PORT || '5173'
let fixture
try {
  fixture = await startFixture(fixturePort)
} catch (error) {
  console.error(`Could not start the fixture backend on port ${fixturePort}: ${error.message}`)
  process.exit(1)
}

const viteBin = fileURLToPath(new URL('../node_modules/vite/bin/vite.js', import.meta.url))
const vite = spawn(process.execPath, [viteBin, '--host', '127.0.0.1', '--port', webPort, '--strictPort'], {
  stdio: 'inherit',
  env: {
    ...process.env,
    VITE_SUPABASE_URL: `http://127.0.0.1:${fixture.port}`,
    VITE_SUPABASE_PUBLISHABLE_KEY: 'sb_publishable_fixture',
  },
})

console.log(`\n  ORVIXA local fixture`)
console.log(`  Site:   http://127.0.0.1:${webPort}/`)
console.log(`  Inbox:  http://127.0.0.1:${webPort}/#/admin`)
console.log('  Sign in with any email and any 6-digit code.')
console.log('  Sample data only; it resets when this process stops.\n')

let closing = false
function close(code = 0) {
  if (closing) return
  closing = true
  vite.kill('SIGTERM')
  fixture.server.close(() => process.exit(code))
  setTimeout(() => process.exit(code), 2000).unref()
}

vite.on('exit', code => close(code ?? 0))
process.on('SIGINT', () => close(0))
process.on('SIGTERM', () => close(0))
