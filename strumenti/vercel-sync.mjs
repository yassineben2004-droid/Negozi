// Allinea Vercel al repo Negozi: per ogni cartella-store (con negozio.json)
//  - crea il progetto <slug>-store se manca (Root Directory = cartella) e fa il primo deploy
//  - collega le variabili condivise che mancano (STRIPE_SECRET_KEY, GMAIL_USER, GMAIL_APP_PASSWORD, ...)
//  - collega il dominio scritto in negozio.json, se è già tuo su Vercel (non compra niente)
//  - se richiesto (input "ridistribuisci"), rifà il deploy di quegli store
// Gira su GitHub Actions con il secret VERCEL_TOKEN (facoltativo VERCEL_TEAM).
import fs from 'node:fs';
const TOKEN = process.env.VERCEL_TOKEN, TEAM = process.env.VERCEL_TEAM || '';
const REPO = process.env.GITHUB_REPOSITORY, REPO_ID = Number(process.env.REPO_ID);
const RIDEPLOY = (process.env.RIDISTRIBUISCI || '').split(/[\s,]+/).filter(Boolean);
const VOGLIO = ['STRIPE_SECRET_KEY', 'GMAIL_USER', 'GMAIL_APP_PASSWORD', 'CODICE_TEST', 'META_CAPI_TOKEN'];
if (!TOKEN) { console.log('::error::Manca il secret VERCEL_TOKEN nel repo Negozi'); process.exit(1); }

async function vc(p, o = {}) {
  const q = TEAM ? (p.includes('?') ? '&' : '?') + 'teamId=' + TEAM : '';
  const r = await fetch('https://api.vercel.com' + p + q, { method: o.method || 'GET',
    headers: { Authorization: 'Bearer ' + TOKEN, 'Content-Type': 'application/json' }, body: o.body ? JSON.stringify(o.body) : undefined });
  const j = await r.json().catch(() => ({}));
  if (o.ok404 && r.status === 404) return null;
  if (!r.ok) throw new Error(`Vercel ${r.status} ${p}: ${(j.error && j.error.message) || ''}`);
  return j;
}
const deploy = (nome, id) => vc('/v13/deployments', { method: 'POST', body: { name: nome, project: id, target: 'production',
  gitSource: { type: 'github', repoId: REPO_ID, ref: 'main' } } });

const store = fs.readdirSync('.').filter(d => !d.startsWith('.') && !d.startsWith('_') && fs.existsSync(`${d}/negozio.json`));
const condivise = (await vc('/v1/env?limit=100')).data || [];
const nomiCondivise = condivise.map(e => e.key);
for (const k of VOGLIO.slice(0, 3)) if (!nomiCondivise.includes(k)) console.log(`::warning::Variabile condivisa mancante su Vercel: ${k}`);
const riassunto = [];

for (const slug of store) {
  const n = JSON.parse(fs.readFileSync(`${slug}/negozio.json`, 'utf8'));
  const nome = slug + '-store';
  let p = await vc(`/v9/projects/${nome}`, { ok404: true }), nuovo = false;
  if (!p) {
    p = await vc('/v11/projects', { method: 'POST', body: { name: nome, framework: null, rootDirectory: slug, gitRepository: { type: 'github', repo: REPO } } });
    nuovo = true; console.log(`+ creato progetto ${nome}`);
  }
  // variabili condivise non ancora collegate a questo progetto
  const upd = {}, collegate = [];
  for (const e of condivise) if (VOGLIO.includes(e.key) && !(e.projectId || []).includes(p.id)) { upd[e.id] = { projectIdUpdates: { link: [p.id] } }; collegate.push(e.key); }
  if (collegate.length) { await vc('/v1/env', { method: 'PATCH', body: { updates: upd } }); console.log(`  ${slug}: collegate ${collegate.join(', ')}`); }
  // dominio (solo collegamento, se è già sul tuo account)
  if (n.dominio) {
    const dom = await vc(`/v9/projects/${p.id}/domains`).catch(() => ({ domains: [] }));
    if (!(dom.domains || []).some(d => d.name === n.dominio)) {
      const mio = await vc(`/v5/domains/${n.dominio}`, { ok404: true }).catch(() => null);
      if (mio && mio.domain) {
        await vc(`/v10/projects/${p.id}/domains`, { method: 'POST', body: { name: n.dominio } });
        await vc(`/v10/projects/${p.id}/domains`, { method: 'POST', body: { name: 'www.' + n.dominio, redirect: n.dominio } }).catch(() => {});
        console.log(`  ${slug}: collegato ${n.dominio}`);
      } else console.log(`  ${slug}: dominio ${n.dominio} non ancora tuo su Vercel, salto`);
    }
  }
  const rifai = nuovo || collegate.length > 0 || RIDEPLOY.includes(slug) || RIDEPLOY.includes('tutti');
  if (rifai) { const d = await deploy(nome, p.id); console.log(`  ${slug}: deploy https://${d.url}`); }
  riassunto.push(`| ${n.nome || slug} | https://${nome}.vercel.app | ${n.dominio || '-'} | ${nuovo ? 'creato' : 'ok'}${collegate.length ? ' · +' + collegate.join(', ') : ''}${rifai ? ' · deploy' : ''} |`);
}
if (process.env.GITHUB_STEP_SUMMARY) fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY,
  `### Store su Vercel\n\n| Store | Indirizzo | Dominio | Stato |\n|---|---|---|---|\n${riassunto.join('\n')}\n`);
console.log(riassunto.join('\n'));
