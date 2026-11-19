import { DatabaseSync } from 'node:sqlite';
import { createHmac, randomBytes } from 'node:crypto';
import { mkdirSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';

const DEFAULTS = { chat: [12, 100], image: [1, 5] };
const DAY = 86_400_000, SHANGHAI = 8 * 3_600_000;
export function avatarStateDir(env) {
  return env.AVATAR_STATE_DIR || join(env.LOCALAPPDATA || env.XDG_STATE_HOME || join(homedir(), '.local', 'state'), 'muyang-portfolio', 'avatar-local');
}
function countSetting(raw, fallback) {
  if (raw == null || raw === '') return fallback;
  if (!/^\d+$/.test(String(raw)) || !Number.isSafeInteger(Number(raw))) throw Error('Invalid avatar quota setting');
  return Number(raw);
}
export class QuotaRejection extends Error {
  constructor(code, quota) { super(code); this.code = code; this.quota = quota; }
}
// One local DB for all preview processes. No prompt, conversation, generated image,
// plaintext address or provider credential is persisted. 00:00 Asia/Shanghai resets.
export function createQuotaStore({ env = process.env, stateDir = avatarStateDir(env), now = Date.now } = {}) {
  const limits = Object.fromEntries(Object.entries(DEFAULTS).map(([kind, pair]) => [kind, [
    countSetting(env['AVATAR_' + kind.toUpperCase() + '_DAILY_PER_VISITOR'], pair[0]),
    countSetting(env['AVATAR_' + kind.toUpperCase() + '_DAILY_GLOBAL'], pair[1])
  ]]));
  mkdirSync(stateDir, { recursive:true, mode:0o700 });
  const db = new DatabaseSync(join(stateDir, 'quota.sqlite'));
  let salt;
  try {
    db.exec(`PRAGMA busy_timeout=3000;
      CREATE TABLE IF NOT EXISTS meta(k TEXT PRIMARY KEY, v TEXT NOT NULL);
      CREATE TABLE IF NOT EXISTS charges(d INTEGER NOT NULL, kind TEXT NOT NULL, visitor TEXT NOT NULL, event TEXT,
        UNIQUE(visitor,event));
      CREATE INDEX IF NOT EXISTS by_day ON charges(d,kind,visitor);`);
    db.prepare("INSERT OR IGNORE INTO meta VALUES ('salt',?)").run(randomBytes(32).toString('hex'));
    salt = db.prepare("SELECT v FROM meta WHERE k='salt'").get().v;
  } catch (err) { db.close(); throw err; }
  const hash = (tag, value) => createHmac('sha256', salt).update(tag + ':' + value).digest('hex');
  const day = () => Math.floor((Number(now()) + SHANGHAI) / DAY);
  const counts = db.prepare('SELECT count(*) AS total, count(CASE WHEN visitor=? THEN 1 END) AS mine FROM charges WHERE d=? AND kind=?');
  function snapshot(d, visitor) {
    const q = { resetAt:new Date((d + 1) * DAY - SHANGHAI).toISOString() };
    for (const k of ['chat','image']) {
      const { total, mine } = counts.get(visitor, d, k), [limit, global] = limits[k];
      q[k] = { remaining:Math.max(0, limit - mine), limit, globalRemaining:Math.max(0, global - total) };
    }
    return q;
  }
  return {
    status(identity) { return snapshot(day(), hash('visitor', identity)); },
    reserve(kind, identity, requestId) {
      if (kind !== 'chat' && kind !== 'image') throw Error('Invalid reservation');
      if (kind === 'image' && (typeof requestId !== 'string' || !requestId)) throw Error('Missing reservation ID');
      const visitor = hash('visitor', identity), event = requestId ? hash('event', requestId) : null;
      db.exec('BEGIN IMMEDIATE');
      try {
        const d = day();
        db.prepare('DELETE FROM charges WHERE d < ?').run(d - 7);
        const q = snapshot(d, visitor);
        if (event && db.prepare('SELECT 1 FROM charges WHERE visitor=? AND event=?').get(visitor, event)) throw new QuotaRejection('duplicate', q);
        if (!q[kind].remaining || !q[kind].globalRemaining) throw new QuotaRejection('limit', q);
        db.prepare('INSERT INTO charges VALUES (?,?,?,?)').run(d,kind,visitor,event);
        --q[kind].remaining; --q[kind].globalRemaining;
        db.exec('COMMIT');
        return q;
      } catch (err) { db.exec('ROLLBACK'); throw err; }
    },
    close() { db.close(); }
  };
}
