import { SPEL_TEKSTEN, MUNTEN, MUNT_TEKSTEN } from '../data/oefeningen.js';
import { confetti } from '../ui/confetti.js';
import { voortgang } from '../voortgang.js';

export const VRAGEN_PER_RONDE = 8;

/** Kiest n willekeurige elementen uit een lijst (zonder dubbele). */
export function kiesWillekeurig(lijst, n) {
  const kopie = [...lijst];
  for (let i = kopie.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [kopie[i], kopie[j]] = [kopie[j], kopie[i]];
  }
  return kopie.slice(0, n);
}

export function willekeurig(lijst) {
  return lijst[Math.floor(Math.random() * lijst.length)];
}

export function sterren(n) {
  return '★'.repeat(n) + '☆'.repeat(3 - n);
}

/**
 * 8 vragen tot en met een niveau. Bij 2 of 3 sterren komt ongeveer 5/8 van het gekozen
 * niveau zelf en de rest van de makkelijkere niveaus.
 */
export function kiesOpNiveau(vragen, niveau) {
  const pool = vragen.filter((v) => (v.niveau ?? 1) <= niveau);
  const precies = pool.filter((v) => (v.niveau ?? 1) === niveau);
  const aantalPrecies = niveau === 1 ? VRAGEN_PER_RONDE : Math.min(precies.length, 5);
  const gekozen = kiesWillekeurig(precies, aantalPrecies);
  const rest = kiesWillekeurig(pool.filter((v) => !gekozen.includes(v)), VRAGEN_PER_RONDE - gekozen.length);
  return kiesWillekeurig([...gekozen, ...rest], VRAGEN_PER_RONDE);
}

/** Maakt van **tekst** een gekleurd stukje. */
export function opmaak(tekst) {
  return tekst.replace(/\*\*(.+?)\*\*/g, '<mark>$1</mark>');
}

/** Maakt een element met klasse en (optioneel) inhoud. */
export function el(tag, klasse, html) {
  const e = document.createElement(tag);
  if (klasse) e.className = klasse;
  if (html != null) e.innerHTML = html;
  return e;
}

/**
 * Basis voor alle minispellen: het venster, de voortgangsbolletjes,
 * vriendelijke hints bij een fout en confetti bij een goed antwoord.
 *
 * Een spel maakt een subklasse en vult in:
 *   maakVragen()        → lijst met vragen voor deze ronde
 *   toonVraag(vraag)    → zet de vraag in this.inhoud
 *   toets(e)            → (optioneel) toetsenbord
 */
export class Minispel {
  constructor({ laag, kraam, data, opKlaar, opSluiten, geluid, voorlezen, beloon, muntenTotaal, voortgang: eigenVoortgang, wereld }) {
    this.wereld = wereld ?? null; // 'werkwoorden', 'spelling', 'bieb' of 'rekenen' (voor het leerkrachtportaal)
    this.voortgang = eigenVoortgang ?? voortgang; // rekenspellen hebben een eigen voortgang
    this.muntenTotaal = muntenTotaal;
    this.voorlezen = voorlezen;
    this.beloon = beloon; // (aantal, vanElement, label) → munten naar de teller
    this.laag = laag;
    this.kraam = kraam;
    this.data = data;
    this.opKlaar = opKlaar;
    this.opSluiten = opSluiten;
    this.geluid = geluid;
    this.toetsLuisteraar = (e) => this.verwerkToets(e);
  }

  /** Opent het spel met eerst het niveaukeuzescherm. */
  start() {
    window.addEventListener('keydown', this.toetsLuisteraar);
    this.toonNiveauKeuze();
  }

  /** Hoogste niveau dat open is: eerst 1 ster, dan 2, dan 3. */
  get hoogsteOpen() {
    return Math.min(3, this.voortgang.niveau(this.kraam.data.id) + 1);
  }

  /** Hoe een niveau heet: ★★☆ (taalspellen) of bijv. 🥈 Zilver (rekenspellen). */
  niveauTeken(n) {
    return sterren(n);
  }

  /** Aantal vragen in een ronde. */
  get aantalVragen() {
    return VRAGEN_PER_RONDE;
  }

  toonNiveauKeuze() {
    this.kiesModus = true;
    this.wachtOpVolgende = false;
    const open = this.hoogsteOpen;
    let vorige = open;
    try { vorige = Number(localStorage.getItem(`staal-niveau-${this.kraam.data.id}`)) || open; } catch { /* geen opslag */ }
    vorige = Math.min(vorige, open);
    this.bouwVenster(false);
    this.opdrachtEl.textContent = SPEL_TEKSTEN.kiesNiveau;
    const rij = el('div', 'ms-niveaus');
    this.niveauKnoppen = [1, 2, 3].map((n) => {
      const opSlot = n > open;
      const tekst = opSlot
        ? SPEL_TEKSTEN.niveauOpSlot.replace('{sterren}', this.niveauTeken(n - 1))
        : this.data.niveaus?.[n - 1] ?? '';
      const knop = el('button', `ms-niveau${n === vorige ? ' vorige' : ''}${opSlot ? ' op-slot' : ''}`, `
        <span class="ms-sterren">${this.niveauTeken(n)}</span>
        <span class="ms-niveau-tekst">${tekst}</span>
        ${opSlot ? '<span class="ms-slot" aria-hidden="true">🔒</span>' : `<span class="sneltoets">${n}</span>`}`);
      knop.type = 'button';
      knop.disabled = opSlot;
      if (opSlot) knop.setAttribute('aria-label', `${n} sterren: ${tekst}`);
      knop.addEventListener('click', () => this.beginRonde(n));
      rij.appendChild(knop);
      return knop;
    });
    this.inhoud.appendChild(rij);
    this.niveauKnoppen[vorige - 1].focus({ preventScroll: true });
  }

  beginRonde(niveau) {
    if (niveau > this.hoogsteOpen) return; // nog op slot
    this.kiesModus = false;
    this.niveau = niveau;
    try { localStorage.setItem(`staal-niveau-${this.kraam.data.id}`, niveau); } catch { /* geen opslag */ }
    this.nr = 0;
    this.inEenKeer = 0;
    this.foutDezeVraag = false;
    this.wachtOpVolgende = false;
    // Munten en bonussen van deze ronde.
    this.pogingen = 0;
    this.rondeFouten = 0;
    this.reeks = 0;
    this.verdiendAntwoorden = 0;
    this.verdiendReeks = 0;
    this.foutLabels = []; // welke vragen fout gingen (voor het leerkrachtportaal van Meester Jop)
    this.vragen = this.maakVragen();
    this.bouwVenster(true);
    this.volgendeVraag();
  }

  /** Standaard: 8 vragen tot en met het gekozen niveau, met de nadruk op het gekozen niveau zelf. */
  maakVragen() {
    return kiesOpNiveau(this.data.vragen, this.niveau);
  }

  bouwVenster(metVoortgang) {
    this.venster?.remove();
    this.venster = el('div', 'minispel');
    this.venster.style.setProperty('--kraamkleur', this.kraam.stijl.bord);
    this.venster.innerHTML = `
      <div class="ms-kaart ms-${this.kraam.data.id}">
        <header class="ms-kop">
          <span class="ms-icoon">${this.kraam.data.icoon}</span>
          <h2>${this.data.titel}${metVoortgang ? ` <span class="ms-kop-sterren">${this.niveauTeken(this.niveau)}</span>` : ''}</h2>
          ${this.voorlezen?.beschikbaar ? '<button type="button" class="ms-lees" title="Lees voor" aria-label="Lees voor">🔊</button>' : ''}
          <button type="button" class="ms-stop">✕ ${SPEL_TEKSTEN.stoppen}</button>
        </header>
        <div class="ms-voortgang">${metVoortgang ? '<span></span>'.repeat(this.aantalVragen) : ''}</div>
        <p class="ms-opdracht">${(this.niveau >= 2 && metVoortgang && this.data.opdrachtTypen) || this.data.opdracht}</p>
        <div class="ms-inhoud"></div>
        <div class="ms-feedback" aria-live="polite"></div>
      </div>`;
    this.laag.appendChild(this.venster);
    this.kaart = this.venster.querySelector('.ms-kaart');
    this.inhoud = this.venster.querySelector('.ms-inhoud');
    this.feedback = this.venster.querySelector('.ms-feedback');
    this.opdrachtEl = this.venster.querySelector('.ms-opdracht');
    this.bolletjes = [...this.venster.querySelectorAll('.ms-voortgang span')];
    this.venster.querySelector('.ms-stop').addEventListener('click', () => this.sluit());
    this.venster.querySelector('.ms-lees')?.addEventListener('click', () => this.leesVraagVoor(true));
  }

  volgendeVraag() {
    if (this.nr >= this.aantalVragen) {
      this.klaar();
      return;
    }
    this.foutDezeVraag = false;
    this.wachtOpVolgende = false;
    this.feedback.className = 'ms-feedback';
    this.feedback.innerHTML = '';
    this.bolletjes.forEach((b, i) => b.classList.toggle('nu', i === this.nr));
    this.inhoud.innerHTML = '';
    this.toonVraag(this.vragen[this.nr], this.nr);
    // Eerste vraag: opdracht + vraag voorlezen. Daarna alleen de vraag.
    if (this.nr === 0) this.leesVraagVoor();
    else if (this.voorleesTekst()) this.voorlezen?.zeg(this.voorleesTekst());
  }

  /** Wat er voorgelezen wordt bij een vraag. Spellen kunnen dit aanpassen. */
  voorleesTekst() {
    return '';
  }

  /** Leest de opdracht en de vraag voor (de luidsprekerknop werkt ook als voorlezen uit staat). */
  leesVraagVoor(altijd = false) {
    const tekst = this.kiesModus ? SPEL_TEKSTEN.kiesNiveau : `${this.opdrachtEl.textContent} ${this.voorleesTekst()}`;
    this.voorlezen?.zeg(tekst, { altijd });
  }

  /** Munten voor dit goede antwoord (fout kost nooit iets). */
  muntenVoorAntwoord() {
    const basis = MUNTEN.perNiveau[this.niveau - 1] ?? MUNTEN.perNiveau.at(-1);
    const factor = this.pogingen === 0 ? 1 : this.pogingen === 1 ? MUNTEN.tweedePoging : MUNTEN.latereKeer;
    return Math.round(basis * factor);
  }

  /** Goed antwoord: confetti, geluidje, munten, korte uitleg en een knop "Volgende". */
  goed(uitlegHtml = '', { automatisch = false } = {}) {
    if (!this.foutDezeVraag) this.inEenKeer++;
    const verdiend = this.muntenVoorAntwoord();
    // Reeks: goede antwoorden op rij, in één keer goed.
    let reeksBonus = 0;
    if (this.pogingen === 0) {
      this.reeks++;
      if (this.reeks % MUNTEN.reeksLengte === 0) reeksBonus = MUNTEN.reeksBonus;
    } else {
      this.reeks = 0;
    }
    this.pogingen = 0;
    this.bolletjes[this.nr]?.classList.add('goed');
    this.bolletjes[this.nr]?.classList.remove('nu');
    this.nr++;
    this.geluid?.goed();
    confetti(automatisch ? 40 : 90);
    this.feedback.className = 'ms-feedback ms-goed';
    this.feedback.innerHTML = `<span><b>${willekeurig(SPEL_TEKSTEN.goed)}</b> ${uitlegHtml}</span>`;
    if (verdiend > 0) {
      const badge = el('span', 'ms-munt-badge', `<span class="munt" aria-hidden="true"></span>+${verdiend}`);
      this.feedback.firstChild.append(' ', badge);
      this.verdiendAntwoorden += verdiend;
      this.beloon?.(verdiend, badge, `+${verdiend}`);
    }
    if (reeksBonus) {
      this.verdiendReeks += reeksBonus;
      const label = MUNT_TEKSTEN.reeks.replace('{aantal}', this.reeks).replace('{bonus}', reeksBonus);
      setTimeout(() => this.beloon?.(reeksBonus, this.bolletjes[this.nr - 1] ?? this.feedback, label), 450);
    }
    if (!automatisch) this.voorlezen?.zeg(this.feedback.querySelector('b').textContent);
    if (automatisch) return;
    const knop = el('button', 'ms-volgende', this.nr >= this.aantalVragen ? 'Klaar! ▶' : 'Volgende ▶');
    knop.type = 'button';
    knop.addEventListener('click', () => this.volgendeVraag());
    this.feedback.appendChild(knop);
    this.wachtOpVolgende = true;
    knop.focus({ preventScroll: true });
  }

  /** Fout antwoord: nooit straffen, wel een vriendelijke hint. Daarna nog een poging. */
  fout(hintHtml) {
    if (!this.foutDezeVraag) {
      const label = this.foutLabel();
      if (label && !this.foutLabels?.includes(label)) this.foutLabels?.push(label);
    }
    this.foutDezeVraag = true;
    this.pogingen++;
    this.rondeFouten++;
    this.reeks = 0;
    this.geluid?.bijna();
    this.feedback.className = 'ms-feedback ms-bijna';
    void this.feedback.offsetWidth;
    this.feedback.classList.add('ms-wiebel');
    this.feedback.innerHTML = `<span><b>${SPEL_TEKSTEN.bijna}</b> ${hintHtml}</span>`;
    this.voorlezen?.zeg(this.feedback.innerHTML.replace(/<s>.*?<\/s>/g, 'dat woord'));
  }

  /** Korte tekst voor de vraag die fout ging (het woord of de zin). Spellen kunnen dit aanpassen. */
  foutLabel() {
    const v = this.vragen?.[this.nr];
    const tekst = (x) => (typeof x === 'string' && x.trim() ? x : null);
    const ruw = tekst(this.w?.woord) ?? tekst(v?.goed) ?? tekst(v?.woord) ?? tekst(v?.hele) ?? tekst(v?.ww)
      ?? tekst(v?.zin) ?? tekst(v?.vraag) ?? tekst(v?.som) ?? tekst(v);
    if (!ruw) return null;
    return ruw.replace(/<[^>]*>/g, '').replace(/\*\*/g, '').replace(/_{2,}/g, '…').replace(/\s+/g, ' ').trim().slice(0, 60) || null;
  }

  /** Meldt de ronde aan Meester Jop (alleen als het spel daar draait; anders gebeurt er niets). */
  meldRonde() {
    try {
      window.meesterJop?.meld({
        onderdeel: this.kraam.data.naam ?? this.data.titel,
        niveau: this.niveau,
        goed: this.inEenKeer,
        totaal: this.aantalVragen,
        // kraam: welke kraam (voor de missies in het voorportaal van Meester Jop)
        details: { wereld: this.wereld ?? undefined, kraam: this.kraam?.data?.id ?? undefined, fouten: this.foutLabels ?? [] },
      });
    } catch { /* niet in Meester Jop */ }
  }

  klaar() {
    this.meldRonde();
    this.wachtOpVolgende = false;
    this.geluid?.klaar();
    this.voorlezen?.zeg(SPEL_TEKSTEN.klaarTitel);
    confetti(160);
    // Eigen eindtekst van een spel geldt alleen voor de klik-versie (1 ster).
    const eigen = this.niveau >= 2 && this.data.opdrachtTypen ? null : this.data.klaarTekst;
    const tekst = (eigen ?? SPEL_TEKSTEN.klaarTekst).replace('{aantal}', this.inEenKeer).replace('{totaal}', this.aantalVragen);
    this.kaart.querySelector('.ms-opdracht')?.remove();
    this.inhoud.innerHTML = `
      <div class="ms-klaar">
        <div class="ms-klaar-icoon">${this.kraam.data.icoon}</div>
        <h3>${SPEL_TEKSTEN.klaarTitel}</h3>
        <p>${tekst}</p>
        ${this.overzichtHtml()}
        <div class="ms-klaar-knoppen">
          <button type="button" class="ms-opnieuw">↻ ${SPEL_TEKSTEN.opnieuw}</button>
          <button type="button" class="ms-ander">${this.niveauTeken(this.niveau)} ${SPEL_TEKSTEN.anderNiveau}</button>
          <button type="button" class="ms-terug">${this.data.terugTekst ?? SPEL_TEKSTEN.terug} ▶</button>
        </div>
      </div>`;
    this.feedback.className = 'ms-feedback';
    this.feedback.innerHTML = '';
    this.inhoud.querySelector('.ms-opnieuw').addEventListener('click', () => this.opnieuw());
    this.inhoud.querySelector('.ms-ander').addEventListener('click', () => { this.stopSpel?.(); this.toonNiveauKeuze(); });
    const terug = this.inhoud.querySelector('.ms-terug');
    terug.addEventListener('click', () => this.sluit());
    terug.focus({ preventScroll: true });
    if (this.foutloos) {
      const label = MUNT_TEKSTEN.foutloos.replace('{bonus}', MUNTEN.foutloosBonus);
      setTimeout(() => this.beloon?.(MUNTEN.foutloosBonus, this.inhoud.querySelector('.ms-foutloos') ?? this.inhoud, label), 500);
    }
    const openVoor = this.hoogsteOpen;
    let extra = this.opKlaar?.(this.kraam, { niveau: this.niveau, inEenKeer: this.inEenKeer }) ?? '';
    if (this.hoogsteOpen > openVoor) {
      extra = `${SPEL_TEKSTEN.niveauVrij.replace('{sterren}', this.niveauTeken(this.hoogsteOpen))}${extra ? `<br>${extra}` : ''}`;
    }
    if (extra) this.inhoud.querySelector('.ms-klaar p').insertAdjacentHTML('afterend', `<p class="ms-stempel-bericht">${extra}</p>`);
  }

  /** Overzicht van de ronde: goede antwoorden, munten, bonussen en het nieuwe totaal. */
  overzichtHtml() {
    const T = MUNT_TEKSTEN;
    this.foutloos = this.rondeFouten === 0;
    const bonus = this.foutloos ? MUNTEN.foutloosBonus : 0;
    const totaalNa = (this.muntenTotaal?.() ?? 0) + bonus;
    const rij = (icoon, label, waarde, klasse = '') => `<div class="${klasse}"><span>${icoon} ${label}</span><b>${waarde}</b></div>`;
    return `
      <div class="ms-overzicht">
        <h4>${T.overzichtTitel}</h4>
        ${rij('✅', T.goedeAntwoorden, `${this.aantalVragen} van ${this.aantalVragen}`)}
        ${rij('⭐', T.inEenKeer, this.inEenKeer)}
        ${rij('<span class="munt klein" aria-hidden="true"></span>', T.muntenAntwoorden, `+${this.verdiendAntwoorden}`)}
        ${rij('🔥', T.reeksBonus, this.verdiendReeks ? `+${this.verdiendReeks}` : '–')}
        ${rij('🏅', T.foutloosBonus, bonus ? `+${bonus}` : '–', bonus ? 'ms-foutloos' : '')}
        ${rij('💰', T.totaal, `<span class="munt" aria-hidden="true"></span> ${totaalNa} ${T.munten}`, 'ms-totaal')}
      </div>`;
  }

  opnieuw() {
    this.stopSpel?.();
    this.beginRonde(this.niveau);
  }

  sluit() {
    this.voorlezen?.stop();
    this.stopSpel?.();
    window.removeEventListener('keydown', this.toetsLuisteraar);
    this.venster?.remove();
    this.venster = null;
    this.opSluiten?.();
  }

  verwerkToets(e) {
    if (e.code === 'Escape') {
      e.preventDefault();
      this.sluit();
      return;
    }
    if (this.kiesModus) {
      const n = Minispel.cijfer(e);
      if (n >= 0 && n < 3) this.niveauKnoppen[n].click();
      return;
    }
    if (this.wachtOpVolgende && (e.code === 'Enter' || e.code === 'Space' || e.code === 'NumpadEnter')) {
      e.preventDefault();
      this.volgendeVraag();
      return;
    }
    if (e.target?.tagName === 'INPUT') return; // tijdens het typen geen sneltoetsen
    this.toets?.(e);
  }

  /** Invoerveld met knop "Controleer" (voor de 3-sterrenniveaus). */
  maakInvoer(opControleer, breed = false) {
    const rij = el('form', 'ms-invoer-rij');
    const invoer = el('input', `ms-invoer${breed ? ' breed' : ''}`);
    Object.assign(invoer, { type: 'text', autocomplete: 'off', spellcheck: false, placeholder: SPEL_TEKSTEN.typHier });
    invoer.setAttribute('autocapitalize', 'off');
    invoer.setAttribute('autocorrect', 'off');
    const knop = el('button', 'ms-controleer', `${SPEL_TEKSTEN.controleer} ✓`);
    knop.type = 'submit';
    rij.append(invoer, knop);
    rij.addEventListener('submit', (e) => {
      e.preventDefault();
      const waarde = invoer.value.trim().toLowerCase().replace(/^-/, '');
      if (waarde) opControleer(waarde);
      if (!invoer.disabled) invoer.focus();
    });
    setTimeout(() => invoer.focus({ preventScroll: true }), 50);
    return { rij, invoer, knop };
  }

  /** Toets 1, 2, 3, 4 → index 0..3 (of -1). */
  static cijfer(e) {
    const m = /^(?:Digit|Numpad)([1-9])$/.exec(e.code);
    return m ? Number(m[1]) - 1 : -1;
  }
}
