// Revisión diaria de la web de La Baja, solo lectura. Uso: node revisar-web.js
// Los envíos a GA4, Google Ads, Meta y el registro de CookieYes se interceptan: no entra ningún dato falso.
// Se contestan con un 204 y no se cortan: si se cortan, GA4 reintenta por otra dirección y parece un page_view duplicado.
// Salida: 0 todo bien, 1 hay fallos, 2 no se ha podido mirar (p. ej. el antibot de SiteGround): eso no es un fallo de la medición.
const { chromium } = require('playwright');
const WEB = 'https://www.labajamarisqueriamexicana.com/';
const MODULO = 'https://www.covermanager.com/reservation/module_restaurant/la-baja-marisqueria-restaurante-mexicano-madrid/spanish';
const fallos = [], sinMirar = [];
const ok = (cond, txt) => { console.log((cond ? 'OK    ' : 'FALLO ') + txt); if (!cond) fallos.push(txt); };
const noVisto = txt => { console.log('SIN MIRAR ' + txt); sinMirar.push(txt); };
const ENVIO = /\/g\/collect|\/ccm\/collect|\/pagead\/|doubleclick\.net|googleadservices|googlesyndication|google\.[a-z.]+\/(rmkt|ads)|facebook\.com|facebook\.net|log\.cookieyes\.com/;
const esGA4 = u => u.includes('/g/collect') && u.includes('G-XLEEWYJWHE');
const esAds = u => u.includes('16801398129') && !u.includes('gtag/js') && !u.includes('/g/collect');
const esMeta = u => u.includes('facebook');
const bot = (r, h) => r.status() === 202 || /sgcaptcha/.test(h);

async function contexto(b) {
  const ctx = await b.newContext({ locale: 'es-ES' });
  const envios = [], cargas = [];
  await ctx.route(ENVIO, r => { envios.push(r.request().url() + ' ' + (r.request().postData() || '')); return r.fulfill({ status: 204, headers: { 'access-control-allow-origin': r.request().headers().origin || '*', 'access-control-allow-credentials': 'true' } }); });
  ctx.on('request', r => cargas.push(r.url()));
  return { ctx, envios, cargas };
}
// Abre como un navegador normal y espera por si SiteGround pone su comprobación automática.
async function abrir(p, url) {
  let r = await p.goto(url, { waitUntil: 'domcontentloaded', timeout: 40000 });
  let h = await r.text().catch(() => '');
  if (bot(r, h)) { await p.waitForTimeout(8000); h = await p.content(); return { visto: h.includes('wp-content'), estado: 200, h }; }
  return { visto: true, estado: r.status(), h };
}

async function paginas(b) {
  const { ctx } = await contexto(b);
  const p = await ctx.newPage();
  for (const ruta of ['landing-page/', 'reserva/', 'gracias-por-reservar/', '']) {
    const { visto, estado, h } = await abrir(p, WEB + ruta);
    if (!visto) { noVisto(`/${ruta}: la para el antibot de SiteGround`); continue; }
    ok(estado === 200, `/${ruta} responde ${estado}`);
    ok(h.includes('GTM-PMBTGC98'), `/${ruta} lleva GTM-PMBTGC98`);
    ok(!h.includes('GTM-NGK54H7K'), `/${ruta} no lleva el antiguo GTM-NGK54H7K`);
  }
  await ctx.close();
}

async function moduloYGtm(b) {
  const { ctx } = await contexto(b);
  const m = await ctx.request.get(MODULO, { timeout: 40000 });
  const mh = await m.text();
  ok(m.status() === 200, `módulo de Cover Manager responde ${m.status()}`);
  ok(mh.includes('GTM-5GMKJ5CZ'), 'módulo lleva GTM-5GMKJ5CZ');
  ok(!mh.includes('GTM-NGK54H7K'), 'módulo no lleva el antiguo GTM-NGK54H7K');
  for (const id of ['GTM-PMBTGC98', 'GTM-5GMKJ5CZ']) {
    const j = await ctx.request.get('https://www.googletagmanager.com/gtm.js?id=' + id);
    const v = ((await j.text()).match(/"version":"(\d+)"/) || [])[1];
    ok(j.status() === 200 && v, `${id} publicado, versión ${v}`);
  }
  await ctx.close();
}

async function banner(b) {
  const { ctx, envios, cargas } = await contexto(b);
  const p = await ctx.newPage();
  const { visto } = await abrir(p, WEB);
  if (!visto) { noVisto('banner y envíos: antibot de SiteGround'); return ctx.close(); }
  await p.waitForTimeout(8000);
  ok(cargas.some(u => u.includes('cdn-cookieyes.com')), 'CookieYes carga');
  // Por el botón y no por la caja: así vale para cualquier formato de banner.
  const aceptar = p.locator('[data-cky-tag="accept-button"], .cky-btn-accept').first();
  ok(await aceptar.isVisible().catch(() => false), 'banner visible, con botón de aceptar');
  ok(await p.locator('[data-cky-tag="reject-button"], .cky-btn-reject').first().isVisible().catch(() => false), 'banner con botón de rechazar');
  ok(cargas.some(u => u.includes('covermanager.com/reservation/')), 'módulo de reservas cargado en la portada');
  const antes = envios.filter(u => !u.includes('log.cookieyes.com') && !u.includes('G-8JEQGRT5G0'));
  ok(antes.length === 0, `sin aceptar no se envía nada (${antes.length} envíos)`);
  envios.length = 0;
  await aceptar.click({ timeout: 10000 }).catch(e => ok(false, 'no se puede pulsar Aceptar: ' + e.message.split('\n')[0]));
  await p.waitForTimeout(8000);
  const pv = envios.filter(u => esGA4(u) && u.includes('en=page_view')).length;
  ok(pv === 1, `aceptar todo: un page_view a GA4 (${pv})`);
  ok(envios.some(esAds), 'aceptar todo: sale Google Ads');
  ok(envios.some(esMeta), 'aceptar todo: se pide el píxel de Meta (la llegada se mira en el conector)');
  await ctx.close();
}

// Desde la versión 4 de GTM-PMBTGC98: GA4 solo con analítica; Ads y Meta solo con publicidad.
async function permiso(b, nombre, analitica, publicidad) {
  const { ctx, envios } = await contexto(b);
  const si = x => (x ? 'yes' : 'no');
  await ctx.addCookies([{ name: 'cookieyes-consent', domain: 'www.labajamarisqueriamexicana.com', path: '/',
    value: `consentid:dmlnaWxhbmNpYQ,consent:yes,action:yes,necessary:yes,functional:no,analytics:${si(analitica)},performance:no,advertisement:${si(publicidad)},other:no` }]);
  const p = await ctx.newPage();
  const { visto } = await abrir(p, WEB);
  if (!visto) { noVisto(`${nombre}: antibot de SiteGround`); return ctx.close(); }
  await p.waitForTimeout(9000);
  ok(envios.some(esGA4) === analitica, `${nombre}: GA4 ${analitica ? 'sale' : 'no sale'}`);
  ok(envios.some(esAds) === publicidad, `${nombre}: Google Ads ${publicidad ? 'sale' : 'no sale'}`);
  ok(envios.some(esMeta) === publicidad, `${nombre}: Meta ${publicidad ? 'se pide' : 'no se pide'}`);
  if (process.env.DETALLE) console.log(envios.map(u => '   ' + u.slice(0, 160)).join('\n'));
  await ctx.close();
}

(async () => {
  const b = await chromium.launch();
  const partes = await Promise.allSettled([paginas(b), moduloYGtm(b), banner(b),
    permiso(b, 'solo analítica', true, false), permiso(b, 'solo publicidad', false, true)]);
  partes.filter(r => r.status === 'rejected').forEach(r => noVisto(r.reason.message.split('\n')[0]));
  await b.close();
  console.log(`\nRESULTADO: ${fallos.length} fallos, ${sinMirar.length} sin mirar`);
  process.exit(fallos.length ? 1 : sinMirar.length ? 2 : 0);
})();
