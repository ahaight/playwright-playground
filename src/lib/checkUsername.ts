import { delay } from './delay'

/** Reserved usernames that fail async "availability" check after a delay. */
const TAKEN = new Set(['taken', 'admin', 'system', 'root'])

export async function isUsernameAvailable(username: string): Promise<boolean> {
  await delay(400 + Math.random() * 400)
  return !TAKEN.has(username.trim().toLowerCase())
}
