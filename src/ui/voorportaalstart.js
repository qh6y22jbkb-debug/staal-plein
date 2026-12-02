import { VOORPORTAAL as T } from '../data/voorportaal.js';

/*
 * Opstart van Het Voorportaal: ongeveer 3 seconden "Verbinden met het Staalplein… 100%", daarna de
 * missiekaart met de knop "Start missie" (die klik zet ook geluid en voorlezen aan; browsers willen eerst een klik).
 * Met "Overslaan" ga je meteen naar de missiekaart. Alleen textContent (geen HTML uit gegevens).
 */

const SLEUTEL_RUSTIG = 'staal-minder-beweging'; // per kind bewaard (gaat via de brug mee naar de server)

/** Staat "Minder bewegende effecten" aan? Nog niets gekozen: volg de instelling van de computer. */
export function minderBeweging() {
  let waarde = null;
  try { waarde = localStorage.getItem(SLEUTEL_RUSTIG); } catch { /* geen opslag */ }
  if (waarde === '1') return true;
  if (waarde === '0') return false;
  return Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches);
}

export function zetMinderBeweging(aan) {
  try { localStorage.setItem(SLEUTEL_RUSTIG, aan ? '1' : '0'); } catch { /* geen opslag */ }
}

const el = (tag, klasse, tekst) => {
  const e = document.createElement(tag);
  if (klasse) e.className = klasse;
  if (tekst != null) e.textContent = tekst;
  return e;
};

/**
 * @param missie   { naam, niveauNaam, icoon }
 * @param opStart  wordt aangeroepen na "Start missie" (met { minderBeweging })
 */
export function toonVoorportaalStart(laag, missie, opStart) {
  const scherm = el('div', 'startscherm vp-start');
  const kaart = el('div', 'ss-kaart vp-kaart');
  scherm.append(kaart);
  laag.append(scherm);
  document.body.classList.add('start-open');

  // 1. Verbinden… (ongeveer 3 seconden)
  const titel = el('h1', 'vp-titel', T.naam);
  const tekst = el('p', 'vp-verbinden', `${T.verbinden} 0%`);
  const balk = el('div', 'vp-balk');
  const vul = el('div', 'vp-vul');
  balk.append(vul);
  const overslaan = el('button', 'vp-overslaan', T.overslaan);
  overslaan.type = 'button';
  kaart.append(titel, tekst, balk, overslaan);

  const duur = minderBeweging() ? 900 : 3000;
  const begin = performance.now();
  let klaar = false;
  const stap = () => {
    if (klaar) return;
    const f = Math.min(1, (performance.now() - begin) / duur);
    tekst.textContent = `${T.verbinden} ${Math.round(f * 100)}%`;
    vul.style.width = `${f * 100}%`;
    if (f < 1) requestAnimationFrame(stap);
    else setTimeout(toonMissie, 350);
  };
  requestAnimationFrame(stap);
  overslaan.addEventListener('click', toonMissie);
  overslaan.focus({ preventScroll: true });

  // 2. De missiekaart
  function toonMissie() {
    if (klaar) return;
    klaar = true;
    kaart.replaceChildren();
    const rustig = el('label', 'vp-rustig');
    const vinkje = el('input');
    vinkje.type = 'checkbox';
    vinkje.checked = minderBeweging();
    vinkje.addEventListener('change', () => zetMinderBeweging(vinkje.checked));
    rustig.append(vinkje, ` ${T.minderBeweging}`);
    const knop = el('button', 'ss-knop', `${T.startKnop} ▶`);
    knop.type = 'button';
    kaart.append(
      el('div', 'ss-iconen', missie.icoon || '✨'),
      el('p', 'ss-sub', T.missieKop),
      el('h1', 'vp-missie', missie.naam),
      el('p', 'vp-niveau', `Haal ${missie.niveauNaam}`),
      el('p', '', T.startUitleg),
      knop,
      rustig,
    );
    knop.focus({ preventScroll: true });
    knop.addEventListener('click', () => {
      scherm.classList.add('weg');
      document.body.classList.remove('start-open');
      setTimeout(() => scherm.remove(), 400);
      opStart({ minderBeweging: vinkje.checked });
    });
  }
}

/** Af en toe een korte, zachte glitch in beeld (niet bij "Minder bewegende effecten"). */
export function startGlitches(element) {
  let timer = null;
  const volgende = () => {
    timer = setTimeout(() => {
      if (!minderBeweging()) {
        element.classList.add('vp-glitch');
        setTimeout(() => element.classList.remove('vp-glitch'), 180);
      }
      volgende();
    }, 14000 + Math.random() * 12000);
  };
  volgende();
  return () => clearTimeout(timer);
}
