import type { Passo, Ruolo } from '@/contenuti/tipi';
import { F, b } from './base';
import { RISPOSTA_RE } from './iefte';
import {
  BATTAGLIA,
  IDOLI,
  MIZPA,
  MONTI,
  RITORNO,
  SILO,
  TOB,
  palcoBattaglia,
  palcoIdoli,
  palcoMizpa,
  palcoMonti,
  palcoRitorno,
  palcoSilo,
  palcoTob,
} from './racconto';

const det = (id: string): Passo => ({ t: 'dettaglio', id });
const senti = (id: string): Passo => ({ t: 'senti', id });
const io = 'geova';

/**
 * Il punto di vista di Geova. Non viene raffigurato e non gli vengono attribuite parole:
 * vede tutto il racconto (racconto.ts) e compie soltanto gli atti che Giudici 10–11 gli
 * attribuisce (non sopporta più le sofferenze di Israele, dà il suo spirito a Iefte, gli
 * dà in mano gli ammoniti accogliendo il voto).
 */
export const geova: Ruolo = {
  id: 'geova',
  nome: 'Geova',
  titolo: 'Ciò che Geova vede e fa',
  descrizione:
    'Vedi il tuo popolo eliminare gli dèi stranieri, scegli Iefte, gli dai il tuo spirito e gli dai in mano gli ammoniti. Poi vedi un padre e una figlia mantenere la parola data a te.',
  fedelta:
    'Geova non viene raffigurato. Compie solo gli atti che Giudici 10:16 e 11:29-32 gli attribuiscono, spiegati dal libro e dalle pubblicazioni che cita: nessuna parola e nessun pensiero gli vengono attribuiti oltre a ciò che è scritto.',
  modo: 'osserva',
  stile: 'nessuno',
  durata: '15-18 minuti',
  conclusione: 'Hai ripercorso ciò che fece Geova',
  scene: [
    {
      id: 'geova-idoli',
      titolo: '«Abbiamo peccato»',
      luogo: 'Un villaggio di Galaad',
      ...palcoIdoli(io),
      inizioX: 1000,
      ingresso: [
        {
          t: 'narra',
          titolo: 'Il punto di vista di Geova',
          testo: 'Qui non muovi un personaggio: sposti lo sguardo sul paese. Le azioni che compirai sono soltanto quelle che il racconto attribuisce a Geova.',
        },
        { t: 'narra', testo: 'Gli israeliti si rivolgono a Geova.', certezza: 'scritto', fonti: [b('Giudici', 10, '15')] },
      ],
      punti: [
        { id: 'preghiera', x: 1050, tipo: 'ascolta', etichetta: 'La loro preghiera', passi: [...IDOLI.preghiera(), det('diciotto-anni')] },
        {
          id: 'idolo',
          x: 1150,
          tipo: 'osserva',
          etichetta: 'L’idolo e il palo sacro',
          richiede: ['preghiera'],
          passi: [...IDOLI.abbattono(), det('non-sopporta'), senti('g-pentiti')],
        },
      ],
    },
    {
      id: 'geova-tob',
      titolo: 'L’uomo cacciato di casa',
      luogo: 'Il paese di Tob',
      ...palcoTob(io),
      inizioX: 1000,
      ingresso: [
        {
          t: 'narra',
          testo: 'Gli ammoniti fanno guerra a Israele, e gli anziani di Galaad vanno subito nel paese di Tob a richiamare Iefte, che i suoi fratellastri avevano scacciato.',
          certezza: 'scritto',
          fonti: [b('Giudici', 11, '2-5')],
        },
      ],
      punti: [
        {
          id: 'anziani',
          x: 1100,
          tipo: 'ascolta',
          etichetta: 'Gli anziani e Iefte',
          passi: [...TOB.arrivo(io), ...TOB.richiesta(io), ...TOB.accordo(io), det('scelto-da-dio')],
        },
      ],
    },
    {
      id: 'geova-mizpa',
      titolo: '«Geova il Giudice»',
      luogo: 'Mizpa di Galaad',
      ...palcoMizpa(io),
      inizioX: 1300,
      ingresso: [
        {
          t: 'narra',
          testo: 'Il popolo nomina Iefte suo capo e comandante. A Mizpa Iefte ripete davanti a Geova tutto ciò che aveva detto.',
          certezza: 'scritto',
          fonti: [b('Giudici', 11, '11')],
        },
      ],
      punti: [
        { id: 'capo', x: 1700, tipo: 'osserva', etichetta: 'Il popolo', passi: [...MIZPA.capo()] },
        {
          id: 'messaggi',
          x: 1100,
          tipo: 'ascolta',
          etichetta: 'I messaggi al re di Ammon',
          richiede: ['capo'],
          passi: [
            ...MIZPA.primo(io),
            ...MIZPA.risposta(),
            RISPOSTA_RE,
            ...MIZPA.secondo(io),
            {
              t: 'attivita',
              a: {
                tipo: 'completa',
                id: 'g-scaccia',
                consegna: 'Chi aveva dato a Israele quella terra, secondo Iefte? Completa il versetto.',
                verso: 'gdc-11-23',
                testo: '“‘Fu Geova, l’Iddio d’Israele, che scacciò gli [[amorrei]] davanti al suo popolo; e adesso tu vorresti scacciare Israele? Tu non possiedi forse qualunque cosa il tuo dio [[Chèmos]] ti conceda di possedere? Allo stesso modo noi scacceremo chiunque [[Geova]] nostro Dio abbia scacciato davanti a noi.',
                distrattori: ['moabiti', 'Bàal', 'Dàgon'],
              },
            },
            det('vera-questione'),
          ],
        },
        {
          id: 'spirito',
          x: 1250,
          tipo: 'agisci',
          etichetta: 'Dai il tuo spirito a Iefte',
          richiede: ['messaggi'],
          passi: [
            {
              t: 'narra',
              testo: 'Il re degli ammoniti non vuole ascoltare. Lo spirito di Geova viene su Iefte.',
              certezza: 'scritto',
              fonti: [b('Giudici', 11, '28, 29')],
            },
            det('spirito'),
            ...MIZPA.voto(io),
          ],
        },
      ],
    },
    {
      id: 'geova-battaglia',
      titolo: 'Glieli diede in mano',
      luogo: 'La terra degli ammoniti',
      ...palcoBattaglia(io),
      inizioX: 1100,
      ingresso: [{ t: 'narra', testo: 'Iefte va a combattere contro gli ammoniti.', certezza: 'scritto', fonti: [b('Giudici', 11, '32')] }],
      punti: [
        {
          id: 'vittoria',
          x: 1300,
          tipo: 'agisci',
          etichetta: 'Dai gli ammoniti in mano a Iefte',
          passi: [
            {
              t: 'attivita',
              a: {
                tipo: 'domanda',
                id: 'g-voto',
                domanda: 'Iefte ha promesso a Geova la persona che gli sarebbe uscita incontro. Che cosa fa Geova?',
                opzioni: ['Rifiuta il voto e lascia Israele senza aiuto', 'Accoglie il voto e gli dà in mano gli ammoniti', 'Gli chiede di cambiare il voto'],
                corretta: 1,
                dettaglio: 'udi-voto',
              },
            },
            ...BATTAGLIA.vittoria(io),
            senti('g-voto'),
          ],
        },
      ],
    },
    {
      id: 'geova-ritorno',
      titolo: 'L’unica figlia',
      luogo: 'Mizpa, la casa di Iefte',
      ...palcoRitorno(io),
      inizioX: 1100,
      ingresso: [{ t: 'narra', testo: 'Iefte torna a casa sua, a Mizpa.', certezza: 'scritto', fonti: [b('Giudici', 11, '34')] }],
      punti: [
        {
          id: 'casa',
          x: 700,
          tipo: 'osserva',
          etichetta: 'La casa di Iefte',
          passi: [
            ...RITORNO.arrivo(io),
            ...RITORNO.esce(io),
            {
              t: 'narra',
              testo: 'Sua figlia gli esce incontro suonando il tamburello e danzando. Quando la vede, Iefte si strappa le vesti.',
              certezza: 'scritto',
              fonti: [b('Giudici', 11, '34, 35')],
            },
            ...RITORNO.dolore(io),
            ...RITORNO.risposta(io),
            ...RITORNO.richiesta(io),
          ],
        },
        {
          id: 'legge',
          x: 950,
          tipo: 'leggi',
          etichetta: 'La tua Legge',
          richiede: ['casa'],
          passi: [{ t: 'verso', id: 'dt-18-10', evidenzia: ['bruci suo figlio o sua figlia nel fuoco', 'detestabile per Geova'] }, det('molec')],
        },
      ],
    },
    {
      id: 'geova-monti',
      titolo: 'Due mesi sui monti',
      luogo: 'I monti',
      ...palcoMonti(io),
      inizioX: 950,
      ingresso: [
        {
          t: 'narra',
          testo: 'La figlia di Iefte è sui monti con le sue compagne, a piangere la sua verginità.',
          certezza: 'scritto',
          fonti: [b('Giudici', 11, '38')],
        },
      ],
      punti: [
        {
          id: 'pianto',
          x: 950,
          tipo: 'osserva',
          etichetta: 'La figlia e le compagne',
          passi: [...MONTI.pianto(io), det('autorita'), ...MONTI.fine(io)],
        },
      ],
    },
    {
      id: 'geova-silo',
      titolo: 'Un olocausto vivente',
      luogo: 'Il santuario',
      ...palcoSilo(io),
      inizioX: 1100,
      ingresso: [
        {
          t: 'narra',
          testo: 'Al termine dei due mesi Iefte adempie il voto: porta sua figlia al santuario, perché serva Geova per tutta la vita.',
          certezza: 'libro',
          ricostruzione: true,
          fonti: [b('Giudici', 11, '39'), F.libro, F.it(16)],
        },
      ],
      punti: [
        { id: 'olocausto', x: 1000, tipo: 'osserva', etichetta: 'L’olocausto', passi: [...SILO.olocausto(), det('olocausto-significa'), ...SILO.congedo(io)] },
        {
          id: 'giovani',
          x: 1700,
          tipo: 'osserva',
          etichetta: 'Le giovani israelite',
          richiede: ['olocausto'],
          passi: [
            {
              t: 'narra',
              testo: 'Di anno in anno, quattro giorni all’anno, le giovani israelite vanno a lodare la figlia di Iefte.',
              certezza: 'scritto',
              fonti: [b('Giudici', 11, '40')],
            },
            ...SILO.visita(io),
            det('tanah'),
            senti('g-sacrificio'),
          ],
        },
      ],
    },
  ],
  epilogo: [],
};
