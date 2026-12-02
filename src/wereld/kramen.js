import * as THREE from 'three';
import { mat, doos, cilinder, kegel, bol, canvasTextuur, tekstTextuur } from './helpers.js';
import { KRAMEN, WINKEL } from '../data/oefeningen.js';
import { Karakter, STIJLEN } from '../karakters.js';
import { LEESKRAAM } from '../data/leeskaartjes.js';

// Uiterlijk per kraam (kleuren, karakters, versiering). Ook gebruikt door het voorportaal (src/binnen/voorportaal.js).
export const UITERLIJK = {
  kofschip: { kleur: 0x8b3a2b, luifel: ['#d9473e', '#ffffff'], bord: '#d9473e', stem: 0.7, karakters: ['kapitein'], versier: versierPiraat },
  taarten: { kleur: 0xf3a6c0, luifel: ['#f783ac', '#fff0f6'], bord: '#e64980', stem: 1.25, karakters: ['tessa'], versier: versierTaarten },
  drummer: { kleur: 0x2a6fb5, luifel: ['#1c7ed6', '#ffd43b'], bord: '#1c7ed6', stem: 0.9, karakters: ['dirk'], versier: versierDrums },
  voorvoegsel: { kleur: 0x8d5bd6, luifel: ['#9c36b5', '#ffffff'], bord: '#9c36b5', stem: 1.35, karakters: ['vera'], versier: versierLetters },
  poffertjes: { kleur: 0xff8a2a, luifel: ['#fd7e14', '#ffffff'], bord: '#e8590c', stem: 1, stemmen: { 'Peter Persoonsvorm': 0.75, 'Olga Onderwerp': 1.35 }, karakters: ['peter', 'olga'], versier: versierPoffertjes },
  ijs: { kleur: 0x38d9a9, luifel: ['#12b886', '#e6fcf5'], bord: '#0ca678', stem: 1.1, karakters: ['gijs'], versier: versierIjs },
  // Werkwoordenwereld (herhalingsblok): bekende karakters met een nieuw onderwerp, plus Coach Cor.
  sterk: { kleur: 0x2a6fb5, luifel: ['#1c7ed6', '#ffd43b'], bord: '#1c7ed6', stem: 0.9, karakters: ['dirk'], versier: versierDrums },
  tegenwoordig: { kleur: 0xf3a6c0, luifel: ['#f783ac', '#fff0f6'], bord: '#e64980', stem: 1.25, karakters: ['tessa'], versier: versierTaarten },
  verleden: { kleur: 0x8b3a2b, luifel: ['#d9473e', '#ffffff'], bord: '#d9473e', stem: 0.7, karakters: ['kapitein'], versier: versierPiraat },
  voltooid: { kleur: 0x8d5bd6, luifel: ['#9c36b5', '#ffffff'], bord: '#9c36b5', stem: 1.35, karakters: ['vera'], versier: versierLetters },
  gebiedend: { kleur: 0x2f9e44, luifel: ['#2f9e44', '#ffffff'], bord: '#2b8a3e', stem: 0.85, karakters: ['cor'], versier: versierSport },
};

// Werkwoordenwereld: vier kramen in de U, de vijfde op de plek van de Leeskraam (links bij de ingang).
const HOEKEN_WERKWOORD = [205, 250, 295, 340];
const LOSSE_PLEK = { x: -14, z: 12 };

// De kramen staan in een U rond het midden van het plein; de opening wijst naar de ingang (zuid).
const MIDDEN = new THREE.Vector2(0, 5);
const STRAAL = 13;
const HOEKEN = [200, 228, 256, 284, 312, 340];

/** Bouwt de zes kramen. Geeft per kraam: data, groep, praatplek en karakters. */
export function bouwKramen(scene, botsing) {
  const werkwoord = KRAMEN.length === 5;
  return KRAMEN.map((data, i) => {
    if (werkwoord && i === 4) {
      const { x, z } = LOSSE_PLEK;
      return bouwKraam(scene, botsing, data, UITERLIJK[data.id], x, z, Math.atan2(2 - x, 20 - z)); // voorkant richting de ingang
    }
    const hoek = THREE.MathUtils.degToRad((werkwoord ? HOEKEN_WERKWOORD : HOEKEN)[i]);
    const x = MIDDEN.x + Math.cos(hoek) * STRAAL;
    const z = MIDDEN.y + Math.sin(hoek) * STRAAL;
    const draai = Math.atan2(MIDDEN.x - x, MIDDEN.y - z); // voorkant naar het midden
    return bouwKraam(scene, botsing, data, UITERLIJK[data.id], x, z, draai);
  });
}

/** De Bunders Boetiek: de winkelkraam, schuin bij de ingang. */
export function bouwBoetiek(scene, botsing) {
  const x = 13, z = 13;
  const draai = Math.atan2(2 - x, 20 - z); // voorkant richting de ingang
  const data = { id: 'boetiek', kraamNaam: WINKEL.naam, karakterNaam: WINKEL.verkoper, icoon: '👗' };
  const stijl = {
    kleur: 0xf06595, luifel: ['#cc5de8', '#ffdeeb'], bord: '#c2255c', stem: 1.3,
    karakters: ['bo'], versier: versierBoetiek,
  };
  const kraam = bouwKraam(scene, botsing, data, stijl, x, z, draai);
  kraam.isWinkel = true;
  return kraam;
}

/** De Leeskraam (Spot aan!): links bij de ingang, tegenover de Boetiek. Telt niet mee voor stempels. */
export function bouwLeeskraam(scene, botsing) {
  const x = -14, z = 12;
  const draai = Math.atan2(2 - x, 20 - z); // voorkant richting de ingang
  const data = { id: 'leeskraam', ...LEESKRAAM, knopSpelen: LEESKRAAM.knopKaartjes };
  const stijl = {
    kleur: 0x7a1f1f, luifel: ['#c92a2a', '#ffd43b'], bord: '#c92a2a', stem: 1.2,
    karakters: ['lotte'], versier: versierLeeskraam,
  };
  const kraam = bouwKraam(scene, botsing, data, stijl, x, z, draai);
  kraam.isLeeskraam = true;
  // Op het podium kun je stappen.
  const p = new THREE.Vector3(0, 0, PODIUM.z).applyEuler(kraam.groep.rotation).add(kraam.groep.position);
  botsing.voegCirkelToe(p.x, p.z, PODIUM.r, PODIUM.top);
  return kraam;
}

function streepTextuur([a, b]) {
  return canvasTextuur(256, 64, (ctx, w, h) => {
    for (let i = 0; i < 8; i++) {
      ctx.fillStyle = i % 2 ? b : a;
      ctx.fillRect((i * w) / 8, 0, w / 8 + 1, h);
    }
  });
}

function schulpRandTextuur([a, b]) {
  return canvasTextuur(512, 64, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h);
    const n = 8;
    for (let i = 0; i < n; i++) {
      ctx.fillStyle = i % 2 ? b : a;
      const x = (i * w) / n;
      ctx.fillRect(x, 0, w / n + 1, h * 0.45);
      ctx.beginPath();
      ctx.arc(x + w / n / 2, h * 0.45, w / n / 2, 0, Math.PI);
      ctx.fill();
    }
  });
}

export function bouwKraam(scene, botsing, data, stijl, x, z, draai) {
  const g = new THREE.Group();
  g.position.set(x, 0, z);
  g.rotation.y = draai;
  scene.add(g);
  const hout = 0x9a6a3c;

  // Toonbank.
  doos(3.6, 1.05, 0.7, stijl.kleur, 0, 0.525, 0.7, g);
  doos(3.62, 0.16, 0.72, 0xffffff, 0, 0.82, 0.7, g);
  doos(3.9, 0.08, 0.95, hout, 0, 1.09, 0.7, g);
  // Zijkantjes en achterbank.
  doos(0.08, 1.05, 2, stijl.kleur, -1.85, 0.525, -0.1, g);
  doos(0.08, 1.05, 2, stijl.kleur, 1.85, 0.525, -0.1, g);
  doos(3.4, 0.9, 0.5, hout, 0, 0.45, -1.15, g);

  for (const px of [-1.9, 1.9]) {
    for (const pz of [-1.25, 1.1]) cilinder(0.07, 3.45, hout, px, 1.725, pz, g, 8);
  }

  // Gestreepte luifel met een geschulpt randje.
  const luifel = doos(4.5, 0.05, 3.1, new THREE.MeshLambertMaterial({ map: streepTextuur(stijl.luifel) }), 0, 3.48, 0.15, g);
  luifel.rotation.x = 0.17;
  const rand = new THREE.Mesh(
    new THREE.PlaneGeometry(4.5, 0.4),
    new THREE.MeshLambertMaterial({ map: schulpRandTextuur(stijl.luifel), transparent: true, alphaTest: 0.5, side: THREE.DoubleSide }),
  );
  rand.position.set(0, 3.02, 1.69);
  g.add(rand);

  // Groot naambord, leesbaar van voren én van achteren.
  const bordTex = tekstTextuur(data.kraamNaam, { rand: stijl.bord, grootte: 120 });
  const bordMat = new THREE.MeshLambertMaterial({ map: bordTex });
  const randMat = mat(0xffffff);
  const bord = new THREE.Mesh(new THREE.BoxGeometry(4, 1, 0.08), [randMat, randMat, randMat, randMat, bordMat, bordMat]);
  bord.position.set(0, 4.25, 1.2);
  bord.castShadow = true;
  g.add(bord);
  for (const px of [-1.6, 1.6]) cilinder(0.04, 0.6, hout, px, 3.65, 1.2, g, 6);

  stijl.versier(g);

  // Karakter(s) achter de toonbank.
  const karakters = stijl.karakters.map((naam, i, lijst) => {
    const k = new Karakter(STIJLEN[naam]);
    const offset = lijst.length > 1 ? (i === 0 ? -0.75 : 0.75) : 0;
    k.groep.position.set(offset, 0, -0.35);
    g.add(k.groep);
    return k;
  });

  g.traverse((o) => { if (o.isMesh) o.receiveShadow = true; });

  // Waar de speler staat om te praten, en botsing van de kraam (twee cirkels).
  const praatPunt = new THREE.Vector3(0, 0, 2.6).applyEuler(g.rotation).add(g.position);
  for (const lx of [-1.05, 1.05]) {
    const p = new THREE.Vector3(lx, 0, 0).applyEuler(g.rotation).add(g.position);
    botsing.voegCirkelToe(p.x, p.z, 1.45, 4);
  }
  g.userData.loopDoel = praatPunt;

  return {
    data,
    stijl,
    groep: g,
    praatPunt,
    karakters,
    update(dt, t, spelerPos) {
      for (const k of karakters) k.update(dt, t, spelerPos);
    },
  };
}

/* ---------- Versieringen op de toonbank ---------- */

function versierBoetiek(g) {
  // Stapeltjes opgevouwen shirts.
  [[0xe03131, 0x1c7ed6, 0xfab005], [0x40c057, 0xcc5de8]].forEach((stapel, i) => {
    stapel.forEach((k, j) => doos(0.55, 0.09, 0.42, k, -1.15 + i * 0.7, BLAD + 0.05 + j * 0.09, 0.7, g));
  });
  // Paspophoofd met hoed en een zonnebril.
  cilinder(0.05, 0.25, 0xdddddd, 1.0, BLAD + 0.12, 0.7, g, 6);
  bol(0.17, 0xf1f3f5, 1.0, BLAD + 0.38, 0.7, g);
  cilinder(0.26, 0.03, 0x9c6b3c, 1.0, BLAD + 0.5, 0.7, g, 14);
  cilinder(0.13, 0.14, 0x9c6b3c, 1.0, BLAD + 0.58, 0.7, g, 12);
  doos(0.3, 0.07, 0.04, 0x212529, 1.0, BLAD + 0.4, 0.86, g);
  // Kledingrek naast de kraam met hangende shirts.
  for (const z of [-0.9, 0.9]) cilinder(0.04, 2.1, 0xadb5bd, 2.55, 1.05, z, g, 6);
  const stang = cilinder(0.035, 1.9, 0xadb5bd, 2.55, 2.05, 0, g, 6);
  stang.rotation.x = Math.PI / 2;
  [0xe03131, 0xfab005, 0x1c7ed6, 0x40c057, 0xcc5de8].forEach((k, i) => {
    const shirt = doos(0.08, 0.7, 0.55, k, 2.55, 1.6, -0.7 + i * 0.35, g);
    shirt.rotation.x = (i - 2) * 0.05;
  });
  // Vrolijke ballonnen.
  [[-2.2, 0xff6b6b, 4.6], [-2.4, 0xffd43b, 4.2], [-2.0, 0x4dabf7, 4.0]].forEach(([bx, k, by], i) => {
    bol(0.3, k, bx, by, -1.1 + i * 0.25, g, 2).scale.y = 1.2;
    cilinder(0.01, by - 2.9, 0xffffff, bx + 0.1, (by + 2.9) / 2 - 0.15, -1.1 + i * 0.25, g, 3);
  });
}

const BLAD = 1.13; // hoogte van het toonbankblad

function gordijnTextuur() {
  return canvasTextuur(128, 256, (ctx, w, h) => {
    // Rode plooien: lichte en donkere banen.
    for (let i = 0; i < 8; i++) {
      const grad = ctx.createLinearGradient((i * w) / 8, 0, ((i + 1) * w) / 8, 0);
      grad.addColorStop(0, '#9b1c1c'); grad.addColorStop(0.5, '#e03131'); grad.addColorStop(1, '#9b1c1c');
      ctx.fillStyle = grad;
      ctx.fillRect((i * w) / 8, 0, w / 8 + 1, h);
    }
    ctx.fillStyle = '#f2c230'; // gouden zoom onderaan
    ctx.fillRect(0, h - 14, w, 14);
  });
}

const PODIUM = { r: 1.25, z: 2.35, top: 0.25 };

function versierLeeskraam(g) {
  // Klein rond podium vóór de kraam (hier sta je als je met Lotte praat), met een gouden randje.
  cilinder(PODIUM.r + 0.05, 0.08, 0xf2c230, 0, 0.04, PODIUM.z, g, 28);
  cilinder(PODIUM.r, 0.25, 0x8a4b1f, 0, 0.125, PODIUM.z, g, 28);
  // Rode gordijnen aan beide kanten, opgebonden met een gouden koord, en een rode strook bovenaan.
  const stof = new THREE.MeshLambertMaterial({ map: gordijnTextuur(), side: THREE.DoubleSide });
  for (const k of [-1, 1]) {
    const gordijn = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 2.85), stof);
    gordijn.position.set(k * 1.68, 1.6, 1.22);
    g.add(gordijn);
    const koord = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.035, 6, 14), mat(0xf2c230));
    koord.position.set(k * 1.68, 1.45, 1.24);
    koord.scale.y = 0.5;
    g.add(koord);
  }
  const strook = new THREE.Mesh(new THREE.PlaneGeometry(3.9, 0.45), stof);
  strook.position.set(0, 2.82, 1.23);
  g.add(strook);

  // Boeken op de toonbank: een stapel en een open boek.
  [0x2e75b6, 0x3a9d5d, 0xe07b1f, 0x7b4fb0].forEach((k, i) => {
    doos(0.5, 0.09, 0.36, k, -1.15, BLAD + 0.045 + i * 0.09, 0.7, g).rotation.y = (i % 2 ? 0.15 : -0.1);
  });
  for (const k of [-1, 1]) {
    const blad = doos(0.32, 0.02, 0.42, 0xfffdf5, k * 0.17, BLAD + 0.05, 0.72, g);
    blad.rotation.z = -k * 0.12;
  }
  doos(0.68, 0.03, 0.44, 0xd6457a, 0, BLAD + 0.02, 0.72, g);
  // Stapeltje vragenkaartjes in de kleuren van de categorieën.
  [0x2e75b6, 0x3a9d5d, 0xe07b1f, 0x7b4fb0, 0xd6457a, 0xe8a800, 0x138a8a].forEach((k, i) => {
    doos(0.34, 0.025, 0.24, k, 1.1 + (i % 2) * 0.02, BLAD + 0.015 + i * 0.025, 0.72, g).rotation.y = i * 0.08;
  });

  // Spotlight op een paal naast de kraam. De bundel staat stil: geen flikkering, geen verduistering.
  const paal = new THREE.Group();
  paal.position.set(3.2, 0, 3.6);
  g.add(paal);
  cilinder(0.3, 0.08, 0x343a40, 0, 0.04, 0, paal, 12);
  cilinder(0.05, 3.0, 0x495057, 0, 1.5, 0, paal, 8);
  const lamp = new THREE.Group();
  lamp.position.set(0, 3.05, 0);
  paal.add(lamp);
  // Lamp schijnt op de toonbank en Lotte.
  const doel = new THREE.Vector3(0, 1.6, 0.3).sub(new THREE.Vector3(3.2, 3.05, 3.6));
  lamp.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), doel.clone().normalize());
  const kop = new THREE.Group(); // lamp wijst langs +z na lookAt
  lamp.add(kop);
  const huis = cilinder(0.22, 0.45, 0x212529, 0, 0, 0, kop, 14);
  huis.rotation.x = Math.PI / 2;
  const glas = cilinder(0.19, 0.03, 0xfff3bf, 0, 0, 0.23, kop, 14);
  glas.rotation.x = Math.PI / 2;
  glas.material = mat(0xfff3bf, { emissive: 0xffe066 });
  // Lichtbundel: een doorzichtige kegel die op de kraam schijnt.
  const lengte = doel.length() - 0.5;
  const bundel = new THREE.Mesh(
    new THREE.ConeGeometry(0.85, lengte, 24, 1, true),
    new THREE.MeshBasicMaterial({ color: 0xfff3bf, transparent: true, opacity: 0.26, depthWrite: false, side: THREE.DoubleSide }),
  );
  bundel.rotation.x = -Math.PI / 2; // punt bij de lamp, wijd bij de kraam
  bundel.position.z = 0.25 + lengte / 2;
  bundel.castShadow = false;
  bundel.receiveShadow = false;
  kop.add(bundel);
  // Lichte vlek op de toonbank.
  const vlek = new THREE.Mesh(new THREE.CircleGeometry(0.8, 24),
    new THREE.MeshBasicMaterial({ color: 0xfff3bf, transparent: true, opacity: 0.25, depthWrite: false }));
  vlek.rotation.x = -Math.PI / 2;
  vlek.position.set(0, BLAD + 0.07, 0.45);
  g.add(vlek);
}

function versierPiraat(g) {
  for (const [x, schaal] of [[-1.1, 1], [1.1, 0.8]]) {
    const kist = new THREE.Group();
    kist.position.set(x, BLAD, 0.7);
    kist.scale.setScalar(schaal);
    g.add(kist);
    doos(0.7, 0.4, 0.45, 0x7a4a24, 0, 0.2, 0, kist);
    const deksel = new THREE.Mesh(new THREE.CylinderGeometry(0.225, 0.225, 0.7, 10, 1, false, 0, Math.PI), mat(0x8b5a2b));
    deksel.rotation.z = Math.PI / 2;
    deksel.position.y = 0.4;
    kist.add(deksel);
    doos(0.72, 0.06, 0.47, 0xf2c230, 0, 0.38, 0, kist);
    doos(0.1, 0.14, 0.05, 0xf2c230, 0, 0.3, 0.24, kist);
  }
  // Gouden muntjes.
  for (let i = 0; i < 7; i++) {
    const munt = cilinder(0.07, 0.02, 0xf2c230, -0.3 + (i % 4) * 0.18, BLAD + 0.01 + Math.floor(i / 4) * 0.02, 0.6 + (i % 2) * 0.15, g, 10);
    munt.castShadow = false;
  }
  // Piratenvlag op het dak.
  cilinder(0.03, 1.4, 0x5a3a22, 2.05, 4.2, -1.25, g, 5);
  const vlag = doos(0.7, 0.45, 0.02, 0x1d1d1d, 2.4, 4.65, -1.25, g);
  bol(0.08, 0xffffff, 0, 0.02, 0.02, vlag);
}

function versierTaarten(g) {
  const taart = (x, z, kleur, lagen) => {
    for (let l = 0; l < lagen; l++) {
      const r = 0.28 - l * 0.07;
      cilinder(r, 0.16, l % 2 ? 0xffffff : kleur, x, BLAD + 0.08 + l * 0.16, z, g, 14);
    }
    bol(0.05, 0xe03131, x, BLAD + lagen * 0.16 + 0.04, z, g);
  };
  taart(-1.2, 0.7, 0xf783ac, 3);
  taart(-0.45, 0.75, 0x8b5a2b, 2);
  taart(1.2, 0.7, 0xffd43b, 3);
  // Taartjes onder een glazen stolp.
  cilinder(0.25, 0.04, 0xdddddd, 0.45, BLAD + 0.02, 0.7, g, 14);
  cilinder(0.18, 0.12, 0xf783ac, 0.45, BLAD + 0.1, 0.7, g, 12);
  const stolp = new THREE.Mesh(new THREE.SphereGeometry(0.24, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2),
    new THREE.MeshLambertMaterial({ color: 0xd0ebff, transparent: true, opacity: 0.35 }));
  stolp.position.set(0.45, BLAD + 0.04, 0.7);
  g.add(stolp);
}

/** Coach Cor: pionnen, een bal en een fluitje op de toonbank. */
function versierSport(g) {
  for (const [x, z] of [[-1.35, 0.6], [-0.95, 0.8], [1.3, 0.65]]) {
    kegel(0.13, 0.32, 0xff6b00, x, BLAD + 0.16, z, g, 10);
    doos(0.3, 0.03, 0.3, 0xff6b00, x, BLAD + 0.015, z, g);
  }
  bol(0.17, 0xf8f9fa, 0.75, BLAD + 0.17, 0.75, g);
  bol(0.06, 0x212529, 0.75, BLAD + 0.33, 0.75, g);
  // Fluitje aan een koord.
  cilinder(0.05, 0.16, 0xadb5bd, 0.1, BLAD + 0.05, 0.85, g, 8).rotation.z = Math.PI / 2;
}

function versierDrums(g) {
  const trom = (x, z, r, h, kleur) => {
    cilinder(r, h, kleur, x, BLAD + h / 2, z, g, 16);
    cilinder(r * 1.01, 0.02, 0xf8f9fa, x, BLAD + h + 0.01, z, g, 16);
    cilinder(r * 1.03, 0.04, 0xc0c0c0, x, BLAD + 0.02, z, g, 16);
  };
  trom(-1.2, 0.7, 0.3, 0.35, 0xd9473e);
  trom(1.25, 0.7, 0.25, 0.3, 0xd9473e);
  trom(0, 0.5, 0.3, 0.18, 0xf8f9fa); // snaredrum, recht voor Dirk
  // Bekken op een standaard.
  cilinder(0.02, 0.6, 0xc0c0c0, 0.65, BLAD + 0.3, 0.8, g, 5);
  const bekken = cilinder(0.22, 0.02, 0xf2c230, 0.65, BLAD + 0.62, 0.8, g, 16);
  bekken.rotation.x = 0.2;
}

export function letterTextuur(tekst, kleur) {
  return canvasTextuur(128, 128, (ctx, w, h) => {
    ctx.fillStyle = kleur;
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 8;
    ctx.strokeRect(6, 6, w - 12, h - 12);
    ctx.fillStyle = '#ffffff';
    ctx.font = `bold ${tekst.length > 2 ? 46 : 60}px "Trebuchet MS", sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(tekst, w / 2, h / 2 + 4);
  });
}

function versierLetters(g) {
  const woorden = [['be', '#e64980'], ['ge', '#1c7ed6'], ['ver', '#f59f00'], ['her', '#37b24d'], ['ont', '#7048e8']];
  woorden.forEach(([tekst, kleur], i) => {
    const blok = doos(0.38, 0.38, 0.38, new THREE.MeshLambertMaterial({ map: letterTextuur(tekst, kleur) }),
      -1.3 + i * 0.65, BLAD + 0.19, 0.7 + (i % 2) * 0.08, g);
    blok.rotation.y = (i - 2) * 0.12;
  });
  // Stapel boeken.
  const kleuren = [0x2a6fb5, 0xd9473e, 0xf2c230];
  kleuren.forEach((k, i) => doos(0.5, 0.1, 0.35, k, 1.45, BLAD + 0.05 + i * 0.1, 0.35, g).rotation.y = i * 0.2);
}

function versierPoffertjes(g) {
  const pan = cilinder(0.6, 0.08, 0x2b2f33, -0.6, BLAD + 0.08, 0.7, g, 20);
  pan.scale.z = 0.6;
  for (let r = 0; r < 3; r++) {
    for (let k = 0; k < 6; k++) {
      const p = bol(0.06, 0xc98b3c, -0.95 + k * 0.14, BLAD + 0.15, 0.55 + r * 0.14, g, 1);
      p.scale.y = 0.6;
      p.castShadow = false;
    }
  }
  // Bordje met poffertjes en poedersuiker.
  cilinder(0.25, 0.03, 0xffffff, 0.8, BLAD + 0.02, 0.7, g, 16);
  for (let i = 0; i < 6; i++) {
    const p = bol(0.06, 0xd9a05b, 0.7 + (i % 3) * 0.1, BLAD + 0.07, 0.65 + Math.floor(i / 3) * 0.1, g, 1);
    p.scale.y = 0.6;
  }
  bol(0.06, 0xffffff, 0.8, BLAD + 0.11, 0.7, g).scale.y = 0.4;
  cilinder(0.06, 0.18, 0xffffff, 1.4, BLAD + 0.09, 0.8, g, 8); // suikerpot
}

function versierIjs(g) {
  // Vriesbak met bakken ijs.
  doos(1.6, 0.12, 0.7, 0xdee2e6, -0.55, BLAD + 0.06, 0.7, g);
  const smaken = [0xfff3bf, 0xf783ac, 0x8b5a2b, 0x69db7c];
  smaken.forEach((s, i) => doos(0.34, 0.06, 0.5, s, -1.1 + i * 0.37, BLAD + 0.14, 0.7, g));
  // Hoorntjes met bolletjes.
  [[0.75, [0xf783ac, 0xfff3bf]], [1.25, [0x8b5a2b, 0x69db7c, 0xf783ac]]].forEach(([x, bollen]) => {
    const hoorn = kegel(0.1, 0.35, 0xe0a85a, x, BLAD + 0.18, 0.7, g, 8);
    hoorn.rotation.x = Math.PI;
    bollen.forEach((k, i) => bol(0.12, k, x, BLAD + 0.42 + i * 0.18, 0.7, g, 1));
  });
}
