import {
  RocketLaunchIcon,
  HeartIcon,
  ChartBarIcon,
  ArrowsRightLeftIcon,
} from "@heroicons/react/24/outline";

export const NAV_ITEMS = [
  { href: "/", label: "Launches", icon: RocketLaunchIcon },
  { href: "/favorites", label: "Favorites", icon: HeartIcon },
  { href: "/statistics", label: "Statistics", icon: ChartBarIcon },
  { href: "/compare", label: "Compare", icon: ArrowsRightLeftIcon },
] as const;
