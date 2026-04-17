# Sports Bet Tracker

A mock sports betting analytics dashboard. No real sportsbook integrations — all data is fictional and intended for demonstration.

## Disclaimer

This repository contains mock data only. It is not a real sportsbook, does not place wagers, and does not represent real odds.

## Stack

- Next.js 14 (App Router) + TypeScript
- Tailwind CSS
- Jest + ts-jest for tests
- ESLint via `eslint-config-next`

## Quickstart

```bash
npm install
npm run dev    # http://localhost:3000
npm test       # run unit tests
npm run build  # production build
```

## Features

- **Landing** — pick a sport (NBA / MLB / NFL).
- **Bets page** — sees upcoming mock games; adds bets via form (sport, matchup, side, stake); bets persist in `localStorage` across reloads; remove individual bets or clear all.

## Layout

| Path                       | Purpose                                              |
|----------------------------|------------------------------------------------------|
| `app/page.tsx`             | Landing page with NBA / MLB / NFL tiles              |
| `app/bets/page.tsx`        | Server component: games table, renders `BetsClient`  |
| `app/bets/BetsClient.tsx`  | Client component: bet entry form + localStorage list |
| `app/api/bets/route.ts`    | `GET` games + bets, `POST` new bet (in-memory demo)  |
| `lib/mockData.ts`          | Loads mock JSON from `data/`                         |
| `lib/bets.ts`              | Bet type + `validateBet` + localStorage helpers      |
| `data/mock_{nba,mlb,nfl}.json` | Seeded fixtures                                  |
| `__tests__/mockData.test.ts`   | Jest tests for the data loader                   |
| `__tests__/bets.test.ts`       | Jest tests for bet validation                    |

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md).

## License

MIT — see [LICENSE](LICENSE).
