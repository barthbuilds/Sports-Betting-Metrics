import { loadAllGames, type Sport } from '@/lib/mockData';
import BetsClient from './BetsClient';

type SearchParams = { sport?: string };

const SPORTS: Sport[] = ['nba', 'mlb', 'nfl'];

function isSport(value: string | undefined): value is Sport {
  return !!value && (SPORTS as string[]).includes(value);
}

export default function BetsPage({ searchParams }: { searchParams: SearchParams }) {
  const filter = isSport(searchParams.sport) ? searchParams.sport : undefined;
  const all = loadAllGames();
  const rows = filter ? all.filter((g) => g.sport === filter) : all;

  return (
    <main className="mx-auto max-w-5xl p-8">
      <h1 className="mb-6 text-3xl font-bold">
        Bets{filter ? ` — ${filter.toUpperCase()}` : ''}
      </h1>

      <h2 className="mb-2 text-lg font-semibold text-gray-700">Upcoming games</h2>
      <table className="mb-4 w-full border-collapse text-sm">
        <thead>
          <tr className="border-b border-gray-300 text-left">
            <th className="py-2">Sport</th>
            <th className="py-2">Date</th>
            <th className="py-2">Home</th>
            <th className="py-2">Away</th>
            <th className="py-2 text-right">Home odds</th>
            <th className="py-2 text-right">Away odds</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((g, i) => (
            <tr key={`${g.sport}-${i}`} className="border-b border-gray-100">
              <td className="py-2 uppercase">{g.sport}</td>
              <td className="py-2">{g.date}</td>
              <td className="py-2">{g.home_team}</td>
              <td className="py-2">{g.away_team}</td>
              <td className="py-2 text-right">{g.home_odds}</td>
              <td className="py-2 text-right">{g.away_odds}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <BetsClient games={all} />
    </main>
  );
}
