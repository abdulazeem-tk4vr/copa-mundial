import { useEffect, useMemo } from "react";
import type { TeamCode } from "./data/schedule";
import { Bunting } from "./components/Bunting";
import { PageBackground } from "./components/PageBackground";
import { Header } from "./components/Header";
import { HeroSection } from "./components/HeroSection";
import { MatchList } from "./components/MatchList";
import { NextCard } from "./components/NextCard";
import { CollapsibleSection } from "./components/CollapsibleSection";
import { SectionHeading } from "./components/SectionHeading";
import { FilterPanel } from "./components/FilterPanel";
import { ScrollToTopButton } from "./components/ScrollToTopButton";
import { useApp } from "./context/AppProvider";
import { burstConfetti } from "./lib/confetti";
import { formatTimezoneLabel } from "./lib/format";
import { filterKnockouts, filterMatches, matchInvolvesTeam } from "./lib/schedule";
import { formatStadiumScope, type StadiumFilter as StadiumFilterValue } from "./lib/stadiums";
import { useLocalStorage } from "./hooks/useLocalStorage";
import { useNow } from "./hooks/useNow";
import { useSchedule } from "./hooks/useSchedule";
import type { PinnedNextCard } from "./types";

const STADIUM_FILTER_KEY = "wc26-stadium";

export default function App() {
  const tick = useNow(1000);
  const matchTick = useNow(60_000);
  const { pinned, playUiClick, clearPins } = useApp();
  const [stadiumFilter, setStadiumFilter] = useLocalStorage<StadiumFilterValue>(
    STADIUM_FILTER_KEY,
    "all"
  );
  const { upcoming, knockouts } = useSchedule(matchTick);

  const hasStadiumFilter = stadiumFilter !== "all";
  const hasTeamFilter = pinned.size > 0;
  const combinedFilters = hasTeamFilter && hasStadiumFilter;

  const filteredUpcoming = useMemo(
    () => filterMatches(upcoming, pinned, stadiumFilter),
    [upcoming, pinned, stadiumFilter]
  );

  const filteredKnockouts = useMemo(
    () => filterKnockouts(knockouts, pinned, stadiumFilter),
    [knockouts, pinned, stadiumFilter]
  );

  const liveMatch = useMemo(
    () => filteredUpcoming.find((m) => m.t <= tick),
    [filteredUpcoming, tick]
  );

  const nextMatch = useMemo(
    () => filteredUpcoming.find((m) => m.t > tick),
    [filteredUpcoming, tick]
  );

  useEffect(() => {
    burstConfetti(50);
  }, []);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.closest("button") && !target.closest("#sfxBtn")) {
        playUiClick(660 + Math.random() * 120);
      }
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [playUiClick]);

  const pinnedMatches = useMemo(() => {
    if (!pinned.size) return [];
    if (combinedFilters) return filteredUpcoming;
    return filteredUpcoming.filter((m) => pinned.has(m.h) || pinned.has(m.a));
  }, [filteredUpcoming, pinned, combinedFilters]);

  const otherMatches = useMemo(() => {
    if (combinedFilters) return [];
    if (pinned.size) {
      return filteredUpcoming.filter((m) => !pinned.has(m.h) && !pinned.has(m.a));
    }
    return filteredUpcoming;
  }, [filteredUpcoming, pinned, combinedFilters]);

  const yourNextCards = useMemo((): PinnedNextCard[] => {
    if (!pinned.size) return [];
    const byMatch = new Map<number, PinnedNextCard>();
    for (const code of pinned as Set<TeamCode>) {
      const nm = filteredUpcoming.find((m) => m.t > tick && matchInvolvesTeam(m, code));
      if (!nm) continue;
      const existing = byMatch.get(nm.i);
      if (existing) existing.codes.push(code);
      else byMatch.set(nm.i, { m: nm, codes: [code] });
    }
    return [...byMatch.values()].sort((a, b) => a.m.t - b.m.t);
  }, [pinned, filteredUpcoming, tick]);

  const filterEmptyHint = useMemo(() => {
    if (combinedFilters) {
      return " Your team doesn't play at this stadium — clear a filter or hit Reset all.";
    }
    if (hasStadiumFilter) {
      return " No matches at this stadium — try another venue or reset filters.";
    }
    return "";
  }, [combinedFilters, hasStadiumFilter]);

  const resetAllFilters = () => {
    setStadiumFilter("all");
    clearPins();
  };

  const upcomingScope = useMemo(
    () =>
      formatStadiumScope(stadiumFilter, [...otherMatches, ...filteredKnockouts]),
    [stadiumFilter, otherMatches, filteredKnockouts]
  );

  return (
    <>
      <PageBackground />
      <Bunting />
      <Header />
      <HeroSection liveMatch={liveMatch} nextMatch={nextMatch} now={tick} />

      <FilterPanel
        stadiumFilter={stadiumFilter}
        onStadiumChange={setStadiumFilter}
        onResetAll={resetAllFilters}
      />

      <section id="yourNextSection">
        <SectionHeading
          title="Your team's next match"
          subtitle="One card per pinned squad, counting down to their next kickoff."
        />
        <div className="next-strip" id="yourNext">
          {!pinned.size ? (
            <div className="empty next-empty">
              Pin a team in Filters and its next fixture appears here with a countdown. ⏱️
            </div>
          ) : yourNextCards.length === 0 ? (
            <div className="empty next-empty">
              No upcoming group fixtures left for your pinned teams — eyes on the knockout slots below! 🏆
              {filterEmptyHint}
            </div>
          ) : (
            yourNextCards.map((card) => (
              <NextCard key={card.m.i} card={card} now={tick} />
            ))
          )}
        </div>
      </section>

      <CollapsibleSection
        id="pinnedSection"
        storageKey="wc26-section-teams"
        title="Your teams"
        subtitle="Pinned squads float to the top. Tap the star on any match, or pick teams in Filters."
        count={pinnedMatches.length}
      >
        <MatchList
          matches={pinnedMatches}
          now={matchTick}
          emptyMessage={`No teams pinned yet — pick squads in Filters and their matches will live up here. 🏆${filterEmptyHint}`}
        />
      </CollapsibleSection>

      <CollapsibleSection
        id="upcomingSection"
        storageKey="wc26-section-upcoming"
        title="All upcoming matches"
        scope={upcomingScope}
        subtitle={`Times shown in your local timezone: ${formatTimezoneLabel()}.`}
        count={otherMatches.length + filteredKnockouts.length}
      >
        <MatchList
          matches={otherMatches}
          now={matchTick}
          emptyMessage={`No upcoming matches in the schedule.${filterEmptyHint}`}
          knockouts={filteredKnockouts}
        />
      </CollapsibleSection>

      <footer>
        FIFA World Cup 2026 · Canada · Mexico · USA · June 11 – July 19 · Schedule per Al Jazeera (11
        Jun 2026). Knockout pairings appear as the bracket fills in.
      </footer>

      <ScrollToTopButton />
    </>
  );
}
