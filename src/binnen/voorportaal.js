import * as THREE from 'three';
import { canvasTextuur } from '../wereld/helpers.js';
import { Botsing } from '../wereld/botsing.js';
import { bouwKraam, UITERLIJK } from '../wereld/kramen.js';
import { bouwSpellingkraam } from './spellingkramen.js';
import { bouwLosseLeesplek } from './bieb.js';
import { KRAMEN } from '../data/oefeningen.js';
import { SPELLING_LOKALEN } from '../data/spelling.js';
import { BIEB_PLEKKEN } from '../data/bieb.js';
import { VOORPORTAAL as T } from '../data/voorportaal.js';

/*
 * Het Voorportaal (Meester Jop): een lichte, digitale ruimte met maar één kraam: de missie die de
 * leerkracht heeft gekozen. De kraam is precies dezelfde als op het plein (zelfde bouwcode, zelfde
 * karakter, zelfde spel). Achter de kraam staat een lichtpoort; die is dicht tot de missie gehaald is.
 * Licht voor een Chromebook: geen schaduwen, weinig objecten, eenvoudige materialen.
 * "Minder bewegende effecten": geen zwevende blokjes en letters (de glitch zit in src/ui/voorportaalstart.js).
 */

export const VOORPORTAAL_GRENZEN = { minX: -9, maxX: 9, minZ: -7.6, maxZ: 9 };
const KRAAM_Z = -1.6;
const POORT_Z = -7.2;
const BLAUW = 0x74c0fc;

/** Zoek de kraam van de missie in de databestanden van het spel en bouw hem met de gewone bouwcode. */
function bouwMissieKraam(groep, botsing, missie) {
  if (missie.wereld === 'werkwoorden') {
    const data = KRAMEN.find((k) => k.id === missie.kraam);
    if (data && UITERLIJK[data.id]) return bouwKraam(groep, botsing, data, UITERLIJK[data.id], 0, KRAAM_Z, 0);
  }
  if (missie.wereld === 'spelling') {
    const lokaal = SPELLING_LOKALEN.find((l) => l.id === missie.kraam && !l.uit);
    if (lokaal) return bouwSpellingkraam(groep, botsing, lokaal, 0, KRAAM_Z, 0);
  }
  if (missie.wereld === 'bieb') {
    const plek = BIEB_PLEKKEN.find((p) => p.id === missie.kraam);
    if (plek) return bouwLosseLeesplek(groep, botsing, plek, 0, KRAAM_Z - 0.4, 0);
  }
  return null;
}

/** Vloer: zacht oplichtende rasterlijnen op wit. */
function rasterTextuur() {
  const t = canvasTextuur(256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#f7fbff';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = 'rgba(116,192,252,0.55)';
    ctx.lineWidth = 3;
    ctx.strokeRect(0, 0, w, h);
    ctx.strokeStyle = 'rgba(116,192,252,0.22)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(w / 2, 0); ctx.lineTo(w / 2, h);
    ctx.moveTo(0, h / 2); ctx.lineTo(w, h / 2);
    ctx.stroke();
  });
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(40, 40);
  t.anisotropy = 4;
  return t;
}

/** Een bord met tekst (canvas), leesbaar van voren. */
function tekstBord(regels, breedte, hoogte, { kleur = '#1864ab', achter = 'rgba(255,255,255,0.88)', rand = '#74c0fc', groot = 64 } = {}) {
  const px = 512;
  const tex = canvasTextuur(px, Math.round(px * hoogte / breedte), (ctx, w, h) => {
    ctx.fillStyle = achter;
    ctx.beginPath();
    ctx.roundRect(4, 4, w - 8, h - 8, 28);
    ctx.fill();
    ctx.lineWidth = 6;
    ctx.strokeStyle = rand;
    ctx.stroke();
    ctx.fillStyle = kleur;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const n = regels.length;
    regels.forEach((r, i) => {
      const maat = i === 0 ? groot * 0.62 : groot;
      ctx.font = `${i === 0 ? 600 : 800} ${maat}px system-ui, sans-serif`;
      let m = maat;
      while (ctx.measureText(r).width > w - 50 && m > 18) { m -= 2; ctx.font = `${i === 0 ? 600 : 800} ${m}px system-ui, sans-serif`; }
      ctx.fillText(r, w / 2, h * ((i + 0.5) / n) + (i === 0 ? 6 : 0));
    });
  });
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(breedte, hoogte), new THREE.MeshBasicMaterial({ map: tex, transparent: true }));
  mesh.userData.geenKlik = true;
  return mesh;
}

/** Een losse letter of een woordje als zwevend kaartje (voor de sfeer). */
function letterKaartje(tekst) {
  const tex = canvasTextuur(128, 128, (ctx, w, h) => {
    ctx.font = `800 ${tekst.length > 2 ? 34 : 76}px system-ui, sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = 'rgba(77,171,247,0.75)';
    ctx.fillText(tekst, w / 2, h / 2 + 4);
  });
  const m = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 1.1), new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, side: THREE.DoubleSide }));
  m.userData.geenKlik = true;
  return m;
}

export class Voorportaal {
  /**
   * @param missie   { kraam, naam, wereld, niveau, niveauNaam } (van Meester Jop, via de brug)
   * @param opties   { minderBeweging }
   */
  constructor(missie, { minderBeweging = false } = {}) {
    this.soort = 'voorportaal';
    this.missie = missie;
    this.minderBeweging = minderBeweging;
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0xf4f9ff);
    this.scene.fog = new THREE.Fog(0xf4f9ff, 16, 42);
    this.botsing = new Botsing(VOORPORTAAL_GRENZEN);
    this.blokkers = [];
    this.kramen = [];
    this.eigen = [];
    this.tijd = 0;
    this.opbouw = null; // de kraam wordt uit lichtblokjes opgebouwd
    this.poortOpen = false;

    this.scene.add(new THREE.HemisphereLight(0xffffff, 0xcfe4f7, 2.4));
    const zon = new THREE.DirectionalLight(0xffffff, 1.2);
    zon.position.set(6, 14, 10);
    this.scene.add(zon);

    this.groep = new THREE.Group();
    this.scene.add(this.groep);
    this.bouwVloer();
    this.bouwRand();
    this.bouwPoort();
    this.kraam = bouwMissieKraam(this.groep, this.botsing, missie);
    if (this.kraam) {
      this.kramen.push(this.kraam);
      this.bouwGloed();
      this.bouwMissiebord();
      this.kraam.groep.visible = false; // pas zichtbaar na de opbouw
    }
    this.bouwZwevers();

    this.startPlek = new THREE.Vector3(0, 0, 6.5);
    this.startRichting = Math.PI; // kijkt naar de kraam
    this.deurTerug = new THREE.Vector3(0, 0, POORT_Z + 0.6);
  }

  mat(opties, Soort = THREE.MeshBasicMaterial) {
    const m = new Soort(opties);
    this.eigen.push(m);
    return m;
  }

  bouwVloer() {
    this.vloerTex = rasterTextuur();
    const vloer = new THREE.Mesh(new THREE.PlaneGeometry(160, 160), this.mat({ map: this.vloerTex }));
    vloer.rotation.x = -Math.PI / 2;
    this.groep.add(vloer);
  }

  /** De rand van het looppad: een zacht lichtende lijn (botsing via de grenzen van de ruimte). */
  bouwRand() {
    const { minX, maxX, minZ, maxZ } = VOORPORTAAL_GRENZEN;
    const lijn = this.mat({ color: BLAUW, transparent: true, opacity: 0.55 });
    const strook = (b, d, x, z) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(b, 0.04, d), lijn);
      m.position.set(x, 0.02, z);
      this.groep.add(m);
    };
    strook(maxX - minX, 0.12, 0, maxZ);
    strook(maxX - minX, 0.12, 0, minZ);
    strook(0.12, maxZ - minZ, minX, (minZ + maxZ) / 2);
    strook(0.12, maxZ - minZ, maxX, (minZ + maxZ) / 2);
  }

  /** De lichtpoort achter de kraam: twee zuilen, een boog en een doorzichtig scherm met een slotje. */
  bouwPoort() {
    const g = new THREE.Group();
    g.position.set(0, 0, POORT_Z);
    this.groep.add(g);
    const zuil = this.mat({ color: 0xd0ebff });
    const H = 6.6; // hoog genoeg om boven de kraam uit te komen
    for (const x of [-2.6, 2.6]) {
      const z = new THREE.Mesh(new THREE.BoxGeometry(0.5, H, 0.5), zuil);
      z.position.set(x, H / 2, 0);
      g.add(z);
      this.botsing.voegDoosToe(x - 0.3, x + 0.3, POORT_Z - 0.3, POORT_Z + 0.3, H, { massief: true });
    }
    const boog = new THREE.Mesh(new THREE.BoxGeometry(5.7, 0.5, 0.5), zuil);
    boog.position.set(0, H + 0.2, 0);
    g.add(boog);
    const randLicht = this.mat({ color: BLAUW, transparent: true, opacity: 0.8 });
    for (const x of [-2.33, 2.33]) {
      const l = new THREE.Mesh(new THREE.BoxGeometry(0.06, H - 0.3, 0.56), randLicht);
      l.position.set(x, (H - 0.3) / 2, 0);
      g.add(l);
    }
    // Het scherm (dicht): doorzichtig lichtblauw.
    this.scherm = new THREE.Mesh(new THREE.PlaneGeometry(4.6, H - 0.3), this.mat({ color: 0xd0ebff, transparent: true, opacity: 0.45, side: THREE.DoubleSide, depthWrite: false }));
    this.scherm.position.set(0, (H - 0.3) / 2, 0.02);
    this.scherm.userData.geenKlik = true;
    g.add(this.scherm);
    // Slotje en tekst bovenin, boven de kraam uit.
    this.slotBord = tekstBord(['🔒', T.poortDicht], 4.4, 1.3, { kleur: '#1864ab', achter: 'rgba(255,255,255,0.8)', rand: 'rgba(116,192,252,0.9)', groot: 40 });
    this.slotBord.position.set(0, H + 1.15, 0.05); // boven op de boog
    g.add(this.slotBord);
    this.poortGroep = g;
    // Zolang de poort dicht is, kun je er niet door (en achter de poort houdt de ruimte op).
    this.botsing.voegDoosToe(-2.4, 2.4, POORT_Z - 0.2, POORT_Z + 0.25, 6.6, { massief: true });
    this.poortDoos = this.botsing.dozen.at(-1);
  }

  /**
   * Missie gehaald: de poort gaat open. Het scherm licht op en wordt een heldere doorgang,
   * het slotje wordt "De poort is open!" en je kunt er doorheen lopen.
   * Bij "Minder bewegende effecten" gaat hij meteen open, zonder flits.
   */
  openPoort() {
    if (this.poortOpen) return;
    this.poortOpen = true;
    const i = this.botsing.dozen.indexOf(this.poortDoos);
    if (i >= 0) this.botsing.dozen.splice(i, 1);
    // Nieuw bord bovenop de boog.
    this.poortGroep.remove(this.slotBord);
    this.slotBord.geometry.dispose();
    this.slotBord.material.map?.dispose();
    this.slotBord.material.dispose();
    this.slotBord = tekstBord(['✨', T.poortOpen], 4.4, 1.3, { kleur: '#0b7285', achter: 'rgba(255,255,255,0.92)', rand: '#66d9e8', groot: 46 });
    this.slotBord.position.set(0, 6.6 + 1.15, 0.05);
    this.poortGroep.add(this.slotBord);
    // Het scherm wordt een lichte doorgang (wit met een zachte gloed eromheen).
    this.scherm.material.color.set(0xffffff);
    const tex = canvasTextuur(128, 256, (ctx, w, h) => {
      const r = ctx.createRadialGradient(w / 2, h * 0.55, 4, w / 2, h * 0.55, h * 0.55);
      r.addColorStop(0, 'rgba(255,255,255,1)');
      r.addColorStop(0.6, 'rgba(197,246,250,0.85)');
      r.addColorStop(1, 'rgba(116,192,252,0)');
      ctx.fillStyle = r;
      ctx.fillRect(0, 0, w, h);
    });
    this.licht = new THREE.Mesh(new THREE.PlaneGeometry(7, 9), this.mat({ map: tex, transparent: true, depthWrite: false }));
    this.licht.position.set(0, 3.2, 0.1);
    this.licht.userData.geenKlik = true;
    this.poortGroep.add(this.licht);
    // Een lichtpad over de vloer naar de poort.
    const pad = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 5.2), this.mat({ color: 0xc5f6fa, transparent: true, opacity: 0.7, depthWrite: false }));
    pad.rotation.x = -Math.PI / 2;
    pad.position.set(0, 0.035, POORT_Z + 2.6);
    pad.userData.geenKlik = true;
    this.groep.add(pad);
    this.pad = pad;
    this.poortOpenTijd = this.tijd;
  }

  /** Loopt de speler door de open poort? */
  isDoorPoort(p) {
    return this.poortOpen && p.z < POORT_Z + 0.35 && Math.abs(p.x) < 2.2;
  }

  /** Lichte gloed onder en rond de kraam. */
  bouwGloed() {
    const tex = canvasTextuur(128, 128, (ctx, w, h) => {
      const r = ctx.createRadialGradient(w / 2, h / 2, 6, w / 2, h / 2, w / 2);
      r.addColorStop(0, 'rgba(116,192,252,0.55)');
      r.addColorStop(1, 'rgba(116,192,252,0)');
      ctx.fillStyle = r;
      ctx.fillRect(0, 0, w, h);
    });
    const gloed = new THREE.Mesh(new THREE.PlaneGeometry(8, 7), this.mat({ map: tex, transparent: true, depthWrite: false }));
    gloed.rotation.x = -Math.PI / 2;
    gloed.position.set(0, 0.03, KRAAM_Z);
    gloed.userData.geenKlik = true;
    this.groep.add(gloed);
    this.gloed = gloed;
  }

  /** Zwevend bord boven de kraam: Jouw missie: … – haal … */
  bouwMissiebord() {
    const m = this.missie;
    this.bord = tekstBord([T.missieKop, `${m.naam} – haal ${m.niveauNaam}`], 5.4, 1.5, { groot: 58 });
    this.bord.position.set(0, 5.35, KRAAM_Z + 0.2);
    this.groep.add(this.bord);
  }

  /** "Minder bewegende effecten" aan of uit tijdens het spelen (vanuit de hulp rechtsboven). */
  zetMinderBeweging(aan) {
    this.minderBeweging = aan;
    if (!aan && !this.zwevers.length) this.bouwZwevers(true);
    for (const z of this.zwevers) z.visible = !aan;
  }

  /** Zwevende doorzichtige blokjes en losse letters (rustig draaiend). */
  bouwZwevers(toch = false) {
    this.zwevers ??= [];
    if (this.minderBeweging && !toch) return;
    const blokMat = this.mat({ color: 0xa5d8ff, transparent: true, opacity: 0.35, depthWrite: false });
    const geo = new THREE.BoxGeometry(0.7, 0.7, 0.7);
    const woorden = ['a', 'k', 's', 'z', 'v', 'x', 'ij', ',', 'ei', 'de', 'te', '’'];
    let zaad = 7;
    const rnd = () => { zaad = (zaad * 9301 + 49297) % 233280; return zaad / 233280; };
    for (let i = 0; i < 22; i++) {
      const hoek = rnd() * Math.PI * 2;
      const afstand = 11 + rnd() * 10;
      const obj = i % 2 ? new THREE.Mesh(geo, blokMat) : letterKaartje(woorden[i % woorden.length]);
      obj.position.set(Math.cos(hoek) * afstand, 1.2 + rnd() * 6, Math.sin(hoek) * afstand * 0.8 - 2);
      obj.userData.geenKlik = true;
      obj.userData.zweef = { fase: rnd() * 6, snel: 0.2 + rnd() * 0.3, y: obj.position.y };
      this.groep.add(obj);
      this.zwevers.push(obj);
    }
  }

  /**
   * De kraam verschijnt: lichtblokjes vliegen naar de kraam toe, daarna staat hij er.
   * Bij "Minder bewegende effecten" verschijnt hij meteen.
   */
  startOpbouw() {
    if (!this.kraam || this.opbouw) return;
    if (this.minderBeweging) { this.kraam.groep.visible = true; this.opbouw = { klaar: true }; return; }
    const AANTAL = 70;
    const geo = new THREE.BoxGeometry(0.22, 0.22, 0.22);
    const mat = this.mat({ color: BLAUW, transparent: true, opacity: 0.9 });
    const blokjes = new THREE.InstancedMesh(geo, mat, AANTAL);
    blokjes.userData.geenKlik = true;
    const van = [], naar = [];
    for (let i = 0; i < AANTAL; i++) {
      const h = (i / AANTAL) * Math.PI * 2;
      van.push(new THREE.Vector3(Math.cos(h) * (6 + (i % 5)), 6 + (i % 7), KRAAM_Z + Math.sin(h) * 5));
      naar.push(new THREE.Vector3(((i * 37) % 40) / 10 - 2, ((i * 53) % 34) / 10 + 0.1, KRAAM_Z + ((i * 17) % 26) / 10 - 1.3));
    }
    this.groep.add(blokjes);
    this.opbouw = { begin: performance.now(), duur: 1.6, blokjes, van, naar, geo, klaar: false };
  }

  updateOpbouw(dt) {
    const o = this.opbouw;
    if (!o || o.klaar) return;
    // In echte tijd (niet per beeldje), zodat het op elke computer even lang duurt.
    const f = Math.min(1, (performance.now() - o.begin) / 1000 / o.duur);
    const zacht = 1 - (1 - f) ** 3;
    const m = new THREE.Matrix4();
    const p = new THREE.Vector3();
    for (let i = 0; i < o.van.length; i++) {
      p.lerpVectors(o.van[i], o.naar[i], Math.min(1, zacht * (1 + (i % 4) * 0.08)));
      m.makeTranslation(p.x, p.y, p.z);
      o.blokjes.setMatrixAt(i, m);
    }
    o.blokjes.instanceMatrix.needsUpdate = true;
    if (f > 0.8 && !this.kraam.groep.visible) {
      this.kraam.groep.visible = true;
      this.kraam.groep.scale.setScalar(0.85);
    }
    if (this.kraam.groep.visible) this.kraam.groep.scale.setScalar(Math.min(1, 0.85 + Math.max(0, f - 0.8) * 0.75));
    if (f >= 1) {
      o.blokjes.material.opacity = Math.max(0, 0.9 - ((performance.now() - o.begin) / 1000 - o.duur) * 2.5);
      if (o.blokjes.material.opacity <= 0) {
        this.groep.remove(o.blokjes);
        o.geo.dispose();
        o.blokjes.dispose();
        this.kraam.groep.scale.setScalar(1);
        o.klaar = true;
      }
    }
  }

  /** Bij de poort? (E of tikken: dicht → een melding, open → naar het plein) */
  isBijDeurTerug(p) {
    return Math.hypot(p.x - this.deurTerug.x, p.z - this.deurTerug.z) < 2.4;
  }

  update(dt, t, spelerPos) {
    this.tijd += dt;
    this.updateOpbouw(dt);
    for (const k of this.kramen) k.update(dt, t, spelerPos);
    if (this.bord) this.bord.position.y = 5.35 + (this.minderBeweging ? 0 : Math.sin(this.tijd * 1.2) * 0.08);
    if (this.gloed) this.gloed.material.opacity = this.minderBeweging ? 0.9 : 0.75 + Math.sin(this.tijd * 1.6) * 0.15;
    if (this.poortOpen) {
      // Eerst een korte, zachte opgloei (ongeveer 1 seconde), daarna rustig ademend licht.
      const f = this.minderBeweging ? 1 : Math.min(1, (this.tijd - this.poortOpenTijd) / 1.1);
      const adem = this.minderBeweging ? 0 : Math.sin(this.tijd * 1.8) * 0.06;
      this.scherm.material.opacity = 0.45 + f * 0.4 + adem;
      this.licht.material.opacity = f * (0.9 + adem);
      this.licht.scale.setScalar(0.6 + f * 0.4);
    }
    for (const z of this.zwevers) {
      const s = z.userData.zweef;
      z.rotation.y += dt * s.snel;
      z.rotation.x += dt * s.snel * 0.4;
      z.position.y = s.y + Math.sin(this.tijd * s.snel * 2 + s.fase) * 0.3;
    }
  }

  dispose() {
    this.kraam?.opruimen?.();
    this.scene.traverse((o) => {
      if (!o.isMesh) return;
      o.geometry?.dispose();
      const materialen = Array.isArray(o.material) ? o.material : [o.material];
      for (const m of materialen) { m?.map?.dispose(); m?.dispose(); }
    });
    this.vloerTex?.dispose();
    this.scene.clear();
  }
}
