/**
 * Which devices get which version of the project story.
 *
 * Heights are CSS pixels, after browser chrome and display scaling: a 1366x768
 * laptop has about 650 left, a 1080p laptop at 150% about 590.
 */
export const CINEMATIC =
  "(min-width: 1024px) and (min-height: 560px) and (prefers-reduced-motion: no-preference)";

/** Everything else that accepts motion. Must stay the complement of CINEMATIC. */
export const STACKED_MOTION =
  "(max-width: 1023.98px) and (prefers-reduced-motion: no-preference), (max-height: 559.98px) and (prefers-reduced-motion: no-preference)";
