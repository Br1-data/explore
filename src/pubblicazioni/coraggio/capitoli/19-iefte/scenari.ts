import { type Base, o, serie, taglia } from '@/contenuti/scenografia';

/**
 * Scenografie del capitolo 19. Dal testo vengono gli dèi stranieri eliminati (Giudici
 * 10:16), il paese di Tob (11:3), Mizpa con la casa di Iefte e la sua porta (11:11, 31,
 * 34), la terra conquistata da Aroer a Minnit (11:33), i monti (11:38). Il santuario di
 * Silo è dove probabilmente servì la figlia (libro, cap. 19; Perspicacia, «Iefte»).
 */

/** Un villaggio di Galaad, terra di pastori, con un idolo e il suo palo sacro (`id: 'idolo'`). */
export function galaad(larghezza = 2200): Base {
  return taglia(
    {
      larghezza: 2200,
      ambiente: 'giorno',
      seme: 81,
      suono: 'folla',
      oggetti: [
        ...serie('casa', [250, 1500, 1900], { piano: 'fondo', scala: 0.5 }),
        o('recinto', 260),
        o('pecora', 220),
        o('pecora', 320),
        o('casa', 620, { variante: 0 }),
        o('albero', 900, { variante: 1 }),
        o('idolo', 1150, { variante: 2, id: 'idolo' }),
        o('casa', 1500, { variante: 2 }),
        o('giare', 1680),
        o('casa', 1900, { variante: 3 }),
        ...serie('cespuglio', [450, 1300], { piano: 'primo', scala: 1.5 }),
      ],
    },
    larghezza,
  );
}

/** Il paese di Tob, sulla frontiera: le tende di Iefte e dei suoi uomini. */
export function tob(larghezza = 2200): Base {
  return taglia(
    {
      larghezza: 2200,
      ambiente: 'altura',
      seme: 83,
      suono: 'vento',
      oggetti: [
        ...serie('roccia', [300, 1100, 1800], { piano: 'fondo', scala: 0.7 }),
        o('roccia', 200, { scala: 1.5 }),
        o('tenda', 520, { variante: 1 }),
        o('fuoco', 760),
        o('tenda', 1000, { variante: 0 }),
        o('tenda', 1300, { variante: 2 }),
        o('cespuglio', 1600),
        o('roccia', 1950, { scala: 1.3 }),
        ...serie('cespuglio', [650, 1450], { piano: 'primo', scala: 1.5 }),
      ],
    },
    larghezza,
  );
}

/** Mizpa di Galaad: la casa di Iefte (a sinistra) e il luogo dove si raduna il popolo. */
export function mizpa(larghezza = 2400): Base {
  return taglia(
    {
      larghezza: 2400,
      ambiente: 'giorno',
      seme: 85,
      suono: 'folla',
      oggetti: [
        ...serie('albero', [250, 1100, 1900], { piano: 'fondo', scala: 0.6 }),
        o('casa', 400, { variante: 1 }),
        o('giare', 560),
        o('albero', 760, { variante: 3 }),
        o('casa', 1050, { variante: 0 }),
        o('roccia', 1350),
        o('casa', 1700, { variante: 2 }),
        o('porta', 2150),
        ...serie('cespuglio', [650, 1550], { piano: 'primo', scala: 1.5 }),
      ],
    },
    larghezza,
  );
}

/** La terra degli ammoniti, da Aroer a Minnit: città lontane sulle alture. */
export function campagna(larghezza = 2600): Base {
  return taglia(
    {
      larghezza: 2600,
      ambiente: 'giorno',
      seme: 87,
      suono: 'vento',
      oggetti: [
        ...serie('casa', [500, 560, 1400, 1460, 2200, 2260], { piano: 'fondo', scala: 0.45 }),
        o('roccia', 300, { scala: 1.4 }),
        o('cespuglio', 800),
        o('albero', 1200, { variante: 1 }),
        o('roccia', 1700),
        o('cespuglio', 2100),
        o('roccia', 2450, { scala: 1.3 }),
        ...serie('roccia', [600, 1900], { piano: 'primo', scala: 1.6 }),
      ],
    },
    larghezza,
  );
}

/** I monti dove la figlia di Iefte pianse con le compagne (Giudici 11:38). */
export function monti(larghezza = 2000): Base {
  return taglia(
    {
      larghezza: 2000,
      ambiente: 'altura',
      seme: 89,
      suono: 'vento',
      oggetti: [
        ...serie('roccia', [250, 900, 1600], { piano: 'fondo', scala: 0.8 }),
        o('albero', 300, { variante: 1 }),
        o('roccia', 600, { scala: 1.6 }),
        o('cipresso', 950),
        o('roccia', 1200, { scala: 1.2 }),
        o('albero', 1500, { variante: 0, scala: 1.3 }),
        o('cespuglio', 1800),
        ...serie('cespuglio', [450, 1350], { piano: 'primo', scala: 1.5 }),
      ],
    },
    larghezza,
  );
}

/**
 * Il santuario a Silo: la tenda, il recinto del cortile, l’altare (con il fuoco solo
 * quando si offre, variabile `olocausto`), l’acqua e la legna di chi serviva.
 */
export function silo(larghezza = 2200): Base {
  return taglia(
    {
      larghezza: 2200,
      ambiente: 'mattino',
      seme: 91,
      suono: 'quiete',
      oggetti: [
        ...serie('albero', [200, 1900], { piano: 'fondo', scala: 0.55 }),
        o('tavole', 320),
        o('secchio', 480),
        ...serie('recinto', [640, 820]),
        o('altare', 1000, { variante: 1 }),
        o('fuoco', 1000, { seVar: 'olocausto' }),
        o('tenda', 1350, { variante: 2, scala: 1.8 }),
        ...serie('recinto', [1650, 1830]),
        o('giare', 2000),
      ],
    },
    larghezza,
  );
}
