import type { Passo, Ruolo } from '@/contenuti/tipi';
import { F, b } from './base';
import { RISPOSTA_RE } from './iefte';
import { BATTAGLIA, IDOLI, MIZPA, TOB, palcoBattaglia, palcoIdoli, palcoMizpa, palcoTob } from './racconto';

const det = (id: string): Passo => ({ t: 'dettaglio', id });
const senti = (id: string): Passo => ({ t: 'senti', id });
const io = 'anziano';

/**
 * Il punto di vista di uno degli anziani di Galaad: il popolo torna a Geova, gli anziani
 * vanno a richiamare l’uomo che avevano disprezzato e fanno con lui un patto davanti a
 * Geova (Giudici 10:15, 16; 11:5-11). La Bibbia non dà i loro nomi.
 */
export const anziano: Ruolo = {
  id: 'anziano',
  nome: 'Uno degli anziani di Galaad',
  titolo: 'Chi andò a chiamare Iefte',
  descrizione:
    'Il popolo elimina gli dèi stranieri e gli ammoniti attaccano. Devi chiedere aiuto all’uomo che Galaad ha cacciato, e fare con lui un patto davanti a Geova.',
  fedelta:
    'Giudici 10:15, 16 e 11:5-33. La Bibbia non dà i nomi degli anziani: le loro parole sono quelle del testo, dette insieme; non vengono attribuiti pensieri.',
  modo: 'cammina',
  stile: 'anziano',
  durata: '10-12 minuti',
  conclusione: 'Hai vissuto il racconto nei panni di uno degli anziani di Galaad',
  scene: [
    {
      id: 'anziano-idoli',
      titolo: '«Abbiamo peccato»',
      luogo: 'Un villaggio di Galaad',
      ...palcoIdoli(io),
      inizioX: 800,
      ingresso: [
        {
          t: 'narra',
          titolo: 'Sei uno degli anziani di Galaad',
          testo: 'Sei uno degli anziani di Galaad. Il popolo si rivolge a Geova perché lo liberi.',
          certezza: 'scritto',
          fonti: [b('Giudici', 10, '15')],
        },
      ],
      punti: [
        { id: 'pecore', x: 300, tipo: 'esamina', etichetta: 'Il recinto', passi: [det('galaad-allevatori')] },
        {
          id: 'preghiera',
          x: 1000,
          tipo: 'ascolta',
          etichetta: 'La preghiera del popolo',
          richiede: ['pecore'],
          passi: [...IDOLI.preghiera(), ...IDOLI.abbattono(), det('idoli-eliminati'), senti('a-idoli')],
        },
      ],
    },
    {
      id: 'anziano-tob',
      titolo: 'Dall’uomo che avete cacciato',
      luogo: 'Il paese di Tob',
      ...palcoTob(io),
      inizioX: 2050,
      ingresso: [
        {
          t: 'narra',
          testo: 'Gli ammoniti fanno guerra a Israele. Con gli altri anziani di Galaad vai subito nel paese di Tob a richiamare Iefte.',
          certezza: 'scritto',
          fonti: [b('Giudici', 11, '4, 5')],
        },
      ],
      punti: [
        {
          id: 'prima',
          x: 1900,
          tipo: 'medita',
          etichetta: 'Prima di parlargli',
          passi: [
            {
              t: 'attivita',
              a: {
                tipo: 'condotta',
                id: 'a-chiedere',
                narrata: true,
                situazione: 'Gli ammoniti attaccano e a Galaad serve un comandante. Il guerriero più forte che conoscete è Iefte, che i suoi fratellastri hanno cacciato di casa.',
                base: [b('Giudici', 11, '1-6'), F.it(7)],
                opzioni: [
                  {
                    testo: 'Cercate un comandante fra di voi.',
                    esito: 'Gli anziani di Galaad invece andarono immediatamente nel paese di Tob a richiamare Iefte.',
                    fonti: [b('Giudici', 11, '5')],
                  },
                  {
                    testo: 'Mandate un servitore a ordinargli di tornare.',
                    esito: 'Gli anziani andarono loro stessi a Tob e gli chiesero di diventare il loro comandante.',
                    fonti: [b('Giudici', 11, '5, 6')],
                  },
                  { testo: 'Andate voi a Tob a chiedergli di guidarvi.', fedele: true, dettaglio: 'disprezzato' },
                ],
              },
            },
            det('fratellastri'),
          ],
        },
        { id: 'paese', x: 1600, tipo: 'esamina', etichetta: 'Il paese di Tob', passi: [det('tob')] },
        { id: 'uomini', x: 500, tipo: 'esamina', etichetta: 'Gli uomini di Iefte', passi: [det('senza-occupazione')] },
        {
          id: 'iefte',
          x: 1050,
          tipo: 'ascolta',
          etichetta: 'Iefte',
          richiede: ['prima'],
          passi: [...TOB.arrivo(io), ...TOB.richiesta(io), ...TOB.accordo(io), senti('a-chiedere')],
        },
      ],
    },
    {
      id: 'anziano-mizpa',
      titolo: '«Geova sia testimone»',
      luogo: 'Mizpa di Galaad',
      ...palcoMizpa(io),
      inizioX: 1380,
      ingresso: [{ t: 'narra', testo: 'Sei tornato a Mizpa con Iefte.', certezza: 'scritto', fonti: [b('Giudici', 11, '11')] }],
      punti: [
        {
          id: 'patto',
          x: 1250,
          tipo: 'agisci',
          etichetta: 'Il patto con Iefte',
          passi: [
            {
              t: 'attivita',
              a: {
                tipo: 'completa',
                id: 'a-testimone',
                consegna: 'Chi chiamate a testimone del patto? Completa i versetti.',
                verso: 'gdc-11-9',
                testo: 'Iefte disse dunque agli anziani di Gàlaad: “Se mi fate tornare per combattere contro gli ammoniti e Geova li sconfiggerà per me, allora diventerò davvero il vostro capo!” Gli anziani di Gàlaad risposero a Iefte: “Geova sia [[testimone]] fra noi se non faremo come dici”. Così Iefte andò con gli anziani di Gàlaad, e il popolo lo nominò suo capo e [[comandante]]. E a [[Mizpa]] Iefte ripeté davanti a Geova tutto ciò che aveva detto.',
                distrattori: ['giudice', 're', 'Silo'],
              },
            },
            det('testimone'),
            ...MIZPA.capo(),
            det('patto'),
          ],
        },
        {
          id: 'messaggi',
          x: 1100,
          tipo: 'ascolta',
          etichetta: 'I messaggi al re di Ammon',
          richiede: ['patto'],
          passi: [
            ...MIZPA.primo(io),
            ...MIZPA.risposta(),
            RISPOSTA_RE,
            ...MIZPA.secondo(io),
            { t: 'narra', testo: 'Il re degli ammoniti non vuole ascoltare il messaggio di Iefte.', certezza: 'scritto', fonti: [b('Giudici', 11, '28')] },
          ],
        },
        {
          id: 'voto',
          x: 1300,
          tipo: 'ascolta',
          etichetta: 'Il voto di Iefte',
          richiede: ['messaggi'],
          passi: [
            {
              t: 'narra',
              testo: 'Lo spirito di Geova viene su Iefte. A Mizpe di Galaad, prima di muovere contro gli ammoniti, Iefte fa un voto a Geova.',
              certezza: 'scritto',
              fonti: [b('Giudici', 11, '29, 30')],
            },
            ...MIZPA.voto(io),
            {
              t: 'attivita',
              a: {
                tipo: 'ordina',
                id: 'a-ordine',
                consegna: 'Metti in ordine ciò che è accaduto da quando Iefte è diventato capo.',
                voci: [
                  { testo: 'Il popolo nomina Iefte capo e comandante', nota: '11:11' },
                  { testo: 'Iefte manda messaggeri al re degli ammoniti', nota: '11:12' },
                  { testo: 'Il re reclama la terra dall’Arnon allo Iabboc', nota: '11:13' },
                  { testo: 'Iefte gli ricorda la storia di Israele', nota: '11:14-27' },
                  { testo: 'Il re non vuole ascoltare', nota: '11:28' },
                  { testo: 'Iefte fa un voto a Geova', nota: '11:30, 31' },
                ],
                spiegazione: 'Giudici 11:11-31: Iefte cerca prima il dialogo, e solo quando il re rifiuta di ascoltare si prepara a combattere.',
              },
            },
          ],
        },
      ],
    },
    {
      id: 'anziano-battaglia',
      titolo: 'Ammon sottomesso',
      luogo: 'La terra degli ammoniti',
      ...palcoBattaglia(io),
      inizioX: 620,
      ingresso: [
        {
          t: 'narra',
          testo: 'Iefte va a combattere contro gli ammoniti e guida i suoi uomini con coraggio.',
          certezza: 'libro',
          fonti: [b('Giudici', 11, '32'), F.libro],
        },
      ],
      punti: [
        {
          id: 'avanti',
          x: 1150,
          tipo: 'agisci',
          etichetta: 'Avanti con Iefte',
          passi: [
            ...BATTAGLIA.vittoria(io),
            { t: 'verso', id: 'gdc-11-32', evidenzia: ['Geova glieli diede in mano', 'gli ammoniti vennero sottomessi agli israeliti'] },
            det('sottomessi'),
          ],
        },
      ],
    },
  ],
  epilogo: [],
};
