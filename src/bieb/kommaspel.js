import { Minispel, el, kiesWillekeurig, opmaak, VRAGEN_PER_RONDE } from '../minispellen/basis.js';
import { KOMMA_TEKSTEN as T, KOMMA_ZINNEN } from '../data/blok4/bieb.js';
import { biebvoortgang } from '../biebvoortgang.js';
import { kommaWoorden, kommaPlekken, kommaGoed, kommaZinnenVoor } from './komma.js';
import '../ui/minispellen.css';

const REDENEN = ['vw', 'op', 'aa', 'dr'];

/**
 * Het kommaspel van de Bieb (blok 4). De zin staat er zonder komma's als woordblokjes.
 *   🥉 Brons  = korte zinnen: klik op het woord waar een komma achter moet
 *   🥈 Zilver = langere zinnen, soms meer komma's, soms is er geen komma nodig
 *   🥇 Goud   = lange zinnen met meer soorten door elkaar; daarna kies je bij elke komma waarom hij er staat
 */
export class KommaSpel extends Minispel {
  constructor(opties) {
    super({ ...opties, voortgang: biebvoortgang });
    this.plek = opties.kraam.data;
  }

  niveauTeken(n) { return ['🥉 Brons', '🥈 Zilver', '🥇 Goud'][n - 1] ?? ''; }

  maakVragen() {
    const pool = kommaZinnenVoor(KOMMA_ZINNEN, this.plek, this.niveau);
    return kiesWillekeurig(pool, Math.min(VRAGEN_PER_RONDE, pool.length));
  }

  get aantalVragen() { return this.vragen?.length || VRAGEN_PER_RONDE; }

  beginRonde(niveau) {
    super.beginRonde(niveau);
    if (this.kiesModus || !this.opdrachtEl) return;
    this.opdrachtEl.textContent = niveau === 3 ? `${T.zoek} Kies daarna bij elke komma waarom hij er staat.` : T.zoek;
  }

  /** Mag het kind zeggen dat er geen komma nodig is? (Zilver en Goud, en altijd bij het vraagteken en de mix) */
  get geenKnopZichtbaar() {
    return this.niveau >= 2 || this.plek.komma === 'vr' || this.plek.komma === 'mix';
  }

  toonVraag(zin) {
    this.zin = zin;
    this.woorden = kommaWoorden(zin.zin);
    this.goedeNrs = kommaPlekken(zin.zin);
    this.gekozen = new Set();
    this.fouten = 0;
    this.beantwoord = false;
    this.redenKnoppen = null;
    this.inhoud.innerHTML = '';
    this.stapEl = el('div', 'ww-stap'); // alleen bij Goud: welke komma en waarom
    this.stapEl.hidden = true;
    this.zinEl = el('div', 'bb-zin km-zin');
    this.knoppenRij = el('div', 'ww-keuzes bb-knoppen');
    this.inhoud.append(this.stapEl, this.zinEl, this.knoppenRij);
    this.blokken = this.woorden.map((w, i) => {
      const stuk = el('span', 'km-stuk');
      if (w.voor) stuk.append(el('span', 'bb-teken km-voor', w.voor));
      const knop = el('button', 'bb-woord');
      knop.type = 'button';
      knop.textContent = w.woord;
      knop.addEventListener('click', () => this.wissel(i));
      const komma = el('span', 'km-komma', ',');
      komma.setAttribute('aria-hidden', 'true');
      stuk.append(knop, komma);
      if (w.na) stuk.append(el('span', 'bb-teken km-na', w.na));
      this.zinEl.append(stuk);
      return { knop, komma };
    });
    const klaar = el('button', 'ww-keuze bb-klaar', T.klaarKnop);
    klaar.type = 'button';
    klaar.addEventListener('click', () => this.controleer());
    this.knoppenRij.append(klaar);
    if (this.geenKnopZichtbaar) {
      const geen = el('button', 'ww-keuze bb-geen', T.geenKomma);
      geen.type = 'button';
      geen.addEventListener('click', () => this.controleer(true));
      this.knoppenRij.append(geen);
    }
  }

  wissel(nr) {
    if (this.beantwoord) return;
    if (this.gekozen.has(nr)) this.gekozen.delete(nr); else this.gekozen.add(nr);
    const { knop, komma } = this.blokken[nr];
    knop.classList.toggle('gekozen', this.gekozen.has(nr));
    komma.classList.toggle('te-zien', this.gekozen.has(nr));
    this.geluid?.plop?.();
  }

  voorleesTekst() { return this.zin?.zin ?? ''; }

  /** De hele zin met de komma's op de goede plek (voor de hint na twee fouten). */
  get heleZin() { return this.zin.zin; }

  tipVoorZin() {
    const s = this.zin.soorten;
    if (!s.length) return this.plek.komma === 'vr' || /[?!]’/.test(this.zin.zin) ? T.tip.vr : T.tip[this.plek.komma] ?? T.tip.mix;
    return T.tip[s[0]] ?? T.tip.mix;
  }

  controleer(geen = false) {
    if (this.beantwoord) return;
    if (!geen && !this.gekozen.size) {
      this.feedback.className = 'ms-feedback';
      this.feedback.innerHTML = `<span>${T.nietsGekozen}</span>`;
      return;
    }
    const keuze = geen ? [] : [...this.gekozen];
    if (!kommaGoed(this.zin.zin, keuze)) {
      this.fouten++;
      let hint;
      if (geen) hint = T.welKomma;
      else if (!this.goedeNrs.length) hint = /[?!]’/.test(this.zin.zin) ? T.tip.vr : T.teVeel;
      else if (keuze.some((n) => !this.goedeNrs.includes(n))) hint = T.teVeel;
      else hint = T.teWeinig;
      const hulp = this.fouten >= 2 ? `<br>${this.tipVoorZin()}<br>${T.goedeAntwoord.replace('{zin}', `<b>${this.heleZin}</b>`)}` : '';
      this.fout(`${hint}${hulp}`);
      return;
    }
    // Goed: de komma's komen op hun plek te staan.
    this.blokken.forEach(({ knop, komma }, i) => {
      knop.classList.remove('gekozen');
      knop.disabled = true;
      komma.classList.toggle('te-zien', this.goedeNrs.includes(i));
      komma.classList.toggle('goed', this.goedeNrs.includes(i));
    });
    this.knoppenRij.querySelectorAll('button').forEach((b) => { b.disabled = true; });
    if (this.niveau === 3 && this.goedeNrs.length) {
      this.redenNr = 0;
      this.geluid?.plop?.();
      this.feedback.className = 'ms-feedback ms-goed';
      this.feedback.innerHTML = '<span><b>Goed!</b> Waarom staan de komma’s daar?</span>';
      setTimeout(() => {
        if (!this.venster) return;
        this.feedback.className = 'ms-feedback';
        this.feedback.innerHTML = '';
        this.toonReden();
      }, 900);
      return;
    }
    this.beantwoord = true;
    this.goed(this.uitleg());
  }

  /* ---------- Goud: waarom staat de komma daar? ---------- */

  toonReden() {
    this.fouten = 0;
    const nr = this.goedeNrs[this.redenNr];
    this.blokken.forEach(({ knop }, i) => knop.classList.toggle('bb-doel', i === nr));
    const totaal = this.goedeNrs.length;
    const vraag = opmaak(T.welkeReden.replace('{woord}', this.woorden[nr].woord));
    this.stapEl.hidden = false;
    this.stapEl.innerHTML = totaal > 1 ? `${T.stap.replace('{nr}', this.redenNr + 1).replace('{totaal}', totaal)}: ${vraag}` : vraag;
    this.knoppenRij.innerHTML = '';
    this.redenKnoppen = REDENEN.map((r, i) => {
      const knop = el('button', 'ww-keuze ws-keuze', `<span class="sneltoets">${i + 1}</span>${T.redenen[r]}`);
      knop.type = 'button';
      knop.addEventListener('click', () => this.kiesReden(r, knop));
      this.knoppenRij.append(knop);
      return knop;
    });
  }

  kiesReden(r, knop) {
    if (this.beantwoord) return;
    const goed = this.zin.soorten[this.redenNr];
    if (r !== goed) {
      this.fouten++;
      knop.disabled = true;
      const hulp = this.fouten >= 2 ? `<br>${T.tip[goed]}` : '';
      this.fout(`Kijk nog eens naar de woorden rond de komma.${hulp}`);
      return;
    }
    knop.classList.add('goed');
    this.redenKnoppen.forEach((k) => { k.disabled = true; });
    if (this.redenNr < this.goedeNrs.length - 1) {
      this.geluid?.plop?.();
      setTimeout(() => {
        if (!this.venster) return;
        this.redenNr++;
        this.toonReden();
      }, 700);
      return;
    }
    this.beantwoord = true;
    this.blokken.forEach(({ knop: k }) => k.classList.remove('bb-doel'));
    this.goed(this.uitleg(true));
  }

  uitleg(metRedenen = false) {
    const zin = `<mark>${this.zin.zin}</mark>`;
    if (!this.zin.soorten.length) return `${zin}<br>${/[?!]’/.test(this.zin.zin) ? T.tip.vr : 'Geen komma nodig.'}`;
    if (!metRedenen) return zin;
    return `${zin}<br>${this.zin.soorten.map((s) => T.redenen[s]).join(' · ')}`;
  }

  toets(e) {
    if (this.beantwoord) return;
    if (this.redenKnoppen && this.knoppenRij.contains(this.redenKnoppen[0])) {
      const i = Minispel.cijfer(e);
      if (i >= 0 && i < this.redenKnoppen.length && !this.redenKnoppen[i].disabled) this.redenKnoppen[i].click();
      return;
    }
    if (e.code === 'Enter' || e.code === 'NumpadEnter') {
      e.preventDefault();
      this.controleer();
    }
  }
}
