
import { Match, Team } from './types';

const TEAMS: Record<string, Team> = {
  MEX: { id: 'MEX', name: 'México', flag: '🇲🇽' },
  USA: { id: 'USA', name: 'USA', flag: '🇺🇸' },
  CAN: { id: 'CAN', name: 'Canadá', flag: '🇨🇦' },
  ARG: { id: 'ARG', name: 'Argentina', flag: '🇦🇷' },
  BRA: { id: 'BRA', name: 'Brasil', flag: '🇧🇷' },
  ESP: { id: 'ESP', name: 'España', flag: 'es' }, // Just flag emojis or codes
  FRA: { id: 'FRA', name: 'Francia', flag: '🇫🇷' },
  GER: { id: 'GER', name: 'Alemania', flag: '🇩🇪' },
  JPN: { id: 'JPN', name: 'Japón', flag: '🇯🇵' },
  ENG: { id: 'ENG', name: 'Inglaterra', flag: '🏴󠁧󠁢󠁥󠁮󠁧󠁿' },
};

export const MOCK_MATCHES: Match[] = [
  {
    id: 'm1',
    homeTeam: TEAMS.MEX,
    awayTeam: TEAMS.JPN,
    date: '2026-06-11T18:00:00',
    stadium: 'Estadio Azteca, CDMX',
    group: 'A',
    status: 'upcoming'
  },
  {
    id: 'm2',
    homeTeam: TEAMS.USA,
    awayTeam: TEAMS.ESP,
    date: '2026-06-12T20:00:00',
    stadium: 'SoFi Stadium, LA',
    group: 'B',
    status: 'upcoming'
  },
  {
    id: 'm3',
    homeTeam: TEAMS.CAN,
    awayTeam: TEAMS.FRA,
    date: '2026-06-13T15:00:00',
    stadium: 'BC Place, Vancouver',
    group: 'C',
    status: 'upcoming'
  },
  {
    id: 'm4',
    homeTeam: TEAMS.ARG,
    awayTeam: TEAMS.GER,
    date: '2026-06-14T19:00:00',
    stadium: 'MetLife Stadium, NJ',
    group: 'D',
    status: 'finished',
    actualHomeScore: 2,
    actualAwayScore: 1
  },
  {
    id: 'm5',
    homeTeam: TEAMS.BRA,
    awayTeam: TEAMS.ENG,
    date: '2026-06-15T21:00:00',
    stadium: 'Hard Rock Stadium, Miami',
    group: 'E',
    status: 'upcoming'
  }
];

export const SCORING_RULES = {
  EXACT_SCORE: 3,
  OUTCOME_ONLY: 1,
  WRONG: 0
};
