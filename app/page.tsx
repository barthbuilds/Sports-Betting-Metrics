import Link from 'next/link';

const SPORTS = [
  { slug: 'nba', label: 'NBA', accent: 'bg-orange-500 hover:bg-orange-600' },
  { slug: 'mlb', label: 'MLB', accent: 'bg-blue-600 hover:bg-blue-700' },
  { slug: 'nfl', label: 'NFL', accent: 'bg-green-600 hover:bg-green-700' },
] as const;

export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen max-w-5xl flex-col items-center justify-center p-8">
      <h1 className="mb-2 text-4xl font-bold">Sports Bet Tracker</h1>
      <p className="mb-10 text-gray-600">Mock data only — no real sportsbook integrations.</p>
      <div className="grid w-full grid-cols-1 gap-6 md:grid-cols-3">
        {SPORTS.map((s) => (
          <Link
            key={s.slug}
            href={`/bets?sport=${s.slug}`}
            className={`${s.accent} rounded-lg px-6 py-10 text-center text-2xl font-semibold text-white transition`}
          >
            {s.label}
          </Link>
        ))}
      </div>
      <Link href="/bets" className="mt-10 text-sm text-blue-600 hover:underline">
        View all bets →
      </Link>
    </main>
  );
}
