/*
 * ============================================================
 *  SPELLINGWERELD – Staal groep 7, blok 4
 * ============================================================
 *  Dezelfde school en hetzelfde spel als in blok 3 (foutenjacht, verbeteren, dictee, Herhaalmix).
 *  Nieuw in blok 4: de samenstelling met tussen-s.
 *    Regel (Staal): Je schrijft een tussen-s als je hem hoort: onweersbui, lievelingskleur.
 *    Begint het tweede woord met een s of z? Dan is het lastig te horen. Vervang het tweede woord
 *    door een woord dat niet met een s-klank begint: dorpsstraat → dorpsweg. Hoor je de s? Dan schrijf je hem.
 *  Lokaal 1 en 2 zijn nieuw. Lokaal 3 en 4 herhalen categorieën uit blok 3 (die woorden staan in
 *  src/data/spelling.js). Lokaal 5 is het klankgroepwoord (Staal categorie 10): dubbele of enkele medeklinker.
 *    Regel (Staal): Hoor je aan het eind van de klankgroep een korte klank? Dan schrijf je twee medeklinkers: bak-ker.
 *    Hoor je een lange klank? Dan schrijf je één medeklinker: bo-men.
 *    Het [gat] is de medeklinker (of de twee medeklinkers); de foute schrijfwijze is dan vanzelf
 *    andersom: bakker → baker, bomen → bommen.
 *  Lokaal 6 is de Herhaalmix met alles door elkaar.
 *
 *  Zo schrijf je een woord: zie de uitleg bovenaan src/data/spelling.js. De tussen-s staat tussen [haakjes];
 *  de foute schrijfwijze is dan vanzelf het woord zonder s (onweerbui).
 *  Deze inhoud wordt gebruikt als het spel gebouwd is met VITE_WERELD=blok4 (zie src/data/onderdelen.js).
 * ============================================================
 */

export const SPELLING_LEERGROEP = {
  naam: 'Spellingwereld',
  deurBord: 'Spellingwereld',
  welkom: 'Welkom in de Spellingwereld van blok 4! Nieuw: de tussen-s en het klankgroepwoord. In lokaal 3 en 4 herhaal je blok 3.',
  slotTitel: 'De Spellingwereld is nog dicht',
};

export const SPELLINGKAART = {
  titel: 'Spellingkaart',
  teller: '{aantal}/{totaal} Goud',
  medailles: ['', '🥉', '🥈', '🥇'],
  kampioen: '🏆 Spellingkampioen!',
  feestTitel: '🏆 Spellingkampioen!',
  feestTekst: 'Wauw! Alle lokalen op Goud. Jij hoort elke tussen-s!',
  testtoets: '🧪 Testtoets: alle spellinglokalen op Goud',
};

/** De nieuwe lokalen van blok 4 (lokaal 1 en 2) en de Herhaalmix (lokaal 6). */
export const LOKAAL_TUSSENS = {
  nummer: 1, id: 'tussens', cat: 'tussens', naam: 'Stijn Samenstelling', onderwerp: 'tussen-s', icoon: '🔗', label: 'tussen-s',
  begroeting: 'Hoi! Ik ben Stijn Samenstelling. Ik plak woorden aan elkaar, en soms komt er een s tussen. Bij mij oefen je de tussen-s!',
  uitleg: [
    { tekst: 'Een samenstelling zijn twee woorden aan elkaar. Hoor je tussen de twee woorden een s? Dan schrijf je een tussen-s.', voorbeeld: 'onweer + bui → onweer**s**bui<br>lieveling + kleur → lieveling**s**kleur' },
    { tekst: 'Zeg het woord langzaam hardop. Hoor je geen s? Dan schrijf je ook geen s.', voorbeeld: 'school + plein → schoolplein<br>koning + dag → koning**s**dag' },
  ],
  tip: 'Zeg het woord langzaam hardop. Hoor je een s tussen de twee woorden? Dan schrijf je een tussen-s: onweersbui, lievelingskleur.',
};

export const LOKAAL_TUSSENS_SZ = {
  nummer: 2, id: 'tussenssz', cat: 'tussenssz', naam: 'Zoë Zoekwoord', onderwerp: 'tussen-s bij s en z', icoon: '🔍', label: 'tussen-s (s/z)',
  begroeting: 'Hallo! Ik ben Zoë Zoekwoord. Begint het tweede woord met een s of een z? Dan hoor je de tussen-s bijna niet. Ik heb een slim trucje!',
  uitleg: [
    { tekst: 'Begint het tweede woord met een s of z? Dan is de tussen-s lastig te horen.', voorbeeld: 'dorp + straat → dorp**s**straat<br>koning + zoon → koning**s**zoon' },
    { tekst: 'Vervang het tweede woord door een woord dat niet met een s-klank begint. Hoor je dan een s? Dan schrijf je hem ook in het echte woord.', voorbeeld: 'dorpsstraat → dorp**s**weg<br>dus: dorp**s**straat' },
  ],
  tip: 'Vervang het tweede woord door een woord zonder s-klank: dorpsstraat → dorpsweg. Hoor je de s? Schrijf hem dan ook: dorpsstraat.',
};

export const LOKAAL_KLANKGROEP = {
  nummer: 5, id: 'klankgroep', cat: 'klankgroep', naam: 'Kobus Klankgroep', onderwerp: 'klankgroepwoord', icoon: '✂️', label: 'klankgroepwoord',
  begroeting: 'Hoi! Ik ben Kobus Klankgroep. Ik knip woorden in stukjes: klankgroepen. Bij mij oefen je: één medeklinker of twee?',
  uitleg: [
    { tekst: 'Verdeel het woord in klankgroepen. Hoor je aan het eind van de klankgroep een korte klank (a, e, i, o, u)? Dan schrijf je twee medeklinkers.', voorbeeld: 'bak-ker → ba**kk**er<br>pan-nen → pa**nn**en' },
    { tekst: 'Hoor je aan het eind van de klankgroep een lange klank (aa, ee, oo, uu)? Dan schrijf je één medeklinker.', voorbeeld: 'bo-men → bo**m**en<br>ra-men → ra**m**en' },
  ],
  tip: 'Klap het woord in klankgroepen. Korte klank aan het eind van de klankgroep? Twee medeklinkers: bak-ker. Lange klank? Eén medeklinker: bo-men.',
};

export const LOKAAL_MIX = {
  nummer: 6, id: 'herhaalmix', cat: 'mix', naam: 'Max Mix', onderwerp: 'herhaalmix', icoon: '🔀', label: 'mix',
  begroeting: 'Yo! Ik ben Max Mix. Bij mij komt alles door elkaar: de tussen-s, het klankgroepwoord én de woorden uit blok 3. Eerst kies je de categorie, dan schrijf je het woord!',
  uitleg: [
    { tekst: 'Luister goed. Hoor je een s tussen twee woorden? Begint het tweede woord met een s of z? Hoor je een korte of een lange klank aan het eind van een klankgroep? Of hoor je heit, teit of ies aan het eind? Kies de categorie en schrijf het woord.', voorbeeld: 'onweersbui → tussen-s<br>dorpsstraat → tussen-s (s/z)<br>bak-ker → klankgroepwoord<br>logisch → isch' },
  ],
  tip: 'Kijk eerst bij welke categorie het woord hoort. Gebruik dan de regel van die categorie.',
};

/** Herhaling uit blok 3 in lokaal 3 en 4 (de woorden en de uitleg komen uit src/data/spelling.js). */
export const HERHAAL_LOKALEN = [
  { nummer: 3, cat: 'heidteit' },
  { nummer: 4, cat: 'isch' },
];

export const SPELLING_WOORDEN = {
  tussens: [
    { w: 'onweer[s]bui', zin: 'Tijdens de ___ bleven we binnen.' },
    { w: 'lieveling[s]kleur', zin: 'Groen is mijn ___.' },
    { w: 'koning[s]dag', zin: 'Op ___ verkoop ik oud speelgoed op de vrijmarkt.' },
    { w: 'stad[s]park', zin: 'In het ___ voeren we de eendjes.' },
    { w: 'dorp[s]plein', zin: 'De kermis staat op het ___.' },
    { w: 'rijk[s]museum', zin: 'In het ___ hangen beroemde schilderijen.' },
    { w: 'varken[s]hok', zin: 'De boer maakt het ___ schoon.' },
    { w: 'schaap[s]kooi', zin: 'De herder brengt de schapen naar de ___.' },
    { w: 'jongen[s]naam', zin: 'Daan is een ___.' },
    { w: 'meisje[s]naam', zin: 'Fleur is een mooie ___.' },
    { w: 'station[s]hal', zin: 'We wachten in de ___ op de trein.' },
    { w: 'verkeer[s]bord', zin: 'Het ___ zegt dat je hier niet mag fietsen.' },
    { w: 'verkeer[s]licht', zin: 'Bij een rood ___ moet je stoppen.' },
    { w: 'eten[s]tijd', zin: 'Om zes uur is het ___.' },
    { w: 'vrede[s]duif', zin: 'Een witte ___ is een teken van vrede.' },
    { w: 'stad[s]bus', zin: 'Met de ___ ga ik naar het centrum.' },
    { w: 'lieveling[s]eten', zin: 'Pannenkoeken zijn mijn ___.' },
    { w: 'oorlog[s]film', zin: 'Opa kijkt graag naar een oude ___.' },
    // Lang (alleen bij Goud)
    { w: 'verjaardag[s]feest', zin: 'Op mijn ___ komen al mijn vrienden.', lang: true },
    { w: 'voorjaar[s]vakantie', zin: 'In de ___ gaan we naar de dierentuin.', lang: true },
    { w: 'veiligheid[s]bril', zin: 'Bij de proef in de klas draag je een ___.', lang: true },
    { w: 'vrijheid[s]beeld', zin: 'In New York staat het beroemde ___.', lang: true },
    { w: 'bedrijf[s]auto', zin: 'Mijn moeder rijdt in een ___.', lang: true },
    { w: 'leven[s]gevaarlijk', zin: 'Over het spoor lopen is ___.', lang: true },
    { w: 'oorlog[s]monument', zin: 'Op 4 mei leggen we bloemen bij het ___.', lang: true },
    { w: 'leeftijd[s]genoot', zin: 'Mijn buurjongen is een ___ van mij: we zijn allebei tien.', lang: true },
    { w: 'gezicht[s]uitdrukking', zin: 'Aan zijn ___ zag ik dat hij boos was.', lang: true },
    { w: 'verkeer[s]drempel', zin: 'Voor de school ligt een hoge ___.', lang: true },
  ],
  tussenssz: [
    { w: 'dorp[s]straat', zin: 'De bakker woont in de ___.' },
    { w: 'station[s]straat', zin: 'De bus stopt in de ___.' },
    { w: 'koning[s]zoon', zin: 'De ___ wordt later koning.' },
    { w: 'oorlog[s]schip', zin: 'In de haven ligt een oud ___.' },
    { w: 'zondag[s]school', zin: 'Mijn oma ging vroeger naar de ___.' },
    { w: 'jongen[s]school', zin: 'Vroeger zat mijn opa op een ___.' },
    { w: 'meisje[s]school', zin: 'Mijn oma zat vroeger op een ___.' },
    { w: 'lieveling[s]spel', zin: 'Verstoppertje is mijn ___.' },
    { w: 'lieveling[s]zanger', zin: 'Mijn ___ geeft een concert in Tilburg.' },
    { w: 'lieveling[s]serie', zin: 'Vanavond komt mijn ___ op tv.' },
    { w: 'stad[s]strand', zin: 'In de zomer liggen we op het ___.' },
    { w: 'volk[s]zanger', zin: 'De ___ zingt een liedje over de zee.' },
    { w: 'oorlog[s]spel', zin: 'In het museum speelden we een oud ___ na.' },
    { w: 'dorp[s]school', zin: 'Op de ___ zitten maar vijftig kinderen.' },
    { w: 'koning[s]zaal', zin: 'In de ___ van het paleis hangt een grote kroonluchter.' },
    // Lang (alleen bij Goud)
    { w: 'stad[s]schouwburg', zin: 'Wij gaan naar een musical in de ___.', lang: true },
    { w: 'stad[s]zwembad', zin: 'In het ___ is een wildwaterbaan.', lang: true },
    { w: 'schaap[s]scheerder', zin: 'De ___ knipt de wol van het schaap.', lang: true },
    { w: 'gezondheid[s]zorg', zin: 'Een verpleegkundige werkt in de ___.', lang: true },
    { w: 'verkeer[s]situatie', zin: 'Bij school is het een drukke ___.', lang: true },
    { w: 'veiligheid[s]schoenen', zin: 'Op de bouwplaats draag je ___.', lang: true },
    { w: 'voorjaar[s]schoonmaak', zin: 'Bij de ___ maken we het hele huis schoon.', lang: true },
    { w: 'verjaardag[s]servetten', zin: 'Op tafel liggen vrolijke ___.', lang: true },
  ],
  klankgroep: [
    // Korte klank: twee medeklinkers
    { w: 'ba[kk]er', zin: 'De ___ verkoopt vers brood.' },
    { w: 'ka[mm]en', zin: 'Ik moet mijn haar nog ___.' },
    { w: 'ze[tt]en', zin: 'We ___ de stoelen in een kring.' },
    { w: 'pa[nn]en', zin: 'Op het fornuis staan twee ___.' },
    { w: 'zo[nn]ig', zin: 'Het is vandaag ___ en warm.' },
    { w: 'bu[ss]en', zin: 'Bij school stoppen twee ___.' },
    { w: 'li[pp]en', zin: 'In de winter heb ik droge ___.' },
    { w: 'ri[dd]er', zin: 'De ___ rijdt op een wit paard.' },
    { w: 'vi[ss]en', zin: 'In de vijver zwemmen ___.' },
    { w: 'kla[pp]en', zin: 'Na het toneelstuk ___ we in onze handen.' },
    // Lange klank: één medeklinker
    { w: 'bo[m]en', zin: 'De ___ in het bos zijn heel hoog.' },
    { w: 'ra[m]en', zin: 'Het is warm, dus we zetten de ___ open.' },
    { w: 'ste[n]en', zin: 'In de rivier liggen gladde ___.' },
    { w: 'mu[r]en', zin: 'De ___ van mijn kamer zijn blauw.' },
    { w: 'ta[f]el', zin: 'We eten met het hele gezin aan ___.' },
    { w: 'vo[g]els', zin: 'De ___ fluiten vroeg in de ochtend.' },
    { w: 'sla[p]en', zin: 'Na het kamp wil ik alleen nog maar ___.' },
    { w: 'ze[k]er', zin: 'Weet je het heel ___?' },
    { w: 'be[k]er', zin: 'Ik drink chocolademelk uit een ___.' },
    { w: 'ko[n]ijn', zin: 'Ons ___ eet een wortel.' },
    // Lang (alleen bij Goud)
    { w: 'bo[tt]erham', zin: 'Ik neem een ___ met kaas mee naar school.', lang: true },
    { w: 'ka[tt]enmand', zin: 'De poes slaapt in de ___.', lang: true },
    { w: 'wi[nn]aar', zin: 'De ___ van de wedstrijd krijgt een beker.', lang: true },
    { w: 'pa[nn]enkoek', zin: 'Ik eet een ___ met stroop.', lang: true },
    { w: 'ko[ff]iekopje', zin: 'Opa drinkt uit een groot ___.', lang: true },
    { w: 'vla[gg]enmast', zin: 'Op Koningsdag hangt de vlag aan de ___.', lang: true },
    { w: 'a[p]otheek', zin: 'Mama haalt medicijnen bij de ___.', lang: true },
    { w: 'te[l]efoon', zin: 'Mijn ___ is leeg, ik moet hem opladen.', lang: true },
    { w: 'ba[n]anen', zin: 'De aap eet een tros ___.', lang: true },
    { w: 'kro[k]odil', zin: 'De ___ ligt met zijn bek open in de zon.', lang: true },
    { w: 'va[k]antie', zin: 'In de ___ gaan we naar Frankrijk.', lang: true },
    { w: 'zo[m]ervakantie', zin: 'In de ___ zijn we zes weken vrij.', lang: true },
    { w: 'to[m]atensoep', zin: 'Op koude dagen eten we ___.', lang: true },
  ],
};

/** Foute schrijfwijze bij de tussen-s: het woord zonder s (onweerbui, dorpstraat).
 *  Bij het klankgroepwoord andersom: twee medeklinkers wordt één (baker), één wordt twee (bommen). */
export const FOUTE_KLANK = {
  tussens: { s: [''] },
  tussenssz: { s: [''] },
  klankgroep: Object.fromEntries([...'bcdfghjklmnprstvwz'].flatMap((m) => [[m, [m + m]], [m + m, [m]]])),
};

/** Kinderen die door de Spellingwereld lopen (aanspreken met E) en wat ze zeggen. */
export const SPELLING_KINDEREN = {
  namen: ['Yara', 'Luuk', 'Isa', 'Omar', 'Julia', 'Thijs'],
  uitspraken: [
    'Onweersbui: hoor je die s in het midden? Die schrijf je ook!',
    "Ik schreef laatst 'dorpstraat'. Oeps, het is dorpsstraat, met twee keer een s!",
    'Het trucje van Zoë: dorpsstraat → dorpsweg. Ik hoor de s, dus ik schrijf hem.',
    'Schoolplein heeft geen tussen-s. Je hoort hem ook niet!',
    'Lievelingskleur, lievelingseten, lievelingsspel… alles met een tussen-s!',
    'Bij Max Mix moet je eerst kiezen bij welke categorie een woord hoort. Lastig!',
    'Bak-ker: ik hoor een korte a, dus schrijf ik twee k’s!',
    "Ik schreef laatst 'bommen' in plaats van bomen. Bo-men: lange o, dus één m!",
    'Gezondheidszorg: -heid én een tussen-s. Twee regels in één woord!',
    'Het dictee bij Goud is echt moeilijk. Goed luisteren!',
    'Ik zeg het woord altijd heel langzaam. Dan hoor ik de s beter.',
    'Ik heb al Brons bij Stijn Samenstelling. Nu nog Zilver!',
  ],
};
