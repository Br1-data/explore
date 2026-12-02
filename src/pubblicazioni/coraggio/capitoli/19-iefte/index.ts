import { capitolo } from '../../comune';
import { anziano } from './anziano';
import { APPROFONDISCI, DETTAGLI, SENSAZIONI, STUDIO, URL_CAPITOLO, VERSI } from './base';
import { compagna } from './compagna';
import { figlia } from './figlia';
import { geova } from './geova';
import { iefte } from './iefte';

export const capitoloIefte = capitolo({
  numero: 19,
  slug: 'iefte',
  nome: 'Iefte e sua figlia',
  titolo: 'Tennero fede a un voto con spirito di sacrificio',
  url: URL_CAPITOLO,
  date: 'Periodo dei giudici, 1450-1120 a.E.V. circa',
  passiDaLeggere: ['gdc-10-15', 'gdc-11-1'],
  versi: VERSI,
  dettagli: DETTAGLI,
  sensazioni: SENSAZIONI,
  ruoli: [iefte, geova, figlia, anziano, compagna],
  studio: STUDIO,
  approfondisci: APPROFONDISCI,
});
