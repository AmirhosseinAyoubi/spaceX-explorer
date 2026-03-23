import { describe, it, expect } from "vitest";
import { computeStatistics } from "@/modules/statistics/compute";
import type { Launch } from "@/modules/launches/types";

function makeLaunch(overrides: Partial<Launch> = {}): Launch {
  return {
    id: "abc",
    name: "Test Launch",
    flight_number: 1,
    date_utc: "2022-06-01T00:00:00.000Z",
    date_unix: 0,
    date_local: "",
    date_precision: "hour",
    upcoming: false,
    success: true,
    details: null,
    rocket: "r1",
    launchpad: "lp1",
    links: {
      patch: { small: null, large: null },
      reddit: { campaign: null, launch: null, media: null, recovery: null },
      flickr: { small: [], original: [] },
      presskit: null,
      webcast: null,
      youtube_id: null,
      article: null,
      wikipedia: null,
    },
    cores: [],
    failures: [],
    crew: [],
    ships: [],
    capsules: [],
    payloads: [],
    fairings: null,
    static_fire_date_utc: null,
    static_fire_date_unix: null,
    net: false,
    window: null,
    auto_update: true,
    tbd: false,
    launch_library_id: null,
    ...overrides,
  };
}

describe("computeStatistics", () => {
  it("returns zeroed stats for an empty array", () => {
    const result = computeStatistics([]);
    expect(result.totalLaunches).toBe(0);
    expect(result.totalSuccesses).toBe(0);
    expect(result.totalFailures).toBe(0);
    expect(result.upcomingCount).toBe(0);
    expect(result.yearlyStats).toEqual([]);
  });

  it("counts successes and failures correctly", () => {
    const launches = [
      makeLaunch({ id: "1", success: true }),
      makeLaunch({ id: "2", success: false }),
      makeLaunch({ id: "3", success: true }),
    ];

    const result = computeStatistics(launches);
    expect(result.totalLaunches).toBe(3);
    expect(result.totalSuccesses).toBe(2);
    expect(result.totalFailures).toBe(1);
  });

  it("separates upcoming from past launches", () => {
    const launches = [
      makeLaunch({ id: "1", upcoming: false, success: true }),
      makeLaunch({ id: "2", upcoming: true, success: null }),
      makeLaunch({ id: "3", upcoming: true, success: null }),
    ];

    const result = computeStatistics(launches);
    expect(result.totalLaunches).toBe(1); // only non-upcoming
    expect(result.upcomingCount).toBe(2);
  });

  it("groups by year and calculates success rate", () => {
    const launches = [
      makeLaunch({ id: "1", date_utc: "2020-03-01T00:00:00Z", success: true }),
      makeLaunch({ id: "2", date_utc: "2020-09-01T00:00:00Z", success: false }),
      makeLaunch({ id: "3", date_utc: "2021-05-01T00:00:00Z", success: true }),
    ];

    const result = computeStatistics(launches);
    expect(result.yearlyStats).toHaveLength(2);

    const year2020 = result.yearlyStats.find((y) => y.year === "2020");
    expect(year2020).toEqual({
      year: "2020",
      total: 2,
      successes: 1,
      failures: 1,
      successRate: 50,
    });

    const year2021 = result.yearlyStats.find((y) => y.year === "2021");
    expect(year2021).toEqual({
      year: "2021",
      total: 1,
      successes: 1,
      failures: 0,
      successRate: 100,
    });
  });

  it("sorts yearly stats by year ascending", () => {
    const launches = [
      makeLaunch({ id: "1", date_utc: "2023-01-01T00:00:00Z", success: true }),
      makeLaunch({ id: "2", date_utc: "2019-01-01T00:00:00Z", success: true }),
      makeLaunch({ id: "3", date_utc: "2021-01-01T00:00:00Z", success: true }),
    ];

    const result = computeStatistics(launches);
    const years = result.yearlyStats.map((y) => y.year);
    expect(years).toEqual(["2019", "2021", "2023"]);
  });

  it("excludes upcoming launches from yearly stats", () => {
    const launches = [
      makeLaunch({ id: "1", date_utc: "2024-01-01T00:00:00Z", upcoming: true, success: null }),
      makeLaunch({ id: "2", date_utc: "2024-06-01T00:00:00Z", upcoming: false, success: true }),
    ];

    const result = computeStatistics(launches);
    expect(result.yearlyStats).toHaveLength(1);
    expect(result.yearlyStats[0].total).toBe(1);
  });

  it("handles launches with null success (not yet determined)", () => {
    const launches = [
      makeLaunch({ id: "1", success: null, upcoming: false }),
    ];

    const result = computeStatistics(launches);
    expect(result.totalLaunches).toBe(1);
    expect(result.totalSuccesses).toBe(0);
    expect(result.totalFailures).toBe(0);
    expect(result.yearlyStats[0].successRate).toBe(0);
  });
});
