import { validateBet } from '../lib/bets';

describe('validateBet', () => {
  const base = { sport: 'nba' as const, home_team: 'Lakers', away_team: 'Celtics', side: 'home' as const, stake: 10 };

  test('accepts a well-formed bet', () => {
    const r = validateBet(base);
    expect(r.ok).toBe(true);
    if (r.ok) {
      expect(r.bet.sport).toBe('nba');
      expect(r.bet.stake).toBe(10);
    }
  });

  test('trims home/away team whitespace', () => {
    const r = validateBet({ ...base, home_team: '  Lakers  ', away_team: '  Celtics  ' });
    expect(r.ok).toBe(true);
    if (r.ok) {
      expect(r.bet.home_team).toBe('Lakers');
      expect(r.bet.away_team).toBe('Celtics');
    }
  });

  test('rejects unknown sport', () => {
    // @ts-expect-error testing invalid input
    const r = validateBet({ ...base, sport: 'nhl' });
    expect(r.ok).toBe(false);
  });

  test('rejects identical home and away teams', () => {
    const r = validateBet({ ...base, away_team: 'Lakers' });
    expect(r.ok).toBe(false);
  });

  test('rejects zero or negative stake', () => {
    expect(validateBet({ ...base, stake: 0 }).ok).toBe(false);
    expect(validateBet({ ...base, stake: -5 }).ok).toBe(false);
  });

  test('rejects non-finite stake', () => {
    expect(validateBet({ ...base, stake: NaN }).ok).toBe(false);
    expect(validateBet({ ...base, stake: Infinity }).ok).toBe(false);
  });

  test("rejects side that isn't home or away", () => {
    // @ts-expect-error testing invalid input
    const r = validateBet({ ...base, side: 'draw' });
    expect(r.ok).toBe(false);
  });

  test('rejects empty team names', () => {
    expect(validateBet({ ...base, home_team: '' }).ok).toBe(false);
    expect(validateBet({ ...base, home_team: '   ' }).ok).toBe(false);
  });
});
