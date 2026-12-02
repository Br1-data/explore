import type { Passo, Ruolo } from '@/contenuti/tipi';
import { F, b } from './base';
import { MONTI, RITORNO, SILO, palcoMonti, palcoRitorno, palcoSilo } from './racconto';

const det = (id: string): Passo => ({ t: 'dettaglio', id });
const senti = (id: string): Passo => ({ t: 'senti', id });
const io = 'figlia';

/**
 * Il punto di vista della figlia di Iefte: esce incontro al padre, accetta il voto, piange
 * la sua verginità sui monti e serve Geova al santuario (Giudici 11:34-40). La Bibbia non
 * dice il suo nome.
 */
export const figlia: Ruolo = {
  id: 'figlia',
  nome: 'La figlia di Iefte',
  titolo: 'La figlia che disse sì',
  descrizione:
    'Esci di casa danzando incontro a tuo padre vittorioso, e scopri il suo voto. Che cosa gli rispondi? Poi due mesi sui monti con le compagne, e una vita al servizio di Geova.',
  fedelta:
    'Giudici 11:34-40. La Bibbia non dice il suo nome. Le sue parole sono quelle del testo; ciò che provava e la sua vita al santuario li spiegano il libro e le pubblicazioni che cita, con la loro cautela.',
  modo: 'cammina',
  stile: 'figlia-iefte',
  durata: '8-10 minuti',
  conclusione: 'Hai vissuto il racconto nei panni della figlia di Iefte',
  scene: [
    {
      id: 'figlia-ritorno',
      titolo: '«Padre mio»',
      luogo: 'Mizpa, la casa di tuo padre',
      ...palcoRitorno(io),
      inizioX: 420,
      ingresso: [
        {
          t: 'narra',
          titolo: 'Sei la figlia di Iefte',
          testo: 'Sei la figlia di Iefte. Tuo padre torna a casa, a Mizpa, dalla guerra contro gli ammoniti.',
          certezza: 'scritto',
          fonti: [b('Giudici', 11, '33, 34')],
        },
      ],
      punti: [
        { id: 'casa', x: 300, tipo: 'esamina', etichetta: 'La casa di tuo padre', passi: [det('unica')] },
        {
          id: 'esci',
          x: 560,
          tipo: 'agisci',
          etichetta: 'Esci incontro a tuo padre',
          richiede: ['casa'],
          passi: [
            ...RITORNO.arrivo(io),
            ...RITORNO.esce(io),
            { t: 'narra', testo: 'Quando ti vede, tuo padre si strappa le vesti.', certezza: 'scritto', fonti: [b('Giudici', 11, '35')] },
            ...RITORNO.dolore(io),
          ],
        },
        {
          id: 'padre',
          x: 780,
          tipo: 'agisci',
          etichetta: 'Rispondi a tuo padre',
          richiede: ['esci'],
          passi: [
            {
              t: 'attivita',
              a: {
                tipo: 'condotta',
                id: 'f-voto',
                narrata: true,
                situazione: 'Tuo padre ha promesso a Geova la persona che gli sarebbe uscita incontro dalla porta di casa. Sei uscita tu.',
                base: [b('Giudici', 11, '31-36'), F.libro],
                opzioni: [
                  {
                    testo: 'Gli chiedi di sciogliere il voto.',
                    esito: 'La figlia di Iefte non gli chiese di tornare indietro: gli disse di fare come aveva promesso.',
                    fonti: [b('Giudici', 11, '36')],
                  },
                  {
                    testo: 'Scappi lontano da casa.',
                    esito: 'Lei invece restò e rispose a suo padre; poi gli chiese soltanto due mesi.',
                    fonti: [b('Giudici', 11, '36, 37')],
                  },
                  { testo: 'Gli dici di fare come ha promesso a Geova.', fedele: true, dettaglio: 'altruista' },
                ],
              },
            },
            ...RITORNO.risposta(io),
            det('mano-spalla'),
            senti('f-padre'),
          ],
        },
        {
          id: 'chiedi',
          x: 900,
          tipo: 'agisci',
          etichetta: 'Chiedi una cosa sola',
          richiede: ['padre'],
          passi: [
            {
              t: 'attivita',
              a: {
                tipo: 'completa',
                id: 'f-chiedo',
                consegna: 'Che cosa chiedi a tuo padre? Completa i versetti.',
                verso: 'gdc-11-36',
                testo: 'Lei comunque gli rispose: “Padre mio, se hai fatto un voto a Geova, fammi come hai promesso, dato che Geova ha compiuto per te la vendetta sui tuoi nemici, gli ammoniti”. Poi disse a suo padre: “Ti chiedo solo una cosa: lasciami libera per [[due mesi]]. Permettimi di andare sui [[monti]] a piangere la mia [[verginità]] insieme alle mie compagne”.',
                distrattori: ['un anno', 'campi', 'giovinezza'],
              },
            },
            ...RITORNO.richiesta(io),
          ],
        },
      ],
    },
    {
      id: 'figlia-monti',
      titolo: 'Sui monti con le compagne',
      luogo: 'I monti',
      ...palcoMonti(io),
      inizioX: 900,
      ingresso: [
        {
          t: 'narra',
          testo: 'Tuo padre ti ha lasciata andare per due mesi. Sei sui monti con le tue compagne.',
          certezza: 'scritto',
          fonti: [b('Giudici', 11, '38')],
        },
      ],
      punti: [
        { id: 'padre', x: 600, tipo: 'esamina', etichetta: 'La casa che non avrai', passi: [det('uomo-migliore')] },
        {
          id: 'compagne',
          x: 1000,
          tipo: 'medita',
          etichetta: 'Con le tue compagne',
          richiede: ['padre'],
          passi: [
            ...MONTI.pianto(io),
            det('verginita'),
            det('mai-sposata'),
            senti('f-rinuncia'),
            ...MONTI.fine(io),
            { t: 'narra', testo: 'Al termine dei due mesi torni da tuo padre.', certezza: 'scritto', fonti: [b('Giudici', 11, '39')] },
          ],
        },
      ],
    },
    {
      id: 'figlia-silo',
      titolo: 'Al servizio di Geova',
      luogo: 'Il santuario',
      ...palcoSilo(io),
      inizioX: 1150,
      ingresso: [
        {
          t: 'narra',
          testo: 'Tuo padre adempie il voto che ti riguarda: ti porta al santuario, dove servirai Geova per tutta la vita.',
          certezza: 'libro',
          ricostruzione: true,
          fonti: [b('Giudici', 11, '39'), F.libro, F.it(16)],
        },
      ],
      punti: [
        { id: 'altare', x: 1000, tipo: 'osserva', etichetta: 'L’olocausto', passi: [...SILO.olocausto(), det('nazireo'), ...SILO.congedo(io)] },
        {
          id: 'lavoro',
          x: 400,
          tipo: 'agisci',
          etichetta: 'Il lavoro al santuario',
          richiede: ['altare'],
          passi: [
            {
              t: 'attivita',
              a: {
                tipo: 'classifica',
                id: 'f-servizio',
                consegna: 'Che cosa potevi fare tu, e che cosa spettava solo ai sacerdoti?',
                categorie: ['Lo facevano anche i «dati» al santuario', 'Spettava ai sacerdoti'],
                voci: [
                  { testo: 'Raccogliere la legna', cat: 0, fonti: [F.it(18)] },
                  { testo: 'Attingere l’acqua', cat: 0, fonti: [F.it(18)] },
                  { testo: 'Eseguire riparazioni', cat: 0, fonti: [F.it(18)] },
                  { testo: 'Servire all’altare', cat: 1, fonti: [b('Numeri', 18, '7')] },
                  { testo: 'Entrare dietro la cortina', cat: 1, fonti: [b('Numeri', 18, '7')] },
                ],
                dettaglio: 'netinei',
              },
            },
          ],
        },
        { id: 'tenda', x: 1450, tipo: 'esamina', etichetta: 'La tenda', richiede: ['altare'], passi: [det('samuele')] },
        {
          id: 'pura',
          x: 1250,
          tipo: 'leggi',
          etichetta: 'All’ingresso della tenda',
          richiede: ['lavoro'],
          passi: [{ t: 'verso', id: '1sam-2-22', evidenzia: ['donne che servivano all’ingresso della tenda dell’incontro'] }, det('mai-rapporti')],
        },
        {
          id: 'giovani',
          x: 1700,
          tipo: 'osserva',
          etichetta: 'Le giovani israelite',
          richiede: ['pura'],
          passi: [
            {
              t: 'narra',
              testo: 'Di anno in anno, quattro giorni all’anno, le giovani israelite vengono a lodarti.',
              certezza: 'scritto',
              fonti: [b('Giudici', 11, '40')],
            },
            ...SILO.visita(io),
          ],
        },
      ],
    },
  ],
  epilogo: [],
};
