import { TEKSTEN } from '../data/oefeningen.js';

/**
 * Vaste schermelementen: titel, knoppen rechtsboven (voorlezen, geluid, opnieuw, hulp),
 * de hulpkaart en het tekstwolkje onderin.
 */
export class Hud {
  constructor(laag, isTouch, { voorlezen, geluid }) {
    this.voorlezen = voorlezen;
    this.geluid = geluid;
    laag.insertAdjacentHTML('beforeend', `
      <div class="titel">${TEKSTEN.pleinTitel ?? 'Schoolplein De Bunders'}</div>
      <div class="hud-rechts">
        <div class="hud-knoppen">
          <button type="button" class="rond" data-knop="kast" title="Kledingkast (K)" aria-label="Kledingkast">👕</button>
          <button type="button" class="rond" data-knop="voorlezen"></button>
          <button type="button" class="rond" data-knop="geluid"></button>
          <button type="button" class="rond" data-knop="opnieuw" title="${TEKSTEN.opnieuwKnop}" aria-label="${TEKSTEN.opnieuwKnop}">↺</button>
          <button type="button" class="rond" data-knop="hulp" title="Hulp" aria-label="Hulp">?</button>
        </div>
        <div class="hulp">
          <h2>Zo speel je</h2>
          <ul>
            ${isTouch
              ? '<li>🕹️ Lopen en draaien: <b>joystick</b></li>'
              : '<li>🚶 Lopen: <b>↑</b> of <b>W</b> (terug: <b>↓</b>)</li><li>↪️ Draaien: <b>← →</b> of <b>A D</b></li>'}
            <li>⬆️ Springen: <b>${isTouch ? 'Spring-knop' : 'spatie'}</b></li>
            <li>💬 Praten: <b>${isTouch ? 'tik op het wolkje' : 'E'}</b></li>
            <li>👆 ${isTouch ? 'Tik' : 'Klik'} op de grond: loop erheen</li>
            <li>👕 Kledingkast: <b>${isTouch ? 'knop 👕' : 'K'}</b></li>
            <li>💃 Dansen: <b>${isTouch ? 'knop Dans' : 'M'}</b>${isTouch ? '' : ' (lang = dansmenu)'}</li>
            <li class="hulp-vervoer">🚲 Op- en afstappen: <b>${isTouch ? 'knop 🚲' : 'V'}</b></li>
          </ul>
        </div>
      </div>
      <div class="wolkje"></div>
    `);
    this.hulp = laag.querySelector('.hulp');
    this.wolkje = laag.querySelector('.wolkje');
    this.knopVoorlezen = laag.querySelector('[data-knop="voorlezen"]');
    this.knopGeluid = laag.querySelector('[data-knop="geluid"]');
    this.opWolkjeKlik = null;
    this.opOpnieuw = null;
    this.wolkje.setAttribute('role', 'button');
    this.wolkje.addEventListener('click', () => this.opWolkjeKlik?.());

    // Hulpkaart staat open bij de start en gaat vanzelf dicht na 25 seconden.
    this.hulpTimer = setTimeout(() => this.hulp.classList.add('dicht'), 25000);

    laag.querySelector('.hud-knoppen').addEventListener('click', (e) => {
      const knop = e.target.closest('button');
      if (!knop) return;
      switch (knop.dataset.knop) {
        case 'voorlezen':
          this.voorlezen.aan = !this.voorlezen.aan;
          if (this.voorlezen.aan) this.voorlezen.zeg('Voorlezen staat aan.');
          break;
        case 'geluid':
          this.geluid.aan = !this.geluid.aan;
          this.geluid.plop();
          break;
        case 'kast':
          this.opKast?.();
          break;
        case 'opnieuw':
          this.vraagOpnieuw(laag);
          break;
        case 'hulp':
          clearTimeout(this.hulpTimer);
          this.hulp.classList.toggle('dicht');
          break;
        default:
      }
      this.zetKnoppen();
      knop.blur(); // anders vangt de knop de spatiebalk
    });
    if (!this.voorlezen.beschikbaar) this.knopVoorlezen.hidden = true;
    this.zetKnoppen();
  }

  zetKnoppen() {
    const v = this.voorlezen.aan;
    this.knopVoorlezen.textContent = v ? '🗣️' : '🤐';
    this.knopVoorlezen.title = v ? TEKSTEN.voorlezenAan : TEKSTEN.voorlezenUit;
    this.knopVoorlezen.setAttribute('aria-pressed', v);
    this.knopVoorlezen.classList.toggle('uit', !v);
    const g = this.geluid.aan;
    this.knopGeluid.textContent = g ? '🔊' : '🔇';
    this.knopGeluid.title = g ? TEKSTEN.geluidAan : TEKSTEN.geluidUit;
    this.knopGeluid.setAttribute('aria-pressed', g);
    this.knopGeluid.classList.toggle('uit', !g);
  }

  /** Vraagt eerst of je het echt zeker weet. */
  vraagOpnieuw(laag) {
    const el = document.createElement('div');
    el.className = 'bevestig-achtergrond';
    el.innerHTML = `
      <div class="bevestig" role="alertdialog">
        <p>${TEKSTEN.opnieuwVraag}</p>
        <div>
          <button type="button" class="nee">${TEKSTEN.opnieuwNee}</button>
          <button type="button" class="ja">${TEKSTEN.opnieuwJa}</button>
        </div>
      </div>`;
    laag.appendChild(el);
    document.body.classList.add('bevestig-open');
    const sluit = () => { el.remove(); document.body.classList.remove('bevestig-open'); };
    el.querySelector('.nee').addEventListener('click', sluit);
    el.querySelector('.ja').addEventListener('click', () => { sluit(); this.opOpnieuw?.(); });
    el.querySelector('.nee').focus();
  }

  /** Korte melding bovenin (bijv. "Muntje gevonden! 3 van de 15"). */
  toonMelding(tekst) {
    if (!this.melding) {
      this.melding = document.createElement('div');
      this.melding.className = 'melding';
      document.body.appendChild(this.melding);
    }
    this.melding.textContent = tekst;
    this.melding.classList.remove('zichtbaar');
    void this.melding.offsetWidth;
    this.melding.classList.add('zichtbaar');
    clearTimeout(this.meldingTimer);
    this.meldingTimer = setTimeout(() => this.melding.classList.remove('zichtbaar'), 2600);
  }

  /** Titel linksboven (bijv. "Leergroep 3"). Zonder tekst: weer de gewone titel. */
  zetTitel(tekst) {
    const el = document.querySelector('.titel');
    if (!el) return;
    this.standaardTitel ??= el.textContent;
    el.textContent = tekst || this.standaardTitel;
  }

  verbergMelding() {
    clearTimeout(this.meldingTimer);
    this.melding?.classList.remove('zichtbaar');
  }

  toonWolkje(tekst) {
    if (tekst === this.wolkjeTekst) return;
    this.wolkjeTekst = tekst;
    if (tekst) {
      this.wolkje.textContent = tekst;
      this.wolkje.classList.add('zichtbaar');
    } else {
      this.wolkje.classList.remove('zichtbaar');
    }
  }
}
