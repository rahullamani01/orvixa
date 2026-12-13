export const projectUrl = import.meta.env.VITE_SUPABASE_URL?.trim().replace(/\/+$/, '')
export const publishableKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY?.trim()
export const inboxConfigured = Boolean(projectUrl && publishableKey)
export const fixtureMode = publishableKey === 'sb_publishable_fixture'
