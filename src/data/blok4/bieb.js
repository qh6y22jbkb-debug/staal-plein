/*
 * ============================================================
 *  DE BIEB – Staal groep 7, blok 4: de komma
 * ============================================================
 *  Dezelfde Bieb als in blok 3, maar nu oefen je bij elke leesplek de komma.
 *  Uitleg (Staal): De komma geeft een korte rust in de zin. Je schrijft een komma:
 *    - voor een voegwoord (behalve bij en en of)          → soort 'vw'
 *    - bij een opsomming                                   → soort 'op'
 *    - voor of na de naam van iemand die je aanspreekt     → soort 'aa'
 *    - bij directe rede                                    → soort 'dr'
 *  Directe rede: in Staal geldt de ELDA-regel: Eerst Leesteken (de komma), Dan Aanhalingsteken:
 *    ‘Het is goed,’ zegt ze.
 *  Staat er al een vraagteken of uitroepteken? Dan komt er géén komma: ‘Vind je het goed?’ vraagt ze.
 *
 *  Het spel: de zin staat er zonder komma's, als woordblokjes. Het kind klikt op elk woord waar een komma
 *  áchter moet. Is er geen komma nodig? Dan klikt het op "Geen komma nodig". Bij Goud kiest het daarna
 *  bij elke komma waarom hij daar staat.
 *
 *  Zo schrijf je een zin (KOMMA_ZINNEN):
 *    zin:     de zin MET de komma's op de goede plek. Gebruik ‘ en ’ als aanhalingstekens.
 *    soorten: per komma (van links naar rechts) de soort: 'vw', 'op', 'aa' of 'dr'. Geen komma? Dan [].
 *    plek:    bij welke leesplek de zin hoort (Brons en Zilver): 'vw', 'op', 'aa', 'dr' of 'vr'.
 *             Goud-zinnen (niveau 3) horen bij elke leesplek waarvan de soort in de zin zit;
 *             met plek: 'vr' horen ze ook bij de leesplek van het vraagteken.
 *    niveau:  1 = Brons (kort), 2 = Zilver (langer, soms geen komma), 3 = Goud (lang, meer soorten door elkaar)
 *  Gebruik geen woorden met een apostrof (zo’n, dino’s): die lijken op een aanhalingsteken.
 *  Deze inhoud wordt gebruikt als het spel gebouwd is met VITE_WERELD=blok4 (zie src/data/onderdelen.js).
 * ============================================================
 */

export const BIEB = {
  naam: 'De Bieb',
  deurBord: '📚 De Bieb',
  welkom: 'Welkom in de Bieb! Bij elke leesplek oefen je de komma. Waar moet de korte rust in de zin?',
  naarBinnenToets: 'Druk op E om naar de Bieb te gaan',
  naarBinnenTik: 'Tik hier om naar de Bieb te gaan',
  naarBuitenToets: 'Druk op E om naar het schoolplein te gaan',
  naarBuitenTik: 'Tik hier om naar het schoolplein te gaan',
  deurTerugBord: 'Schoolplein',
  wandBord: 'De boekenwereld',
  griezelBord: 'Griezelboeken',
};

export const BIEBKAART = {
  titel: 'Kommakaart',
  teller: '{aantal}/{totaal} Goud',
  medailles: ['', '🥉', '🥈', '🥇'],
  kampioen: '🏆 Kommakampioen!',
  feestTitel: '🏆 Kommakampioen!',
  feestTekst: 'Wauw! Alle leesplekken op Goud. Jij weet precies waar de komma moet!',
  testtoets: '🧪 Testtoets: alle leesplekken in de Bieb op Goud',
};

export const KOMMA_TEKSTEN = {
  zoek: 'Klik op elk woord waar een komma áchter moet.',
  geenKomma: 'Geen komma nodig',
  klaarKnop: 'Klaar ✓',
  nietsGekozen: 'Klik eerst op een woord, of op "Geen komma nodig".',
  welkeReden: 'Waarom staat de komma achter **{woord}**?',
  stap: 'Komma {nr} van {totaal}',
  goedeAntwoord: 'Het goede antwoord is: {zin}',
  teVeel: 'Je hebt een komma te veel gezet. Kijk nog eens: komt er echt een korte rust?',
  teWeinig: 'Er moet nog een komma bij. Lees de zin hardop: waar hoor je een korte rust?',
  welKomma: 'Er moet wél een komma in deze zin. Kijk nog eens goed!',
  vraagteken: 'Staat er al een vraagteken of uitroepteken? Dan komt er géén komma!',
  redenen: { vw: 'voor een voegwoord', op: 'opsomming', aa: 'iemand aanspreken', dr: 'directe rede' },
  tip: {
    vw: 'Voor een voegwoord (maar, want, omdat, dus, terwijl, toen, zodat, hoewel) zet je een komma. Bij en en of niet!',
    op: 'Bij een opsomming zet je een komma tussen de dingen. Voor het laatste ding staat en: appels, peren en bananen.',
    aa: 'Spreek je iemand aan? Dan zet je een komma voor of na de naam: Tim, kom je? Kom je, Tim?',
    dr: 'Directe rede: ELDA! Eerst Leesteken (de komma), Dan Aanhalingsteken: ‘Het is goed,’ zegt ze.',
    vr: 'Staat er al een vraagteken of uitroepteken? Dan komt er géén komma: ‘Vind je het goed?’ vraagt ze.',
    mix: 'Lees de zin hardop. Hoor je een korte rust? Is het een voegwoord, een opsomming, iemand aanspreken of directe rede?',
  },
};

/*
 * De zes leesplekken (de karakters van de Bieb uit blok 3, met een nieuw onderwerp).
 * komma = welke soort je hier oefent ('vr' = vraagteken of uitroepteken bij directe rede, 'mix' = alles door elkaar).
 */
export const BIEB_PLEKKEN = [
  {
    id: 'voegwoord', komma: 'vw', naam: 'Victor Voegwoord', onderwerp: 'komma voor een voegwoord', icoon: '🔗',
    karakter: 'gijs', kleur: '#0ca678',
    niveaus: ['Korte zinnen met een voegwoord', 'Langere zinnen, ook met en en of', 'Alle komma’s + waarom'],
    begroeting: 'Hé! Ik ben Victor Voegwoord. Ik plak zinnen aan elkaar met maar, want en omdat. En daarvoor zet ik een komma!',
    uitleg: [
      { tekst: 'Voor een voegwoord zet je een komma. Voegwoorden zijn bijvoorbeeld maar, want, omdat, dus, terwijl, toen, zodat en hoewel.', voorbeeld: 'Ik ga naar bed**,** want ik ben moe.<br>Tim wil buiten spelen**,** maar het regent.' },
      { tekst: 'Let op: voor en en of zet je géén komma.', voorbeeld: 'Ik lees een boek en mijn zus tekent.<br>Wil je thee of wil je limonade?' },
    ],
  },
  {
    id: 'opsomming', komma: 'op', naam: 'Olga Opsomming', onderwerp: 'komma bij een opsomming', icoon: '📝',
    karakter: 'olga', kleur: '#2f9e44',
    niveaus: ['Korte opsommingen', 'Lange opsommingen, soms geen komma', 'Alle komma’s + waarom'],
    begroeting: 'Hoi! Ik ben Olga Opsomming. Ik maak overal lijstjes van: boeken, strips, tijdschriften en kranten!',
    uitleg: [
      { tekst: 'Noem je een rijtje dingen op? Dan zet je een komma tussen de dingen. Voor het laatste ding staat en, en daar komt geen komma.', voorbeeld: 'Ik koop appels**,** peren en bananen.' },
      { tekst: 'Zijn het maar twee dingen met en ertussen? Dan is er geen komma nodig.', voorbeeld: 'Ik eet een boterham en een appel.' },
    ],
  },
  {
    id: 'aanspreken', komma: 'aa', naam: 'Lies Leeslamp', onderwerp: 'komma bij aanspreken', icoon: '🙋',
    karakter: 'lies', kleur: '#e8590c',
    niveaus: ['Naam vooraan of achteraan', 'Naam in het midden, soms geen komma', 'Alle komma’s + waarom'],
    begroeting: 'Goedendag! Ik ben Lies Leeslamp, de bibliothecaris. Juf, mag ik een boek lenen? Hoor je die rust na juf? Daar staat een komma!',
    uitleg: [
      { tekst: 'Spreek je iemand aan? Dan zet je een komma vóór of ná de naam van die persoon.', voorbeeld: 'Tim**,** kom je eten?<br>Kom je eten**,** Tim?' },
      { tekst: 'Staat de naam in het midden? Dan komt er een komma voor én na de naam. Praat je óver iemand? Dan geen komma.', voorbeeld: 'Weet jij**,** Daan**,** hoe laat het is?<br>Daan weet hoe laat het is.' },
    ],
  },
  {
    id: 'directerede', komma: 'dr', naam: 'Peter Praatwolk', onderwerp: 'komma bij directe rede', icoon: '💬',
    karakter: 'peter', kleur: '#1c7ed6',
    niveaus: ['Wat iemand zegt, vooraan', 'Langere zinnen, soms met een dubbele punt', 'Alle komma’s + waarom'],
    begroeting: 'Hallo! Ik ben Peter Praatwolk. Ik herhaal letterlijk wat iemand zegt. Daar horen aanhalingstekens bij, en vaak een komma!',
    uitleg: [
      { tekst: 'Bij directe rede herhaal je letterlijk wat iemand heeft gezegd. Komt eerst wat iemand zegt? Dan zet je een komma vóór het aanhalingsteken.', voorbeeld: '‘Het is goed**,**’ zegt ze.' },
      { tekst: 'Onthoud ELDA: Eerst Leesteken, Dan Aanhalingsteken.', voorbeeld: '‘Ik heb honger**,**’ roept Tim.' },
      { tekst: 'Staat eerst wie er praat? Dan komt er een dubbele punt, en geen komma.', voorbeeld: 'Mama zegt: ‘Ruim je kamer op.’' },
    ],
  },
  {
    id: 'vraagteken', komma: 'vr', naam: 'Ronja Vraagteken', onderwerp: 'vraagteken of komma?', icoon: '❓',
    karakter: 'ronja', kleur: '#c2255c',
    niveaus: ['Komma of niet?', 'Langere zinnen: komma of niet?', 'Alle komma’s + waarom'],
    begroeting: 'Hoi! Ik ben Ronja Vraagteken. Vind je het goed? vraag ik altijd. Zie je? Na mijn vraagteken komt er geen komma!',
    uitleg: [
      { tekst: 'Staat er bij directe rede al een vraagteken of een uitroepteken? Dan komt er géén komma.', voorbeeld: '‘Vind je het goed?’ vraagt ze.<br>‘Pas op!’ roept papa.' },
      { tekst: 'Eindigt wat iemand zegt gewoon, zonder vraagteken of uitroepteken? Dan wél een komma (ELDA).', voorbeeld: '‘Ik kom ook**,**’ zegt Noor.' },
    ],
  },
  {
    id: 'kommamix', komma: 'mix', naam: 'Bob de Boekenwurm', onderwerp: 'kommamix', icoon: '🐛',
    karakter: 'bob', kleur: '#7048e8',
    niveaus: ['Alle soorten, korte zinnen', 'Alle soorten, langere zinnen', 'Alle komma’s + waarom'],
    begroeting: 'Hallo hallo! Ik ben Bob de Boekenwurm. Ik heb alle boeken gelezen, met alle komma’s erin. Bij mij komt alles door elkaar!',
    uitleg: [
      { tekst: 'Een komma geeft een korte rust in de zin. Je schrijft een komma voor een voegwoord (niet bij en en of), bij een opsomming, bij iemand aanspreken en bij directe rede.', voorbeeld: 'Ik ga, want ik ben moe.<br>appels, peren en bananen<br>Tim, kom je?<br>‘Het is goed,’ zegt ze.' },
    ],
  },
];

/* Hulpjes om zinnen kort op te schrijven. */
const z = (niveau, plek, zin, soorten) => ({ niveau, plek, zin, soorten });

export const KOMMA_ZINNEN = [
  /* ---------- Voegwoord ---------- */
  z(1, 'vw', 'Ik ga naar bed, want ik ben moe.', ['vw']),
  z(1, 'vw', 'Tim wil buiten spelen, maar het regent.', ['vw']),
  z(1, 'vw', 'Wij blijven binnen, omdat het stormt.', ['vw']),
  z(1, 'vw', 'Het was koud, dus ik trok een jas aan.', ['vw']),
  z(1, 'vw', 'Mama kookt, terwijl papa de tafel dekt.', ['vw']),
  z(1, 'vw', 'Ik moest lachen, toen de clown viel.', ['vw']),
  z(1, 'vw', 'Noor oefent elke dag, zodat ze beter wordt.', ['vw']),
  z(1, 'vw', 'Ik heb honger, maar het eten is nog niet klaar.', ['vw']),
  z(1, 'vw', 'Sem rent hard, want hij is te laat.', ['vw']),
  z(1, 'vw', 'De hond blaft, omdat hij de postbode ziet.', ['vw']),
  z(2, 'vw', 'Wij wilden naar het strand, maar onderweg begon het hard te regenen.', ['vw']),
  z(2, 'vw', 'Mila neemt een paraplu mee en ze trekt haar laarzen aan.', []),
  z(2, 'vw', 'Wil je limonade of wil je liever thee?', []),
  z(2, 'vw', 'De juf was trots op de klas, omdat iedereen zijn best had gedaan.', ['vw']),
  z(2, 'vw', 'Ik had mijn huiswerk vergeten, dus ik moest het in de pauze maken.', ['vw']),
  z(2, 'vw', 'Daan speelt gitaar en zijn zus speelt drums.', []),
  z(2, 'vw', 'Het vliegtuig landde veilig, hoewel het heel hard waaide.', ['vw']),
  z(2, 'vw', 'Opa las de krant, terwijl oma in de tuin werkte.', ['vw']),
  z(2, 'vw', 'Ga je mee naar de film of blijf je thuis?', []),
  z(2, 'vw', 'We moesten lang wachten, want de bus had vertraging.', ['vw']),

  /* ---------- Opsomming ---------- */
  z(1, 'op', 'Ik koop appels, peren en bananen.', ['op']),
  z(1, 'op', 'Tim, Noor en Sem spelen samen.', ['op']),
  z(1, 'op', 'In mijn tas zitten een boek, een pen en een appel.', ['op']),
  z(1, 'op', 'Wij hebben een hond, een kat en een konijn.', ['op']),
  z(1, 'op', 'Op de pizza liggen kaas, ham en ananas.', ['op']),
  z(1, 'op', 'De vlag is rood, wit en blauw.', ['op']),
  z(1, 'op', 'Ik speel voetbal, tennis en hockey.', ['op']),
  z(1, 'op', 'Oma bakt koekjes, taart en brood.', ['op']),
  z(1, 'op', 'Op maandag, dinsdag en vrijdag heb ik gym.', ['op']),
  z(1, 'op', 'In de dierentuin zagen we leeuwen, apen en olifanten.', ['op']),
  z(2, 'op', 'Ik neem mijn jas, mijn sjaal, mijn muts en mijn wanten mee.', ['op', 'op']),
  z(2, 'op', 'Fleur, Bram, Yara en Omar zitten in mijn groepje.', ['op', 'op']),
  z(2, 'op', 'In de soep gaan wortels, prei, uien en aardappels.', ['op', 'op']),
  z(2, 'op', 'Ik eet een boterham met kaas en een glas melk.', []),
  z(2, 'op', 'Wij zwommen, speelden en lachten de hele dag.', ['op']),
  z(2, 'op', 'De regenboog is rood, oranje, geel, groen, blauw en paars.', ['op', 'op', 'op', 'op']),
  z(2, 'op', 'Mijn broer en ik fietsen samen naar school.', []),
  z(2, 'op', 'Op het feest waren ballonnen, slingers, taart en limonade.', ['op', 'op']),
  z(2, 'op', 'Zij rende, sprong en dook in het zwembad.', ['op']),
  z(2, 'op', 'Wij hebben spelletjes gedaan en een film gekeken.', []),

  /* ---------- Aanspreken ---------- */
  z(1, 'aa', 'Tim, kom je eten?', ['aa']),
  z(1, 'aa', 'Kom je eten, Tim?', ['aa']),
  z(1, 'aa', 'Juf, mag ik naar de wc?', ['aa']),
  z(1, 'aa', 'Mag ik naar de wc, juf?', ['aa']),
  z(1, 'aa', 'Mama, waar is mijn jas?', ['aa']),
  z(1, 'aa', 'Waar is mijn jas, mama?', ['aa']),
  z(1, 'aa', 'Sanne, wil je de deur dichtdoen?', ['aa']),
  z(1, 'aa', 'Dank je wel, opa!', ['aa']),
  z(1, 'aa', 'Meester, ik ben klaar.', ['aa']),
  z(1, 'aa', 'Goedemorgen, Noor!', ['aa']),
  z(2, 'aa', 'Weet jij, Daan, hoe laat het is?', ['aa', 'aa']),
  z(2, 'aa', 'Daan weet hoe laat het is.', []),
  z(2, 'aa', 'Ik vind, juf, dat dit heel moeilijk is.', ['aa', 'aa']),
  z(2, 'aa', 'Lisa, Fenna wil met je spelen.', ['aa']),
  z(2, 'aa', 'Opa, kunt u mij helpen met mijn huiswerk?', ['aa']),
  z(2, 'aa', 'Kunt u, mevrouw, de deur voor mij openhouden?', ['aa', 'aa']),
  z(2, 'aa', 'Bram zegt tegen Yara dat ze moet opschieten.', []),
  z(2, 'aa', 'Lieve oma, bedankt voor het cadeau!', ['aa']),
  z(2, 'aa', 'Schiet op, Omar, de bus vertrekt zo!', ['aa', 'aa']),
  z(2, 'aa', 'Hé jongens, kijk eens naar die regenboog!', ['aa']),

  /* ---------- Directe rede ---------- */
  z(1, 'dr', '‘Het is goed,’ zegt ze.', ['dr']),
  z(1, 'dr', '‘Ik heb honger,’ roept Tim.', ['dr']),
  z(1, 'dr', '‘De bus komt eraan,’ zegt mama.', ['dr']),
  z(1, 'dr', '‘Wij gaan naar het strand,’ vertelt papa.', ['dr']),
  z(1, 'dr', '‘Ik ben jarig,’ zegt Noor blij.', ['dr']),
  z(1, 'dr', '‘Het regent buiten,’ zucht oma.', ['dr']),
  z(1, 'dr', '‘Doe je jas maar aan,’ zegt de juf.', ['dr']),
  z(1, 'dr', '‘Ik kan al zwemmen,’ vertelt Sem trots.', ['dr']),
  z(1, 'dr', '‘Dat is mijn bal,’ zegt Bram.', ['dr']),
  z(1, 'dr', '‘De pizza is klaar,’ roept de kok.', ['dr']),
  z(2, 'dr', '‘Morgen gaan we met de hele klas naar het museum,’ vertelt de meester.', ['dr']),
  z(2, 'dr', '‘Ik heb mijn huiswerk thuis laten liggen,’ fluistert Daan tegen zijn buurman.', ['dr']),
  z(2, 'dr', 'Mama zegt: ‘Ruim je kamer op.’', []),
  z(2, 'dr', '‘Wij hebben de wedstrijd gewonnen,’ juichen de kinderen.', ['dr']),
  z(2, 'dr', 'De juf zegt: ‘Pak je schrift maar.’', []),
  z(2, 'dr', '‘Kom maar binnen,’ zegt oma, ‘de thee is klaar.’', ['dr', 'dr']),
  z(2, 'dr', '‘Ik heb een nieuwe fiets gekregen,’ vertelt Lotte aan haar vriendin.', ['dr']),
  z(2, 'dr', 'Opa vertelt: ‘Vroeger had ik een paard.’', []),
  z(2, 'dr', '‘Het is tijd om naar binnen te gaan,’ roept de conciërge.', ['dr']),
  z(2, 'dr', '‘Kijk eens,’ zegt Bram, ‘een regenboog!’', ['dr', 'dr']),

  /* ---------- Vraagteken of uitroepteken (geen komma) ---------- */
  z(1, 'vr', '‘Vind je het goed?’ vraagt ze.', []),
  z(1, 'vr', '‘Kom je ook?’ vraagt Tim.', []),
  z(1, 'vr', '‘Pas op!’ roept papa.', []),
  z(1, 'vr', '‘Ik kom ook,’ zegt Noor.', ['dr']),
  z(1, 'vr', '‘Wat is het koud!’ zegt oma.', []),
  z(1, 'vr', '‘Hoe laat is het?’ vraagt Sem.', []),
  z(1, 'vr', '‘Het is acht uur,’ antwoordt mama.', ['dr']),
  z(1, 'vr', '‘Hoera!’ juichen de kinderen.', []),
  z(1, 'vr', '‘Mag ik een koekje?’ vraagt mijn broertje.', []),
  z(1, 'vr', '‘Dat mag wel,’ zegt oma.', ['dr']),
  z(2, 'vr', '‘Waar heb je je jas gelaten?’ vraagt de juf streng.', []),
  z(2, 'vr', '‘Ik weet het niet,’ antwoordt Daan zachtjes.', ['dr']),
  z(2, 'vr', '‘Wat een prachtige tekening!’ roept de meester.', []),
  z(2, 'vr', 'Fleur vraagt: ‘Mag ik naast jou zitten?’', []),
  z(2, 'vr', '‘Wie wil er een ijsje?’ vraagt papa aan de kinderen.', []),
  z(2, 'vr', '‘Ik wil er wel een,’ roept Bram meteen.', ['dr']),
  z(2, 'vr', '‘Stop!’ roept de agent tegen de fietser.', []),
  z(2, 'vr', '‘Mogen wij buiten spelen?’ vragen de kinderen.', []),
  z(2, 'vr', '‘Natuurlijk mogen jullie buiten spelen,’ zegt de juf.', ['dr']),
  z(2, 'vr', '‘Wat ben jij groot geworden!’ zegt tante Els.', []),

  /* ---------- Goud: lange zinnen met meer soorten door elkaar ---------- */
  z(3, 'vr', '‘Tim, kom je eten?’ vraagt mama.', ['aa']),
  z(3, '', '‘Juf, ik heb pen, papier en een liniaal nodig,’ zegt Noor.', ['aa', 'op', 'dr']),
  z(3, '', 'Ik wilde chips, cola en snoep kopen, maar mama zei nee.', ['op', 'vw']),
  z(3, 'vr', '‘Opa, wil je mijn tekening zien?’ vraagt Fleur.', ['aa']),
  z(3, '', 'Sem, wil je de borden, de bekers en de vorken pakken?', ['aa', 'op']),
  z(3, '', '‘Ik heb een appel, een peer en een banaan,’ vertelt Yara.', ['op', 'dr']),
  z(3, '', 'Mama, ik ga naar Bram, want we gaan voetballen.', ['aa', 'vw']),
  z(3, '', '‘Bram, ik kan niet komen, want ik ben ziek,’ zegt Daan.', ['aa', 'vw', 'dr']),
  z(3, '', 'Wij kochten brood, kaas en melk, omdat de koelkast leeg was.', ['op', 'vw']),
  z(3, 'vr', '‘Mag ik meedoen?’ vraagt Lotte, maar niemand hoort haar.', ['vw']),
  z(3, 'vr', '‘Meester, wanneer gaan we naar huis?’ vraagt Omar.', ['aa']),
  z(3, '', 'Noor, Fleur en Yara zingen, terwijl Bram gitaar speelt.', ['op', 'vw']),
  z(3, '', '‘Lieve juf, bedankt voor het mooie jaar,’ zegt de klas.', ['aa', 'dr']),
  z(3, '', 'Weet jij, Daan, waar mijn pen is?', ['aa', 'aa']),
  z(3, 'vr', '‘Wat een mooie bloemen!’ roept oma, want ze is jarig.', ['vw']),
  z(3, '', 'Ik heb mijn tas, mijn jas en mijn sleutels, maar mijn telefoon ben ik kwijt.', ['op', 'vw']),
  z(3, '', '‘Papa, ik ben klaar met eten,’ zegt Bram.', ['aa', 'dr']),
  z(3, 'vr', '‘Kom snel!’ roept Noor, omdat ze een egel ziet.', ['vw']),
  z(3, '', '‘Daan heeft een hond, een kat en een cavia,’ vertelt Sem.', ['op', 'dr']),
  z(3, '', 'Oma, mag ik een koekje, want ik heb honger?', ['aa', 'vw']),
  z(3, 'vr', '‘Hoe heet jij?’ vraagt de nieuwe juf.', []),
  z(3, 'vr', '‘Ik heet Lotte,’ zegt het meisje verlegen.', ['dr']),
  z(3, '', 'Wij gaan naar Parijs, Rome en Londen, omdat papa daar moet werken.', ['op', 'vw']),
  z(3, 'vr', '‘Juf, mag ik de bal, de pionnen en het net pakken?’ vraagt Omar.', ['aa', 'op']),
  z(3, '', '‘Ik vind het eng, maar ik doe het toch,’ zegt Fenna.', ['vw', 'dr']),
  z(3, '', '‘Het is koud, dus trek je jas aan,’ zegt mama.', ['vw', 'dr']),
  z(3, '', 'Meester, de printer doet het niet, dus ik kan niet printen.', ['aa', 'vw']),
];

/** Kinderen die door de Bieb lopen (aanspreken met E) en wat ze zeggen. */
export const BIEB_KINDEREN = {
  namen: ['Saar', 'Milan', 'Nora', 'Bilal'],
  uitspraken: [
    'Sst! In de bieb praten we zachtjes.',
    'ELDA: Eerst Leesteken, Dan Aanhalingsteken. Dat heeft Peter Praatwolk me geleerd!',
    'Voor maar en want zet je een komma. Voor en en of niet!',
    'Appels, peren en bananen: voor het laatste ding staat en. Daar komt geen komma.',
    '‘Vind je het goed?’ vraagt ze. Zie je? Na het vraagteken geen komma!',
    'Tim, kom je spelen? Na de naam staat een komma, omdat ik Tim aanspreek.',
    'Een komma is een korte rust in de zin. Lees de zin maar eens hardop.',
    'Ik lees een griezelboek. Superspannend!',
    'Bij Goud moet je ook zeggen waarom de komma er staat. Lastig, maar leuk!',
    'Weet jij, Saar, waar de strips staan? Hoor je de rust voor en na mijn naam?',
  ],
};
