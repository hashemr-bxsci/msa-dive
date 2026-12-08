import { QUESTIONS } from './questions.mjs';

// Questions that still start with TODO are skipped.
const Q = QUESTIONS.filter(x => !x.q.startsWith('TODO'));

const SECS = 25;

const norm = s => String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]/g, '');

function lev(a, b) {
  const d = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    let p = d[0]; d[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const t = d[j];
      d[j] = Math.min(d[j] + 1, d[j - 1] + 1, p + (a[i - 1] === b[j - 1] ? 0 : 1));
      p = t;
    }
  }
  return d[b.length];
}

// Returns [points, canonicalAnswer] for the best matching listed answer, or null.
export function match(list, ans) {
  const n = norm(ans || '');
  if (!n) return null;
  let best = null;
  for (const [pts, ...aliases] of list) {
    for (const a of aliases) {
      const y = norm(a);
      const tol = y.length >= 9 ? 2 : y.length >= 5 ? 1 : 0;
      const d = lev(n, y);
      if (d <= tol && (!best || d < best[2] || (d === best[2] && pts > best[0]))) best = [pts, aliases[0], d];
    }
  }
  return best ? [best[0], best[1]] : null;
}

export class Room {
  constructor() {
    this.s = { phase: 'lobby', round: -1, teams: {}, hostTok: null, deadline: 0, max: 4 };
    this.socks = new Map();
    this.timer = null;
  }

  async fetch(req) {
    if (req.headers.get('Upgrade') !== 'websocket') return new Response('WebSocket only', { status: 426 });
    const [client, server] = Object.values(new WebSocketPair());
    server.accept();
    const ctx = { role: null, id: null };
    this.socks.set(server, ctx);
    server.addEventListener('message', e => { try { this.msg(server, ctx, JSON.parse(e.data)); } catch (_) {} });
    server.addEventListener('close', () => {
      this.socks.delete(server);
      const t = this.s.teams[ctx.id];
      if (t) t.on = [...this.socks.values()].some(x => x.id === ctx.id);
      this.push();
    });
    return new Response(null, { status: 101, webSocket: client });
  }

  err(ws, text) { ws.send(JSON.stringify({ t: 'err', text })); }

  msg(ws, ctx, m) {
    const S = this.s;
    if (m.t === 'host') {
      if (!S.hostTok) S.hostTok = m.tok;
      if (S.hostTok !== m.tok) return this.err(ws, 'This code already has a host.');
      ctx.role = 'host';
    } else if (m.t === 'join') {
      let id = Object.keys(S.teams).find(i => S.teams[i].tok === m.tok);
      if (!id) {
        if (S.phase !== 'lobby') return this.err(ws, 'That game already started.');
        if (Object.keys(S.teams).length >= S.max) return this.err(ws, 'All ' + S.max + ' team spots are taken.');
        id = 't' + Math.random().toString(36).slice(2, 8);
        S.teams[id] = { name: String(m.name || '').trim().slice(0, 20) || 'Team ' + (Object.keys(S.teams).length + 1), score: 0, tok: m.tok, ans: null, gain: 0, hit: null, on: true };
      }
      S.teams[id].on = true;
      ctx.id = id; ctx.role = 'team';
    } else if (m.t === 'answer' && ctx.role === 'team') {
      const t = S.teams[ctx.id];
      if (S.phase !== 'question' || t.ans !== null) return;
      t.ans = String(m.text || '').slice(0, 60);
      if (Object.values(S.teams).filter(x => x.on).every(x => x.ans !== null)) return this.reveal();
    } else if (ctx.role === 'host') {
      if (m.t === 'next' && (S.phase === 'lobby' || S.phase === 'reveal') && Object.keys(S.teams).length) {
        if (S.phase === 'lobby') {
          S.phase = 'intro';
          clearTimeout(this.timer);
          this.timer = setTimeout(() => { this.startRound(); this.push(); }, 4500);
        } else this.startRound();
      }
      else if (m.t === 'reveal' && S.phase === 'question') return this.reveal();
      else if (m.t === 'award' && S.teams[m.id] && S.phase === 'reveal') {
        const pts = Math.max(-1000, Math.min(1000, Number(m.pts) || 0));
        S.teams[m.id].score += pts; S.teams[m.id].gain += pts;
      } else if (m.t === 'skip' && S.phase === 'question') {
        this.startRound();
      } else if (m.t === 'max' && S.phase === 'lobby') {
        S.max = Math.max(2, Object.keys(S.teams).length, Math.min(8, Math.round(Number(m.n)) || 4));
      } else if (m.t === 'end' && (S.phase === 'question' || S.phase === 'reveal')) {
        if (S.phase === 'question') this.reveal();
        clearTimeout(this.timer);
        S.phase = 'final';
      } else if (m.t === 'reset' && S.phase !== 'lobby') {
        clearTimeout(this.timer);
        S.phase = 'lobby'; S.round = -1;
        for (const [id, t] of Object.entries(S.teams)) {
          if (!t.on) delete S.teams[id];
          else Object.assign(t, { score: 0, ans: null, gain: 0, hit: null });
        }
      }
    }
    this.push();
  }

  startRound() {
    const S = this.s;
    S.round++;
    if (S.round >= Q.length) { S.phase = 'final'; return; }
    S.phase = 'question';
    S.deadline = Date.now() + SECS * 1000;
    for (const t of Object.values(S.teams)) Object.assign(t, { ans: null, gain: 0, hit: null, pts: 0 });
    clearTimeout(this.timer);
    this.timer = setTimeout(() => this.reveal(), SECS * 1000 + 500);
  }

  reveal() {
    const S = this.s;
    if (S.phase !== 'question') return;
    clearTimeout(this.timer);
    const list = Q[S.round].a;
    for (const t of Object.values(S.teams)) {
      const m = t.ans ? match(list, t.ans) : null;
      t.gain = m ? m[0] : 0;
      t.pts = t.gain;
      t.hit = m ? m[1] : null;
      t.score += t.gain;
    }
    S.phase = 'reveal';
    this.push();
  }

  view(ctx) {
    const S = this.s, cur = Q[S.round], rev = S.phase === 'reveal';
    return {
      t: 'state', phase: S.phase, round: S.round, total: Q.length, secs: SECS, max: S.max,
      q: cur && (S.phase === 'question' || rev) ? cur.q : null,
      left: S.phase === 'question' ? Math.max(0, S.deadline - Date.now()) : 0,
      me: ctx.id, host: ctx.role === 'host',
      teams: Object.entries(S.teams).map(([id, x]) => ({
        id, name: x.name, score: x.score, on: x.on, done: x.ans !== null,
        ans: rev ? x.ans : undefined, gain: rev ? x.gain : 0, pts: rev ? x.pts || 0 : 0, hit: rev ? x.hit : null,
      })),
      board: rev ? cur.a.map(r => [r[0], r[1]]).sort((a, b) => b[0] - a[0]).slice(0, 8) : null,
    };
  }

  push() {
    for (const [ws, ctx] of this.socks) {
      try { ws.send(JSON.stringify(this.view(ctx))); } catch (_) {}
    }
  }
}

export default {
  async fetch(req, env) {
    const u = new URL(req.url);
    if (u.pathname === '/ws') {
      const code = (u.searchParams.get('c') || '').toUpperCase().replace(/[^A-Z]/g, '');
      if (code.length !== 4) return new Response('Bad code', { status: 400 });
      return env.ROOM.get(env.ROOM.idFromName(code)).fetch(req);
    }
    return env.ASSETS.fetch(req);
  },
};
