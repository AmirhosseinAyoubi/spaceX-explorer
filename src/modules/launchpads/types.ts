export interface Launchpad {
  id: string;
  name: string;
  full_name: string;
  locality: string;
  region: string;
  latitude: number;
  longitude: number;
  timezone: string;
  status: "active" | "inactive" | "unknown" | "retired" | "lost" | "under construction";
  launch_attempts: number;
  launch_successes: number;
  rockets: string[];
  launches: string[];
  images: {
    large: string[];
  };
  details: string;
}
