// Revisión diaria de la web de La Baja, solo lectura. Uso: node revisar-web.js
// Los envíos a GA4, Google Ads, Meta y el registro de CookieYes se interceptan: no entra ningún dato falso.
const { chromium } = require('playwright');
const WEB = 'https://www.labajamarisqueriamexicana.com/';
const MODULO = 'https://www.covermanager.com/reservation/module_restaurant/la-baja-marisqueria-restaurante-mexicano-madrid/spanish';
const fallos = [];
const ok = (cond, txt) => { console.log((cond ? 'OK    ' : 'FALLO ') + txt); if (!cond) fallos.push(txt); };
const ENVIO = /\/g\/collect|\/ccm\/collect|\/pagead\/|doubleclick\.net|googleadservices|facebook\.com|facebook\.net|log\.cookieyes\.com/;

(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ locale: 'es-ES' });
  let envios = [];
  const cargas = [];
  await ctx.route(ENVIO, r => { envios.push(r.request().url() + ' ' + (r.request().postData() || '')); return r.abort(); });
  ctx.on('request', r => cargas.push(r.url()));

  for (const ruta of ['', 'landing-page/', 'reserva/', 'gracias-por-reservar/']) {
    const r = await ctx.request.get(WEB + ruta, { timeout: 60000 });
    const h = await r.text();
    ok(r.status() === 200, `/${ruta} responde ${r.status()}`);
    ok(h.includes('GTM-PMBTGC98'), `/${ruta} lleva GTM-PMBTGC98`);
    ok(!h.includes('GTM-NGK54H7K'), `/${ruta} no lleva el antiguo GTM-NGK54H7K`);
  }
  const m = await ctx.request.get(MODULO, { timeout: 60000 });
  const mh = await m.text();
  ok(m.status() === 200, `módulo de Cover Manager responde ${m.status()}`);
  ok(mh.includes('GTM-5GMKJ5CZ'), 'módulo lleva GTM-5GMKJ5CZ');
  ok(!mh.includes('GTM-NGK54H7K'), 'módulo no lleva el antiguo GTM-NGK54H7K');
  for (const id of ['GTM-PMBTGC98', 'GTM-5GMKJ5CZ']) {
    const j = await ctx.request.get('https://www.googletagmanager.com/gtm.js?id=' + id);
    const v = ((await j.text()).match(/"version":"(\d+)"/) || [])[1];
    ok(j.status() === 200 && v, `${id} publicado, versión ${v}`);
  }

  const p = await ctx.newPage();
  await p.goto(WEB, { waitUntil: 'domcontentloaded', timeout: 60000 });
  await p.waitForTimeout(8000);
  ok(cargas.some(u => u.includes('cdn-cookieyes.com')), 'CookieYes carga');
  ok(await p.locator('.cky-consent-container').isVisible().catch(() => false), 'banner visible');
  ok(cargas.some(u => u.includes('covermanager.com/reservation/')), 'módulo de reservas cargado en la portada');
  const medicion = () => envios.filter(u => !u.includes('log.cookieyes.com') && !u.includes('G-8JEQGRT5G0'));
  ok(medicion().length === 0, `sin aceptar no se envía nada (${medicion().length} envíos)`);

  envios = [];
  await p.locator('.cky-btn-accept').first().click({ timeout: 10000 }).catch(e => ok(false, 'no se puede pulsar Aceptar: ' + e.message.split('\n')[0]));
  await p.waitForTimeout(8000);
  ok(envios.some(u => u.includes('/g/collect') && u.includes('G-XLEEWYJWHE') && u.includes('en=page_view')), 'al aceptar sale page_view a G-XLEEWYJWHE');
  ok([...envios, ...cargas].some(u => u.includes('16801398129')), 'al aceptar carga Google Ads AW-16801398129');
  ok(envios.some(u => u.includes('fbevents.js')), 'al aceptar se pide el píxel de Meta (el envío se mira en el conector)');

  await b.close();
  console.log(fallos.length ? `\nRESULTADO: ${fallos.length} FALLOS` : '\nRESULTADO: todo bien');
  process.exit(fallos.length ? 1 : 0);
})().catch(e => { console.log('ERROR ' + e.message); process.exit(2); });
