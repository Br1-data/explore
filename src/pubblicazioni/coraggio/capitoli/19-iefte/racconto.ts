import type { Attore, Fx, Passo, Scena } from '@/contenuti/tipi';
import { PAROLE } from './base';
import { campagna, galaad, mizpa, monti, silo, tob } from './scenari';

/**
 * Il racconto del capitolo 19, uguale per tutti i punti di vista: le stesse scene, le
 * stesse voci, gli stessi gesti e gli stessi suoni (decisione 8). `io` è il personaggio
 * impersonato: il suo attore non compare, perché lo muove chi gioca.
 *
 * Chi c’era, secondo il testo:
 * - gli idoli eliminati (10:15, 16): gli israeliti, fra cui gli anziani di Galaad; Geova;
 * - Tob (11:5-11): Iefte, gli anziani di Galaad, gli uomini che lo seguivano; Geova;
 * - Mizpa, i messaggeri e il voto (11:11-31): Iefte, gli anziani, il popolo; Geova;
 * - la battaglia (11:32, 33): Iefte e Israele, fra cui gli anziani; Geova;
 * - il ritorno (11:34-38): Iefte e sua figlia; Geova;
 * - i monti (11:37, 38): la figlia e le sue compagne; Geova;
 * - il santuario (11:39, 40): la figlia; Iefte che adempie il voto; le giovani israelite.
 */

/** Una scena senza ciò che è proprio di ogni ruolo. */
export type Palco = Omit<Scena, 'id' | 'titolo' | 'luogo' | 'punti' | 'ingresso'>;

const fx = (f: Fx): Passo => ({ t: 'fx', fx: f });
const dice = (chi: string, testo: string, dur = 4.5): Passo => fx({ k: 'nastro', chi, testo, dur });
const attendi = (dur: number): Passo => fx({ k: 'attendi', dur });

/** Gli attori in scena, tranne chi è impersonato. */
const presenti = (io: string, lista: Attore[]): Attore[] => lista.filter((a) => a.id !== io);
/** Chi fa un gesto o parla: il giocatore, se è lui. */
const chi = (io: string, id: string): string => (io === id ? 'giocatore' : id);
/** Un attore si sposta: se è chi gioca, non serve (si muove da sé). */
const va = (io: string, id: string, x: number, vel = 110, aspetta = false): Passo[] =>
  io === id ? [] : [fx({ k: 'vai', chi: id, x, vel, attendi: aspetta })];
const posa = (io: string, id: string, p: Extract<Fx, { k: 'posa' }>['posa']): Passo => fx({ k: 'posa', chi: chi(io, id), posa: p });

// ——— Galaad: via gli dèi stranieri (Giudici 10:15, 16) ———

export function palcoIdoli(io: string): Palco {
  return {
    ...galaad(2200),
    folle: [{ x0: 1300, x1: 1950, n: 10, seme: 401, donne: 0.4, comportamento: 'vaga' }],
    attori: presenti(io, [
      { id: 'anziano', x: 800, stile: 'anziano', verso: 1 },
      { id: 'israelita', x: 1000, stile: 'abitante', verso: 1 },
    ]),
  };
}

export const IDOLI = {
  /** Abbattono il palo sacro e l’idolo (10:16). */
  abbattono: (): Passo[] => [
    fx({ k: 'vai', chi: 'israelita', x: 1080, vel: 110, attendi: true }),
    fx({ k: 'posa', chi: 'israelita', posa: 'pugno' }),
    attendi(0.6),
    fx({ k: 'oggetto', id: 'idolo', variante: 3 }),
    attendi(1),
    fx({ k: 'posa', chi: 'israelita', posa: 'fermo' }),
  ],
  /** Gli israeliti a Geova (10:15). */
  preghiera: (): Passo[] => [fx({ k: 'posa', chi: 'israelita', posa: 'alza' }), dice('israelita', PAROLE.peccato, 6.5), fx({ k: 'posa', chi: 'israelita', posa: 'fermo' })],
};

// ——— Il paese di Tob (11:3-11) ———

export function palcoTob(io: string): Palco {
  return {
    ...tob(2200),
    // Gli «uomini senza occupazione» che seguivano Iefte (Giudici 11:3).
    folle: [{ x0: 300, x1: 700, n: 8, seme: 403, armati: 0.4, comportamento: 'vaga' }],
    attori: presenti(io, [
      { id: 'iefte', x: 880, stile: 'iefte', verso: 1 },
      { id: 'anziano', x: 2050, stile: 'anziano', verso: -1 },
      { id: 'anziano2', x: 2120, stile: 'anziano', verso: -1 },
    ]),
  };
}

export const TOB = {
  /** Gli anziani di Galaad arrivano a Tob (11:5). */
  arrivo: (io: string): Passo[] => [...va(io, 'anziano', 1120, 90), fx({ k: 'vai', chi: 'anziano2', x: 1200, vel: 90, attendi: true })],
  /** La richiesta e la prima risposta di Iefte (11:6, 7). */
  richiesta: (io: string): Passo[] => [
    dice(chi(io, 'anziano'), PAROLE.vieni, 3.5),
    dice(chi(io, 'anziano'), PAROLE.potremo, 3.5),
    dice(chi(io, 'iefte'), PAROLE.odiavano, 7),
  ],
  /** L’accordo (11:8-10). */
  accordo: (io: string): Passo[] => [
    dice(chi(io, 'anziano'), PAROLE.tornati, 7),
    dice(chi(io, 'iefte'), PAROLE.capo, 6),
    dice(chi(io, 'anziano'), PAROLE.testimone, 4),
  ],
};

// ——— Mizpa: i messaggeri al re di Ammon e il voto (11:11-31) ———

export function palcoMizpa(io: string): Palco {
  return {
    ...mizpa(2400),
    vars: { agitazione: 0 },
    // Il popolo che nominò Iefte suo capo (Giudici 11:11).
    folle: [{ x0: 1500, x1: 2000, n: 12, seme: 405, donne: 0.3, armati: 0.3, comportamento: 'vaga', reagisce: true }],
    attori: presenti(io, [
      { id: 'iefte', x: 1200, stile: 'iefte', verso: 1 },
      { id: 'anziano', x: 1380, stile: 'anziano', verso: -1 },
      { id: 'messaggero', x: 1050, stile: 'abitante', verso: 1 },
    ]),
  };
}

export const MIZPA = {
  /** Il popolo lo nomina capo e comandante (11:11). */
  capo: (): Passo[] => [fx({ k: 'var', nome: 'agitazione', a: 1, dur: 1 }), attendi(2), fx({ k: 'var', nome: 'agitazione', a: 0, dur: 1.5 })],
  /** Il primo messaggio al re degli ammoniti (11:12): il messaggero parte. */
  primo: (io: string): Passo[] => [
    dice(chi(io, 'iefte'), PAROLE.contro, 5),
    fx({ k: 'vai', chi: 'messaggero', x: 2300, vel: 150, attendi: true }),
    fx({ k: 'visibile', chi: 'messaggero', v: false }),
  ],
  /** Il messaggero torna con la risposta del re (11:13). */
  risposta: (): Passo[] => [
    fx({ k: 'visibile', chi: 'messaggero', v: true }),
    fx({ k: 'vai', chi: 'messaggero', x: 1050, vel: 150, attendi: true }),
  ],
  /** Il secondo messaggio, che finisce con Geova il Giudice (11:14-27). */
  secondo: (io: string): Passo[] => [
    dice(chi(io, 'iefte'), PAROLE.giudice, 7),
    fx({ k: 'vai', chi: 'messaggero', x: 2300, vel: 150, attendi: true }),
    fx({ k: 'visibile', chi: 'messaggero', v: false }),
  ],
  /** Il voto (11:30, 31). */
  voto: (io: string): Passo[] => [
    posa(io, 'iefte', 'alza'),
    dice(chi(io, 'iefte'), PAROLE.voto, 7.5),
    dice(chi(io, 'iefte'), PAROLE.olocausto, 4.5),
    posa(io, 'iefte', 'fermo'),
  ],
};

// ——— La battaglia, da Aroer a Minnit (11:32, 33) ———

/** Israele a sinistra; gli ammoniti a destra, prima fermi (`quiete`) e poi in fuga (`fuga`). */
export function palcoBattaglia(io: string): Palco {
  const ammon = { x0: 1400, x1: 2450, n: 16, seme: 409, armati: 0.8 };
  return {
    ...campagna(2600),
    vars: { quiete: 1, fuga: 0 },
    folle: [
      { x0: 150, x1: 750, n: 14, seme: 407, armati: 0.9, comportamento: 'vaga' },
      { ...ammon, comportamento: 'vaga', seVar: 'quiete' },
      { ...ammon, gruppo: 'fuga', seVar: 'fuga' },
    ],
    attori: presenti(io, [
      { id: 'iefte', x: 800, stile: 'iefte', verso: 1 },
      { id: 'anziano', x: 620, stile: 'anziano', verso: 1 },
    ]),
  };
}

export const BATTAGLIA = {
  /** «Geova glieli diede in mano» (11:32): gli ammoniti fuggono. */
  vittoria: (io: string): Passo[] => [
    posa(io, 'iefte', 'indica'),
    ...va(io, 'iefte', 1300, 150),
    ...va(io, 'anziano', 1150, 150),
    attendi(1),
    fx({ k: 'var', nome: 'quiete', a: 0, dur: 1.5 }),
    fx({ k: 'var', nome: 'fuga', a: 1, dur: 1.5 }),
    attendi(3),
    posa(io, 'iefte', 'fermo'),
  ],
};

// ——— Il ritorno a Mizpa (11:34-38) ———

/** La casa di Iefte è a sinistra: la figlia è dentro (non si vede) finché non esce. */
export function palcoRitorno(io: string): Palco {
  return {
    ...mizpa(2400),
    folle: [{ x0: 1700, x1: 2100, n: 6, seme: 411, donne: 0.4, comportamento: 'vaga' }],
    attori: presenti(io, [
      { id: 'iefte', x: 1900, stile: 'iefte', verso: -1 },
      { id: 'figlia', x: 420, stile: 'figlia-iefte', verso: 1, visibile: false },
    ]),
  };
}

export const RITORNO = {
  /** Iefte arriva verso casa sua (11:34). */
  arrivo: (io: string): Passo[] => va(io, 'iefte', 900, 110, true),
  /** «Sua figlia gli uscì incontro suonando il tamburello e danzando!» (11:34). */
  esce: (io: string): Passo[] => {
    const f = chi(io, 'figlia');
    return [
      ...(io === 'figlia' ? [] : [fx({ k: 'visibile', chi: 'figlia', v: true })]),
      fx({ k: 'posa', chi: f, posa: 'alza' }),
      fx({ k: 'suono', cosa: 'tamburello', x: 480 }),
      ...va(io, 'figlia', 620, 80),
      attendi(0.7),
      fx({ k: 'suono', cosa: 'tamburello', x: 560 }),
      attendi(0.7),
      fx({ k: 'suono', cosa: 'tamburello', x: 620 }),
      attendi(1),
      fx({ k: 'posa', chi: f, posa: 'fermo' }),
    ];
  },
  /** Iefte si strappa le vesti (11:35). */
  dolore: (io: string): Passo[] => [posa(io, 'iefte', 'pugno'), dice(chi(io, 'iefte'), PAROLE.ohNo, 6), dice(chi(io, 'iefte'), PAROLE.passi, 5), posa(io, 'iefte', 'fermo')],
  /** La risposta della figlia (11:36). */
  risposta: (io: string): Passo[] => [...va(io, 'figlia', 800, 60, true), dice(chi(io, 'figlia'), PAROLE.padreMio, 7)],
  /** La richiesta e il permesso (11:37, 38). */
  richiesta: (io: string): Passo[] => [
    dice(chi(io, 'figlia'), PAROLE.chiedo, 4.5),
    dice(chi(io, 'figlia'), PAROLE.monti, 5.5),
    dice(chi(io, 'iefte'), PAROLE.vaPure, 2.5),
  ],
};

// ——— Sui monti (11:37, 38) ———

export function palcoMonti(io: string): Palco {
  return {
    ...monti(2000),
    // Le altre compagne, oltre a quella che si può impersonare.
    folle: [{ x0: 1050, x1: 1350, n: 4, seme: 413, donne: 1, comportamento: 'fermo' }],
    attori: presenti(io, [
      { id: 'figlia', x: 900, stile: 'figlia-iefte', verso: 1 },
      { id: 'compagna', x: 1000, stile: 'compagna', verso: -1 },
    ]),
  };
}

export const MONTI = {
  /** Piangono insieme la sua verginità (11:38): nessuna parola è riportata. */
  pianto: (io: string): Passo[] => [posa(io, 'figlia', 'seduto'), posa(io, 'compagna', 'seduto'), attendi(2.5)],
  /** Al termine dei due mesi torna da suo padre (11:39). */
  fine: (io: string): Passo[] => [posa(io, 'figlia', 'fermo'), posa(io, 'compagna', 'fermo'), ...va(io, 'figlia', 80, 90)],
};

// ——— Il santuario, a Silo (11:39, 40) ———

/**
 * Iefte porta la figlia e offre l’olocausto (`olocausto`); anni dopo, le giovani
 * (`giovani`). Con `anniDopo` la scena comincia dalle visite: Iefte non c’è.
 */
export function palcoSilo(io: string, anniDopo = false): Palco {
  return {
    ...silo(2200),
    vars: { olocausto: 0, giovani: 0 },
    folle: [{ x0: 1550, x1: 1950, n: 5, seme: 415, donne: 1, comportamento: 'vaga', seVar: 'giovani' }],
    attori: presenti(io, [
      { id: 'figlia', x: 1150, stile: 'figlia-iefte', verso: -1 },
      ...(anniDopo ? [] : [{ id: 'iefte', x: 900, stile: 'iefte', verso: 1 as const }]),
      { id: 'compagna', x: 2100, stile: 'compagna', verso: -1, visibile: false },
    ]),
  };
}

export const SILO = {
  /** Iefte adempie il voto: l’olocausto sull’altare accompagna la consegna (11:39). */
  olocausto: (): Passo[] => [fx({ k: 'var', nome: 'olocausto', a: 1, dur: 0.8 }), attendi(3)],
  /** Iefte se ne va; il fuoco si spegne. */
  congedo: (io: string): Passo[] => [
    ...(io === 'iefte' ? [] : [fx({ k: 'vai', chi: 'iefte', x: 80, vel: 70, attendi: true }), fx({ k: 'visibile', chi: 'iefte', v: false })]),
    fx({ k: 'var', nome: 'olocausto', a: 0, dur: 2 }),
  ],
  /** Anni dopo: le giovani israelite vengono a trovarla (11:40). */
  visita: (io: string): Passo[] => [
    fx({ k: 'var', nome: 'giovani', a: 1, dur: 2 }),
    ...(io === 'compagna' ? [] : [fx({ k: 'visibile', chi: 'compagna', v: true }), fx({ k: 'vai', chi: 'compagna', x: 1300, vel: 90, attendi: true })]),
    attendi(1),
  ],
};
