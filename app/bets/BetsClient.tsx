'use client';

import { useEffect, useState } from 'react';
import { loadFromStorage, makeBet, saveToStorage, validateBet, type Bet, type NewBet } from '@/lib/bets';
import type { Game, Sport } from '@/lib/mockData';

type Props = { games: Game[] };

const SPORTS: Sport[] = ['nba', 'mlb', 'nfl'];

const EMPTY_FORM: Partial<NewBet> = {
  sport: 'nba',
  home_team: '',
  away_team: '',
  side: 'home',
  stake: undefined,
};

export default function BetsClient({ games }: Props) {
  const [bets, setBets] = useState<Bet[]>([]);
  const [form, setForm] = useState<Partial<NewBet>>(EMPTY_FORM);
  const [error, setError] = useState<string | null>(null);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setBets(loadFromStorage());
    setHydrated(true);
  }, []);

  const gamesForSport = games.filter((g) => g.sport === form.sport);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    const parsed = validateBet({
      ...form,
      stake: typeof form.stake === 'string' ? parseFloat(form.stake) : form.stake,
    });
    if (!parsed.ok) {
      setError(parsed.error);
      return;
    }
    const bet = makeBet(parsed.bet);
    const next = [bet, ...bets];
    setBets(next);
    saveToStorage(next);
    setForm(EMPTY_FORM);
  }

  function handleDelete(id: string) {
    const next = bets.filter((b) => b.id !== id);
    setBets(next);
    saveToStorage(next);
  }

  function handleClear() {
    if (!confirm('Clear all bets?')) return;
    setBets([]);
    saveToStorage([]);
  }

  return (
    <section className="mt-10">
      <h2 className="mb-4 text-2xl font-semibold">My bets</h2>

      <form onSubmit={handleSubmit} className="mb-6 grid grid-cols-1 gap-3 rounded-lg border border-gray-200 bg-white p-4 md:grid-cols-6">
        <label className="flex flex-col text-sm">
          <span className="mb-1 font-medium">Sport</span>
          <select
            className="rounded border border-gray-300 px-2 py-1"
            value={form.sport}
            onChange={(e) => setForm({ ...form, sport: e.target.value as Sport, home_team: '', away_team: '' })}
          >
            {SPORTS.map((s) => (
              <option key={s} value={s}>{s.toUpperCase()}</option>
            ))}
          </select>
        </label>

        <label className="flex flex-col text-sm md:col-span-2">
          <span className="mb-1 font-medium">Matchup</span>
          <select
            className="rounded border border-gray-300 px-2 py-1"
            value={form.home_team && form.away_team ? `${form.home_team}|${form.away_team}` : ''}
            onChange={(e) => {
              const [h, a] = e.target.value.split('|');
              setForm({ ...form, home_team: h ?? '', away_team: a ?? '' });
            }}
          >
            <option value="">Select a game…</option>
            {gamesForSport.map((g, i) => (
              <option key={`${g.date}-${i}`} value={`${g.home_team}|${g.away_team}`}>
                {g.home_team} vs {g.away_team}
              </option>
            ))}
          </select>
        </label>

        <label className="flex flex-col text-sm">
          <span className="mb-1 font-medium">Side</span>
          <select
            className="rounded border border-gray-300 px-2 py-1"
            value={form.side}
            onChange={(e) => setForm({ ...form, side: e.target.value as 'home' | 'away' })}
          >
            <option value="home">Home</option>
            <option value="away">Away</option>
          </select>
        </label>

        <label className="flex flex-col text-sm">
          <span className="mb-1 font-medium">Stake</span>
          <input
            type="number"
            min="0"
            step="0.01"
            className="rounded border border-gray-300 px-2 py-1"
            value={form.stake ?? ''}
            onChange={(e) => setForm({ ...form, stake: e.target.value === '' ? undefined : parseFloat(e.target.value) })}
            placeholder="10.00"
          />
        </label>

        <div className="flex items-end">
          <button
            type="submit"
            className="w-full rounded bg-blue-600 px-4 py-2 font-semibold text-white hover:bg-blue-700"
          >
            Add bet
          </button>
        </div>

        {error && <div className="text-sm text-red-600 md:col-span-6">{error}</div>}
      </form>

      {!hydrated ? (
        <p className="text-sm text-gray-500">Loading bets…</p>
      ) : bets.length === 0 ? (
        <p className="text-sm text-gray-500">No bets yet. Add your first one above.</p>
      ) : (
        <>
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="border-b border-gray-300 text-left">
                <th className="py-2">Sport</th>
                <th className="py-2">Matchup</th>
                <th className="py-2">Side</th>
                <th className="py-2 text-right">Stake</th>
                <th className="py-2">Placed</th>
                <th className="py-2" />
              </tr>
            </thead>
            <tbody>
              {bets.map((b) => (
                <tr key={b.id} className="border-b border-gray-100">
                  <td className="py-2 uppercase">{b.sport}</td>
                  <td className="py-2">{b.home_team} vs {b.away_team}</td>
                  <td className="py-2 capitalize">{b.side}</td>
                  <td className="py-2 text-right">${b.stake.toFixed(2)}</td>
                  <td className="py-2 text-gray-500">{new Date(b.created_at).toLocaleString()}</td>
                  <td className="py-2 text-right">
                    <button
                      onClick={() => handleDelete(b.id)}
                      className="text-xs text-red-600 hover:underline"
                    >
                      remove
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <button onClick={handleClear} className="mt-4 text-xs text-gray-500 hover:text-red-600 hover:underline">
            Clear all bets
          </button>
        </>
      )}
    </section>
  );
}
