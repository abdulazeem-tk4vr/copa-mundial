/* FIFA World Cup 2026 — schedule from Al Jazeera (11 Jun 2026)
   https://www.aljazeera.com/sports/2026/6/11/world-cup-2026-full-match-schedule-groups-teams-and-start-times
   Kickoffs stored as UTC ISO strings; venues use FIFA tournament names. */

export type TeamInfo = readonly [name: string, emoji: string, group: string, iso: string];

/* [name, emoji fallback, group, ISO code for flag-icons] */
export const TEAMS = {
  MEX: ["Mexico", "🇲🇽", "A", "mx"],
  RSA: ["South Africa", "🇿🇦", "A", "za"],
  KOR: ["South Korea", "🇰🇷", "A", "kr"],
  CZE: ["Czechia", "🇨🇿", "A", "cz"],
  CAN: ["Canada", "🇨🇦", "B", "ca"],
  BIH: ["Bosnia and Herzegovina", "🇧🇦", "B", "ba"],
  QAT: ["Qatar", "🇶🇦", "B", "qa"],
  SUI: ["Switzerland", "🇨🇭", "B", "ch"],
  BRA: ["Brazil", "🇧🇷", "C", "br"],
  MAR: ["Morocco", "🇲🇦", "C", "ma"],
  HAI: ["Haiti", "🇭🇹", "C", "ht"],
  SCO: ["Scotland", "🏴󠁧󠁢󠁳󠁣󠁴󠁿", "C", "gb-sct"],
  USA: ["United States", "🇺🇸", "D", "us"],
  PAR: ["Paraguay", "🇵🇾", "D", "py"],
  AUS: ["Australia", "🇦🇺", "D", "au"],
  TUR: ["Turkiye", "🇹🇷", "D", "tr"],
  GER: ["Germany", "🇩🇪", "E", "de"],
  CUW: ["Curacao", "🇨🇼", "E", "cw"],
  CIV: ["Ivory Coast", "🇨🇮", "E", "ci"],
  ECU: ["Ecuador", "🇪🇨", "E", "ec"],
  NED: ["Netherlands", "🇳🇱", "F", "nl"],
  JPN: ["Japan", "🇯🇵", "F", "jp"],
  SWE: ["Sweden", "🇸🇪", "F", "se"],
  TUN: ["Tunisia", "🇹🇳", "F", "tn"],
  BEL: ["Belgium", "🇧🇪", "G", "be"],
  EGY: ["Egypt", "🇪🇬", "G", "eg"],
  IRN: ["Iran", "🇮🇷", "G", "ir"],
  NZL: ["New Zealand", "🇳🇿", "G", "nz"],
  ESP: ["Spain", "🇪🇸", "H", "es"],
  CPV: ["Cape Verde", "🇨🇻", "H", "cv"],
  KSA: ["Saudi Arabia", "🇸🇦", "H", "sa"],
  URU: ["Uruguay", "🇺🇾", "H", "uy"],
  FRA: ["France", "🇫🇷", "I", "fr"],
  SEN: ["Senegal", "🇸🇳", "I", "sn"],
  IRQ: ["Iraq", "🇮🇶", "I", "iq"],
  NOR: ["Norway", "🇳🇴", "I", "no"],
  ARG: ["Argentina", "🇦🇷", "J", "ar"],
  ALG: ["Algeria", "🇩🇿", "J", "dz"],
  AUT: ["Austria", "🇦🇹", "J", "at"],
  JOR: ["Jordan", "🇯🇴", "J", "jo"],
  POR: ["Portugal", "🇵🇹", "K", "pt"],
  COD: ["DR Congo", "🇨🇩", "K", "cd"],
  UZB: ["Uzbekistan", "🇺🇿", "K", "uz"],
  COL: ["Colombia", "🇨🇴", "K", "co"],
  ENG: ["England", "🏴󠁧󠁢󠁥󠁮󠁧󠁿", "L", "gb-eng"],
  CRO: ["Croatia", "🇭🇷", "L", "hr"],
  GHA: ["Ghana", "🇬🇭", "L", "gh"],
  PAN: ["Panama", "🇵🇦", "L", "pa"],
} as const satisfies Record<string, TeamInfo>;

export type TeamCode = keyof typeof TEAMS;

export const VENUES = {
  MEXICO_CITY: "Mexico City Stadium, Mexico City, Mexico",
  GUADALAJARA: "Estadio Guadalajara, Zapopan, Mexico",
  TORONTO: "Toronto Stadium, Toronto, Canada",
  LOS_ANGELES: "Los Angeles Stadium, Los Angeles, US",
  SF_BAY: "San Francisco Bay Area Stadium, San Francisco, US",
  NY_NJ: "New York New Jersey Stadium, New Jersey, US",
  BOSTON: "Boston Stadium, Boston, US",
  VANCOUVER: "BC Place, Vancouver, Canada",
  HOUSTON: "Houston Stadium, Houston, US",
  DALLAS: "Dallas Stadium, Dallas, US",
  PHILADELPHIA: "Philadelphia Stadium, Philadelphia, US",
  MONTERREY: "Estadio Monterrey, Guadalupe, Mexico",
  ATLANTA: "Atlanta Stadium, Atlanta, US",
  MIAMI: "Miami Stadium, Miami, US",
  SEATTLE: "Seattle Stadium, Seattle, US",
  KANSAS_CITY: "Kansas City Stadium, Kansas City, US",
} as const;

export type MatchRow = readonly [home: TeamCode, away: TeamCode, kickoff: string, venue: string];

/* [home, away, UTC ISO kickoff, venue] — group stage */
export const MATCHES = [
  // Thursday, June 11
  ["MEX", "RSA", "2026-06-11T19:00:00Z", VENUES.MEXICO_CITY],
  ["KOR", "CZE", "2026-06-12T02:00:00Z", VENUES.GUADALAJARA],
  // Friday, June 12
  ["CAN", "BIH", "2026-06-12T19:00:00Z", VENUES.TORONTO],
  ["USA", "PAR", "2026-06-13T01:00:00Z", VENUES.LOS_ANGELES],
  // Saturday, June 13
  ["QAT", "SUI", "2026-06-13T19:00:00Z", VENUES.SF_BAY],
  ["BRA", "MAR", "2026-06-13T22:00:00Z", VENUES.NY_NJ],
  ["HAI", "SCO", "2026-06-14T01:00:00Z", VENUES.BOSTON],
  ["AUS", "TUR", "2026-06-14T04:00:00Z", VENUES.VANCOUVER],
  // Sunday, June 14
  ["GER", "CUW", "2026-06-14T17:00:00Z", VENUES.HOUSTON],
  ["NED", "JPN", "2026-06-14T20:00:00Z", VENUES.DALLAS],
  ["CIV", "ECU", "2026-06-14T23:00:00Z", VENUES.PHILADELPHIA],
  ["SWE", "TUN", "2026-06-15T02:00:00Z", VENUES.MONTERREY],
  // Monday, June 15
  ["ESP", "CPV", "2026-06-15T16:00:00Z", VENUES.ATLANTA],
  ["BEL", "EGY", "2026-06-15T19:00:00Z", VENUES.VANCOUVER],
  ["KSA", "URU", "2026-06-15T22:00:00Z", VENUES.MIAMI],
  ["IRN", "NZL", "2026-06-16T01:00:00Z", VENUES.LOS_ANGELES],
  // Tuesday, June 16
  ["FRA", "SEN", "2026-06-16T19:00:00Z", VENUES.NY_NJ],
  ["IRQ", "NOR", "2026-06-16T22:00:00Z", VENUES.BOSTON],
  ["ARG", "ALG", "2026-06-17T01:00:00Z", VENUES.KANSAS_CITY],
  ["AUT", "JOR", "2026-06-17T04:00:00Z", VENUES.SF_BAY],
  // Wednesday, June 17
  ["POR", "COD", "2026-06-17T17:00:00Z", VENUES.HOUSTON],
  ["ENG", "CRO", "2026-06-17T20:00:00Z", VENUES.DALLAS],
  ["GHA", "PAN", "2026-06-17T23:00:00Z", VENUES.TORONTO],
  ["UZB", "COL", "2026-06-18T02:00:00Z", VENUES.MEXICO_CITY],
  // Thursday, June 18
  ["CZE", "RSA", "2026-06-18T16:00:00Z", VENUES.ATLANTA],
  ["SUI", "BIH", "2026-06-18T19:00:00Z", VENUES.LOS_ANGELES],
  ["CAN", "QAT", "2026-06-18T22:00:00Z", VENUES.VANCOUVER],
  ["MEX", "KOR", "2026-06-19T01:00:00Z", VENUES.GUADALAJARA],
  // Friday, June 19
  ["SCO", "MAR", "2026-06-19T22:00:00Z", VENUES.BOSTON],
  ["USA", "AUS", "2026-06-19T19:00:00Z", VENUES.SEATTLE],
  ["BRA", "HAI", "2026-06-20T00:30:00Z", VENUES.PHILADELPHIA],
  ["TUR", "PAR", "2026-06-20T03:00:00Z", VENUES.SF_BAY],
  // Saturday, June 20
  ["NED", "SWE", "2026-06-20T17:00:00Z", VENUES.HOUSTON],
  ["GER", "CIV", "2026-06-20T20:00:00Z", VENUES.TORONTO],
  ["ECU", "CUW", "2026-06-21T00:00:00Z", VENUES.KANSAS_CITY],
  ["TUN", "JPN", "2026-06-21T04:00:00Z", VENUES.MONTERREY],
  // Sunday, June 21
  ["ESP", "KSA", "2026-06-21T16:00:00Z", VENUES.ATLANTA],
  ["BEL", "IRN", "2026-06-21T19:00:00Z", VENUES.LOS_ANGELES],
  ["URU", "CPV", "2026-06-21T22:00:00Z", VENUES.MIAMI],
  ["NZL", "EGY", "2026-06-22T01:00:00Z", VENUES.VANCOUVER],
  // Monday, June 22
  ["ARG", "AUT", "2026-06-22T17:00:00Z", VENUES.DALLAS],
  ["FRA", "IRQ", "2026-06-22T21:00:00Z", VENUES.PHILADELPHIA],
  ["NOR", "SEN", "2026-06-23T00:00:00Z", VENUES.NY_NJ],
  ["JOR", "ALG", "2026-06-23T03:00:00Z", VENUES.SF_BAY],
  // Tuesday, June 23
  ["POR", "UZB", "2026-06-23T17:00:00Z", VENUES.HOUSTON],
  ["ENG", "GHA", "2026-06-23T20:00:00Z", VENUES.BOSTON],
  ["PAN", "CRO", "2026-06-23T23:00:00Z", VENUES.TORONTO],
  ["COL", "COD", "2026-06-24T02:00:00Z", VENUES.GUADALAJARA],
  // Wednesday, June 24
  ["SUI", "CAN", "2026-06-24T19:00:00Z", VENUES.VANCOUVER],
  ["BIH", "QAT", "2026-06-24T19:00:00Z", VENUES.SEATTLE],
  ["SCO", "BRA", "2026-06-24T22:00:00Z", VENUES.MIAMI],
  ["MAR", "HAI", "2026-06-24T22:00:00Z", VENUES.ATLANTA],
  ["CZE", "MEX", "2026-06-25T01:00:00Z", VENUES.MEXICO_CITY],
  ["RSA", "KOR", "2026-06-25T01:00:00Z", VENUES.MONTERREY],
  // Thursday, June 25
  ["ECU", "GER", "2026-06-25T20:00:00Z", VENUES.NY_NJ],
  ["CUW", "CIV", "2026-06-25T20:00:00Z", VENUES.PHILADELPHIA],
  ["JPN", "SWE", "2026-06-25T23:00:00Z", VENUES.DALLAS],
  ["TUN", "NED", "2026-06-25T23:00:00Z", VENUES.KANSAS_CITY],
  ["TUR", "USA", "2026-06-26T02:00:00Z", VENUES.LOS_ANGELES],
  ["PAR", "AUS", "2026-06-26T02:00:00Z", VENUES.SF_BAY],
  // Friday, June 26
  ["NOR", "FRA", "2026-06-26T19:00:00Z", VENUES.BOSTON],
  ["SEN", "IRQ", "2026-06-26T19:00:00Z", VENUES.TORONTO],
  ["CPV", "KSA", "2026-06-27T00:00:00Z", VENUES.HOUSTON],
  ["URU", "ESP", "2026-06-27T00:00:00Z", VENUES.GUADALAJARA],
  ["EGY", "IRN", "2026-06-27T03:00:00Z", VENUES.SEATTLE],
  ["NZL", "BEL", "2026-06-27T03:00:00Z", VENUES.VANCOUVER],
  // Saturday, June 27
  ["PAN", "ENG", "2026-06-27T21:00:00Z", VENUES.NY_NJ],
  ["CRO", "GHA", "2026-06-27T21:00:00Z", VENUES.PHILADELPHIA],
  ["COL", "POR", "2026-06-27T23:30:00Z", VENUES.MIAMI],
  ["COD", "UZB", "2026-06-27T23:30:00Z", VENUES.ATLANTA],
  ["ALG", "AUT", "2026-06-28T02:00:00Z", VENUES.KANSAS_CITY],
  ["JOR", "ARG", "2026-06-28T02:00:00Z", VENUES.DALLAS],
] as const satisfies readonly MatchRow[];

export type KnockoutRow = readonly [stage: string, kickoff: string, venue: string];

export const KNOCKOUTS = [
  // Sunday, June 28 — Round of 32
  ["Round of 32", "2026-06-28T19:00:00Z", VENUES.LOS_ANGELES],
  // Monday, June 29
  ["Round of 32", "2026-06-29T19:00:00Z", VENUES.HOUSTON],
  ["Round of 32", "2026-06-29T20:30:00Z", VENUES.BOSTON],
  ["Round of 32", "2026-06-30T01:00:00Z", VENUES.MONTERREY],
  // Tuesday, June 30
  ["Round of 32", "2026-06-30T17:00:00Z", VENUES.DALLAS],
  ["Round of 32", "2026-06-30T21:00:00Z", VENUES.NY_NJ],
  ["Round of 32", "2026-07-01T01:00:00Z", VENUES.MEXICO_CITY],
  // Wednesday, July 1
  ["Round of 32", "2026-07-01T16:00:00Z", VENUES.ATLANTA],
  ["Round of 32", "2026-07-01T20:00:00Z", VENUES.SEATTLE],
  ["Round of 32", "2026-07-02T00:00:00Z", VENUES.SF_BAY],
  // Thursday, July 2
  ["Round of 32", "2026-07-02T19:00:00Z", VENUES.LOS_ANGELES],
  ["Round of 32", "2026-07-02T23:00:00Z", VENUES.TORONTO],
  ["Round of 32", "2026-07-03T03:00:00Z", VENUES.VANCOUVER],
  // Friday, July 3
  ["Round of 32", "2026-07-03T18:00:00Z", VENUES.DALLAS],
  ["Round of 32", "2026-07-03T22:00:00Z", VENUES.MIAMI],
  ["Round of 32", "2026-07-04T01:30:00Z", VENUES.KANSAS_CITY],
  // Saturday, July 4 — Round of 16
  ["Round of 16", "2026-07-04T17:00:00Z", VENUES.HOUSTON],
  ["Round of 16", "2026-07-04T21:00:00Z", VENUES.PHILADELPHIA],
  // Sunday, July 5
  ["Round of 16", "2026-07-05T20:00:00Z", VENUES.NY_NJ],
  ["Round of 16", "2026-07-06T00:00:00Z", VENUES.MEXICO_CITY],
  // Monday, July 6
  ["Round of 16", "2026-07-06T19:00:00Z", VENUES.DALLAS],
  ["Round of 16", "2026-07-07T00:00:00Z", VENUES.SEATTLE],
  // Tuesday, July 7
  ["Round of 16", "2026-07-07T16:00:00Z", VENUES.ATLANTA],
  ["Round of 16", "2026-07-07T20:00:00Z", VENUES.VANCOUVER],
  // Thursday, July 9 — Quarterfinals
  ["Quarterfinal", "2026-07-09T20:00:00Z", VENUES.BOSTON],
  // Friday, July 10
  ["Quarterfinal", "2026-07-10T19:00:00Z", VENUES.LOS_ANGELES],
  // Saturday, July 11
  ["Quarterfinal", "2026-07-11T20:00:00Z", VENUES.MIAMI],
  ["Quarterfinal", "2026-07-12T01:00:00Z", VENUES.KANSAS_CITY],
  // Tuesday, July 14 — Semifinals
  ["Semifinal", "2026-07-14T19:00:00Z", VENUES.DALLAS],
  // Wednesday, July 15
  ["Semifinal", "2026-07-15T19:00:00Z", VENUES.ATLANTA],
  // Saturday, July 18
  ["Bronze medal match", "2026-07-18T21:00:00Z", VENUES.MIAMI],
  // Sunday, July 19
  ["Final", "2026-07-19T19:00:00Z", VENUES.NY_NJ],
] as const satisfies readonly KnockoutRow[];

export const STRIPES = [
  "linear-gradient(90deg,#FFB300,#FF5C1F)",
  "linear-gradient(90deg,#FF2E7E,#FF5C1F)",
  "linear-gradient(90deg,#00C896,#2EB6FF)",
  "linear-gradient(90deg,#2EB6FF,#7A3BFF)",
  "linear-gradient(90deg,#FFB300,#00C896)",
  "linear-gradient(90deg,#FF2E7E,#7A3BFF)",
] as const;

export const CONFETTI_COLORS = ["#FFB300", "#FF5C1F", "#FF2E7E", "#00C896", "#2EB6FF", "#FFF4E0"] as const;
