// Blok 4: alle inhoud nakijken (werkwoorden met z, v, x · tussen-s · komma).
// - Werkwoorden: elke vorm wordt los uitgerekend met de regel van Staal (ik-vorm, 't kofschip-x, voorvoegsel)
//   en vergeleken met het antwoord in de data. Ook: keuzes, gaten en bijna-goede antwoorden.
// - Tussen-s: elk woord heeft precies één [s], de foute vorm is het woord zonder s, genoeg woorden per lokaal.
// - Komma: per zin klopt het aantal komma's met de soorten, ELDA bij directe rede, geen komma voor en/of,
//   na een vraagteken of uitroepteken geen komma, genoeg zinnen per leesplek en niveau.
import { WERKWOORD_KRAMEN, WERKWOORD_SPELLEN } from '../src/data/blok4/werkwoorden.js';
import { SPELLING_WOORDEN, LOKAAL_TUSSENS, LOKAAL_TUSSENS_SZ, LOKAAL_KLANKGROEP, HERHAAL_LOKALEN } from '../src/data/blok4/spelling.js';
import { BIEB_PLEKKEN, KOMMA_ZINNEN, KOMMA_TEKSTEN } from '../src/data/blok4/bieb.js';
import { isGoed, delenVan, goedeAntwoorden, schoonAntwoord } from '../src/minispellen/werkwoordcontrole.js';
import { kommaWoorden, kommaPlekken, kommaGoed, zonderKommas, kommaZinnenVoor } from '../src/bieb/komma.js';

let fouten = 0, controles = 0;
const meld = (...m) => { fouten++; console.log('FOUT', ...m); };
const check = (ok, ...m) => { controles++; if (!ok) meld(...m); };

/* ---------- Werkwoorden ---------- */

// Ik-vorm, los opgeschreven (z → s, v → f, soms een dubbele klinker).
const IK = {
  verhuizen: 'verhuis', verven: 'verf', mixen: 'mix', reizen: 'reis', geloven: 'geloof', beven: 'beef', niezen: 'nies',
  durven: 'durf', grazen: 'graas', leven: 'leef', blozen: 'bloos', beloven: 'beloof', zweven: 'zweef', faxen: 'fax', relaxen: 'relax',
};
const MET_VOORVOEGSEL = new Set(['verhuizen', 'geloven', 'beloven']); // be-, ge-, ver-: geen extra ge-
const KOFSCHIP = ['t', 'k', 'f', 's', 'ch', 'p', 'x'];
const stuk = (ww) => ww.replace(/en$/, ''); // het hele werkwoord zonder -en (verhuiz, verv, mix)
const laatste = (ww) => stuk(ww).slice(-1);
const kofschip = (ww) => KOFSCHIP.includes(laatste(ww));

function verwacht(ww, vorm) {
  const ik = IK[ww];
  const te = kofschip(ww) ? 'te' : 'de';
  switch (vorm) {
    case 'ik': return ik;
    case 'hij': return ik.endsWith('t') ? ik : `${ik}t`;
    case 'vt': return ik + te;
    case 'vtmv': return `${ik}${te}n`;
    case 'uitgang': return te;
    case 'uitgangmv': return `${te}n`;
    case 'vd': return (MET_VOORVOEGSEL.has(ww) ? '' : 'ge') + ik + (kofschip(ww) ? 't' : 'd');
    default: return null;
  }
}

const HULP = /\b(heb|hebt|heeft|hebben|had|ben|bent|is|zijn)\b/i;
const FOUT_GOK = ['', 'x', 'fout', 'verhuizde', 'verfte', 'gemixd', 'geverft'];

for (const kraam of WERKWOORD_KRAMEN) {
  const spel = WERKWOORD_SPELLEN[kraam.id];
  check(spel, 'geen spel voor', kraam.id);
  if (!spel) continue;
  check(kraam.begroeting && kraam.uitleg?.length, 'kraam zonder uitleg', kraam.id);
  check(spel.tips?.length === 3 && spel.niveaus?.length === 3, 'tips/niveaus niet compleet', kraam.id);
  for (const n of [1, 2, 3]) {
    const aantal = spel.vragen.filter((v) => v.niveau === n).length;
    check(aantal >= 8, kraam.id, `niveau ${n} heeft maar ${aantal} vragen`);
  }
  for (const v of spel.vragen) {
    check(v.ww in IK, kraam.id, 'werkwoord staat niet in de controlelijst', v.ww);
    const delen = delenVan(v);
    const gatenNodig = delen.filter((d) => !d.zin).length;
    const gaten = (v.zin ?? '').split('___').length - 1;
    if (gatenNodig) check(gaten === gatenNodig, kraam.id, 'aantal gaten klopt niet', v.zin);
    for (const [i, d] of delen.entries()) {
      const goed = goedeAntwoorden(d);
      check(goed.length && goed.every((g) => g && g !== 'undefined'), kraam.id, 'geen goed antwoord', v.zin ?? d.zin);
      if (d.zin && !d.kies) check(d.zin.includes('___'), kraam.id, 'typvraag zonder gat', d.zin);
      for (const g of goed) check(isGoed(d, g) && isGoed(d, `${g.toUpperCase()}!`), kraam.id, 'goed antwoord niet goed gerekend', g);
      if (d.kies) {
        check(d.kies.length === 2, kraam.id, 'niet precies 2 keuzes', d.kies);
        check(d.kies.some((k) => goed.includes(k)), kraam.id, 'goede antwoord staat niet tussen de keuzes', d.kies);
        for (const k of d.kies) if (!goed.includes(k)) check(!isGoed(d, k), kraam.id, 'foute keuze wordt goed gerekend', k);
      } else {
        for (const gok of FOUT_GOK) {
          if (!goed.map(schoonAntwoord).includes(schoonAntwoord(gok))) check(!isGoed(d, gok), kraam.id, 'gok goed gerekend', gok);
        }
        for (const g of goed) {
          for (const bijna of [`${g}t`, `${g}d`, g.slice(0, -1), `${g}n`]) {
            if (!goed.map(schoonAntwoord).includes(schoonAntwoord(bijna))) check(!isGoed(d, bijna), kraam.id, 'bijna-goed wordt goed gerekend', bijna);
          }
        }
      }
      // De vorm zelf: los uitgerekend met de regel van Staal.
      const vorm = d.vorm ?? (delen.length === 1 ? v.vorm : null);
      if (vorm) check(goed[0] === verwacht(v.ww, vorm), kraam.id, `vorm ${vorm} van ${v.ww} klopt niet:`, goed[0], 'verwacht', verwacht(v.ww, vorm));
      // Goud bij Kapitein Kofschip: letter en kofschip-x.
      if (d.zin?.startsWith('Haal -en van')) check(goed[0] === laatste(v.ww), 'kofschip: verkeerde letter', v.ww, goed[0]);
      if (d.zin?.includes("in 't kofschip-x?")) check(goed[0] === (kofschip(v.ww) ? 'ja' : 'nee'), 'kofschip: ja/nee klopt niet', v.ww);
      // Goud bij Vera: categoriekaart.
      if (d.zin?.includes('ge- voor het voltooid deelwoord')) check((goed[0].startsWith('ja')) === !MET_VOORVOEGSEL.has(v.ww), 'categoriekaart: ge- klopt niet', v.ww);
      if (d.zin?.includes('op een t of een d')) check(goed[0] === (kofschip(v.ww) ? 't' : 'd'), 'categoriekaart: t/d klopt niet', v.ww);
      // Goud bij Coach Cor: welke tijd?
      if (i === 0 && d.kies?.includes('voltooide tijd')) {
        const tijd = HULP.test(v.zin) ? 'voltooide tijd' : 'verleden tijd';
        check(goed[0] === tijd, 'welke tijd klopt niet', v.zin, goed[0]);
        check(delen[1]?.vorm === (tijd === 'voltooide tijd' ? 'vd' : delen[1]?.vorm) && (tijd === 'voltooide tijd') === (delen[1]?.vorm === 'vd'), 'tijd en vorm passen niet', v.zin);
      }
      // Coach Cor en Vera: staat er hebben of zijn, dan het voltooid deelwoord (en andersom).
      if (!d.zin && v.zin && (vorm === 'vt' || vorm === 'vtmv' || vorm === 'vd') && kraam.id !== 'sterk') {
        check(HULP.test(v.zin) === (vorm === 'vd'), kraam.id, 'hebben/zijn en de vorm passen niet', v.zin);
      }
    }
  }
}

/* ---------- Tussen-s ---------- */

for (const lokaal of [LOKAAL_TUSSENS, LOKAAL_TUSSENS_SZ]) {
  const woorden = SPELLING_WOORDEN[lokaal.cat] ?? [];
  const kort = woorden.filter((w) => !w.lang).length;
  const lang = woorden.filter((w) => w.lang).length;
  check(kort >= 10 && lang >= 6, lokaal.id, `te weinig woorden (${kort} gewoon, ${lang} lang)`);
  const gezien = new Set();
  for (const item of woorden) {
    const m = /^([a-zë]+)\[s\]([a-zë]+)$/.exec(item.w);
    check(m, lokaal.id, 'woord niet als eerste[s]tweede geschreven', item.w);
    if (!m) continue;
    const woord = m[1] + 's' + m[2];
    check(!gezien.has(woord), lokaal.id, 'dubbel woord', woord);
    gezien.add(woord);
    check(item.zin?.split('___').length === 2, lokaal.id, 'zin zonder (of met meer dan één) gat', item.w);
    const tweedeSz = /^[sz]/.test(m[2]);
    check(tweedeSz === (lokaal === LOKAAL_TUSSENS_SZ), lokaal.id, tweedeSz ? 'tweede woord begint met s/z: hoort in lokaal 2' : 'tweede woord begint niet met s/z', woord);
  }
}
check(HERHAAL_LOKALEN.length === 2, 'niet precies 2 herhaallokalen');

/* ---------- Klankgroepwoord (lokaal 5) ---------- */
{
  const woorden = SPELLING_WOORDEN[LOKAAL_KLANKGROEP.cat] ?? [];
  const kort = woorden.filter((w) => !w.lang).length;
  const lang = woorden.filter((w) => w.lang).length;
  check(kort >= 10 && lang >= 6, 'klankgroep', `te weinig woorden (${kort} gewoon, ${lang} lang)`);
  const gezien = new Set();
  for (const item of woorden) {
    // voor[medeklinker(s)]na: de klankgroep eindigt op één klinker, dan één of twee dezelfde medeklinkers, dan een klinker.
    const m = /^((?:[a-z]*[^aeiou])?[aeiou])\[(([bcdfghjklmnprstvwz])\3?)\]([aeiou][a-z]*)$/.exec(item.w);
    check(m, 'klankgroep', 'woord niet als voor[medeklinker]na geschreven', item.w);
    if (!m) continue;
    const woord = m[1] + m[2] + m[4];
    check(!gezien.has(woord), 'klankgroep', 'dubbel woord', woord);
    gezien.add(woord);
    check(item.zin?.split('___').length === 2, 'klankgroep', 'zin zonder (of met meer dan één) gat', item.w);
  }
  const dubbel = woorden.filter((w) => /\[(.)\1\]/.test(w.w)).length;
  check(dubbel >= 8 && woorden.length - dubbel >= 8, 'klankgroep', `te weinig van één soort (${dubbel} dubbel)`);
}

/* ---------- Komma ---------- */

const VOEGWOORDEN = new Set(['maar', 'want', 'omdat', 'dus', 'terwijl', 'toen', 'zodat', 'hoewel']);
const SOORTEN = new Set(['vw', 'op', 'aa', 'dr']);
for (const z of KOMMA_ZINNEN) {
  const w = kommaWoorden(z.zin);
  const plekken = kommaPlekken(z.zin);
  check(plekken.length === z.soorten.length, 'aantal komma’s past niet bij de soorten', z.zin);
  check(z.soorten.every((s) => SOORTEN.has(s)), 'onbekende soort', z.zin);
  check(!zonderKommas(z.zin).includes(','), 'zin zonder komma’s bevat nog een komma', z.zin);
  check(!/[’'][a-z]/i.test(z.zin.replace(/’ /g, ' ').replace(/’$/, '')), 'apostrof in een woord (lijkt op aanhalingsteken)', z.zin);
  check(kommaGoed(z.zin, plekken), 'goede antwoord wordt niet goed gerekend', z.zin);
  check(!kommaGoed(z.zin, [...plekken, w.length - 1].filter((n, i, a) => a.indexOf(n) === i)) || plekken.includes(w.length - 1), 'komma te veel wordt goed gerekend', z.zin);
  if (plekken.length) check(!kommaGoed(z.zin, []), '"geen komma" wordt goed gerekend terwijl er wel een komma moet', z.zin);
  plekken.forEach((p, k) => {
    const soort = z.soorten[k];
    const tokens = z.zin.split(' ');
    const volgende = w[p + 1]?.woord.toLowerCase();
    check(!['en', 'of'].includes(volgende), 'komma voor en/of', z.zin);
    if (soort === 'vw') check(VOEGWOORDEN.has(volgende), 'vw: na de komma staat geen voegwoord', z.zin);
    if (soort === 'dr') check(/,’$/.test(tokens[p]) || /^‘/.test(tokens[p + 1] ?? ''), 'dr: ELDA (eerst komma, dan aanhalingsteken) klopt niet', z.zin);
    if (soort === 'op') check(/ en /.test(z.zin.split(' ').slice(p).join(' ')), 'op: geen en later in de opsomming', z.zin);
  });
  // Vraagteken of uitroepteken voor het aanhalingsteken: daar nooit een komma.
  check(!/[?!],/.test(z.zin) && !/[?!]’,/.test(z.zin), 'komma na vraagteken/uitroepteken', z.zin);
  if (z.niveau === 1 && z.plek && z.plek !== 'vr') check(plekken.length > 0, 'Brons-zin zonder komma (geen knop bij Brons)', z.zin);
}
for (const plek of BIEB_PLEKKEN) {
  check(plek.begroeting && plek.uitleg?.length && plek.niveaus?.length === 3, 'leesplek niet compleet', plek.id);
  check(KOMMA_TEKSTEN.tip[plek.komma], 'geen tip voor', plek.komma);
  for (const n of [1, 2, 3]) {
    const aantal = kommaZinnenVoor(KOMMA_ZINNEN, plek, n).length;
    check(aantal >= 8, plek.id, `niveau ${n} heeft maar ${aantal} zinnen`);
  }
}

console.log(`Blok 4: ${controles} controles, ${fouten} fouten`);
if (fouten) process.exit(1);
