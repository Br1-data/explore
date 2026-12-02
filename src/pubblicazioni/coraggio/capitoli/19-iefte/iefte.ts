import type { Passo, Ruolo } from '@/contenuti/tipi';
import { F, b } from './base';
import { BATTAGLIA, MIZPA, RITORNO, SILO, TOB, palcoBattaglia, palcoMizpa, palcoRitorno, palcoSilo, palcoTob } from './racconto';

const det = (id: string): Passo => ({ t: 'dettaglio', id });
const senti = (id: string): Passo => ({ t: 'senti', id });
const io = 'iefte';

/** La risposta del re degli ammoniti (11:13), riferita dal messaggero. */
export const RISPOSTA_RE: Passo = {
  t: 'narra',
  testo: 'Il re degli ammoniti risponde ai messaggeri: quando Israele salì dall’Egitto prese la sua terra, dall’Arnon allo Iabboc e fino al Giordano. Ora vuole che gliela restituiscano pacificamente.',
  certezza: 'scritto',
  fonti: [b('Giudici', 11, '13')],
};

/**
 * Il punto di vista di Iefte: cacciato dai fratellastri, richiamato dagli anziani di
 * Galaad, cerca prima il dialogo, fa il voto, vince e lo mantiene anche quando gli
 * spezza il cuore (Giudici 11:1-39).
 */
export const iefte: Ruolo = {
  id: 'iefte',
  nome: 'Iefte',
  titolo: 'Il guerriero che mantenne la parola',
  descrizione:
    'Cacciato di casa, vieni richiamato per guidare Galaad contro gli ammoniti. Cerchi il dialogo, fai un voto a Geova, vinci, e al ritorno ti esce incontro tua figlia.',
  fedelta:
    'Giudici 11:1-39 ed Ebrei 11:32. Le parole di Iefte sono quelle del testo; ciò che provava lo dice il testo («Mi hai spezzato il cuore») o lo spiegano il libro e le pubblicazioni che cita.',
  modo: 'cammina',
  stile: 'iefte',
  durata: '12-15 minuti',
  conclusione: 'Hai vissuto il racconto nei panni di Iefte',
  scene: [
    {
      id: 'iefte-tob',
      titolo: '«Perché adesso venite da me?»',
      luogo: 'Il paese di Tob',
      ...palcoTob(io),
      inizioX: 880,
      ingresso: [
        {
          t: 'narra',
          titolo: 'Sei Iefte il galaadita',
          testo: 'Sei Iefte, un potente guerriero. I figli della moglie di tuo padre ti hanno scacciato: ti sei stabilito nel paese di Tob, e uomini senza occupazione si sono messi al tuo seguito.',
          certezza: 'scritto',
          fonti: [b('Giudici', 11, '1-3')],
        },
      ],
      punti: [
        { id: 'origine', x: 520, tipo: 'esamina', etichetta: 'La tua tenda', passi: [det('legittimo'), det('primogenito')] },
        { id: 'fuoco', x: 760, tipo: 'medita', etichetta: 'Ripensa alla casa di tuo padre', passi: [det('giuseppe'), senti('ie-cacciato')] },
        {
          id: 'anziani',
          x: 1100,
          tipo: 'ascolta',
          etichetta: 'Gli anziani di Galaad',
          richiede: ['origine'],
          passi: [
            {
              t: 'narra',
              testo: 'Gli ammoniti fanno guerra a Israele, e gli anziani di Galaad vengono subito nel paese di Tob a richiamarti.',
              certezza: 'scritto',
              fonti: [b('Giudici', 11, '4, 5')],
            },
            ...TOB.arrivo(io),
            ...TOB.richiesta(io),
          ],
        },
        {
          id: 'rispondi',
          x: 1200,
          tipo: 'agisci',
          etichetta: 'Rispondi agli anziani',
          richiede: ['anziani'],
          passi: [
            {
              t: 'attivita',
              a: {
                tipo: 'condotta',
                id: 'ie-rancore',
                narrata: true,
                situazione: 'Gli anziani che ti hanno lasciato cacciare ti chiedono di guidarli contro gli ammoniti. Hai appena ricordato loro il torto. E adesso?',
                base: [b('Giudici', 11, '5-11'), F.libro],
                opzioni: [
                  {
                    testo: 'Li rimandi indietro: ora tocca a loro arrangiarsi.',
                    esito: 'Iefte non li ignorò per ripicca: accettò di tornare con loro a combattere.',
                    fonti: [b('Giudici', 11, '9-11')],
                  },
                  {
                    testo: 'Chiedi in cambio l’eredità che ti hanno tolto.',
                    esito: 'Iefte non chiese l’eredità: disse che sarebbe diventato il loro capo se Geova avesse sconfitto gli ammoniti.',
                    fonti: [b('Giudici', 11, '9')],
                  },
                  { testo: 'Accetti di tornare a combattere per Galaad.', fedele: true, dettaglio: 'senza-rancore' },
                ],
              },
            },
            ...TOB.accordo(io),
          ],
        },
      ],
    },
    {
      id: 'iefte-mizpa',
      titolo: '«Che cos’hai contro di me?»',
      luogo: 'Mizpa di Galaad',
      ...palcoMizpa(io),
      inizioX: 1200,
      ingresso: [
        {
          t: 'narra',
          testo: 'Sei tornato con gli anziani di Galaad. Il popolo ti nomina suo capo e comandante, e a Mizpa ripeti davanti a Geova tutto ciò che avevi detto.',
          certezza: 'scritto',
          fonti: [b('Giudici', 11, '11')],
        },
      ],
      punti: [
        {
          id: 'messaggero',
          x: 1050,
          tipo: 'agisci',
          etichetta: 'Il messaggero',
          passi: [
            ...MIZPA.capo(),
            {
              t: 'attivita',
              a: {
                tipo: 'condotta',
                id: 'ie-dialogo',
                narrata: true,
                situazione: 'Gli ammoniti sono venuti ad attaccare il paese. Sei appena diventato capo e comandante di Galaad.',
                base: [b('Giudici', 11, '12-28'), F.libro],
                opzioni: [
                  {
                    testo: 'Attacchi subito, prima che avanzino.',
                    esito: 'Iefte non attaccò subito: prima mandò messaggeri al re degli ammoniti.',
                    fonti: [b('Giudici', 11, '12')],
                  },
                  {
                    testo: 'Gli cedi la terra che reclama, pur di evitare la guerra.',
                    esito: 'Iefte non cedette la terra: spiegò al re che Israele non l’aveva presa né ai moabiti né agli ammoniti.',
                    fonti: [b('Giudici', 11, '15')],
                  },
                  { testo: 'Mandi messaggeri a chiedere al re che cosa ha contro di te.', fedele: true, dettaglio: 'dialogo' },
                ],
              },
            },
            ...MIZPA.primo(io),
          ],
        },
        {
          id: 'risposta',
          x: 1400,
          tipo: 'ascolta',
          etichetta: 'La risposta del re',
          richiede: ['messaggero'],
          passi: [
            ...MIZPA.risposta(),
            RISPOSTA_RE,
            ...MIZPA.secondo(io),
            det('storia'),
            { t: 'narra', testo: 'Il re degli ammoniti non vuole ascoltare il tuo messaggio.', certezza: 'scritto', fonti: [b('Giudici', 11, '28')] },
          ],
        },
        {
          id: 'voto',
          x: 1600,
          tipo: 'agisci',
          etichetta: 'Fai un voto a Geova',
          richiede: ['risposta'],
          passi: [
            {
              t: 'narra',
              testo: 'Lo spirito di Geova viene su di te. Attraversi Galaad e Manasse fino a Mizpe di Galaad, e da lì muovi contro gli ammoniti.',
              certezza: 'scritto',
              fonti: [b('Giudici', 11, '29')],
            },
            {
              t: 'attivita',
              a: {
                tipo: 'completa',
                id: 'ie-voto',
                consegna: 'Che cosa prometti a Geova? Completa il versetto.',
                verso: 'gdc-11-30',
                testo: 'Quindi Iefte fece un [[voto]] a Geova dicendo: “Se mi darai in mano gli ammoniti, allora, quando tornerò vittorioso dalla guerra contro di loro, la persona che uscirà dalla [[porta]] di casa mia per venirmi incontro apparterrà a te, o Geova, e te la offrirò come [[olocausto]]”.',
                distrattori: ['giuramento', 'tenda', 'sacrificio'],
              },
            },
            ...MIZPA.voto(io),
            det('giacobbe'),
            det('sapeva'),
          ],
        },
      ],
    },
    {
      id: 'iefte-battaglia',
      titolo: 'Da Aroer a Minnit',
      luogo: 'La terra degli ammoniti',
      ...palcoBattaglia(io),
      inizioX: 800,
      ingresso: [{ t: 'narra', testo: 'Vai a combattere contro gli ammoniti.', certezza: 'scritto', fonti: [b('Giudici', 11, '32')] }],
      punti: [
        {
          id: 'attacca',
          x: 1150,
          tipo: 'agisci',
          etichetta: 'Guida i tuoi uomini',
          passi: [...BATTAGLIA.vittoria(io), { t: 'narra', testo: 'Geova te li dà in mano.', certezza: 'scritto', fonti: [b('Giudici', 11, '32')] }],
        },
        {
          id: 'citta',
          x: 1700,
          tipo: 'leggi',
          etichetta: 'Le città conquistate',
          richiede: ['attacca'],
          passi: [
            {
              t: 'attivita',
              a: {
                tipo: 'trova',
                id: 'ie-citta',
                consegna: 'Fin dove arriva la vittoria? Trova i luoghi e il numero delle città.',
                rif: 'Giudici 11:33',
                testo: 'Iefte li colpì da [[Aroèr]] a [[Minnìt]], conquistando [[20 città]], e fino ad [[Abèl-Cheramìm]]; fece una strage. Così gli ammoniti vennero sottomessi agli israeliti.',
                spiegazione: 'Da Aroer a Minnit e fino ad Abel-Cheramim: 20 città conquistate.',
                dettaglio: 'venti-citta',
              },
            },
          ],
        },
      ],
    },
    {
      id: 'iefte-ritorno',
      titolo: '«Oh no, figlia mia!»',
      luogo: 'Mizpa, davanti a casa tua',
      ...palcoRitorno(io),
      inizioX: 1900,
      ingresso: [{ t: 'narra', testo: 'Finalmente torni a casa tua, a Mizpa.', certezza: 'scritto', fonti: [b('Giudici', 11, '34')] }],
      punti: [
        {
          id: 'casa',
          x: 760,
          tipo: 'osserva',
          etichetta: 'La porta di casa tua',
          passi: [
            ...RITORNO.esce(io),
            {
              t: 'narra',
              testo: 'Ecco, tua figlia ti esce incontro suonando il tamburello e danzando! È la tua unica figlia: oltre a lei non hai nessun altro figlio o figlia.',
              certezza: 'scritto',
              fonti: [b('Giudici', 11, '34')],
            },
            det('servitore'),
            { t: 'narra', testo: 'Quando la vedi, ti strappi le vesti.', certezza: 'scritto', fonti: [b('Giudici', 11, '35')] },
            ...RITORNO.dolore(io),
            det('bocca'),
            senti('ie-cuore'),
          ],
        },
        {
          id: 'figlia',
          x: 900,
          tipo: 'ascolta',
          etichetta: 'Tua figlia',
          richiede: ['casa'],
          passi: [...RITORNO.risposta(io), ...RITORNO.richiesta(io), { t: 'narra', testo: 'La lasci andare via per due mesi.', certezza: 'scritto', fonti: [b('Giudici', 11, '38')] }],
        },
      ],
    },
    {
      id: 'iefte-silo',
      titolo: 'Il voto adempiuto',
      luogo: 'Il santuario',
      ...palcoSilo(io),
      inizioX: 900,
      ingresso: [
        {
          t: 'narra',
          testo: 'Al termine dei due mesi tua figlia è tornata da te, e tu adempi il voto che la riguarda: la porti al santuario, dove servirà Geova per tutta la vita.',
          certezza: 'libro',
          ricostruzione: true,
          fonti: [b('Giudici', 11, '39'), F.libro, F.it(16)],
        },
      ],
      punti: [
        { id: 'altare', x: 1000, tipo: 'agisci', etichetta: 'L’olocausto', passi: [...SILO.olocausto(), det('olocausto-animale')] },
        {
          id: 'figlia',
          x: 1150,
          tipo: 'medita',
          etichetta: 'Tua figlia',
          richiede: ['altare'],
          passi: [
            det('nessun-discendente'),
            {
              t: 'attivita',
              a: {
                tipo: 'domanda',
                id: 'ie-parola',
                domanda: 'Che cosa chiedeva la Legge a chi faceva un voto a Geova?',
                opzioni: ['Poteva ripensarci, se le cose cambiavano', 'Doveva fare tutto ciò che aveva promesso', 'Bastava chiedere scusa a un sacerdote'],
                corretta: 1,
                spiegazione: 'Chi faceva un voto a Geova non doveva venir meno alla sua parola, ma fare tutto ciò che aveva promesso. Iefte lo mantenne anche se gli costava moltissimo.',
                fonti: [b('Numeri', 30, '2'), F.w17],
              },
            },
          ],
        },
        {
          id: 'congedo',
          x: 400,
          tipo: 'agisci',
          etichetta: 'Torna a casa',
          richiede: ['figlia'],
          passi: [...SILO.congedo(io), { t: 'verso', id: 'eb-11-32', evidenzia: ['Iefte'] }, det('testimoni')],
        },
      ],
    },
  ],
  epilogo: [],
};
