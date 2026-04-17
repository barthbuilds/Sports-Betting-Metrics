import { NextResponse } from 'next/server';
import { loadAllGames, type Sport } from '@/lib/mockData';

type Bet = {
  id: number;
  sport: Sport;
  home_team: string;
  away_team: string;
  stake: number;
  created_at: string;
};

const bets: Bet[] = [];
let nextId = 1;

export async function GET() {
  return NextResponse.json({ games: loadAllGames(), bets });
}

export async function POST(request: Request) {
  const body = (await request.json()) as Partial<Bet>;
  if (!body.sport || !body.home_team || !body.away_team || typeof body.stake !== 'number') {
    return NextResponse.json({ error: 'sport, home_team, away_team, stake (number) required' }, { status: 400 });
  }
  const bet: Bet = {
    id: nextId++,
    sport: body.sport,
    home_team: body.home_team,
    away_team: body.away_team,
    stake: body.stake,
    created_at: new Date().toISOString(),
  };
  bets.push(bet);
  return NextResponse.json(bet, { status: 201 });
}
