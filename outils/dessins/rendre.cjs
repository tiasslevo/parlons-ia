const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
const S = path.resolve(__dirname, '../..') + '/';
const d = (p) => { const t = path.extname(p).slice(1); return `data:image/${t === 'svg' ? 'svg+xml' : t === 'jpg' ? 'jpeg' : t};base64,` + fs.readFileSync(S + p).toString('base64'); };
(async () => { let h = fs.readFileSync(__dirname + '/objets.html', 'utf8');
  const g = ['canard', 'portrait-rouge', 'karite', 'camion', 'foule', 'devanture', 'miel', 'assiette', 'portrait-rue', 'trame', 'plat', 'portrait-nb'];
  h = h.replace('REVEIL', d('accueil/f/reveil.webp')).replace('VOLTA', d('skills/apple-design/ecommerce-avec-skill.jpg')).replace('FORMATION', d('skills/apple-design/formation-avec-skill.jpg')).replace('ICONE', d('assets/brand/parlons-ia-icon.svg')).replace('POSTER', d('ressources/commandes-chatgpt-images/img/minimalposter.webp')).replace('GRILLE', g.map((n) => `<img src="${d('ressources/vignettes/' + n + '.webp')}" style="width:100%;aspect-ratio:.86;object-fit:cover;display:block">`).join(''));
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1300, height: 900 }, deviceScaleFactor: 1.5 }); await p.setContent(h, { waitUntil: 'networkidle' }); await p.evaluate(() => document.fonts.ready); await p.addStyleTag({ content: 'body{background:transparent!important}' });
  const seuls = process.argv.slice(2); for (const e of await p.$$('.o')) { const id = await e.getAttribute('id'); if (seuls.length && !seuls.includes(id)) continue; await p.evaluate((i) => document.querySelectorAll('.o').forEach((x) => { x.style.display = x.id === i ? 'inline-block' : 'none'; }), id); await e.screenshot({ path: `${__dirname}/${id}.png`, omitBackground: true }); }
  await b.close(); })();
