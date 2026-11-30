/* Komma-zinnen (blok 4) opdelen in woordblokjes en nakijken. Los bestand, zodat de tests het ook kunnen gebruiken. */

/**
 * Zin (mét komma's) → lijst van woorden:
 *   { voor: '‘', woord: 'goed', na: '’', komma: true }  (na = de leestekens zónder komma)
 * Zo laat het spel de zin zien zonder komma's, en weet het achter welke woorden een komma hoort.
 */
export function kommaWoorden(zin) {
  return zin.split(' ').filter(Boolean).map((stuk) => {
    const m = /^([‘“"(]*)(.*?)([,.!?:;’”")]*)$/u.exec(stuk);
    const [, voor, woord, achter] = m;
    return { voor, woord, na: achter.replace(',', ''), komma: achter.includes(',') };
  });
}

/** Achter welke woorden (nummers) hoort een komma? */
export function kommaPlekken(zin) {
  return kommaWoorden(zin).map((w, i) => (w.komma ? i : -1)).filter((i) => i >= 0);
}

/** De zin zonder komma's (zoals het kind hem eerst ziet). */
export function zonderKommas(zin) {
  return kommaWoorden(zin).map((w) => `${w.voor}${w.woord}${w.na}`).join(' ');
}

/** Klopt de keuze van het kind precies? (gekozen = woordnummers; leeg = "geen komma nodig") */
export function kommaGoed(zin, gekozen) {
  const goed = kommaPlekken(zin);
  const a = [...new Set(gekozen)].sort((x, y) => x - y);
  return a.length === goed.length && a.every((n, i) => n === goed[i]);
}

/** Welke zinnen horen bij een leesplek en een niveau? */
export function kommaZinnenVoor(zinnen, plek, niveau) {
  if (plek.komma === 'mix') return zinnen.filter((z) => z.niveau === niveau);
  if (niveau === 3) {
    return zinnen.filter((z) => z.niveau === 3 && (plek.komma === 'vr' ? z.plek === 'vr' : z.soorten.includes(plek.komma)));
  }
  return zinnen.filter((z) => z.niveau === niveau && z.plek === plek.komma);
}
