import type { Passo, Ruolo } from '@/contenuti/tipi';
import { F, b } from './base';
import { MONTI, SILO, palcoMonti, palcoSilo } from './racconto';

const det = (id: string): Passo => ({ t: 'dettaglio', id });
const senti = (id: string): Passo => ({ t: 'senti', id });
const io = 'compagna';

/**
 * Il punto di vista di una delle compagne della figlia di Iefte: i due mesi sui monti
 * (Giudici 11:37, 38) e, anni dopo, le visite di quattro giorni all’anno (11:40).
 */
export const compagna: Ruolo = {
  id: 'compagna',
  nome: 'Una delle compagne',
  titolo: 'L’amica dei due mesi',
  descrizione: 'Passi due mesi sui monti con la figlia di Iefte. Anni dopo vai a trovarla al santuario, quattro giorni all’anno.',
  fedelta:
    'Giudici 11:37-40. La Bibbia non dà i nomi delle compagne e non dice se fossero fra le giovani israelite che andavano a lodare la figlia di Iefte: la seconda scena è una ricostruzione. Nessuna parola le viene attribuita.',
  modo: 'cammina',
  stile: 'compagna',
  durata: '6-8 minuti',
  conclusione: 'Hai vissuto il racconto nei panni di una delle compagne',
  scene: [
    {
      id: 'compagna-monti',
      titolo: 'Due mesi con lei',
      luogo: 'I monti',
      ...palcoMonti(io),
      inizioX: 1000,
      ingresso: [
        {
          t: 'narra',
          titolo: 'Sei una delle compagne',
          testo: 'Sei una delle compagne della figlia di Iefte. Lei ha chiesto a suo padre di andare sui monti a piangere la sua verginità insieme a voi.',
          certezza: 'scritto',
          fonti: [b('Giudici', 11, '37, 38')],
        },
      ],
      punti: [
        {
          id: 'amica',
          x: 900,
          tipo: 'medita',
          etichetta: 'La tua amica',
          passi: [
            ...MONTI.pianto(io),
            det('tempo-amiche'),
            {
              t: 'attivita',
              a: {
                tipo: 'domanda',
                id: 'c-mesi',
                domanda: 'Quanto tempo restate sui monti con lei?',
                opzioni: ['Sette giorni', 'Due mesi', 'Un anno'],
                corretta: 1,
                dettaglio: 'due-mesi',
              },
            },
            senti('c-amica'),
          ],
        },
        {
          id: 'fine',
          x: 700,
          tipo: 'osserva',
          etichetta: 'Il ritorno',
          richiede: ['amica'],
          passi: [
            ...MONTI.fine(io),
            { t: 'narra', testo: 'Al termine dei due mesi la tua amica torna da suo padre.', certezza: 'scritto', fonti: [b('Giudici', 11, '39')] },
          ],
        },
      ],
    },
    {
      id: 'compagna-silo',
      titolo: 'Quattro giorni all’anno',
      luogo: 'Il santuario, anni dopo',
      ...palcoSilo(io, true),
      inizioX: 2100,
      ingresso: [
        {
          t: 'narra',
          testo: 'Sono passati anni. La figlia di Iefte serve Geova al santuario, e tu vieni a trovarla con le giovani israelite.',
          certezza: 'libro',
          ricostruzione: true,
          fonti: [b('Giudici', 11, '39, 40'), F.libro],
        },
      ],
      punti: [
        {
          id: 'consuetudine',
          x: 1900,
          tipo: 'leggi',
          etichetta: 'La consuetudine',
          passi: [
            {
              t: 'attivita',
              a: {
                tipo: 'completa',
                id: 'c-anno',
                consegna: 'Che cosa si affermò in Israele? Completa i versetti.',
                verso: 'gdc-11-39',
                testo: 'Al termine dei due mesi tornò da suo padre, dopodiché lui adempì il voto che la riguardava. Lei non ebbe mai rapporti con un uomo. E in Israele si affermò questa [[consuetudine]]: di anno in anno, [[quattro giorni]] all’anno, le giovani israelite andavano a [[lodare]] la figlia di Iefte il galaadita.',
                distrattori: ['legge', 'sette giorni', 'piangere'],
              },
            },
            det('consuetudine'),
            ...SILO.visita(io),
          ],
        },
        { id: 'tenda', x: 1500, tipo: 'esamina', etichetta: 'La tenda', passi: [det('silo')] },
        {
          id: 'figlia',
          x: 1250,
          tipo: 'agisci',
          etichetta: 'La figlia di Iefte',
          richiede: ['consuetudine'],
          passi: [
            {
              t: 'attivita',
              a: {
                tipo: 'condotta',
                id: 'c-visita',
                narrata: true,
                situazione: 'Sei arrivata al santuario dalla figlia di Iefte. Hai quattro giorni da passare con lei.',
                base: [b('Giudici', 11, '40'), F.libro],
                opzioni: [
                  {
                    testo: 'Resti un momento e riparti subito.',
                    esito: 'Le giovani israelite restavano con lei quattro giorni all’anno.',
                    fonti: [b('Giudici', 11, '40'), F.libro],
                  },
                  {
                    testo: 'La compatisci per la vita che non ha avuto.',
                    esito: 'Le giovani israelite andavano a lodare la figlia di Iefte: era stata coraggiosa e altruista.',
                    fonti: [b('Giudici', 11, '40'), F.libro],
                  },
                  { testo: 'La lodi e la conforti.', fedele: true, dettaglio: 'lodare-confortare' },
                ],
              },
            },
            det('gioie'),
            senti('c-visita'),
          ],
        },
      ],
    },
  ],
  epilogo: [],
};
