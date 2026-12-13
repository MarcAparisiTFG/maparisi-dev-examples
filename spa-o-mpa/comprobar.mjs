// Abre la tienda en Chrome (sin ventana), escribe en el buscador y hace clic en «camisetas», en la MPA y en la SPA.
// Apunta lo que pide el navegador (como la pestaña Network con «Preserve log» y el filtro «Doc») → salida.txt
// Uso: ./ejecutar.sh comprobar   (arranca servidor.js solo; necesita Google Chrome. Otra ruta: CHROME=/ruta/a/chrome)
import {spawn} from 'node:child_process';
import {writeFileSync} from 'node:fs';
import puppeteer from 'puppeteer-core';

const srv = spawn('node', ['servidor.js'], {env: {...process.env, PORT: '3098'}});
await new Promise(r => srv.stdout.once('data', r));
const browser = await puppeteer.launch({executablePath: process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: true});
const lines = [];
const log = s => { lines.push(s); console.log(s); };

for (const modo of ['mpa', 'spa']) {
  const page = await browser.newPage();
  const cdp = await page.createCDPSession();
  await cdp.send('Network.enable');
  const reqs = new Map();
  cdp.on('Network.requestWillBeSent', e => reqs.set(e.requestId, {url: e.request.url.replace('http://localhost:3098', ''), type: e.type}));
  cdp.on('Network.loadingFinished', e => { const r = reqs.get(e.requestId); if (r) r.bytes = e.encodedDataLength; });
  await page.goto(`http://localhost:3098/${modo}/zapatillas`, {waitUntil: 'networkidle0'});
  log(`== ${modo.toUpperCase()} · primera carga de /${modo}/zapatillas`);
  for (const r of reqs.values()) log(`  carga    ${r.type.padEnd(8)} ${r.url}  ${r.bytes} B`);
  await page.type('#buscador', 'runner');
  const antes = new Set(reqs.keys());
  await Promise.all([modo === 'mpa' ? page.waitForNavigation({waitUntil: 'networkidle0'}) : new Promise(r => setTimeout(r, 800)),
    page.click(`a[href="/${modo}/camisetas"]`)]);
  await new Promise(r => setTimeout(r, 300));
  const despues = [...reqs.entries()].filter(([id]) => !antes.has(id)).map(([, r]) => r);
  log(`== ${modo.toUpperCase()} · después del clic en «camisetas»`);
  log(`URL: ${page.url().replace('http://localhost:3098', '')}`);
  for (const r of despues) log(`  ${r.type.padEnd(8)} ${r.url}  ${r.bytes} B`);
  log(`  documentos nuevos: ${despues.filter(r => r.type === 'Document').length}`);
  log(`  buscador: «${await page.$eval('#buscador', i => i.value)}»`);
  log(`  título de la lista: ${await page.$eval('h1', h => h.textContent)}`);
  if (modo === 'spa') {
    await page.goBack(); await new Promise(r => setTimeout(r, 500));
    log(`  atrás → ${page.url().replace('http://localhost:3098', '')} · ${await page.$eval('h1', h => h.textContent)}`);
  }
  await page.close();
}
await browser.close();
srv.kill();
writeFileSync('salida.txt', lines.join('\n') + '\n');
