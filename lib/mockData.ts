import fs from 'fs';
import path from 'path';

export type Sport = 'nba' | 'mlb' | 'nfl';

export type Game = {
  sport: Sport;
  date: string;
  home_team: string;
  away_team: string;
  home_odds: number;
  away_odds: number;
  home_score?: number;
  away_score?: number;
};

const DATA_DIR = path.join(process.cwd(), 'data');

function readMock(sport: Sport): Game[] {
  const file = path.join(DATA_DIR, `mock_${sport}.json`);
  const raw = fs.readFileSync(file, 'utf8');
  const parsed = JSON.parse(raw) as { games: Omit<Game, 'sport'>[] };
  return parsed.games.map((g) => ({ sport, ...g }));
}

export function loadGames(sport: Sport): Game[] {
  return readMock(sport);
}

export function loadAllGames(): Game[] {
  return (['nba', 'mlb', 'nfl'] as Sport[]).flatMap(readMock);
}
