#!/usr/bin/env node
/**
 * Genera src/data/churches.json a partir de la hoja "Directorio DISTRITO OCCIDENTE".
 *
 * Uso:
 *   node scripts/import-churches.mjs            # descarga la hoja (debe ser accesible por enlace)
 *   node scripts/import-churches.mjs ruta.csv   # usa un CSV local
 *
 * Solo se publican nombre, estado, dirección, pastor titular y enlace de mapa.
 * Celulares, correos, RFI y columnas de seguimiento interno NO se exportan.
 * Se incluyen solo iglesias marcadas "Activa" y con dirección.
 */
import { readFileSync, writeFileSync } from 'node:fs';

const SHEET_ID = '16yxOSPT0a6XS38IaxMVDEhdGGuiKtlx2_936KdIHP14';
const OUT = new URL('../src/data/churches.json', import.meta.url);

function parseCsv(text) {
  const rows = [];
  let row = [], cell = '', quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c === '"' && text[i + 1] === '"') { cell += '"'; i++; }
      else if (c === '"') quoted = false;
      else cell += c;
    } else if (c === '"') quoted = true;
    else if (c === ',') { row.push(cell); cell = ''; }
    else if (c === '\n') { row.push(cell); rows.push(row); row = []; cell = ''; }
    else if (c !== '\r') cell += c;
  }
  if (cell || row.length) { row.push(cell); rows.push(row); }
  return rows;
}

const STATES = { Gto: 'Guanajuato', Jal: 'Jalisco', Mich: 'Michoacán', Nay: 'Nayarit', SLP: 'San Luis Potosí', Sin: 'Sinaloa' };
const STATE_FIX = { guanajuato: 'Guanajuato', jalisco: 'Jalisco', michoacan: 'Michoacán', 'michoacán': 'Michoacán', 'san luis potosi': 'San Luis Potosí', sinaloa: 'Sinaloa', compostela: 'Nayarit' };

// Correcciones puntuales de nombres que la hoja escribe de forma irregular.
const NAME_FIX = {
  'Guadalajara, «1a»': 'Guadalajara, Primera',
  'La Concepción, Jalisco': 'La Concepción',
};
const clean = (s = '') => s.replace(/\s+/g, ' ').trim();

function displayName(informal) {
  let n = clean(informal).replace(/^(Gto|Jal|Mich|Nay|SLP|Sin)\.\s*/i, '');
  n = n.replace(/"([^"]+)"?/g, '«$1»');
  n = n.replace(/\bGuad\.?(?=\s|,|$)/, 'Guadalajara');
  n = n.replace(/^([^«,.(]+?)\.\s+/, '$1, '); // "Zapotlanejo. «X»" -> "Zapotlanejo, «X»"
  n = n.replace(/^([^,«(]+?)\s+(«)/, '$1, $2'); // "Guadalajara «X»" -> "Guadalajara, «X»"
  n = n.replace(/\.\s*«/, ', «').replace(/,\s*$/, '').replace(/«([^»]*?)\s*$/, '«$1»');
  return clean(n);
}

function titleCase(s) {
  return clean(s).toLowerCase().replace(/(^|[\s.(-])([a-záéíóúñü])/g, (_, a, b) => a + b.toUpperCase())
    .replace(/\b(De|Del|La|Las|Los|Y|En)\b/g, (m) => m.toLowerCase()).replace(/^./, (m) => m.toUpperCase());
}
const norm = (s) => clean(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const sameAsCity = (a, b) => !!norm(a) && (norm(b).includes(norm(a)) || norm(a).includes(norm(b)));
const tidy = (s) => (s === s.toUpperCase() || s === s.toLowerCase() ? titleCase(s) : clean(s));

const text = process.argv[2]
  ? readFileSync(process.argv[2], 'utf8')
  : await fetch(`https://docs.google.com/spreadsheets/d/${SHEET_ID}/export?format=csv`).then((r) => {
      if (!r.ok) throw new Error(`No se pudo descargar la hoja (${r.status})`);
      return r.text();
    });

const rows = parseCsv(text);
const hi = rows.findIndex((r) => r.includes('NOMBRE (INFORMAL)'));
if (hi < 0) throw new Error('No encontré la fila de encabezados');
const head = rows[hi];
const col = (name) => head.indexOf(name);
const C = {
  informal: col('NOMBRE (INFORMAL)'), activa: col('IGLESIA ACTIVA O INACT'), estado: col('ESTADO'),
  ciudad: col('CIUDAD'), dir: col('DIRECCION'), colonia: col('COLONIA'), cp: col('CP'),
  pastor: col('NOMBRE DEL PASTOR TITULAR'),
};

const skipped = [];
const churches = [];
for (const r of rows.slice(hi + 1)) {
  const informal = clean(r[C.informal]);
  if (!informal) continue;
  if (clean(r[C.activa]).toLowerCase() !== 'activa') continue;
  const dir = clean(r[C.dir]);
  const pastorRaw = clean(r[C.pastor]);
  if (!dir || /^domicilio conocido$/i.test(dir) && !clean(r[C.colonia])) { skipped.push(`${informal} (sin dirección)`); continue; }
  if (/inactiv/i.test(pastorRaw)) { skipped.push(`${informal} (inactiva)`); continue; }

  const prefix = informal.match(/^(Gto|Jal|Mich|Nay|SLP|Sin)\./i)?.[1];
  const state = (prefix && STATES[Object.keys(STATES).find((k) => k.toLowerCase() === prefix.toLowerCase())])
    || STATE_FIX[clean(r[C.estado]).toLowerCase()] || clean(r[C.estado]);

  const city = tidy(clean(r[C.ciudad]).split(',')[0]);
  const addressParts = [
    tidy(dir),
    /^domicilio conocido$/i.test(dir) || sameAsCity(r[C.colonia], r[C.ciudad]) || norm(dir).includes(norm(r[C.colonia])) ? null : tidy(clean(r[C.colonia])) && `Col. ${tidy(clean(r[C.colonia]))}`,
    clean(r[C.cp]) && `C.P. ${clean(r[C.cp])}`,
    city, state,
  ].filter(Boolean);
  // Evita repetir la colonia cuando es igual a la ciudad
  const address = [...new Set(addressParts)].join(', ');

  const name = displayName(informal);
  const church = { name: NAME_FIX[name] ?? name, city: state, address,
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(`Iglesia del Nazareno ${address}`) };
  if (pastorRaw) church.pastor = tidy(pastorRaw);
  churches.push(church);
}

churches.sort((a, b) => a.city.localeCompare(b.city, 'es') || a.name.localeCompare(b.name, 'es'));
writeFileSync(OUT, JSON.stringify(churches, null, 2) + '\n');
console.log(`${churches.length} iglesias escritas en src/data/churches.json`);
if (skipped.length) console.log('Omitidas:\n - ' + skipped.join('\n - '));
