import type { Sport } from './mockData';

export type Bet = {
  id: string;
  sport: Sport;
  home_team: string;
  away_team: string;
  side: 'home' | 'away';
  stake: number;
  created_at: string;
};

export type NewBet = Omit<Bet, 'id' | 'created_at'>;

export const STORAGE_KEY = 'sbt:bets:v1';

export function validateBet(input: Partial<NewBet>): { ok: true; bet: NewBet } | { ok: false; error: string } {
  if (!input.sport || !['nba', 'mlb', 'nfl'].includes(input.sport)) {
    return { ok: false, error: 'sport must be nba, mlb, or nfl' };
  }
  if (!input.home_team || !input.home_team.trim()) return { ok: false, error: 'home_team required' };
  if (!input.away_team || !input.away_team.trim()) return { ok: false, error: 'away_team required' };
  if (input.home_team.trim() === input.away_team.trim()) {
    return { ok: false, error: 'home and away teams must differ' };
  }
  if (input.side !== 'home' && input.side !== 'away') return { ok: false, error: "side must be 'home' or 'away'" };
  if (typeof input.stake !== 'number' || !Number.isFinite(input.stake) || input.stake <= 0) {
    return { ok: false, error: 'stake must be a positive number' };
  }
  return {
    ok: true,
    bet: {
      sport: input.sport,
      home_team: input.home_team.trim(),
      away_team: input.away_team.trim(),
      side: input.side,
      stake: input.stake,
    },
  };
}

export function makeBet(input: NewBet): Bet {
  return {
    ...input,
    id: (globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`),
    created_at: new Date().toISOString(),
  };
}

export function loadFromStorage(): Bet[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as Bet[]) : [];
  } catch {
    return [];
  }
}

export function saveToStorage(bets: Bet[]): void {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(bets));
}
