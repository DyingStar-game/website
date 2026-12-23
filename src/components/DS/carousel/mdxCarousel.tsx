"use client";

import {
  type ReactNode,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

import { cn } from "@lib/utils";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useTranslations } from "next-intl";

type MdxCarouselProps = {
  children: ReactNode;
  /** Time each image stays before the next one, in milliseconds; 0 keeps it still */
  interval?: number;
  /** "left": on the left half from medium screens, the text that follows wraps beside it; "full": the whole width */
  align?: "full" | "left";
};

/**
 * A carousel of the markdown images it wraps, one image at a time, with arrows and dots (the alt
 * texts stay for screen readers). It scrolls on its own (paused while hovered or focused, and for readers who
 * ask for reduced motion) and swipes on touch screens.
 *
 * @example
 * ```mdx
 * <Carousel>
 * ![The orbit at dawn](/assets/images/features/atmosphere-orbit.png)
 * ![A volcano at night](/assets/images/features/planet-volcano.png)
 * </Carousel>
 * ```
 */
export const MdxCarousel = ({
  children,
  interval = 6000,
  align = "full",
}: MdxCarouselProps) => {
  const t = useTranslations("Carousel");
  const trackRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [captions, setCaptions] = useState<string[]>([]);
  const [paused, setPaused] = useState(false);

  // The slides are the images the markdown rendered inside the track.
  useEffect(() => {
    const images = trackRef.current?.querySelectorAll("img") ?? [];
    setCaptions(Array.from(images, (image) => image.alt));
  }, [children]);

  const count = captions.length;

  const goTo = useCallback(
    (target: number) => {
      const track = trackRef.current;
      if (!track || count === 0) return;
      const next = (target + count) % count;
      track.scrollTo({ left: next * track.clientWidth, behavior: "smooth" });
    },
    [count],
  );

  const onScroll = () => {
    const track = trackRef.current;
    if (!track || track.clientWidth === 0) return;
    setIndex(Math.round(track.scrollLeft / track.clientWidth));
  };

  useEffect(() => {
    if (paused || interval <= 0 || count < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => goTo(index + 1), interval);
    return () => window.clearInterval(timer);
  }, [paused, interval, count, index, goTo]);

  return (
    <div
      className={cn(
        "not-prose relative my-10",
        align === "left" && "md:float-left md:mt-1 md:mr-8 md:mb-6 md:w-[45%]",
      )}
      role="region"
      aria-roledescription="carousel"
      aria-label={t("label")}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div
        ref={trackRef}
        onScroll={onScroll}
        className={cn(
          "flex snap-x snap-mandatory [scrollbar-width:none] overflow-x-auto rounded-xs outline outline-input [&::-webkit-scrollbar]:hidden",
          // Markdown wraps consecutive images in one paragraph: let them be the track's own items.
          "[&_p]:contents",
          "[&_img]:aspect-video! [&_img]:w-full! [&_img]:shrink-0 [&_img]:snap-center [&_img]:object-cover!",
        )}
      >
        {children}
      </div>

      {count > 1 && (
        <>
          <button
            type="button"
            onClick={() => goTo(index - 1)}
            aria-label={t("previous")}
            className="absolute top-1/2 left-3 -translate-y-1/2 rounded-full bg-background/70 p-2 text-primary transition hover:bg-background"
          >
            <ChevronLeft className="size-6" />
          </button>
          <button
            type="button"
            onClick={() => goTo(index + 1)}
            aria-label={t("next")}
            className="absolute top-1/2 right-3 -translate-y-1/2 rounded-full bg-background/70 p-2 text-primary transition hover:bg-background"
          >
            <ChevronRight className="size-6" />
          </button>
        </>
      )}

      <div className="mt-3 flex flex-col items-center gap-3">
        {count > 1 && (
          <div className="flex gap-2">
            {captions.map((_, dot) => (
              <button
                key={dot}
                type="button"
                onClick={() => goTo(dot)}
                aria-label={t("goTo", { index: dot + 1, count })}
                aria-current={dot === index}
                className={cn(
                  "h-2 rounded-full transition-all",
                  dot === index ? "w-6 bg-primary" : "w-2 bg-foreground/30",
                )}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
