/*
 * ============================================================
 *  WERKWOORDENWERELD – Staal groep 7, blok 4
 * ============================================================
 *  Dezelfde vijf kramen (en karakters) als in blok 3, met de werkwoordspelling van blok 4:
 *    - verleden tijd van een zwak werkwoord met z, v of x  (ik verhuisde, ik verfde, ik mixte)
 *    - voltooide tijd van een zwak werkwoord met z, v of x (ik ben verhuisd, ik heb geverfd, ik heb gemixt)
 *  Werkwoordregel (Staal): kijk eerst naar de ik-vorm (ik verhuis, ik verf, ik mix). Voor -te(n) of -de(n):
 *  neem het hele werkwoord en haal er -en af (verhuiz, verv, mix). Staat de laatste letter in 't kofschip-x?
 *  Ja → ik-vorm + te(n). Nee → ik-vorm + de(n).
 *
 *  Zo schrijf je een vraag: zie de uitleg bovenaan src/data/werkwoorden.js (zin, ww, kies, goed, delen, tip, niveau).
 *  vorm (alleen voor de controle in tests/blok4.test.mjs, het spel doet er niets mee):
 *    ik = ik-vorm · hij = hij-vorm · vt = verleden tijd enkelvoud · vtmv = verleden tijd meervoud · vd = voltooid deelwoord
 *  Per ronde kiest het spel 8 vragen. Zet er per niveau minstens 8 in.
 *  Deze inhoud wordt gebruikt als het spel gebouwd is met VITE_WERELD=blok4 (zie src/data/onderdelen.js).
 * ============================================================
 */

export const WERKWOORD_TEKSTEN = {
  pleinTitel: 'Werkwoordenwereld',
  startTitel: 'Werkwoordenwereld',
  startOndertitel: 'Staal blok 4 · groep 7',
  startUitleg: 'Loop over het plein en praat met de karakters achter de kramen. Deze keer gaat alles over werkwoorden met z, v en x! Speel hun spel en verzamel 5 stempels. Een stempel krijg je als je bij een kraam 🥇 Goud haalt.',
  startVerder: 'Welkom terug! Je hebt al {aantal} van de 5 stempels.',
  stempelErbij: '🥇 Goud gehaald! Je krijgt een stempel op je stempelkaart!',
  stempelNog: 'Nog {aantal} te gaan, dan krijg je een stempel!',
  feestTekst: 'Hoera! Je hebt alle 5 stempels! Feest in de Werkwoordenwereld!',
  oorkondeTitel: 'Werkwoordenkampioen blok 4!',
  oorkondeSchool: 'Staal blok 4 · groep 7',
  oorkondeTekst: "Jij hebt bij alle vijf de kramen Goud gehaald. Verhuisde, verfde, mixte: jij kent 't kofschip-x op je duimpje!",
};

export const WERKWOORD_NIVEAUS = ['🥉 Brons', '🥈 Zilver', '🥇 Goud'];

export const WERKWOORD_KRAMEN = [
  {
    id: 'sterk',
    kraamNaam: 'Dirk de Drummer',
    karakterNaam: 'Dirk de Drummer',
    icoon: '🥁',
    leerdoel: 'meervoud: -den of -ten',
    begroeting: 'Yo! Ik ben Dirk de Drummer. Wij drumden, wij mixten, wij beefden van de spanning! Bij mij oefen je de verleden tijd van wij, jullie en zij.',
    uitleg: [
      {
        tekst: 'Wij, jullie, zij of twee mensen? Dan is het meervoud: je schrijft -den of -ten.',
        voorbeeld: 'Wij verhuis**den**.<br>De kinderen mix**ten** de verf.',
      },
      {
        tekst: "Kies -den of -ten met 't kofschip-x. Kijk naar het hele werkwoord zonder -en.",
        voorbeeld: 'leven → lev → **v** → wij leef**den**<br>faxen → fax → **x** → zij fax**ten**',
      },
    ],
  },
  {
    id: 'tegenwoordig',
    kraamNaam: "Tante Tessa's Taarten",
    karakterNaam: 'Tante Tessa',
    icoon: '🎂',
    leerdoel: 'eerst de ik-vorm (z, v, x)',
    begroeting: 'Hallo schat! Ik ben Tante Tessa. Ik verf mijn taarten roze en ik mix het beslag. Bij mij oefen je eerst de ik-vorm. Die heb je straks overal nodig!',
    uitleg: [
      {
        tekst: 'Bij werkwoorden met een z of een v schrijf je in de ik-vorm een s of een f. Bij een x blijft het een x.',
        voorbeeld: 'verhuizen → ik verhui**s**<br>verven → ik ver**f**<br>mixen → ik mi**x**',
      },
      {
        tekst: 'Soms krijg je in de ik-vorm een dubbele klinker. Dat hoor je goed als je het hardop zegt.',
        voorbeeld: 'leven → ik l**ee**f<br>grazen → het schaap gr**aa**st',
      },
      {
        tekst: 'Bij jij, hij, zij en het komt er een t achter. Staat jij achter het werkwoord? Dan géén t.',
        voorbeeld: 'hij verf**t** – jij verhuis**t**<br>Verf jij de muur?',
      },
    ],
  },
  {
    id: 'verleden',
    kraamNaam: 'Kapitein Kofschip',
    karakterNaam: 'Kapitein Kofschip',
    icoon: '🏴‍☠️',
    leerdoel: 'verleden tijd met z, v, x',
    begroeting: "Ahoi, matroos! Ik ben Kapitein Kofschip. Pas op voor de valkuil: ik verf, maar toch ik verfde! Bij mij oefen je de verleden tijd met z, v en x.",
    uitleg: [
      {
        tekst: "Neem het hele werkwoord en haal er -en af. Kijk naar die laatste letter, níet naar de ik-vorm!",
        voorbeeld: 'verhuizen → verhuiz → **z**<br>verven → verv → **v**<br>mixen → mix → **x**',
      },
      {
        tekst: "Staat de laatste letter in 't kofschip-x (t, k, f, s, ch, p, x)? Dan ik-vorm + te. Zo niet? Dan ik-vorm + de.",
        voorbeeld: 'z → ik verhuis**de**<br>v → ik verf**de**<br>x → ik mix**te**',
      },
      {
        tekst: 'Bij wij, jullie en zij komt er een n achter.',
        voorbeeld: 'wij verhuis**den** – zij verf**den** – jullie mix**ten**',
      },
    ],
  },
  {
    id: 'voltooid',
    kraamNaam: 'Vera Voorvoegsel',
    karakterNaam: 'Vera Voorvoegsel',
    icoon: '🔤',
    leerdoel: 'voltooid deelwoord met z, v, x',
    begroeting: 'Goedendag! Ik ben Vera Voorvoegsel. Ik ben verhuisd, ik heb geverfd en ik heb gemixt. Bij mij oefen je het voltooid deelwoord met de categoriekaart!',
    uitleg: [
      {
        tekst: 'Het voltooid deelwoord hoort bij hebben of zijn. Denk aan de categoriekaart: voorvoegsel, langermaakwoord en taxiwoord.',
        voorbeeld: 'ik heb **ge**verfd<br>ik ben **ver**huisd',
      },
      {
        tekst: 'Voorvoegsel: begint het werkwoord niet met be-, ge-, ver-, her- of ont-? Dan komt er ge- voor.',
        voorbeeld: 'verven → **ge**verfd<br>verhuizen → verhuisd (al ver-, dus geen ge-)',
      },
      {
        tekst: "Langermaakwoord: maak het woord langer en luister. Zit de letter in 't kofschip-x (taxiwoord)? Dan een t.",
        voorbeeld: 'de geverf**d**e deur → geverf**d**<br>x staat in kofschip-x → gemix**t**',
      },
    ],
  },
  {
    id: 'gebiedend',
    kraamNaam: 'Coach Cor',
    karakterNaam: 'Coach Cor',
    icoon: '📣',
    leerdoel: 'verleden of voltooid? (mix)',
    begroeting: 'Fluit! Ik ben Coach Cor. Vandaag is het kampioenstraining: verleden tijd en voltooide tijd door elkaar. Kijk goed welke tijd het is!',
    uitleg: [
      {
        tekst: 'Staat er een vorm van hebben of zijn bij? Dan is het de voltooide tijd en schrijf je het voltooid deelwoord.',
        voorbeeld: 'Ik **heb** de muur **geverfd**.<br>Wij **zijn** **verhuisd**.',
      },
      {
        tekst: 'Gebeurde het gewoon vroeger, zonder hebben of zijn? Dan is het de verleden tijd: ik-vorm + te of de.',
        voorbeeld: 'Gisteren **verfde** ik de muur.<br>Vorig jaar **verhuisden** wij.',
      },
    ],
  },
];

/* ---------- Hulpjes om vragen kort op te schrijven ---------- */

/** Goud bij Tessa: eerst de ik-vorm, dan de verleden tijd. */
function ikEnVerleden(ww, ik, zin, vt, vorm = 'vt') {
  return {
    niveau: 3,
    ww,
    delen: [
      { zin: `De ik-vorm van **${ww}**: ik ___.`, goed: ik, vorm: 'ik' },
      { zin, goed: vt, vorm },
    ],
    uitleg: `ik <mark>${ik}</mark> – ${zin.replace('___', `<mark>${vt}</mark>`)}`,
  };
}

/** Goud bij Kapitein Kofschip: de regel in drie stappen. */
function kofschipStappen(ww, letter, nep, inKofschip, zin, vorm) {
  return {
    niveau: 3,
    ww,
    delen: [
      { zin: `Haal -en van **${ww}** af. Welke letter staat dan aan het eind?`, kies: [letter, nep], goed: letter },
      { zin: `Staat de **${letter}** in 't kofschip-x?`, kies: ['ja', 'nee'], goed: inKofschip ? 'ja' : 'nee' },
      { ...vorm, zin },
    ],
  };
}

/** Goud bij Dirk: eerst ik (enkelvoud), dan wij (meervoud). */
function enkelEnMeer(ww, zinIk, ik, zinWij, wij) {
  return { niveau: 3, ww, delen: [{ zin: zinIk, goed: ik, vorm: 'vt' }, { zin: zinWij, goed: wij, vorm: 'vtmv' }] };
}

/** Goud bij Vera: de categoriekaart (voorvoegsel? t of d?) en dan het voltooid deelwoord typen. */
function categoriekaart(ww, metGe, eind, zin, vd) {
  return {
    niveau: 3,
    ww,
    delen: [
      { zin: `Komt er bij **${ww}** ge- voor het voltooid deelwoord?`, kies: ['ja, ge- ervoor', 'nee, geen ge-'], goed: metGe ? 'ja, ge- ervoor' : 'nee, geen ge-' },
      { zin: `Eindigt het voltooid deelwoord van **${ww}** op een t of een d?`, kies: ['t', 'd'], goed: eind },
      { zin, goed: vd, vorm: 'vd' },
    ],
  };
}

/** Goud bij Coach Cor: welke tijd is het? En typ dan de vorm. */
function welkeTijd(zin, ww, tijd, goed, vorm) {
  return {
    niveau: 3,
    zin,
    ww,
    delen: [
      { zin: `Welke tijd is het? ${zin.replace('___', '…')}`, kies: ['verleden tijd', 'voltooide tijd'], goed: tijd },
      { goed, vorm },
    ],
  };
}

export const WERKWOORD_SPELLEN = {
  /* ---------- 1. Eerst de ik-vorm (Tante Tessa) ---------- */
  tegenwoordig: {
    titel: 'Eerst de ik-vorm',
    opdracht: 'Kies de goede vorm van het werkwoord.',
    opdrachtTypen: 'Typ de goede vorm van het werkwoord.',
    opdrachtGoud: 'Typ eerst de ik-vorm. Typ daarna het werkwoord in de verleden tijd.',
    niveaus: ['ik-vorm: s of z, f of v?', 'Zelf typen, ook hij en jij', 'ik-vorm + verleden tijd'],
    tips: [
      'In de ik-vorm schrijf je nooit een z of een v aan het eind: ik verhuis, ik verf. Een x blijft een x: ik mix.',
      'Bij jij, hij, zij en het komt er een t achter: hij verft, zij verhuist. Staat jij achter het werkwoord? Dan géén t: verf jij?',
      'Eerst de ik-vorm (ik verf). Voor de verleden tijd kijk je naar het hele werkwoord zonder -en (verv): de v zit niet in kofschip-x, dus ik verfde.',
    ],
    vragen: [
      // Brons: kies de goede ik-vorm of hij-vorm
      { niveau: 1, zin: 'Ik ___ naar een groter huis.', ww: 'verhuizen', kies: ['verhuiz', 'verhuis'], goed: 'verhuis', vorm: 'ik' },
      { niveau: 1, zin: 'Ik ___ de schutting groen.', ww: 'verven', kies: ['verf', 'verv'], goed: 'verf', vorm: 'ik' },
      { niveau: 1, zin: 'Ik ___ de muziek voor het feest.', ww: 'mixen', kies: ['mix', 'mixt'], goed: 'mix', vorm: 'ik' },
      { niveau: 1, zin: 'Ik ___ graag met de trein.', ww: 'reizen', kies: ['reiz', 'reis'], goed: 'reis', vorm: 'ik' },
      { niveau: 1, zin: 'Ik ___ in sprookjes.', ww: 'geloven', kies: ['geloof', 'geloov'], goed: 'geloof', vorm: 'ik' },
      { niveau: 1, zin: 'Ik ___ van de kou.', ww: 'beven', kies: ['beef', 'beev'], goed: 'beef', vorm: 'ik' },
      { niveau: 1, zin: 'Ik ___ omdat ik verkouden ben.', ww: 'niezen', kies: ['nies', 'niez'], goed: 'nies', vorm: 'ik' },
      { niveau: 1, zin: 'Ik ___ niet van de hoge duikplank te springen.', ww: 'durven', kies: ['durv', 'durf'], goed: 'durf', vorm: 'ik' },
      { niveau: 1, zin: 'Het schaap ___ in de wei.', ww: 'grazen', kies: ['graast', 'graazt'], goed: 'graast', vorm: 'hij' },
      { niveau: 1, zin: 'Hij ___ zijn fiets blauw.', ww: 'verven', kies: ['verft', 'vervt'], goed: 'verft', vorm: 'hij' },
      { niveau: 1, zin: 'Zij ___ volgende week naar Breda.', ww: 'verhuizen', kies: ['verhuizt', 'verhuist'], goed: 'verhuist', vorm: 'hij' },
      { niveau: 1, zin: 'De dj ___ twee liedjes door elkaar.', ww: 'mixen', kies: ['mixt', 'mix'], goed: 'mixt', vorm: 'hij' },
      { niveau: 1, zin: 'Mijn opa ___ in een groot huis.', ww: 'leven', kies: ['leeft', 'leevt'], goed: 'leeft', vorm: 'hij' },
      // Zilver: zelf typen
      { niveau: 2, zin: 'Ik ___ mijn kamer paars.', ww: 'verven', goed: 'verf', vorm: 'ik' },
      { niveau: 2, zin: 'Ik ___ in de zomer naar Spanje.', ww: 'reizen', goed: 'reis', vorm: 'ik' },
      { niveau: 2, zin: 'Ik ___ als iemand me een compliment geeft.', ww: 'blozen', goed: 'bloos', vorm: 'ik' },
      { niveau: 2, zin: 'Ik ___ jou dat ik op tijd kom.', ww: 'beloven', goed: 'beloof', vorm: 'ik' },
      { niveau: 2, zin: 'Ik ___ de ingrediënten in een kom.', ww: 'mixen', goed: 'mix', vorm: 'ik' },
      { niveau: 2, zin: 'Mijn tante ___ naar Groningen.', ww: 'verhuizen', goed: 'verhuist', vorm: 'hij' },
      { niveau: 2, zin: 'De baby ___ heel hard.', ww: 'niezen', goed: 'niest', vorm: 'hij' },
      { niveau: 2, zin: 'Hij ___ niet in spoken.', ww: 'geloven', goed: 'gelooft', vorm: 'hij' },
      { niveau: 2, zin: 'Jij ___ heel ver weg.', ww: 'reizen', goed: 'reist', vorm: 'hij', tip: 'Jij staat vóór het werkwoord, dus er komt wel een t achter: jij reist.' },
      { niveau: 2, zin: 'De vogel ___ hoog boven het bos.', ww: 'zweven', goed: 'zweeft', vorm: 'hij' },
      { niveau: 2, zin: '___ jij ook naar een ander huis?', ww: 'verhuizen', goed: 'verhuis', vorm: 'ik', tip: 'Jij staat achter het werkwoord. Dan géén t: verhuis jij?' },
      { niveau: 2, zin: '___ jij de deur rood?', ww: 'verven', goed: 'verf', vorm: 'ik', tip: 'Jij staat achter het werkwoord. Dan géén t: verf jij?' },
      { niveau: 2, zin: '___ hij ook mee naar Parijs?', ww: 'reizen', goed: 'reist', vorm: 'hij', tip: 'Hij is niet jij! Bij hij komt er wel een t achter: reist hij?' },
      // Goud: ik-vorm + verleden tijd
      ikEnVerleden('verhuizen', 'verhuis', 'Vorig jaar ___ ik naar Tilburg.', 'verhuisde'),
      ikEnVerleden('verven', 'verf', 'Gisteren ___ ik de schuur.', 'verfde'),
      ikEnVerleden('mixen', 'mix', 'Op het feest ___ ik de muziek.', 'mixte'),
      ikEnVerleden('reizen', 'reis', 'In de vakantie ___ ik met de bus.', 'reisde'),
      ikEnVerleden('leven', 'leef', 'Vroeger ___ ik op een boerderij.', 'leefde'),
      ikEnVerleden('geloven', 'geloof', 'Als kleuter ___ ik in kabouters.', 'geloofde'),
      ikEnVerleden('niezen', 'nies', 'De hele nacht ___ ik.', 'niesde'),
      ikEnVerleden('durven', 'durf', 'Eindelijk ___ ik van de hoge glijbaan.', 'durfde'),
      ikEnVerleden('faxen', 'fax', 'Mijn oom ___ de brief naar zijn baas.', 'faxte'),
      ikEnVerleden('beven', 'beef', 'Bij de griezelfilm ___ ik van angst.', 'beefde'),
      ikEnVerleden('blozen', 'bloos', 'Na het compliment ___ ik.', 'bloosde'),
      ikEnVerleden('relaxen', 'relax', 'Na de toets ___ ik op de bank.', 'relaxte'),
    ],
  },

  /* ---------- 2. Verleden tijd met z, v, x (Kapitein Kofschip) ---------- */
  verleden: {
    titel: 'Verleden tijd met z, v, x',
    opdracht: "Kies -te of -de. Gebruik 't kofschip-x!",
    opdrachtTypen: 'Typ het werkwoord in de verleden tijd.',
    opdrachtGoud: "Volg de regel in stappen: haal -en weg, kijk naar de letter en gebruik 't kofschip-x.",
    niveaus: ['-te of -de kiezen', 'Zelf typen', 'De regel in 3 stappen'],
    tips: [
      "Kijk niet naar de ik-vorm, maar naar het hele werkwoord zonder -en: verven → verv. De v zit niet in 't kofschip-x, dus -de: ik verfde.",
      "Haal -en van het hele werkwoord af. z of v? Die zitten niet in 't kofschip-x → -de. x zit er wel in → -te.",
      "Stap 1: haal -en weg (verhuiz). Stap 2: staat die letter in 't kofschip-x? Stap 3: ja → ik-vorm + te, nee → ik-vorm + de. Bij wij, jullie en zij: -ten of -den.",
    ],
    vragen: [
      // Brons: -te of -de kiezen (achter de ik-vorm)
      { niveau: 1, zin: 'Gisteren verf___ ik de deur.', ww: 'verven', kies: ['te', 'de'], goed: 'de', vorm: 'uitgang' },
      { niveau: 1, zin: 'Vorig jaar verhuis___ mijn buurman.', ww: 'verhuizen', kies: ['te', 'de'], goed: 'de', vorm: 'uitgang' },
      { niveau: 1, zin: 'Gisteren mix___ ik de kleuren.', ww: 'mixen', kies: ['te', 'de'], goed: 'te', vorm: 'uitgang' },
      { niveau: 1, zin: 'Vroeger reis___ opa de hele wereld rond.', ww: 'reizen', kies: ['te', 'de'], goed: 'de', vorm: 'uitgang' },
      { niveau: 1, zin: 'De koe graas___ in het weiland.', ww: 'grazen', kies: ['te', 'de'], goed: 'de', vorm: 'uitgang' },
      { niveau: 1, zin: 'Ik geloof___ het verhaal niet.', ww: 'geloven', kies: ['te', 'de'], goed: 'de', vorm: 'uitgang' },
      { niveau: 1, zin: 'Mama fax___ het formulier.', ww: 'faxen', kies: ['te', 'de'], goed: 'te', vorm: 'uitgang' },
      { niveau: 1, zin: 'Na het compliment bloos___ Fleur.', ww: 'blozen', kies: ['te', 'de'], goed: 'de', vorm: 'uitgang', tip: "blozen → bloz → z → niet in 't kofschip-x → -de: bloosde." },
      { niveau: 1, zin: 'Tim durf___ niet in het donker.', ww: 'durven', kies: ['te', 'de'], goed: 'de', vorm: 'uitgang' },
      { niveau: 1, zin: 'Na het sporten relax___ ik in bad.', ww: 'relaxen', kies: ['te', 'de'], goed: 'te', vorm: 'uitgang' },
      { niveau: 1, zin: 'De papieren vlieger zweef___ boven het strand.', ww: 'zweven', kies: ['te', 'de'], goed: 'de', vorm: 'uitgang' },
      { niveau: 1, zin: 'Sanne nies___ tien keer achter elkaar.', ww: 'niezen', kies: ['te', 'de'], goed: 'de', vorm: 'uitgang' },
      { niveau: 1, zin: 'De opa van Daan leef___ honderd jaar.', ww: 'leven', kies: ['te', 'de'], goed: 'de', vorm: 'uitgang' },
      // Zilver: zelf typen (enkelvoud)
      { niveau: 2, zin: 'Gisteren ___ ik mijn fiets.', ww: 'verven', goed: 'verfde', vorm: 'vt' },
      { niveau: 2, zin: 'Vorige maand ___ de juf naar Eindhoven.', ww: 'verhuizen', goed: 'verhuisde', vorm: 'vt' },
      { niveau: 2, zin: 'De dj ___ de liedjes tot één lang nummer.', ww: 'mixen', goed: 'mixte', vorm: 'vt' },
      { niveau: 2, zin: 'Opa ___ met de trein naar Italië.', ww: 'reizen', goed: 'reisde', vorm: 'vt' },
      { niveau: 2, zin: 'Het paard ___ rustig in de wei.', ww: 'grazen', goed: 'graasde', vorm: 'vt' },
      { niveau: 2, zin: 'De meester ___ dat we buiten mochten spelen.', ww: 'beloven', goed: 'beloofde', vorm: 'vt' },
      { niveau: 2, zin: 'Mijn tante ___ de uitnodiging.', ww: 'faxen', goed: 'faxte', vorm: 'vt' },
      { niveau: 2, zin: 'De dinosaurus ___ heel lang geleden.', ww: 'leven', goed: 'leefde', vorm: 'vt' },
      { niveau: 2, zin: 'Noor ___ van de zenuwen.', ww: 'beven', goed: 'beefde', vorm: 'vt' },
      { niveau: 2, zin: 'De kat ___ door het stof.', ww: 'niezen', goed: 'niesde', vorm: 'vt' },
      { niveau: 2, zin: 'Ik ___ de hele zondag in de hangmat.', ww: 'relaxen', goed: 'relaxte', vorm: 'vt' },
      { niveau: 2, zin: 'Niemand ___ het spookverhaal.', ww: 'geloven', goed: 'geloofde', vorm: 'vt' },
      { niveau: 2, zin: 'De adelaar ___ boven de bergen.', ww: 'zweven', goed: 'zweefde', vorm: 'vt' },
      // Goud: de regel in 3 stappen
      kofschipStappen('verven', 'v', 'f', false, 'Gisteren ___ ik een schilderij.', { goed: 'verfde', vorm: 'vt' }),
      kofschipStappen('verhuizen', 'z', 's', false, 'Vorig jaar ___ wij naar Utrecht.', { goed: 'verhuisden', vorm: 'vtmv' }),
      kofschipStappen('mixen', 'x', 's', true, 'In de keuken ___ ik het beslag.', { goed: 'mixte', vorm: 'vt' }),
      kofschipStappen('reizen', 'z', 's', false, 'In de zomer ___ zij naar Zweden.', { goed: 'reisden', vorm: 'vtmv' }),
      kofschipStappen('geloven', 'v', 'f', false, 'Mijn broertje ___ in Sinterklaas.', { goed: 'geloofde', vorm: 'vt' }),
      kofschipStappen('faxen', 'x', 'k', true, 'De dokter ___ het recept naar de apotheek.', { goed: 'faxte', vorm: 'vt' }),
      kofschipStappen('durven', 'v', 'f', false, 'Jullie ___ niet in de achtbaan.', { goed: 'durfden', vorm: 'vtmv' }),
      kofschipStappen('niezen', 'z', 's', false, 'Door de peper ___ iedereen.', { goed: 'niesde', vorm: 'vt' }),
      kofschipStappen('leven', 'v', 'f', false, 'De ridders ___ in een kasteel.', { goed: 'leefden', vorm: 'vtmv' }),
      kofschipStappen('relaxen', 'x', 's', true, 'Na het toernooi ___ de spelers.', { goed: 'relaxten', vorm: 'vtmv' }),
      kofschipStappen('blozen', 'z', 's', false, 'Bij het toneelstuk ___ ik.', { goed: 'bloosde', vorm: 'vt' }),
      kofschipStappen('beloven', 'v', 'f', false, 'Wij ___ oma een kaartje te sturen.', { goed: 'beloofden', vorm: 'vtmv' }),
    ],
  },

  /* ---------- 3. Meervoud: -den of -ten (Dirk de Drummer) ---------- */
  sterk: {
    titel: 'Meervoud: -den of -ten',
    opdracht: 'Kies -den of -ten.',
    opdrachtTypen: 'Typ het werkwoord in de verleden tijd (meervoud).',
    opdrachtGoud: 'Typ de verleden tijd: eerst bij ik, daarna bij wij, jullie of zij.',
    niveaus: ['-den of -ten kiezen', 'Zelf typen bij wij, jullie, zij', 'Enkelvoud én meervoud'],
    tips: [
      "Wij, jullie of zij? Dan -den of -ten. Haal -en van het hele werkwoord af: z of v → -den, x → -ten.",
      "Meervoud in de verleden tijd: ik-vorm + den of ten. leven → wij leefden. mixen → wij mixten.",
      'Eén persoon: ik-vorm + de of te (ik verfde). Meer personen: er komt een n achter (wij verfden).',
    ],
    vragen: [
      // Brons: -den of -ten kiezen
      { niveau: 1, zin: 'Wij verhuis___ naar een flat.', ww: 'verhuizen', kies: ['den', 'ten'], goed: 'den', vorm: 'uitgangmv' },
      { niveau: 1, zin: 'Jullie verf___ de hele gang.', ww: 'verven', kies: ['den', 'ten'], goed: 'den', vorm: 'uitgangmv' },
      { niveau: 1, zin: 'De kinderen mix___ de verf.', ww: 'mixen', kies: ['den', 'ten'], goed: 'ten', vorm: 'uitgangmv' },
      { niveau: 1, zin: 'Wij reis___ met de boot naar Engeland.', ww: 'reizen', kies: ['den', 'ten'], goed: 'den', vorm: 'uitgangmv' },
      { niveau: 1, zin: 'De koeien graas___ op de dijk.', ww: 'grazen', kies: ['ten', 'den'], goed: 'den', vorm: 'uitgangmv' },
      { niveau: 1, zin: 'Zij geloof___ elkaar niet.', ww: 'geloven', kies: ['ten', 'den'], goed: 'den', vorm: 'uitgangmv' },
      { niveau: 1, zin: 'De secretaresses fax___ de brieven.', ww: 'faxen', kies: ['den', 'ten'], goed: 'ten', vorm: 'uitgangmv' },
      { niveau: 1, zin: 'Wij beef___ van de kou.', ww: 'beven', kies: ['ten', 'den'], goed: 'den', vorm: 'uitgangmv' },
      { niveau: 1, zin: 'De meeuwen zweef___ boven de zee.', ww: 'zweven', kies: ['den', 'ten'], goed: 'den', vorm: 'uitgangmv' },
      { niveau: 1, zin: 'Op vakantie relax___ wij de hele dag.', ww: 'relaxen', kies: ['ten', 'den'], goed: 'ten', vorm: 'uitgangmv' },
      { niveau: 1, zin: 'Jullie nies___ allebei tegelijk.', ww: 'niezen', kies: ['den', 'ten'], goed: 'den', vorm: 'uitgangmv' },
      { niveau: 1, zin: 'De dino’s leef___ miljoenen jaren geleden.', ww: 'leven', kies: ['ten', 'den'], goed: 'den', vorm: 'uitgangmv' },
      // Zilver: zelf typen
      { niveau: 2, zin: 'Wij ___ in de herfstvakantie.', ww: 'verhuizen', goed: 'verhuisden', vorm: 'vtmv' },
      { niveau: 2, zin: 'Mijn ouders ___ de keuken wit.', ww: 'verven', goed: 'verfden', vorm: 'vtmv' },
      { niveau: 2, zin: 'De dj’s ___ de muziek voor het schoolfeest.', ww: 'mixen', goed: 'mixten', vorm: 'vtmv' },
      { niveau: 2, zin: 'Jullie ___ met de trein door Duitsland.', ww: 'reizen', goed: 'reisden', vorm: 'vtmv' },
      { niveau: 2, zin: 'De schapen ___ rustig op de heide.', ww: 'grazen', goed: 'graasden', vorm: 'vtmv' },
      { niveau: 2, zin: 'Wij ___ de juf dat we stil zouden zijn.', ww: 'beloven', goed: 'beloofden', vorm: 'vtmv' },
      { niveau: 2, zin: 'De kinderen ___ niet over de sloot te springen.', ww: 'durven', goed: 'durfden', vorm: 'vtmv' },
      { niveau: 2, zin: 'De twee broers ___ de foto’s naar opa.', ww: 'faxen', goed: 'faxten', vorm: 'vtmv' },
      { niveau: 2, zin: 'Zij ___ van het lachen.', ww: 'blozen', goed: 'bloosden', vorm: 'vtmv' },
      { niveau: 2, zin: 'Wij ___ in een tent op de camping.', ww: 'leven', goed: 'leefden', vorm: 'vtmv' },
      { niveau: 2, zin: 'De spelers ___ na de wedstrijd in het zwembad.', ww: 'relaxen', goed: 'relaxten', vorm: 'vtmv' },
      { niveau: 2, zin: 'Wij ___ allemaal door het stof.', ww: 'niezen', goed: 'niesden', vorm: 'vtmv' },
      { niveau: 2, zin: 'De ballonnen ___ over de stad.', ww: 'zweven', goed: 'zweefden', vorm: 'vtmv' },
      // Goud: enkelvoud én meervoud
      enkelEnMeer('verven', 'Gisteren ___ ik de tafel.', 'verfde', 'Gisteren ___ wij de stoelen.', 'verfden'),
      enkelEnMeer('verhuizen', 'In mei ___ mijn oma.', 'verhuisde', 'In juni ___ mijn ooms.', 'verhuisden'),
      enkelEnMeer('mixen', 'Ik ___ de kleuren rood en geel.', 'mixte', 'Jullie ___ blauw en geel.', 'mixten'),
      enkelEnMeer('reizen', 'Papa ___ naar Amerika.', 'reisde', 'Wij ___ mee.', 'reisden'),
      enkelEnMeer('geloven', 'Ik ___ hem meteen.', 'geloofde', 'Mijn vrienden ___ hem niet.', 'geloofden'),
      enkelEnMeer('beven', 'De hond ___ van angst.', 'beefde', 'De katten ___ ook.', 'beefden'),
      enkelEnMeer('faxen', 'De juf ___ het rooster.', 'faxte', 'De meesters ___ de lijsten.', 'faxten'),
      enkelEnMeer('durven', 'Ik ___ het niet te zeggen.', 'durfde', 'Wij ___ het ook niet.', 'durfden'),
      enkelEnMeer('zweven', 'Het blaadje ___ naar beneden.', 'zweefde', 'De blaadjes ___ door de lucht.', 'zweefden'),
      enkelEnMeer('niezen', 'Opa ___ heel hard.', 'niesde', 'Opa en oma ___ allebei.', 'niesden'),
      enkelEnMeer('relaxen', 'Ik ___ in de zon.', 'relaxte', 'Mijn zussen ___ in de schaduw.', 'relaxten'),
      enkelEnMeer('leven', 'De koning ___ in een paleis.', 'leefde', 'Zijn dienaren ___ in kleine huisjes.', 'leefden'),
    ],
  },

  /* ---------- 4. Voltooid deelwoord met z, v, x (Vera Voorvoegsel) ---------- */
  voltooid: {
    titel: 'Voltooid deelwoord met z, v, x',
    opdracht: 'Kies het goede voltooid deelwoord.',
    opdrachtTypen: 'Typ het voltooid deelwoord.',
    opdrachtGoud: 'Gebruik de categoriekaart: ge- of niet? t of d? Typ daarna het voltooid deelwoord.',
    niveaus: ['t of d kiezen', 'Zelf typen in een zin', 'De categoriekaart in stappen'],
    tips: [
      "Maak het woord langer: de geverfde deur → geverfd, het verhuisde meubel → verhuisd. Bij een x (taxiwoord) schrijf je een t: gemixt.",
      'Begint het werkwoord niet met be-, ge-, ver-, her- of ont-? Dan komt er ge- voor: geverfd. Wel? Dan niet: verhuisd, beloofd, geloofd.',
      "Categoriekaart: 1) voorvoegsel? Dan geen ge-. 2) langermaakwoord: hoor je een d? 3) taxiwoord: x zit in 't kofschip-x → t.",
    ],
    vragen: [
      // Brons: kies uit 2
      { niveau: 1, zin: 'Ik heb de schuur ___.', ww: 'verven', kies: ['geverft', 'geverfd'], goed: 'geverfd', vorm: 'vd' },
      { niveau: 1, zin: 'Wij zijn vorige week ___.', ww: 'verhuizen', kies: ['verhuisd', 'verhuist'], goed: 'verhuisd', vorm: 'vd' },
      { niveau: 1, zin: 'De dj heeft de liedjes ___.', ww: 'mixen', kies: ['gemixd', 'gemixt'], goed: 'gemixt', vorm: 'vd', tip: "De x zit in 't kofschip-x (taxiwoord), dus een t: gemixt." },
      { niveau: 1, zin: 'Opa heeft door heel Europa ___.', ww: 'reizen', kies: ['gereisd', 'gereist'], goed: 'gereisd', vorm: 'vd' },
      { niveau: 1, zin: 'Ik heb altijd in elfjes ___.', ww: 'geloven', kies: ['gegeloofd', 'geloofd'], goed: 'geloofd', vorm: 'vd', tip: 'geloven begint al met ge-. Er komt geen extra ge- voor: geloofd.' },
      { niveau: 1, zin: 'De meester heeft een uitje ___.', ww: 'beloven', kies: ['beloofd', 'beloofdt'], goed: 'beloofd', vorm: 'vd' },
      { niveau: 1, zin: 'Mama heeft het formulier ___.', ww: 'faxen', kies: ['gefaxt', 'gefaxd'], goed: 'gefaxt', vorm: 'vd' },
      { niveau: 1, zin: 'De schapen hebben de hele dag ___.', ww: 'grazen', kies: ['gegraast', 'gegraasd'], goed: 'gegraasd', vorm: 'vd' },
      { niveau: 1, zin: 'Ik heb van schrik ___.', ww: 'beven', kies: ['gebeefd', 'gebeeft'], goed: 'gebeefd', vorm: 'vd' },
      { niveau: 1, zin: 'Heb jij ooit ___ te springen?', ww: 'durven', kies: ['gedurft', 'gedurfd'], goed: 'gedurfd', vorm: 'vd' },
      { niveau: 1, zin: 'Wij hebben lekker ___.', ww: 'relaxen', kies: ['gerelaxt', 'gerelaxd'], goed: 'gerelaxt', vorm: 'vd' },
      { niveau: 1, zin: 'Zij heeft de hele ochtend ___.', ww: 'niezen', kies: ['geniesd', 'geniest'], goed: 'geniesd', vorm: 'vd' },
      { niveau: 1, zin: 'Hij heeft lang in Indonesië ___.', ww: 'leven', kies: ['geleeft', 'geleefd'], goed: 'geleefd', vorm: 'vd' },
      // Zilver: zelf typen in een zin
      { niveau: 2, zin: 'Wij hebben de muur geel ___.', ww: 'verven', goed: 'geverfd', vorm: 'vd' },
      { niveau: 2, zin: 'De familie Jansen is naar Delft ___.', ww: 'verhuizen', goed: 'verhuisd', vorm: 'vd' },
      { niveau: 2, zin: 'Ik heb rood en wit ___ tot roze.', ww: 'mixen', goed: 'gemixt', vorm: 'vd' },
      { niveau: 2, zin: 'Mijn oom heeft met de camper ___.', ww: 'reizen', goed: 'gereisd', vorm: 'vd' },
      { niveau: 2, zin: 'Niemand heeft het verhaal ___.', ww: 'geloven', goed: 'geloofd', vorm: 'vd' },
      { niveau: 2, zin: 'Jij hebt het mij ___!', ww: 'beloven', goed: 'beloofd', vorm: 'vd' },
      { niveau: 2, zin: 'De bakker heeft de bestelling ___.', ww: 'faxen', goed: 'gefaxt', vorm: 'vd' },
      { niveau: 2, zin: 'Heeft de koe al ___?', ww: 'grazen', goed: 'gegraasd', vorm: 'vd' },
      { niveau: 2, zin: 'Ik heb nog nooit zo ___ als bij die film.', ww: 'beven', goed: 'gebeefd', vorm: 'vd' },
      { niveau: 2, zin: 'Wie heeft er ___ om in het meer te zwemmen?', ww: 'durven', goed: 'gedurfd', vorm: 'vd' },
      { niveau: 2, zin: 'Na de musical hebben we ___.', ww: 'relaxen', goed: 'gerelaxt', vorm: 'vd' },
      { niveau: 2, zin: 'Door het stof heb ik de hele dag ___.', ww: 'niezen', goed: 'geniesd', vorm: 'vd' },
      { niveau: 2, zin: 'Hij heeft van schaamte ___.', ww: 'blozen', goed: 'gebloosd', vorm: 'vd' },
      // Goud: de categoriekaart in stappen
      categoriekaart('verven', true, 'd', 'Ik heb het hek ___.', 'geverfd'),
      categoriekaart('verhuizen', false, 'd', 'Mijn vriendin is ___.', 'verhuisd'),
      categoriekaart('mixen', true, 't', 'De bakker heeft het deeg ___.', 'gemixt'),
      categoriekaart('reizen', true, 'd', 'Wij hebben door Frankrijk ___.', 'gereisd'),
      categoriekaart('geloven', false, 'd', 'Ik had het bijna ___.', 'geloofd'),
      categoriekaart('beloven', false, 'd', 'Papa heeft een ijsje ___.', 'beloofd'),
      categoriekaart('faxen', true, 't', 'De school heeft de brief ___.', 'gefaxt'),
      categoriekaart('durven', true, 'd', 'Ik heb het eindelijk ___.', 'gedurfd'),
      categoriekaart('relaxen', true, 't', 'Hebben jullie in de vakantie ___?', 'gerelaxt'),
      categoriekaart('niezen', true, 'd', 'Wie heeft er zo hard ___?', 'geniesd'),
      categoriekaart('leven', true, 'd', 'Mijn overgrootopa heeft lang ___.', 'geleefd'),
      categoriekaart('grazen', true, 'd', 'De paarden hebben buiten ___.', 'gegraasd'),
    ],
  },

  /* ---------- 5. Verleden of voltooid? (Coach Cor) ---------- */
  gebiedend: {
    titel: 'Verleden of voltooid?',
    opdracht: 'Kies de goede vorm. Let op de tijd!',
    opdrachtTypen: 'Typ de goede vorm van het werkwoord. Let op de tijd!',
    opdrachtGoud: 'Welke tijd is het? Typ daarna de goede vorm.',
    niveaus: ['Kies de goede vorm', 'Zelf typen, door elkaar', 'Tijd kiezen + typen'],
    tips: [
      'Staat er hebben of zijn in de zin? Dan het voltooid deelwoord (geverfd, verhuisd). Anders de verleden tijd (verfde, verhuisde).',
      'Verleden tijd: ik-vorm + te of de. Voltooid deelwoord: (ge-) + ik-vorm + t of d. Kijk steeds naar het hele werkwoord zonder -en.',
      'Zoek eerst een vorm van hebben of zijn (heb, heeft, hebben, ben, is, zijn). Gevonden? Voltooide tijd. Niet gevonden? Verleden tijd.',
    ],
    vragen: [
      // Brons: kies de goede vorm
      { niveau: 1, zin: 'Gisteren ___ ik de bank.', ww: 'verven', kies: ['verfde', 'geverfd'], goed: 'verfde', vorm: 'vt' },
      { niveau: 1, zin: 'Ik heb de bank ___.', ww: 'verven', kies: ['verfde', 'geverfd'], goed: 'geverfd', vorm: 'vd' },
      { niveau: 1, zin: 'Wij zijn naar Zeeland ___.', ww: 'verhuizen', kies: ['verhuisde', 'verhuisd'], goed: 'verhuisd', vorm: 'vd' },
      { niveau: 1, zin: 'Vorig jaar ___ mijn zus naar Zeeland.', ww: 'verhuizen', kies: ['verhuisde', 'verhuisd'], goed: 'verhuisde', vorm: 'vt' },
      { niveau: 1, zin: 'De dj ___ de hele avond.', ww: 'mixen', kies: ['mixte', 'gemixt'], goed: 'mixte', vorm: 'vt' },
      { niveau: 1, zin: 'Heb jij de verf al ___?', ww: 'mixen', kies: ['mixte', 'gemixt'], goed: 'gemixt', vorm: 'vd' },
      { niveau: 1, zin: 'Oma ___ dat ze zou komen.', ww: 'beloven', kies: ['beloofde', 'beloofd'], goed: 'beloofde', vorm: 'vt' },
      { niveau: 1, zin: 'Oma heeft het ___.', ww: 'beloven', kies: ['beloofde', 'beloofd'], goed: 'beloofd', vorm: 'vd' },
      { niveau: 1, zin: 'Wij hebben de hele middag ___.', ww: 'relaxen', kies: ['relaxten', 'gerelaxt'], goed: 'gerelaxt', vorm: 'vd' },
      { niveau: 1, zin: 'In Spanje ___ wij elke dag.', ww: 'relaxen', kies: ['relaxten', 'gerelaxt'], goed: 'relaxten', vorm: 'vtmv' },
      { niveau: 1, zin: 'Hij ___ het niet.', ww: 'geloven', kies: ['geloofde', 'geloofd'], goed: 'geloofde', vorm: 'vt' },
      { niveau: 1, zin: 'Zij heeft het niet ___.', ww: 'geloven', kies: ['geloofde', 'geloofd'], goed: 'geloofd', vorm: 'vd' },
      // Zilver: zelf typen, door elkaar
      { niveau: 2, zin: 'Gisteren ___ ik de vogelkooi.', ww: 'verven', goed: 'verfde', vorm: 'vt' },
      { niveau: 2, zin: 'Hebben jullie de kast al ___?', ww: 'verven', goed: 'geverfd', vorm: 'vd' },
      { niveau: 2, zin: 'De buren zijn gisteren ___.', ww: 'verhuizen', goed: 'verhuisd', vorm: 'vd' },
      { niveau: 2, zin: 'In de zomer ___ wij naar het buitenland.', ww: 'reizen', goed: 'reisden', vorm: 'vtmv' },
      { niveau: 2, zin: 'Mijn vader heeft veel ___ voor zijn werk.', ww: 'reizen', goed: 'gereisd', vorm: 'vd' },
      { niveau: 2, zin: 'De kok ___ de saus met een garde.', ww: 'mixen', goed: 'mixte', vorm: 'vt' },
      { niveau: 2, zin: 'Ik heb nog nooit zoveel ___.', ww: 'niezen', goed: 'geniesd', vorm: 'vd' },
      { niveau: 2, zin: 'Tijdens de les ___ Sem drie keer.', ww: 'niezen', goed: 'niesde', vorm: 'vt' },
      { niveau: 2, zin: 'Wij hebben het ___!', ww: 'durven', goed: 'gedurfd', vorm: 'vd' },
      { niveau: 2, zin: 'Vroeger ___ de mensen zonder elektriciteit.', ww: 'leven', goed: 'leefden', vorm: 'vtmv' },
      { niveau: 2, zin: 'De lerares heeft de lijst ___.', ww: 'faxen', goed: 'gefaxt', vorm: 'vd' },
      { niveau: 2, zin: 'De vlinder ___ van bloem naar bloem.', ww: 'zweven', goed: 'zweefde', vorm: 'vt' },
      { niveau: 2, zin: 'Ik heb het jou toch ___?', ww: 'beloven', goed: 'beloofd', vorm: 'vd' },
      // Goud: welke tijd? + typen
      welkeTijd('Gisteren ___ ik mijn kamer blauw.', 'verven', 'verleden tijd', 'verfde', 'vt'),
      welkeTijd('Ik heb mijn kamer blauw ___.', 'verven', 'voltooide tijd', 'geverfd', 'vd'),
      welkeTijd('Vorig jaar ___ wij naar Maastricht.', 'verhuizen', 'verleden tijd', 'verhuisden', 'vtmv'),
      welkeTijd('Mijn juf is naar Maastricht ___.', 'verhuizen', 'voltooide tijd', 'verhuisd', 'vd'),
      welkeTijd('De dj heeft de nummers ___.', 'mixen', 'voltooide tijd', 'gemixt', 'vd'),
      welkeTijd('Op het feest ___ twee dj’s de muziek.', 'mixen', 'verleden tijd', 'mixten', 'vtmv'),
      welkeTijd('Mijn neef heeft een jaar in Australië ___.', 'leven', 'voltooide tijd', 'geleefd', 'vd'),
      welkeTijd('De Romeinen ___ in grote steden.', 'leven', 'verleden tijd', 'leefden', 'vtmv'),
      welkeTijd('Wij hebben op een cruiseschip ___.', 'reizen', 'voltooide tijd', 'gereisd', 'vd'),
      welkeTijd('Mijn opa ___ als zeeman over de oceaan.', 'reizen', 'verleden tijd', 'reisde', 'vt'),
      welkeTijd('Ik ___ niet wat ik zag.', 'geloven', 'verleden tijd', 'geloofde', 'vt'),
      welkeTijd('Hebben jullie het niet ___?', 'durven', 'voltooide tijd', 'gedurfd', 'vd'),
      welkeTijd('De zieke kat ___ de hele nacht.', 'niezen', 'verleden tijd', 'niesde', 'vt'),
      welkeTijd('Na de wedstrijd hebben we ___.', 'relaxen', 'voltooide tijd', 'gerelaxt', 'vd'),
    ],
  },
};

/** Waar de meesters hun vraag over stellen (een Zilver-vraag van een van de kramen). */
export const WERKWOORD_MEESTER = {
  tegenwoordig: { intro: 'Mijn vraag gaat over de ik-vorm en de hij-vorm.', vraag: 'Typ de goede vorm van het werkwoord:' },
  verleden: { intro: "Mijn vraag gaat over de verleden tijd met z, v en x.", vraag: 'Typ het werkwoord in de verleden tijd:' },
  sterk: { intro: 'Mijn vraag gaat over -den en -ten bij wij, jullie en zij.', vraag: 'Typ het werkwoord in de verleden tijd:' },
  voltooid: { intro: 'Mijn vraag gaat over het voltooid deelwoord.', vraag: 'Typ het voltooid deelwoord:' },
  gebiedend: { intro: 'Mijn vraag gaat over verleden tijd of voltooide tijd.', vraag: 'Typ de goede vorm van het werkwoord:' },
};
