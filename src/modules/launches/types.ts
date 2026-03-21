export interface LaunchLinks {
  patch: {
    small: string | null;
    large: string | null;
  };
  reddit: {
    campaign: string | null;
    launch: string | null;
    media: string | null;
    recovery: string | null;
  };
  flickr: {
    small: string[];
    original: string[];
  };
  presskit: string | null;
  webcast: string | null;
  youtube_id: string | null;
  article: string | null;
  wikipedia: string | null;
}

export interface LaunchCore {
  core: string | null;
  flight: number | null;
  gridfins: boolean | null;
  legs: boolean | null;
  reused: boolean | null;
  landing_attempt: boolean | null;
  landing_success: boolean | null;
  landing_type: string | null;
  landpad: string | null;
}

export interface LaunchFailure {
  time: number;
  altitude: number | null;
  reason: string;
}

export interface Launch {
  id: string;
  name: string;
  flight_number: number;
  date_utc: string;
  date_unix: number;
  date_local: string;
  date_precision: "half" | "quarter" | "year" | "month" | "day" | "hour";
  upcoming: boolean;
  success: boolean | null;
  details: string | null;
  rocket: string;
  launchpad: string;
  links: LaunchLinks;
  cores: LaunchCore[];
  failures: LaunchFailure[];
  crew: string[];
  ships: string[];
  capsules: string[];
  payloads: string[];
  fairings: {
    reused: boolean | null;
    recovery_attempt: boolean | null;
    recovered: boolean | null;
    ships: string[];
  } | null;
  static_fire_date_utc: string | null;
  static_fire_date_unix: number | null;
  net: boolean;
  window: number | null;
  auto_update: boolean;
  tbd: boolean;
  launch_library_id: string | null;
}

export interface LaunchQuery {
  upcoming?: boolean;
  success?: boolean;
  date_utc?: {
    $gte?: string;
    $lte?: string;
  };
  name?: {
    $regex: string;
    $options: string;
  };
}

export type LaunchStatus = "all" | "upcoming" | "past";
export type LaunchResult = "all" | "success" | "failure";
export type SortField = "date_utc" | "name";
export type SortDirection = "asc" | "desc";

export interface LaunchFilters {
  status: LaunchStatus;
  result: LaunchResult;
  search: string;
  dateFrom: string;
  dateTo: string;
  sortField: SortField;
  sortDirection: SortDirection;
}
