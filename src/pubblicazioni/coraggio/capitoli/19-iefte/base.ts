import { b, LIBRO_BASE, perspicacia, RIVISTE, verso } from '@/contenuti/fonti';
import type { Dettaglio, Fonte, Sensazione, SezioneStudio, Verso } from '@/contenuti/tipi';

export { b };

/**
 * Capitolo 19 — Iefte e sua figlia: «Tennero fede a un voto con spirito di sacrificio».
 *
 * Il capitolo copre Giudici 10:15, 16 e 11:1-40. Resta fuori Giudici 12 (la lite con
 * Efraim e gli anni di Iefte come giudice). Il voto non fu un sacrificio umano: la
 * figlia fu dedicata al servizio di Geova presso il tabernacolo (Deuteronomio 18:10, 12;
 * Perspicacia, «Iefte»).
 */

export const URL_CAPITOLO = `${LIBRO_BASE}/dal-tempo-patriarchi-a-giudici/iefte-e-figlia-tennero-fede-a-voto/`;
const URL_TEMPO = `${LIBRO_BASE}/dal-tempo-patriarchi-a-giudici/linea-tempo-patriarchi-giudici/`;
const URL_W16 = `${RIVISTE}/torre-di-guardia-studio-aprile-2016/agiamo-con-fede-per-approvazione-dio/`;
const URL_W17 = `${RIVISTE}/torre-di-guardia-studio-aprile-2017/voto-fatto-pagalo/`;
const IEFTE = perspicacia('Iefte');

/** Un paragrafo di Perspicacia, «Iefte» (l’ancora `#pN` è il paragrafo N-1). */
const it = (par: number): Fonte => ({ rif: `Perspicacia nello studio delle Scritture, «Iefte», par. ${par}`, url: `${IEFTE.url}#p${par + 1}` });

export const F = {
  libro: { rif: 'Libro, cap. 19 «Tennero fede a un voto con spirito di sacrificio»', url: URL_CAPITOLO } as Fonte,
  immagine: { rif: 'Libro, cap. 19, immagine del capitolo', url: URL_CAPITOLO } as Fonte,
  immagineA: { rif: 'Libro, cap. 19, immagine A', url: URL_CAPITOLO } as Fonte,
  immagineB: { rif: 'Libro, cap. 19, immagine B', url: URL_CAPITOLO } as Fonte,
  it,
  /** La Torre di Guardia, aprile 2016, «Agiamo con fede per avere l’approvazione di Dio»: `p` è l’ancora. */
  w16: (p: number, par: number): Fonte => ({
    rif: `La Torre di Guardia, aprile 2016, «Agiamo con fede per avere l’approvazione di Dio», par. ${par}`,
    url: `${URL_W16}#p${p}`,
  }),
  w17: { rif: 'La Torre di Guardia, aprile 2017, «Il voto che hai fatto, pagalo», par. 6', url: `${URL_W17}#p14` } as Fonte,
};

/** Giudici 11:1-40 alla lettera, un versetto per riga (le note sono in VERSI). */
const G11 = [
  'Ora Iefte il galaadita era un potente guerriero; era figlio di una prostituta, e suo padre era Gàlaad.',
  'Ma Gàlaad ebbe figli anche da sua moglie. Una volta cresciuti, i figli della moglie scacciarono Iefte dicendogli: “Tu non avrai nessuna eredità nella casa di nostro padre, perché sei figlio di un’altra donna”.',
  'Allora Iefte fuggì via dai suoi fratelli e si stabilì nel paese di Tob. A lui si unirono uomini senza occupazione, che si misero al suo seguito.',
  'Qualche tempo dopo, gli ammoniti fecero guerra a Israele.',
  'E quando gli ammoniti mossero guerra a Israele, gli anziani di Gàlaad andarono immediatamente nel paese di Tob a richiamare Iefte.',
  '“Vieni e diventa nostro comandante”, gli dissero, “così potremo combattere contro gli ammoniti”.',
  'Ma Iefte rispose agli anziani di Gàlaad: “Non siete voi quelli che mi odiavano al punto di cacciarmi dalla casa di mio padre? Perché adesso che siete in difficoltà venite da me?”',
  'Allora gli anziani di Gàlaad dissero a Iefte: “Proprio per questo ora siamo tornati da te. Se vieni con noi a combattere contro gli ammoniti, diventerai il capo di tutti noi abitanti di Gàlaad”.',
  'Iefte disse dunque agli anziani di Gàlaad: “Se mi fate tornare per combattere contro gli ammoniti e Geova li sconfiggerà per me, allora diventerò davvero il vostro capo!”',
  'Gli anziani di Gàlaad risposero a Iefte: “Geova sia testimone fra noi se non faremo come dici”.',
  'Così Iefte andò con gli anziani di Gàlaad, e il popolo lo nominò suo capo e comandante. E a Mizpa Iefte ripeté davanti a Geova tutto ciò che aveva detto.',
  'Iefte mandò poi messaggeri al re degli ammoniti per chiedergli: “Che cos’hai contro di me? Perché sei venuto ad attaccare il mio paese?”',
  'Il re degli ammoniti rispose ai messaggeri di Iefte: “La ragione è che quando Israele salì dall’Egitto prese la mia terra, dall’Àrnon allo Iàbboc e fino al Giordano. Ora restituiscila pacificamente”.',
  'Ma Iefte mandò di nuovo messaggeri al re degli ammoniti',
  'per dirgli: “Iefte dice questo: ‘Israele non prese il territorio dei moabiti né quello degli ammoniti.',
  'Infatti, quando salì dall’Egitto, Israele attraversò il deserto fino al Mar Rosso e arrivò a Càdes;',
  'quindi mandò messaggeri al re di Èdom per chiedergli: “Per favore, permettici di attraversare il tuo paese”. Ma il re di Èdom non volle ascoltare. Israele si rivolse anche al re di Mòab, ma nemmeno lui acconsentì. Così Israele rimase a Càdes.',
  'Proseguendo poi il cammino nel deserto, girò attorno al territorio di Èdom e a quello di Mòab; passò a est del territorio di Mòab e si accampò nella regione dell’Àrnon. Non oltrepassò i confini di Mòab: l’Àrnon era infatti il confine di Mòab.',
  '“‘Successivamente Israele mandò messaggeri a Sihòn, re degli amorrei, re di Èsbon, e gli disse: “Per favore, permettici di attraversare il tuo paese per raggiungere il nostro”.',
  'Ma Sihòn non si fidò a far passare Israele per il suo territorio; così radunò tutto il suo popolo, si accampò a Iàaz e mosse guerra a Israele.',
  'Pertanto Geova, l’Iddio d’Israele, diede Sihòn e tutto il suo popolo in mano a Israele, che li sconfisse; e Israele prese possesso di tutto il territorio degli amorrei che abitavano quella regione.',
  'Dall’Àrnon allo Iàbboc e dal deserto al Giordano, prese possesso di tutto il territorio degli amorrei.',
  '“‘Fu Geova, l’Iddio d’Israele, che scacciò gli amorrei davanti al suo popolo; e adesso tu vorresti scacciare Israele?',
  'Tu non possiedi forse qualunque cosa il tuo dio Chèmos ti conceda di possedere? Allo stesso modo noi scacceremo chiunque Geova nostro Dio abbia scacciato davanti a noi.',
  'Ora, sei forse migliore di Bàlac, figlio di Zippòr, re di Mòab? Si mise mai a contendere con Israele, o gli mosse mai guerra?',
  'Sono 300 anni che Israele dimora a Èsbon e nei suoi villaggi, ad Aroèr e nei suoi villaggi, e in tutte le città che stanno sulle sponde dell’Àrnon: perché non avete mai cercato di riprenderveli in tutto questo tempo?',
  'Io non ho peccato contro di te, e tu hai torto ad attaccarmi. Geova il Giudice sia oggi giudice tra il popolo d’Israele e il popolo di Àmmon’”.',
  'Il re degli ammoniti, però, non volle ascoltare il messaggio inviatogli da Iefte.',
  'E lo spirito di Geova venne su Iefte, e lui attraversò Gàlaad e Manasse per andare a Mizpe di Gàlaad; da Mizpe di Gàlaad mosse contro gli ammoniti.',
  'Quindi Iefte fece un voto a Geova dicendo: “Se mi darai in mano gli ammoniti,',
  'allora, quando tornerò vittorioso dalla guerra contro di loro, la persona che uscirà dalla porta di casa mia per venirmi incontro apparterrà a te, o Geova, e te la offrirò come olocausto”.',
  'Iefte andò dunque a combattere contro gli ammoniti, e Geova glieli diede in mano.',
  'Iefte li colpì da Aroèr a Minnìt, conquistando 20 città, e fino ad Abèl-Cheramìm; fece una strage. Così gli ammoniti vennero sottomessi agli israeliti.',
  'Infine Iefte tornò a casa sua a Mizpa, ed ecco, sua figlia gli uscì incontro suonando il tamburello e danzando! Era la sua unica figlia: oltre a lei, Iefte non aveva nessun altro figlio o figlia.',
  'Quando la vide, si strappò le vesti ed esclamò: “Oh no, figlia mia! Mi hai spezzato il cuore, perché alla fine sei tu la persona che allontano. Ma ho fatto un voto a Geova e non posso tornare sui miei passi”.',
  'Lei comunque gli rispose: “Padre mio, se hai fatto un voto a Geova, fammi come hai promesso, dato che Geova ha compiuto per te la vendetta sui tuoi nemici, gli ammoniti”.',
  'Poi disse a suo padre: “Ti chiedo solo una cosa: lasciami libera per due mesi. Permettimi di andare sui monti a piangere la mia verginità insieme alle mie compagne”.',
  'Iefte le rispose: “Va’ pure”. Così la lasciò andare via per due mesi, e lei andò sui monti con le sue compagne a piangere la sua verginità.',
  'Al termine dei due mesi tornò da suo padre, dopodiché lui adempì il voto che la riguardava. Lei non ebbe mai rapporti con un uomo. E in Israele si affermò questa consuetudine:',
  'di anno in anno, quattro giorni all’anno, le giovani israelite andavano a lodare la figlia di Iefte il galaadita.',
];

/** I versetti da `da` ad `a` di Giudici 11, uniti come nel testo. */
const g11 = (da: number, a = da): string => G11.slice(da - 1, a).join(' ');

const NOTE_11 = {
  testimone: '11:10 «testimone»: lett. “colui che ode”.',
  contro: '11:12 «Che cos’hai contro di me?»: lett. “Che cosa a me e a te?”',
  villaggi: '11:26 «villaggi»: o “villaggi circostanti”, “borgate dipendenti”.',
  vittorioso: '11:31 «vittorioso»: o “in pace”.',
  voto: '11:35 «ho fatto un voto»: lett. “ho aperto la mia bocca”.',
  compagne: '11:37 «a piangere la mia verginità insieme alle mie compagne»: o “a piangere con le mie amiche perché non mi sposerò mai”.',
  consuetudine: '11:39 «consuetudine»: o “norma”.',
};

export const VERSI: Record<string, Verso> = {
  'gdc-10-15': verso(
    'Giudici 10:15, 16',
    b('Giudici', 10, '15, 16'),
    'Ma gli israeliti dissero a Geova: “Abbiamo peccato. Facci qualunque cosa sia giusta ai tuoi occhi. Solo, ti preghiamo, liberaci in questo giorno!” Ed eliminarono di mezzo a loro gli dèi stranieri e servirono Geova, così che egli non poté più sopportare le sofferenze di Israele.',
    ['10:16 «non poté più sopportare»: o “la sua anima divenne impaziente”.'],
  ),
  'gdc-11-1': verso('Giudici 11:1-40', b('Giudici', 11, '1-40'), g11(1, 40), Object.values(NOTE_11)),
  'gdc-11-9': verso('Giudici 11:9-11', b('Giudici', 11, '9-11'), g11(9, 11), [NOTE_11.testimone]),
  'gdc-11-23': verso('Giudici 11:23, 24', b('Giudici', 11, '23, 24'), g11(23, 24)),
  'gdc-11-30': verso('Giudici 11:30, 31', b('Giudici', 11, '30, 31'), g11(30, 31), [NOTE_11.vittorioso]),
  'gdc-11-32': verso('Giudici 11:32, 33', b('Giudici', 11, '32, 33'), g11(32, 33)),
  'gdc-11-36': verso('Giudici 11:36, 37', b('Giudici', 11, '36, 37'), g11(36, 37), [NOTE_11.compagne]),
  'gdc-11-39': verso('Giudici 11:39, 40', b('Giudici', 11, '39, 40'), g11(39, 40), [NOTE_11.consuetudine]),
  'dt-18-10': verso(
    'Deuteronomio 18:10-12',
    b('Deuteronomio', 18, '10-12'),
    'Non si deve trovare in te nessuno che bruci suo figlio o sua figlia nel fuoco, che usi la divinazione, che pratichi la magia, che tragga presagi, nessuno stregone, nessuno che faccia malefìci, che consulti medium o indovini, o che interroghi i morti. Chiunque fa queste cose, infatti, è detestabile per Geova, e a motivo di queste pratiche detestabili Geova tuo Dio scaccia quelle nazioni davanti a te.',
  ),
  'eb-11-32': verso(
    'Ebrei 11:32',
    b('Ebrei', 11, '32'),
    'E cos’altro posso dire? Non mi basterebbe il tempo se volessi raccontare di Gedeone, di Bàrac, di Sansone, di Iefte, di Davide, di Samuele e degli altri profeti.',
  ),
  '1sam-2-22': verso(
    '1 Samuele 2:22',
    b('1 Samuele', 2, '22'),
    'Ora Eli, che era molto vecchio, era venuto a sapere tutto quello che i suoi figli facevano a tutto Israele, e che avevano rapporti sessuali con le donne che servivano all’ingresso della tenda dell’incontro.',
  ),
};

/** Le parole pronunciate, alla lettera (Giudici 10:15; 11:6-12, 27-38): ogni punto di vista le sente uguali. */
export const PAROLE = {
  // Gli israeliti a Geova (10:15).
  peccato: 'Abbiamo peccato. Facci qualunque cosa sia giusta ai tuoi occhi. Solo, ti preghiamo, liberaci in questo giorno!',
  // A Tob (11:6-10).
  vieni: 'Vieni e diventa nostro comandante',
  potremo: 'così potremo combattere contro gli ammoniti',
  odiavano: 'Non siete voi quelli che mi odiavano al punto di cacciarmi dalla casa di mio padre? Perché adesso che siete in difficoltà venite da me?',
  tornati: 'Proprio per questo ora siamo tornati da te. Se vieni con noi a combattere contro gli ammoniti, diventerai il capo di tutti noi abitanti di Gàlaad',
  capo: 'Se mi fate tornare per combattere contro gli ammoniti e Geova li sconfiggerà per me, allora diventerò davvero il vostro capo!',
  testimone: 'Geova sia testimone fra noi se non faremo come dici',
  // A Mizpa: i messaggi al re di Ammon e il voto (11:12, 27, 30, 31).
  contro: 'Che cos’hai contro di me? Perché sei venuto ad attaccare il mio paese?',
  giudice: 'Io non ho peccato contro di te, e tu hai torto ad attaccarmi. Geova il Giudice sia oggi giudice tra il popolo d’Israele e il popolo di Àmmon',
  voto: 'Se mi darai in mano gli ammoniti, allora, quando tornerò vittorioso dalla guerra contro di loro, la persona che uscirà dalla porta di casa mia per venirmi incontro',
  olocausto: 'apparterrà a te, o Geova, e te la offrirò come olocausto',
  // Il ritorno a casa (11:35-38).
  ohNo: 'Oh no, figlia mia! Mi hai spezzato il cuore, perché alla fine sei tu la persona che allontano',
  passi: 'Ma ho fatto un voto a Geova e non posso tornare sui miei passi',
  padreMio: 'Padre mio, se hai fatto un voto a Geova, fammi come hai promesso, dato che Geova ha compiuto per te la vendetta sui tuoi nemici, gli ammoniti',
  chiedo: 'Ti chiedo solo una cosa: lasciami libera per due mesi',
  monti: 'Permettimi di andare sui monti a piangere la mia verginità insieme alle mie compagne',
  vaPure: 'Va’ pure',
};

function d(id: string, titolo: string, testo: string, certezza: Dettaglio['certezza'], fonti: Fonte[]): [string, Dettaglio] {
  return [id, { id, titolo, testo, certezza, fonti }];
}

export const DETTAGLI: Record<string, Dettaglio> = Object.fromEntries([
  // ——— Iefte: nessun rancore, la storia di Israele, il voto mantenuto ———
  d(
    'legittimo',
    'Figlio legittimo',
    'Sua madre era stata una prostituta prima di sposare Galaad come moglie secondaria, come Raab prima di sposare Salmon. Iefte non era un figlio illegittimo: altrimenti i fratellastri non avrebbero avuto bisogno di scacciarlo per togliergli l’eredità.',
    'libro',
    [it(3), b('Giudici', 11, '1, 2')],
  ),
  d(
    'primogenito',
    'Il primogenito',
    'Iefte era evidentemente il primogenito di Galaad: gli sarebbero spettate due parti dell’eredità e il ruolo di capofamiglia. I fratellastri potevano privarlo dell’eredità solo cacciandolo, illegalmente: la Legge la garantiva al primogenito anche se figlio di una moglie meno favorita.',
    'sembra',
    [it(4), b('Deuteronomio', 21, '15-17')],
  ),
  d(
    'senza-rancore',
    'Nessun rancore',
    'Gli anziani si rivolsero all’uomo che era stato cacciato. Iefte ricordò il torto, ma non covò rancore e non li ignorò per ripicca: accettò di tornare a combattere per Galaad. La Legge insegnava a non serbare rancore e ad aiutare anche chi ci odia.',
    'libro',
    [F.libro, F.w16(16, 7), F.w16(17, 8)],
  ),
  d(
    'giuseppe',
    'L’esempio di Giuseppe',
    'Forse Iefte aveva in mente l’esempio di Giuseppe, che i fratelli odiavano e che mostrò loro misericordia. Combattere per il nome di Geova contava per lui più dei problemi con i suoi fratelli.',
    'sembra',
    [F.w16(18, 9), b('Genesi', 37, '4')],
  ),
  d(
    'dialogo',
    'Prima il dialogo',
    'Iefte non attaccò subito: mandò dei messaggeri al re degli ammoniti per spiegargli perché non aveva alcun diritto sul territorio che voleva occupare. Solo quando il re non volle ascoltare si preparò a combattere.',
    'libro',
    [F.libro, b('Giudici', 11, '12-28')],
  ),
  d(
    'storia',
    'Tre argomenti dalla storia',
    'Iefte non era un rozzo guerriero: conosceva bene la storia del suo popolo. Ricordò che Israele non aveva molestato Ammon, Moab ed Edom; che quella terra era degli amorrei di Sihon, e Dio l’aveva data a Israele; e che per 300 anni nessuno l’aveva contestata.',
    'libro',
    [it(10), b('Giudici', 11, '15-26')],
  ),
  d(
    'giacobbe',
    'Come Giacobbe',
    'Circa 600 anni prima anche Giacobbe aveva fatto un voto. Come lui, Iefte mostrava il desiderio sincero di essere guidato da Geova e gli attribuiva in anticipo la vittoria.',
    'libro',
    [it(11), b('Genesi', 28, '20-22')],
  ),
  d(
    'sapeva',
    'Sapeva chi poteva uscire',
    'Il voto non fu avventato: Iefte probabilmente sapeva che a venirgli incontro poteva essere sua figlia, l’unica che aveva e a cui voleva molto bene. Sapeva che il voto poteva costargli molto caro.',
    'sembra',
    [F.w17, F.libro],
  ),
  d(
    'venti-citta',
    'Venti città',
    'Iefte guidò i suoi uomini con coraggio. Colpì gli ammoniti da Aroer a Minnit e fino ad Abel-Cheramim, e conquistò 20 città.',
    'scritto',
    [b('Giudici', 11, '33'), F.libro],
  ),
  d(
    'servitore',
    'Forse un servitore',
    'Iefte tornò esultante per la vittoria. Forse sperava che il primo a venirgli incontro fosse un servitore.',
    'sembra',
    [F.libro],
  ),
  d(
    'bocca',
    '«Ho aperto la mia bocca»',
    '«Ho fatto un voto» è letteralmente «ho aperto la mia bocca»: Iefte aveva dato la sua parola a Geova. Non pensò a sciogliere il voto, anche se gli spezzava il cuore.',
    'scritto',
    [b('Giudici', 11, '35'), F.w17],
  ),
  d(
    'olocausto-animale',
    'Il voto adempiuto',
    'Quando portò la figlia al santuario, allora a Silo, Iefte senza dubbio accompagnò la sua presentazione con un olocausto animale, come prescriveva la Legge.',
    'libro',
    [it(16), b('Giudici', 11, '39')],
  ),
  d(
    'nessun-discendente',
    'Il nome della famiglia',
    'Iefte non aveva altri figli: la figlia era la sua unica speranza di avere un discendente che portasse avanti il suo nome e la sua eredità in Israele. Tenne fede al voto sapendo che cosa sarebbe costato.',
    'libro',
    [it(17), F.w16(24, 14)],
  ),
  d(
    'testimoni',
    'Tra gli uomini di fede',
    'Secoli dopo, l’apostolo Paolo incluse Iefte in un elenco di uomini e donne dalla grande fede. E il racconto mostra anche il coraggio di sua figlia: lui combatté per il popolo di Dio, e lei lo sostenne.',
    'libro',
    [b('Ebrei', 11, '32'), F.libro],
  ),

  // ——— Geova: ciò che fa e perché ———
  d(
    'diciotto-anni',
    'Diciotto anni',
    'Israele aveva abbandonato Geova per servire altri dèi, e Geova aveva permesso agli ammoniti di opprimerlo per 18 anni.',
    'scritto',
    [b('Giudici', 10, '8'), F.libro],
  ),
  d(
    'non-sopporta',
    'Non poté più sopportarlo',
    'Quando il popolo eliminò gli dèi stranieri e lo servì, Geova «non poté più sopportare» le loro sofferenze. Una nota dice anche: «la sua anima divenne impaziente».',
    'scritto',
    [b('Giudici', 10, '16')],
  ),
  d(
    'scelto-da-dio',
    'Un uomo scelto da Dio',
    'Gli anziani capirono che per sconfiggere Ammon serviva un uomo scelto da Dio. Senza dubbio a Tob Iefte e i suoi uomini avevano compiuto azioni coraggiose, tali da far pensare che fosse lui.',
    'libro',
    [it(7), b('Giudici', 11, '1, 5, 6')],
  ),
  d(
    'vera-questione',
    'La vera questione',
    'Ammon si radunò per un attacco su vasta scala proprio quando Israele aveva cominciato a eliminare gli idoli e a servire Geova. Il libro e Perspicacia ne traggono che la vera questione in gioco era l’adorazione del vero Dio.',
    'libro',
    [it(6), b('Giudici', 10, '16, 17')],
  ),
  d(
    'spirito',
    'Lo spirito su Iefte',
    'Prima del voto, lo spirito di Geova venne su Iefte. Per questo non fu un voto sconsiderato: lo spirito glielo avrebbe impedito.',
    'libro',
    [b('Giudici', 11, '29'), it(14), F.libro],
  ),
  d(
    'udi-voto',
    'Geova accolse il voto',
    'Geova udì con favore il voto: accettò le condizioni proposte da Iefte e gli diede in mano gli ammoniti.',
    'libro',
    [it(11), F.w16(22, 12), b('Giudici', 11, '32')],
  ),
  d(
    'molec',
    'Ciò che Geova detesta',
    'Un sacrificio umano sarebbe stato un insulto a Geova, contro la sua Legge. Gli stessi ammoniti che Iefte combatteva facevano sacrifici umani al loro dio Molec.',
    'libro',
    [it(13)],
  ),
  d(
    'autorita',
    'Dedicare un figlio',
    'La Legge permetteva ai genitori di dedicare un figlio al servizio esclusivo di Geova presso il santuario. Così fece anche Anna con Samuele, con l’approvazione del marito Elcana.',
    'libro',
    [it(15), b('1 Samuele', 1, '11')],
  ),
  d(
    'olocausto-significa',
    'Un olocausto vivente',
    'Un olocausto era un sacrificio offerto per intero a Geova. Iefte intendeva dire che la persona sarebbe stata dedicata completamente al servizio di Dio, presso il tabernacolo, per sempre.',
    'libro',
    [F.w16(22, 12), F.libro],
  ),
  d(
    'tanah',
    '«Lodare»',
    'Il verbo ebraico tradotto «lodare» in Giudici 11:40 (tanàh) ricorre anche in Giudici 5:11, dove è tradotto «raccontare»: un vocabolario lo definisce «ripetere, raccontare».',
    'libro',
    [it(18)],
  ),

  // ——— La figlia di Iefte: il sacrificio accettato ———
  d(
    'unica',
    'L’unica figlia',
    'Era l’unica figlia di Iefte: oltre a lei, non aveva nessun altro figlio o figlia.',
    'scritto',
    [b('Giudici', 11, '34')],
  ),
  d(
    'mano-spalla',
    'Una mano sulla spalla',
    'L’immagine del capitolo mostra Iefte che si strappa le vesti e cade in ginocchio; la figlia gli si avvicina e gli mette una mano sulla spalla per rassicurarlo.',
    'libro',
    [F.immagine],
  ),
  d(
    'altruista',
    '«Fammi come hai promesso»',
    'La figlia capì subito che il voto le avrebbe cambiato la vita, e coraggiosamente disse al padre di mantenerlo. Per lei servire Geova veniva prima di tutto.',
    'libro',
    [b('Giudici', 11, '36'), F.libro, F.w16(26, 16)],
  ),
  d(
    'verginita',
    'Ciò che piangeva',
    'Non pianse per la propria morte, ma per la propria verginità: ogni israelita desiderava avere figli e tener vivi il nome e l’eredità della famiglia, e non averne era considerato una disgrazia.',
    'libro',
    [it(17), F.libro],
  ),
  d(
    'mai-sposata',
    '«Non mi sposerò mai»',
    'Una nota rende così la sua richiesta: «a piangere con le mie amiche perché non mi sposerò mai».',
    'scritto',
    [b('Giudici', 11, '37')],
  ),
  d(
    'uomo-migliore',
    'La figlia di un vincitore',
    'Come figlia del capo che aveva vinto Ammon, avrebbe potuto sposare l’uomo migliore del paese. Invece sarebbe diventata un’umile servitrice presso il tabernacolo.',
    'libro',
    [F.w16(26, 16)],
  ),
  d(
    'nazireo',
    'Non come un nazireo',
    'Il suo voto era diverso da quello di Anna per Samuele, dedicato come nazireo: un nazireo poteva sposarsi e avere una famiglia, lei no.',
    'libro',
    [F.w16(26, 16), b('1 Samuele', 1, '11')],
  ),
  d(
    'netinei',
    'Il lavoro al santuario',
    'Senza dubbio, come altri «dati» al servizio del santuario, c’era molto che poteva fare: chi serviva là raccoglieva legna, attingeva acqua, eseguiva riparazioni e aiutava sacerdoti e leviti.',
    'libro',
    [it(18)],
  ),
  d(
    'samuele',
    'Il piccolo Samuele',
    'È probabile che in quel periodo il piccolo Samuele vivesse già presso il tabernacolo. Non sappiamo se lei abbia contribuito alla sua crescita: se sì, sarà stato bello per lei, che non aveva figli suoi.',
    'sembra',
    [F.libro, it(2)],
  ),
  d(
    'mai-rapporti',
    'Pura in un luogo corrotto',
    'A quel tempo al tabernacolo alcuni commettevano immoralità; lei non si lasciò coinvolgere: «Lei non ebbe mai rapporti con un uomo». La frase viene dopo l’adempimento del voto, quindi riguarda tutta la sua vita da allora.',
    'libro',
    [b('Giudici', 11, '39'), F.libro, it(17)],
  ),

  // ——— Uno degli anziani di Galaad ———
  d(
    'galaad-allevatori',
    'Gente di pastori',
    'Gli abitanti di Galaad, a est del Giordano, erano per lo più allevatori di bestiame. A quanto pare le scorrerie degli ammoniti avevano tolto a molti di loro i possedimenti e di che vivere.',
    'sembra',
    [it(5)],
  ),
  d(
    'idoli-eliminati',
    'Via gli dèi stranieri',
    'L’immagine A del capitolo mostra uomini israeliti che abbattono un palo sacro e una donna che fa a pezzi un piccolo idolo: «eliminarono di mezzo a loro gli dèi stranieri e servirono Geova».',
    'scritto',
    [b('Giudici', 10, '16'), F.immagineA],
  ),
  d(
    'fratellastri',
    'I fratellastri fra gli anziani',
    'Sembra che tra gli anziani di Galaad ci fossero proprio i fratellastri di Iefte, quelli che l’avevano trattato molto male.',
    'sembra',
    [F.libro, it(7)],
  ),
  d(
    'tob',
    'Il paese di Tob',
    'Tob era una regione a est di Galaad, probabilmente fuori dei confini di Israele: Iefte stava sulla frontiera, esposto agli attacchi dei nemici, soprattutto di Ammon.',
    'sembra',
    [it(5)],
  ),
  d(
    'senza-occupazione',
    'Uomini senza occupazione',
    'Gli uomini che si unirono a Iefte probabilmente erano rimasti senza lavoro per le angherie degli ammoniti, e non volevano sottomettersi a loro.',
    'sembra',
    [it(5), b('Giudici', 11, '3')],
  ),
  d(
    'disprezzato',
    'Dall’uomo disprezzato',
    'Gli uomini di Galaad decisero di andare a chiedere di guidarli proprio a Iefte, che avevano disprezzato.',
    'libro',
    [it(7), b('Giudici', 11, '5')],
  ),
  d(
    'testimone',
    '«Colui che ode»',
    '«Geova sia testimone fra noi», dissero gli anziani. Letteralmente «testimone» è «colui che ode»: Geova ascoltava la loro promessa.',
    'scritto',
    [b('Giudici', 11, '10')],
  ),
  d(
    'patto',
    'Il patto a Mizpa',
    'La condizione di Iefte non era egoistica: se avesse vinto, sarebbe stato chiaro che Dio era con lui, e voleva che il dominio di Dio non venisse dimenticato appena passata la crisi. A Mizpa il patto fu concluso davanti a Geova.',
    'libro',
    [it(8), b('Giudici', 11, '11')],
  ),
  d(
    'sottomessi',
    'Ammon sottomesso',
    'Dopo diciotto anni di oppressione, la battaglia si concluse così: «gli ammoniti vennero sottomessi agli israeliti».',
    'scritto',
    [b('Giudici', 11, '33'), b('Giudici', 10, '8')],
  ),

  // ——— Una delle compagne ———
  d(
    'tempo-amiche',
    'Un po’ di tempo con le amiche',
    'La figlia di Iefte chiese solo una cosa: un po’ di tempo con le sue amiche, per esprimere il dolore di aver perso la prospettiva di sposarsi e avere figli.',
    'libro',
    [F.libro, b('Giudici', 11, '37')],
  ),
  d(
    'due-mesi',
    'Due mesi',
    'Iefte la lasciò andare per due mesi: lei andò sui monti con le sue compagne, e al termine dei due mesi tornò da suo padre.',
    'scritto',
    [b('Giudici', 11, '38, 39')],
  ),
  d(
    'silo',
    'Dove serviva',
    'Fu dedicata al servizio di Geova probabilmente presso il tabernacolo, che a quel tempo si trovava a Silo.',
    'sembra',
    [F.libro, it(16)],
  ),
  d(
    'lodare-confortare',
    'Per lodarla e confortarla',
    'La figlia di Iefte fu coraggiosa e altruista. Per questo ogni anno le ragazze d’Israele andavano a trovarla e restavano con lei quattro giorni, per lodarla e confortarla.',
    'libro',
    [F.libro, b('Giudici', 11, '40')],
  ),
  d(
    'consuetudine',
    'Una norma in Israele',
    'Quelle visite divennero una «consuetudine» in Israele; una nota dice anche «norma».',
    'scritto',
    [b('Giudici', 11, '39')],
  ),
  d(
    'gioie',
    'Le gioie del servizio',
    'Il libro dice che il servizio presso il tabernacolo avrà sicuramente avuto anche le sue gioie.',
    'libro',
    [F.libro],
  ),
]);

function s(id: string, domanda: string): [string, Sensazione] {
  return [id, { id, domanda }];
}

export const SENSAZIONI: Record<string, Sensazione> = Object.fromEntries([
  s('ie-cacciato', 'I tuoi fratelli ti hanno cacciato di casa. Che cosa ti aiuterebbe a non portare rancore?'),
  s('ie-cuore', 'Hai vinto, e la prima persona che esce di casa è tua figlia. Che cosa ti dà la forza di mantenere la parola data a Geova?'),
  s('g-voto', 'Iefte ti promette la persona che gli uscirà incontro, sapendo chi potrebbe essere. Che cosa ti dice del suo amore per te?'),
  s('g-sacrificio', 'Un padre e una figlia rinunciano a molto per la parola data a te. Come pensi che Geova consideri i sacrifici fatti per lui?'),
  s('g-pentiti', 'Il popolo ti chiede aiuto e intanto distrugge i suoi idoli. Che differenza fa, per te, ciò che fanno oltre a ciò che dicono?'),
  s('f-padre', 'Vedi tuo padre a terra, con le vesti strappate, per un voto che ti riguarda. Che cosa diresti a lui, e che cosa a te stessa?'),
  s('f-rinuncia', 'Non avrai mai una casa tua né dei figli. Che cosa ti aiuterebbe ad accettare una rinuncia così grande per Geova?'),
  s('a-chiedere', 'Devi chiedere aiuto all’uomo che hai disprezzato. Che cosa ti serve per farlo?'),
  s('a-idoli', 'Gli idoli cadono e il popolo dice a Geova: «Abbiamo peccato». Che cosa significa, per te, tornare davvero da Geova?'),
  s('c-amica', 'La tua amica ha davanti una vita senza marito e senza figli. Che cosa le diresti in quei due mesi?'),
  s('c-visita', 'Ogni anno lasci casa per quattro giorni per andare da lei. Chi, oggi, avrebbe bisogno di una visita così?'),
]);

export const STUDIO: SezioneStudio[] = [
  { id: 'parlarne', titolo: 'Per parlarne insieme', domande: [{ id: 'parlarne-1', testo: 'In quali modi Iefte e sua figlia mostrarono coraggio?' }] },
  {
    id: 'fondo',
    titolo: 'Vai più a fondo',
    nota: 'Le risposte si trovano nelle pubblicazioni indicate accanto a ogni domanda.',
    domande: [
      {
        id: 'fondo-1',
        testo: 'Perché l’attacco degli ammoniti non era solo contro gli israeliti, ma anche contro la vera adorazione?',
        fonti: [it(6), F.immagineA],
      },
      { id: 'fondo-2', testo: 'In che cosa l’atteggiamento di Iefte fu simile a quello di Giacobbe quando fece un voto a Geova?', fonti: [it(11)] },
      { id: 'fondo-3', testo: 'Perché per Iefte fu un grande sacrificio tener fede al suo voto?', fonti: [F.w17] },
      {
        id: 'fondo-4',
        testo: 'Samuele nacque verso il 1180 a.E.V. Che cosa indica che lui e la figlia di Iefte potrebbero aver servito presso il tabernacolo nello stesso periodo?',
        fonti: [it(2), { rif: 'Libro, linea del tempo «Dal tempo dei patriarchi a quello dei giudici»', url: URL_TEMPO }],
      },
    ],
  },
  {
    id: 'riguarda',
    titolo: 'Una storia che ti riguarda',
    domande: [
      { id: 'riguarda-1', testo: 'Se i genitori mostrano coraggio come Iefte, che effetto avrà sui figli?' },
      {
        id: 'riguarda-2',
        testo: 'Come possono oggi i cristiani imitare le giovani israelite che lodavano la figlia di Iefte e la aiutavano a perseverare?',
        fonti: [F.immagineB],
      },
      { id: 'riguarda-3', testo: 'In quali altri modi potresti imitare il coraggio di Iefte e di sua figlia?' },
    ],
  },
  {
    id: 'prospettiva',
    titolo: 'Una prospettiva più ampia',
    domande: [
      { id: 'prospettiva-1', testo: 'Che cosa ti insegna su Geova la storia di Iefte e di sua figlia?' },
      { id: 'prospettiva-2', testo: 'In che modo questa storia si collega al proposito di Geova?' },
      { id: 'prospettiva-3', testo: 'Che cosa vorresti chiedere a Iefte e a sua figlia quando saranno risuscitati?' },
    ],
  },
];

export const APPROFONDISCI: Fonte[] = [
  { rif: 'Il capitolo 19 del libro su jw.org (testo, audio, immagini)', url: URL_CAPITOLO },
  { rif: '«Agiamo con fede per avere l’approvazione di Dio», La Torre di Guardia, aprile 2016 (indicato nel capitolo)', url: URL_W16 },
  { rif: '«Il voto che hai fatto, pagalo», La Torre di Guardia, aprile 2017', url: URL_W17 },
  { rif: 'Perspicacia nello studio delle Scritture, «Iefte»', url: IEFTE.url },
];
