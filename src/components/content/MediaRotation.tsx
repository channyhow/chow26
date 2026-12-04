import { useEffect, useRef, useState } from "react";
import clsx from "clsx";
import { Media } from "@/components/content/Media";
import type { MediaItem } from "@/types/media";

type MediaRotationProps = {
  items: MediaItem[];
  className?: string;
  interval?: number;
  sizes?: string;
};

export function MediaRotation({ items, className, interval = 3500, sizes = "100vw" }: MediaRotationProps) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.15 });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (paused || !visible || items.length < 2) return;
    const timer = window.setTimeout(() => setActive((index) => (index + 1) % items.length), items[active]?.type === "video" ? Math.max(interval, 5500) : interval);
    return () => window.clearTimeout(timer);
  }, [paused, visible, items, active, interval]);

  if (!items.length) return null;
  return (
    <div
      ref={ref}
      className={clsx("mediaRotation", className)}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="mediaRotation__stage">
        {items.map((item, index) => (
          <div key={item.id} className="mediaRotation__slide" data-active={active === index} aria-hidden={active !== index}>
            <Media media={item} sizes={sizes} autoPlay={visible && active === index} />
          </div>
        ))}
      </div>
    </div>
  );
}
