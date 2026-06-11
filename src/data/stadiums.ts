/**
 * Stadium metadata and images from FIFA World Cup 2026™ Venues
 * https://fifaworldcup26.suites.fifa.com/venues/
 * Images: cdn.worldcupsuites.com (official FIFA hospitality CDN)
 */

export const STADIUM_IMAGE_CDN =
  "https://cdn.worldcupsuites.com/wp-content/themes/responsive/includes/custom-ui/world_cup/images-git-lfs";

export type StadiumId =
  | "atlanta"
  | "boston"
  | "dallas"
  | "houston"
  | "kansas-city"
  | "los-angeles"
  | "miami"
  | "ny-nj"
  | "philadelphia"
  | "sf-bay"
  | "seattle"
  | "toronto"
  | "vancouver"
  | "mexico-city"
  | "guadalajara"
  | "monterrey";

export interface StadiumInfo {
  id: StadiumId;
  name: string;
  city: string;
  region: string;
  imageFile: string;
  /** Matched against the start of schedule venue strings */
  matchKeys: readonly string[];
}

export const STADIUMS: readonly StadiumInfo[] = [
  {
    id: "atlanta",
    name: "Atlanta Stadium",
    city: "Atlanta",
    region: "U.S.",
    imageFile: "world-cup-venue-atlanta-stadium.jpg",
    matchKeys: ["Atlanta Stadium"],
  },
  {
    id: "boston",
    name: "Boston Stadium",
    city: "Boston",
    region: "U.S.",
    imageFile: "world-cup-venue-boston-stadium.jpg",
    matchKeys: ["Boston Stadium"],
  },
  {
    id: "dallas",
    name: "Dallas Stadium",
    city: "Dallas",
    region: "U.S.",
    imageFile: "world-cup-venue-dallas-stadium.jpg",
    matchKeys: ["Dallas Stadium"],
  },
  {
    id: "houston",
    name: "Houston Stadium",
    city: "Houston",
    region: "U.S.",
    imageFile: "world-cup-venue-houston-stadium.jpg",
    matchKeys: ["Houston Stadium"],
  },
  {
    id: "kansas-city",
    name: "Kansas City Stadium",
    city: "Kansas City",
    region: "U.S.",
    imageFile: "world-cup-venue-kansas-city-stadium.jpg",
    matchKeys: ["Kansas City Stadium"],
  },
  {
    id: "los-angeles",
    name: "Los Angeles Stadium",
    city: "Los Angeles",
    region: "U.S.",
    imageFile: "world-cup-venue-los-angeles-stadium.jpg",
    matchKeys: ["Los Angeles Stadium"],
  },
  {
    id: "miami",
    name: "Miami Stadium",
    city: "Miami",
    region: "U.S.",
    imageFile: "world-cup-venue-miami-stadium.jpg",
    matchKeys: ["Miami Stadium"],
  },
  {
    id: "ny-nj",
    name: "New York New Jersey Stadium",
    city: "New York New Jersey",
    region: "U.S.",
    imageFile: "world-cup-venue-new-york-new-jersey-stadium.jpg",
    matchKeys: ["New York New Jersey Stadium"],
  },
  {
    id: "philadelphia",
    name: "Philadelphia Stadium",
    city: "Philadelphia",
    region: "U.S.",
    imageFile: "world-cup-venue-philadelphia-stadium.jpg",
    matchKeys: ["Philadelphia Stadium"],
  },
  {
    id: "sf-bay",
    name: "San Francisco Bay Area Stadium",
    city: "San Francisco Bay Area",
    region: "U.S.",
    imageFile: "world-cup-venue-san-francisco-stadium.jpg",
    matchKeys: ["San Francisco Bay Area Stadium", "Bay Area Stadium"],
  },
  {
    id: "seattle",
    name: "Seattle Stadium",
    city: "Seattle",
    region: "U.S.",
    imageFile: "world-cup-venue-seattle-stadium.jpg",
    matchKeys: ["Seattle Stadium"],
  },
  {
    id: "toronto",
    name: "Toronto Stadium",
    city: "Toronto",
    region: "Canada",
    imageFile: "world-cup-venue-toronto-stadium.jpg",
    matchKeys: ["Toronto Stadium"],
  },
  {
    id: "vancouver",
    name: "BC Place Vancouver",
    city: "Vancouver",
    region: "Canada",
    imageFile: "world-cup-venue-vancouver-stadium.jpg",
    matchKeys: ["BC Place"],
  },
  {
    id: "mexico-city",
    name: "Mexico City Stadium",
    city: "Mexico City",
    region: "Mexico",
    imageFile: "world-cup-venue-estadio-azteca-mexico-city.jpg",
    matchKeys: ["Mexico City Stadium"],
  },
  {
    id: "guadalajara",
    name: "Guadalajara Stadium",
    city: "Guadalajara",
    region: "Mexico",
    imageFile: "world-cup-venue-estadio-guadalajara.jpg",
    matchKeys: ["Estadio Guadalajara", "Guadalajara Stadium"],
  },
  {
    id: "monterrey",
    name: "Monterrey Stadium",
    city: "Monterrey",
    region: "Mexico",
    imageFile: "world-cup-venue-estadio-monterrey.jpg",
    matchKeys: ["Estadio Monterrey", "Monterrey Stadium"],
  },
] as const;

export const STADIUM_BY_ID = Object.fromEntries(
  STADIUMS.map((s) => [s.id, s])
) as Record<StadiumId, StadiumInfo>;

export function stadiumImageUrl(stadium: StadiumInfo): string {
  return `${STADIUM_IMAGE_CDN}/${stadium.imageFile}`;
}
