export type EpisodeStatus = "published" | "coming_soon";

export interface Episode {
  id: string;
  pathId: string;
  number: number;
  title: string;
  summary: string;
  duration: string;
  status: EpisodeStatus;
  audioUrl?: string; // Empty until recorded
}

export const LISTENING_PATHS = [
  {
    id: "garage-foundations",
    title: "Path 1: Garage Foundations",
    subtitle: "Essential bike maintenance, tools, and setup.",
  },
  {
    id: "rider-mindset",
    title: "Path 2: Rider & Racing Breakdown",
    subtitle: "Technique, gear, and track-day fundamentals.",
  },
];

export const PLACEHOLDER_EPISODES: Episode[] = [
  {
    id: "ep-01",
    pathId: "garage-foundations",
    number: 1,
    title: "Why We Started VisorsUp (And What's in the Garage)",
    summary: "Meet the hosts, our current builds, and what to expect in Season 1.",
    duration: "Coming Soon",
    status: "coming_soon",
  },
  {
    id: "ep-02",
    pathId: "garage-foundations",
    number: 2,
    title: "The 5 Tools Every Home Motorcycle Garage Needs",
    summary: "Skip the overpriced kits—here is what actually gets used.",
    duration: "Coming Soon",
    status: "coming_soon",
  },
];