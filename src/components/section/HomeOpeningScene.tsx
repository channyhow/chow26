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
    const timer = window.setTimeout(() => setExpanded(true), 850);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div className="homeOpeningScene" data-expanded={expanded}>
      <div className="homeOpeningScene__mediaLink" aria-hidden="true">
          <div className="homeOpeningScene__mediaStage">
            <div className="homeOpeningScene__mediaGrid" aria-hidden="true">
              {Array.from({ length: 12 }, (_, index) => (
                <span key={index} className="homeOpeningScene__mediaPanel" />
              ))}
            </div>
            <div className="homeOpeningScene__brandMotion">
              <div className="homeOpeningScene__brandLines" />
              <img className="homeOpeningScene__brandmark homeOpeningScene__brandmark--geometric" src="/assets/photos/brand/CHOWSTUDIO_Brandmark_Horizontal_Charcoal.svg" alt="" />
              <img className="homeOpeningScene__brandmark homeOpeningScene__brandmark--textured" src="/assets/photos/brand/CHOWSTUDIO_Brandmark_Horizontal_Textured_Charcoal.svg" alt="" />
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
