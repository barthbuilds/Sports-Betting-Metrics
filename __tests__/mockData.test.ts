import { loadAllGames, loadGames } from '../lib/mockData';

describe('mockData', () => {
  test.each(['nba', 'mlb', 'nfl'] as const)('loadGames(%s) returns a non-empty array with sport tag', (sport) => {
    const games = loadGames(sport);
    expect(Array.isArray(games)).toBe(true);
    expect(games.length).toBeGreaterThan(0);
    for (const g of games) {
      expect(g.sport).toBe(sport);
      expect(typeof g.home_team).toBe('string');
      expect(typeof g.away_team).toBe('string');
      expect(typeof g.home_odds).toBe('number');
    }
  });

  test('loadAllGames returns games from all three sports', () => {
    const all = loadAllGames();
    const sports = new Set(all.map((g) => g.sport));
    expect(sports.has('nba')).toBe(true);
    expect(sports.has('mlb')).toBe(true);
    expect(sports.has('nfl')).toBe(true);
  });
});
