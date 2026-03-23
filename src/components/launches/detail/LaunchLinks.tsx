import {
  PlayIcon,
  NewspaperIcon,
  GlobeAltIcon,
  ChatBubbleLeftRightIcon,
} from "@heroicons/react/24/outline";
import { LinkButton } from "@/components/ui/LinkButton";
import type { Launch } from "@/modules/launches/types";

interface LaunchLinksProps {
  links: Launch["links"];
}

export function LaunchLinks({ links }: LaunchLinksProps) {
  const hasLinks =
    links.webcast || links.article || links.wikipedia || links.reddit.launch;

  if (!hasLinks) return null;

  return (
    <div className="flex flex-wrap gap-2 mb-8">
      {links.webcast && (
        <LinkButton href={links.webcast} icon={<PlayIcon className="h-4 w-4" />}>
          Webcast
        </LinkButton>
      )}
      {links.article && (
        <LinkButton href={links.article} icon={<NewspaperIcon className="h-4 w-4" />}>
          Article
        </LinkButton>
      )}
      {links.wikipedia && (
        <LinkButton href={links.wikipedia} icon={<GlobeAltIcon className="h-4 w-4" />}>
          Wikipedia
        </LinkButton>
      )}
      {links.reddit.launch && (
        <LinkButton href={links.reddit.launch} icon={<ChatBubbleLeftRightIcon className="h-4 w-4" />}>
          Reddit
        </LinkButton>
      )}
    </div>
  );
}
