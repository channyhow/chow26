import { useEffect, useState } from "react";

import { TextBlock } from "@/components/content/TextBlock";
import type { ContentItem } from "@/types/content";
import type { MediaItem } from "@/types/media";

type HomeOpeningSceneProps = {
  header?: ContentItem;
  media: MediaItem[];
  parallaxEnabled?: boolean;
};

export function HomeOpeningScene({ header }: HomeOpeningSceneProps) {
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) { setExpanded(true); return; }
    const timer = window.setTimeout(() => setExpanded(true), 2050);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div className="homeOpeningScene" data-expanded={expanded}>
      <div className="homeOpeningScene__mediaLink" aria-hidden="true">
          <div className="homeOpeningScene__mediaStage">
            <div className="homeOpeningScene__brandMotion">
              <svg className="homeOpeningScene__brandmark" viewBox="0 0 1489.21 1100" aria-hidden="true">
                <g className="homeOpeningScene__stroke homeOpeningScene__stroke--left">
                  <rect x="1005.66" y="132.529" width="85.18" height="197.761"/>
                  <polygon points="1005.66 181.025 746.513 181.025 746.513 61.927 1331.212 61.927 1331.212 181.025 1090.841 181.025 1005.66 181.025"/>
                  <path d="M60.748,592.927l.526-120.556,474.209,2.071c44.795.197,85.721-24.233,106.808-63.754,41.983-78.685,123.464-127.564,212.646-127.564h479.168v120.555h-479.168c-44.574,0-85.298,24.431-106.281,63.757-42.191,79.074-124.077,127.953-213.7,127.562L60.748,592.927Z"/>
                </g>
                <g className="homeOpeningScene__stroke homeOpeningScene__stroke--right">
                  <rect x="398.369" y="769.709" width="85.18" height="197.761"/>
                  <polygon points="483.549 918.975 742.696 918.975 742.696 1038.073 157.998 1038.073 157.998 918.975 398.369 918.975 483.549 918.975"/>
                  <path d="M1428.462,507.073l-.526,120.556-474.209-2.071c-44.795-.197-85.722,24.233-106.809,63.754-41.983,78.685-123.464,127.564-212.645,127.564H155.105v-120.555h479.168c44.574,0,85.297-24.431,106.281-63.757,42.191-79.074,124.077-127.953,213.699-127.562L1428.462,507.073Z"/>
                </g>
              </svg>
            </div>
          </div>
        </div>

      {header ? (
        <div id="home-opening-statement" className="homeOpeningScene__statementReveal">
          <TextBlock
          content={header}
          titleAs="h1"
          copyVariant="prominent"
          titleVariant="display"
          className="homeOpeningScene__statement"
          motionEnabled={false}
          />
        </div>
      ) : null}
    </div>
  );
}
