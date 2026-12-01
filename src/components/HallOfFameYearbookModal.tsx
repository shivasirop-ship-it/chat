import { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import {
  Award,
  BookOpen,
  Crown,
  Download,
  Flame,
  Image as ImageIcon,
  Printer,
  Trophy,
  Users,
  X,
} from 'lucide-react';
import { GalleryPhoto, QuizRecord } from '../types';
import {
  compareDFirst,
  computeStandings,
  POSITION_POINTS,
} from '../data/initialData';
import {
  computeQuizMvpStreaks,
  downloadSeasonYearbookPng,
  resolveQuizMvp,
} from '../utils/cardExportHelpers';

interface HallOfFameYearbookModalProps {
  bsYears: string[];
  quizzes: QuizRecord[];
  gallery: GalleryPhoto[];
  initialYear: string;
  onClose: () => void;
}

export function HallOfFameYearbookModal({
  bsYears,
  quizzes,
  gallery,
  initialYear,
  onClose,
}: HallOfFameYearbookModalProps) {
  const [selectedYear, setSelectedYear] = useState<string>(initialYear || 'all');
  const [exportingPng, setExportingPng] = useState(false);
  const [exportedOnce, setExportedOnce] = useState(false);

  const yearbook = useMemo(() => {
    const normalized = selectedYear.trim();
    const scopedQuizzes = (
      normalized === 'all'
        ? quizzes
        : quizzes.filter((q) => (q.yearBS || '').trim() === normalized)
    )
      .slice()
      .sort(
        (a, b) =>
          (a.yearBS || '').trim().localeCompare((b.yearBS || '').trim()) ||
          (a.createdAt || 0) - (b.createdAt || 0)
      );

    const first = scopedQuizzes.filter((q) => q.position === '1st').length;
    const second = scopedQuizzes.filter((q) => q.position === '2nd').length;
    const third = scopedQuizzes.filter((q) => q.position === '3rd').length;
    const fourth = scopedQuizzes.filter((q) => q.position === '4th').length;
    const fifth = scopedQuizzes.filter((q) => q.position === '5th').length;
    const sixth = scopedQuizzes.filter((q) => q.position === '6th').length;
    const nq = scopedQuizzes.filter((q) => q.position === 'Not Qualified').length;
    const qualified = scopedQuizzes.length - nq;
    const podiums = first + second + third;
    const qualRate =
      scopedQuizzes.length > 0
        ? Math.round((qualified / scopedQuizzes.length) * 100)
        : 0;
    const podiumRate =
      scopedQuizzes.length > 0
        ? Math.round((podiums / scopedQuizzes.length) * 100)
        : 0;

    // Standings with +3 awards matching HallOfFame logic
    const baseStandings = computeStandings(scopedQuizzes, 'all', 'points');
    const bonusMap = new Map<string, number>();
    const grant = (player: string) =>
      bonusMap.set(player, (bonusMap.get(player) || 0) + 3);

    const goldTop = [...baseStandings.filter((r) => r.first > 0)].sort(
      (a, b) => b.first - a.first || b.points - a.points
    );
    const goldWinners =
      goldTop[0] != null
        ? goldTop.filter(
            (r) => r.first === goldTop[0].first && r.points === goldTop[0].points
          )
        : [];
    const qualTop = [...baseStandings.filter((r) => r.qualified > 0)].sort(
      (a, b) => b.qualified - a.qualified || b.points - a.points
    );
    const qualWinners =
      qualTop[0] != null
        ? qualTop.filter(
            (r) =>
              r.qualified === qualTop[0].qualified &&
              r.points === qualTop[0].points
          )
        : [];
    const podTop = [
      ...baseStandings.filter((r) => r.first + r.second + r.third > 0),
    ].sort(
      (a, b) =>
        b.first + b.second + b.third - (a.first + a.second + a.third) ||
        b.points - a.points
    );
    const podWinners =
      podTop[0] != null
        ? podTop.filter(
            (r) =>
              r.first + r.second + r.third ===
                podTop[0].first + podTop[0].second + podTop[0].third &&
              r.points === podTop[0].points
          )
        : [];
    const mvpTop = [...baseStandings.filter((r) => (r.mvps || 0) > 0)].sort(
      (a, b) => (b.mvps || 0) - (a.mvps || 0) || b.points - a.points
    );
    const mvpWinners =
      mvpTop[0] != null
        ? mvpTop.filter(
            (r) =>
              (r.mvps || 0) === (mvpTop[0].mvps || 0) &&
              r.points === mvpTop[0].points
          )
        : [];

    if (normalized !== 'all') {
      goldWinners.forEach((w) => grant(w.player));
      qualWinners.forEach((w) => grant(w.player));
      podWinners.forEach((w) => grant(w.player));
      mvpWinners.forEach((w) => grant(w.player));
    }

    const mvpStreaks = computeQuizMvpStreaks(scopedQuizzes);

    const rankedStandings = baseStandings
      .map((row) => ({
        ...row,
        points: row.points + (bonusMap.get(row.player) || 0),
      }))
      .sort(
        (a, b) =>
          b.points - a.points ||
          a.earliestDate - b.earliestDate ||
          compareDFirst(a.player, b.player)
      )
      .map((row, idx) => {
        const mInfo = mvpStreaks[row.player.trim().toLowerCase()];
        return {
          rank: idx + 1,
          player: row.player,
          points: row.points,
          first: row.first,
          second: row.second,
          third: row.third,
          mvps: row.mvps || 0,
          totalQuizzes: row.totalQuizzes,
          qualRate:
            row.totalQuizzes > 0
              ? Math.round((row.qualified / row.totalQuizzes) * 100)
              : 0,
          isTripleCrown: Boolean(mInfo?.isTripleCrown),
          bestStreak: mInfo?.bestMvpStreak || 0,
        };
      });

    // Squad Synergy top pairings
    const duoMap = new Map<
      string,
      {
        pair: string;
        shared: number;
        wins: number;
        podiums: number;
        qualified: number;
        points: number;
      }
    >();
    for (const q of scopedQuizzes) {
      const mates = Array.from(
        new Set(q.players.map((p) => p.trim()).filter(Boolean))
      );
      if (mates.length < 2) continue;
      const isWin = q.position === '1st';
      const isPod =
        q.position === '1st' || q.position === '2nd' || q.position === '3rd';
      const isQual = q.position !== 'Not Qualified';
      const pts = POSITION_POINTS[q.position] ?? 0;
      for (let i = 0; i < mates.length; i++) {
        for (let j = i + 1; j < mates.length; j++) {
          const [a, b] = [mates[i], mates[j]].sort((x, y) => x.localeCompare(y));
          const key = `${a.toLowerCase()}__${b.toLowerCase()}`;
          const cur = duoMap.get(key) || {
            pair: `${a} & ${b}`,
            shared: 0,
            wins: 0,
            podiums: 0,
            qualified: 0,
            points: 0,
          };
          cur.shared += 1;
          if (isWin) cur.wins += 1;
          if (isPod) cur.podiums += 1;
          if (isQual) cur.qualified += 1;
          cur.points += pts;
          duoMap.set(key, cur);
        }
      }
    }
    const topSynergies = Array.from(duoMap.values())
      .map((d) => ({
        ...d,
        qualRate: d.shared > 0 ? Math.round((d.qualified / d.shared) * 100) : 0,
      }))
      .sort(
        (a, b) =>
          b.podiums - a.podiums ||
          b.wins - a.wins ||
          b.points - a.points ||
          b.shared - a.shared
      )
      .slice(0, 6);

    const highlights = scopedQuizzes
      .slice()
      .sort(
        (a, b) =>
          (POSITION_POINTS[b.position] ?? 0) - (POSITION_POINTS[a.position] ?? 0) ||
          (b.rating || 0) - (a.rating || 0)
      )
      .map((q) => ({
        id: q.id,
        quizName: q.quizName,
        yearBS: q.yearBS,
        position: q.position,
        host: q.host,
        players: q.players,
        mvp: resolveQuizMvp(q),
        rating: q.rating || 0,
      }));

    // Gallery photos matching season
    const photoMap = new Map<string, { url: string; caption: string }>();
    for (const g of gallery) {
      if (normalized !== 'all' && (g.yearBS || '').trim() !== normalized) continue;
      if (g.imageUrl && !photoMap.has(g.imageUrl)) {
        photoMap.set(g.imageUrl, {
          url: g.imageUrl,
          caption: `${g.quizName} (${g.yearBS})`,
        });
      }
    }
    for (const q of scopedQuizzes) {
      for (const u of q.photos || []) {
        if (u && !photoMap.has(u)) {
          photoMap.set(u, { url: u, caption: `${q.quizName} (${q.yearBS})` });
        }
      }
    }

    const tripleCrownHolders = rankedStandings.filter((r) => r.isTripleCrown);

    return {
      seasonLabel:
        normalized === 'all' ? 'All-Time Chronicle' : `${normalized} B.S.`,
      fileSlug: normalized === 'all' ? 'All-Time' : normalized,
      totals: {
        quizzes: scopedQuizzes.length,
        first,
        second,
        third,
        fourth,
        fifth,
        sixth,
        nq,
        qualified,
        qualRate,
        podiumRate,
      },
      awards: {
        goldSovereign:
          goldWinners.length > 0
            ? goldWinners.map((w) => w.player).join(', ')
            : '—',
        clutchQualifier:
          qualWinners.length > 0
            ? qualWinners.map((w) => w.player).join(', ')
            : '—',
        podiumRegularity:
          podWinners.length > 0
            ? podWinners.map((w) => w.player).join(', ')
            : '—',
        mvpLeader:
          mvpWinners.length > 0
            ? mvpWinners.map((w) => w.player).join(', ')
            : '—',
      },
      rankedStandings,
      tripleCrownHolders,
      topSynergies,
      highlights,
      photos: Array.from(photoMap.values()).slice(0, 6),
    };
  }, [selectedYear, quizzes, gallery]);

  const handleDownloadPng = async () => {
    setExportingPng(true);
    setExportedOnce(false);
    const ok = await downloadSeasonYearbookPng({
      seasonLabel: yearbook.seasonLabel,
      fileSlug: yearbook.fileSlug,
      totals: yearbook.totals,
      standingsTop: yearbook.rankedStandings,
      awards: yearbook.awards,
      topSynergies: yearbook.topSynergies,
      highlights: yearbook.highlights,
      photoUrls: yearbook.photos.map((p) => p.url),
    });
    setExportingPng(false);
    if (ok) {
      setExportedOnce(true);
      window.setTimeout(() => setExportedOnce(false), 3000);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/80 p-4 backdrop-blur-sm sm:p-8">
      <motion.div
        initial={{ opacity: 0, scale: 0.97, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.97, y: 10 }}
        transition={{ duration: 0.25 }}
        className="dqr-yearbook-print-root relative my-auto w-full max-w-5xl rounded-2xl border-2 border-[#d4af37]/60 bg-[#fbf8f0] p-6 text-[#171411] shadow-[0_30px_90px_rgba(0,0,0,0.75)] sm:p-10"
      >
        {/* Top Action Bar (Hidden in Print) */}
        <div className="dqr-yearbook-no-print mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-[#8a6d1c]/25 pb-4">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold tracking-wider text-[#7c5812] uppercase">
              <BookOpen className="h-4 w-4" />
              <span>Season Yearbook Builder</span>
            </span>
            <select
              aria-label="Select Yearbook Season"
              value={selectedYear}
              onChange={(e) => setSelectedYear(e.target.value)}
              className="rounded-lg border border-[#8a6d1c]/40 bg-white px-3 py-1.5 font-mono text-xs font-bold text-[#171411] outline-none focus:border-[#7c5812] cursor-pointer"
            >
              <option value="all">All B.S. Years</option>
              {bsYears.map((yr) => (
                <option key={yr} value={yr}>
                  {yr} B.S. Season
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#171411]/25 bg-white px-3.5 py-2 text-xs font-bold text-[#171411] transition-colors hover:bg-[#171411] hover:text-white whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Printer className="h-3.5 w-3.5" />
              <span>Print Sheet</span>
            </button>
            <button
              type="button"
              onClick={handleDownloadPng}
              disabled={exportingPng}
              className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#8a6510] to-[#b8891f] px-4 py-2 text-xs font-extrabold text-white transition-all hover:brightness-110 disabled:opacity-60 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" />
              <span>
                {exportingPng
                  ? 'Rendering PNG...'
                  : exportedOnce
                    ? 'Downloaded PNG!'
                    : 'Download PNG Poster'}
              </span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close Yearbook"
              className="rounded-lg border border-black/15 p-2 text-[#171411]/70 transition-colors hover:bg-black/10 hover:text-black cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Masthead */}
        <header className="border-b-2 border-[#171411] pb-5 text-center">
          <p className="font-mono text-[11px] font-bold tracking-[0.26em] text-[#8A1C1C] uppercase">
            District Quiz Royale · Official Permanent Academic Record
          </p>
          <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#171411] sm:text-5xl">
            {yearbook.seasonLabel} Yearbook
          </h2>
          <div className="mt-4 grid grid-cols-3 gap-2.5 sm:grid-cols-6">
            {[
              { label: 'Quizzes', value: yearbook.totals.quizzes },
              { label: '1st Gold', value: yearbook.totals.first },
              { label: '2nd Silver', value: yearbook.totals.second },
              { label: '3rd Bronze', value: yearbook.totals.third },
              { label: 'Qual Rate', value: `${yearbook.totals.qualRate}%` },
              { label: 'Podium %', value: `${yearbook.totals.podiumRate}%` },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-lg border border-[#171411]/15 bg-white/80 px-2 py-2.5 text-center"
              >
                <p className="font-mono text-[10px] font-bold tracking-wider text-[#575046] uppercase">
                  {stat.label}
                </p>
                <p className="mt-0.5 font-mono text-lg font-extrabold text-[#171411] tabular-nums">
                  {stat.value}
                </p>
              </div>
            ))}
          </div>
        </header>

        {/* Honor Roll & Triple Crowns */}
        <section className="mt-6 grid gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-[#8a6d1c]/35 bg-white/75 p-4">
            <h3 className="flex items-center gap-2 font-mono text-xs font-bold tracking-wider text-[#8A1C1C] uppercase">
              <Award className="h-4 w-4" />
              <span>Season Honor Roll</span>
            </h3>
            <dl className="mt-3 space-y-2 text-xs sm:text-sm">
              <div className="flex items-center justify-between gap-2 border-b border-black/10 pb-1.5">
                <dt className="font-mono text-[11px] font-bold text-[#575046]">
                  GOLD SOVEREIGN
                </dt>
                <dd className="font-display font-bold text-[#171411]">
                  {yearbook.awards.goldSovereign}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-2 border-b border-black/10 pb-1.5">
                <dt className="font-mono text-[11px] font-bold text-[#575046]">
                  CLUTCH QUALIFIER
                </dt>
                <dd className="font-display font-bold text-[#171411]">
                  {yearbook.awards.clutchQualifier}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-2 border-b border-black/10 pb-1.5">
                <dt className="font-mono text-[11px] font-bold text-[#575046]">
                  PODIUM REGULARITY
                </dt>
                <dd className="font-display font-bold text-[#171411]">
                  {yearbook.awards.podiumRegularity}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-2">
                <dt className="font-mono text-[11px] font-bold text-[#575046]">
                  QUIZ MVP LEADER
                </dt>
                <dd className="font-display font-bold text-[#8A1C1C]">
                  {yearbook.awards.mvpLeader}
                </dd>
              </div>
            </dl>
          </div>

          <div className="rounded-xl border border-[#8a6d1c]/35 bg-white/75 p-4">
            <h3 className="flex items-center gap-2 font-mono text-xs font-bold tracking-wider text-[#7c5812] uppercase">
              <Users className="h-4 w-4" />
              <span>Top Squad Synergies &amp; Triple Crowns</span>
            </h3>
            {yearbook.tripleCrownHolders.length > 0 && (
              <p className="mt-2.5 rounded-lg border border-[#d4af37]/50 bg-[#fef8e2] px-3 py-1.5 font-mono text-xs font-bold text-[#6e4c0b]">
                <Crown className="mr-1.5 inline h-3.5 w-3.5" />
                Triple Crown:{' '}
                {yearbook.tripleCrownHolders.map((t) => t.player).join(', ')}
              </p>
            )}
            <ul className="mt-3 space-y-1.5 text-xs">
              {yearbook.topSynergies.slice(0, 4).map((syn) => (
                <li
                  key={syn.pair}
                  className="flex items-center justify-between gap-2 border-b border-black/10 pb-1 last:border-b-0"
                >
                  <span className="font-semibold text-[#171411]">{syn.pair}</span>
                  <span className="font-mono text-[11px] text-[#575046] tabular-nums">
                    {syn.podiums} Top-3 · {syn.wins}W · {syn.qualRate}% Qual
                  </span>
                </li>
              ))}
              {yearbook.topSynergies.length === 0 && (
                <li className="text-[#575046]">No shared team records yet.</li>
              )}
            </ul>
          </div>
        </section>

        {/* Full Standings Table */}
        <section className="mt-6 rounded-xl border border-[#171411]/20 bg-white/85 p-4">
          <h3 className="flex items-center gap-2 font-mono text-xs font-bold tracking-wider text-[#171411] uppercase">
            <Trophy className="h-4 w-4 text-[#8a6510]" />
            <span>Championship Leaderboard ({yearbook.rankedStandings.length})</span>
          </h3>
          {yearbook.rankedStandings.length === 0 ? (
            <p className="mt-3 text-sm text-[#575046]">
              No leaderboard entries for this season.
            </p>
          ) : (
            <div className="mt-3 overflow-x-auto">
              <table className="w-full border-collapse text-left text-xs tabular-nums">
                <thead>
                  <tr className="border-b-2 border-[#171411]/25 font-mono text-[10px] tracking-wider text-[#575046] uppercase">
                    <th className="py-2 pr-2">Rank</th>
                    <th className="py-2 px-2">Player</th>
                    <th className="py-2 px-2 text-center">1st</th>
                    <th className="py-2 px-2 text-center">2nd</th>
                    <th className="py-2 px-2 text-center">3rd</th>
                    <th className="py-2 px-2 text-center">Qual %</th>
                    <th className="py-2 px-2 text-center">MVPs</th>
                    <th className="py-2 pl-2 text-right">Points</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-black/10">
                  {yearbook.rankedStandings.slice(0, 12).map((row) => (
                    <tr key={row.player}>
                      <td className="py-2 pr-2 font-mono font-bold text-[#8a6510]">
                        #{row.rank}
                      </td>
                      <td className="py-2 px-2 font-semibold text-[#171411]">
                        <span>{row.player}</span>
                        {row.isTripleCrown && (
                          <span className="ml-1.5 font-mono text-[10px] font-bold text-[#8a6510]">
                            👑 3×
                          </span>
                        )}
                        {row.bestStreak >= 2 && (
                          <span className="ml-1.5 inline-flex items-center font-mono text-[10px] font-bold text-[#8A1C1C]">
                            <Flame className="mr-0.5 inline h-3 w-3" />
                            {row.bestStreak}×
                          </span>
                        )}
                      </td>
                      <td className="py-2 px-2 text-center font-mono font-bold">
                        {row.first}
                      </td>
                      <td className="py-2 px-2 text-center font-mono">
                        {row.second}
                      </td>
                      <td className="py-2 px-2 text-center font-mono">
                        {row.third}
                      </td>
                      <td className="py-2 px-2 text-center font-mono">
                        {row.qualRate}%
                      </td>
                      <td className="py-2 px-2 text-center font-mono font-bold text-[#8A1C1C]">
                        {row.mvps}
                      </td>
                      <td className="py-2 pl-2 text-right font-mono font-extrabold text-[#171411]">
                        {row.points}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        {/* External Quiz Highlights */}
        {yearbook.highlights.length > 0 && (
          <section className="mt-6 rounded-xl border border-[#171411]/20 bg-white/85 p-4">
            <h3 className="font-mono text-xs font-bold tracking-wider text-[#171411] uppercase">
              External Quiz Log ({yearbook.highlights.length} Competitions)
            </h3>
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              {yearbook.highlights.slice(0, 8).map((qz) => (
                <div
                  key={qz.id}
                  className="rounded-lg border border-black/10 bg-[#fbf8f0] px-3 py-2 text-xs"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display font-bold text-[#171411]">
                      {qz.quizName}
                    </span>
                    <span className="shrink-0 font-mono text-[11px] font-bold text-[#8A1C1C]">
                      {qz.position}
                    </span>
                  </div>
                  <p className="mt-0.5 font-mono text-[10.5px] text-[#575046]">
                    {qz.yearBS} B.S. · {qz.host} · {qz.rating}/10
                    {qz.mvp ? ` · MVP: ${qz.mvp}` : ''}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Yearbook Gallery Photos */}
        {yearbook.photos.length > 0 && (
          <section className="mt-6">
            <h3 className="flex items-center gap-2 font-mono text-xs font-bold tracking-wider text-[#171411] uppercase">
              <ImageIcon className="h-4 w-4 text-[#8a6510]" />
              <span>Season Photo Memories</span>
            </h3>
            <div className="mt-3 grid gap-3 sm:grid-cols-3">
              {yearbook.photos.slice(0, 3).map((ph) => (
                <figure
                  key={ph.url}
                  className="overflow-hidden rounded-xl border border-[#8a6d1c]/35 bg-white"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden bg-black/10">
                    <img
                      src={ph.url}
                      alt={ph.caption}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <figcaption className="truncate px-2.5 py-1.5 font-mono text-[10px] text-[#575046]">
                    {ph.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>
        )}
      </motion.div>
    </div>
  );
}
