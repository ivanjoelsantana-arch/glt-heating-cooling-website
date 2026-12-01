// stamp.mjs — stamps site.config.mjs onto the engine -> dist/<slug>/index.html
import config from './site.config.mjs';
import { page as spine } from './templates/spine.mjs';
import { page as cursor } from './templates/cursor.mjs';
import { page as service } from './templates/service.mjs';
import { mkdirSync, writeFileSync, copyFileSync, readdirSync, existsSync } from 'node:fs';
const c = { ...config, img: true };
const out = `dist/${c.slug}`;
mkdirSync(out, { recursive: true });
const tpl = c.template === 'service' ? service : c.style === 'C' ? cursor : spine;
writeFileSync(`${out}/index.html`, tpl(c));
// engine lives INSIDE the site folder so dist/<slug>/ is fully self-contained and deploys as-is
mkdirSync(`${out}/_shared`, { recursive: true });
copyFileSync('engine/premium2.css', `${out}/_shared/premium2.css`);
copyFileSync('engine/premium2.js', `${out}/_shared/premium2.js`);
if (c.template === 'service') {
  // site layer + the brand's own photos (work/<slug>/img -> dist/<slug>/assets)
  mkdirSync(`${out}/_site`, { recursive: true });
  for (const f of ['site.css', 'site.js']) copyFileSync(`templates/service/${f}`, `${out}/_site/${f}`);
  const src = `work/${c.slug}/img`;
  if (existsSync(src)) {
    mkdirSync(`${out}/assets`, { recursive: true });
    for (const f of readdirSync(src)) copyFileSync(`${src}/${f}`, `${out}/assets/${f}`);
  }
}
console.log(`stamped ${out}/index.html (${c.template || 'style ' + c.style})`);
