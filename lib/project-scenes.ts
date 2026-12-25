import { gsap } from "@/lib/gsap";
import type { StoryProject } from "@/content/retail-rockets";

type Scene = gsap.core.Timeline;
type Build = (frame: HTMLElement, tl: Scene) => (() => void) | void;

/** The operator hits Print, and a finished shelf label feeds out and is cut. */
const launchpad: Build = (frame, tl) => {
  const q = gsap.utils.selector(frame);

  // Opens close on the dashboard's Print Labels button, then pulls back.
  tl.fromTo(
    q("img"),
    { scale: 1.5, transformOrigin: "91% 64%" },
    { scale: 1, duration: 1, ease: "power3.inOut" },
    0.55
  )
    .fromTo(
      q(".mg-ring"),
      { scale: 0.3, opacity: 1, transformOrigin: "50% 50%" },
      { scale: 1.5, opacity: 0, duration: 0.6, ease: "power2.out" },
      0.1
    )
    .from(q(".mg-printer"), { y: 200, duration: 0.55, ease: "power3.out" }, 1.15)
    // Stepped, the way a thermal printer feeds.
    .from(q(".mg-label"), { y: 372, duration: 1.3, ease: "steps(13)" }, 1.75)
    .fromTo(
      q(".mg-led"),
      { opacity: 0.25 },
      { opacity: 1, duration: 0.13, repeat: 10, yoyo: true, ease: "none" },
      1.75
    )
    .fromTo(
      q(".mg-cut"),
      { scaleX: 0, opacity: 1, transformOrigin: "0% 50%" },
      { scaleX: 1, duration: 0.2, ease: "power2.in" },
      3.1
    )
    .to(q(".mg-cut"), { opacity: 0, duration: 0.2 }, 3.3)
    .to(
      q(".mg-label"),
      { y: -34, rotation: -4, transformOrigin: "50% 100%", duration: 0.5, ease: "power3.out" },
      3.3
    );
};

/** Readable passwords get encrypted one by one, then the change is logged. */
const vault: Build = (frame, tl) => {
  const q = gsap.utils.selector(frame);
  const secrets = q(".mock-rows b");
  const masked = secrets.map((el) => el.textContent ?? "");
  const samples = ["k9#Lm2xQ", "Rt7!vPz4", "wB3&nH8s"];
  secrets.forEach((el, i) => (el.textContent = samples[i % samples.length]));

  tl.from(q(".mock-rows li"), { x: -40, autoAlpha: 0, duration: 0.45, stagger: 0.1, ease: "power3.out" }, 0.05)
    .from(q(".mock-shield"), { scale: 0.8, autoAlpha: 0, duration: 0.5, ease: "power3.out" }, 0.9);

  secrets.forEach((el, i) => {
    const at = 1.35 + i * 0.45;
    tl.to(el, { duration: 0.6, ease: "none", scrambleText: { text: masked[i], chars: "01#%&$X7", speed: 0.7 } }, at);
    tl.fromTo(
      el.parentElement,
      { backgroundColor: "rgba(143,183,214,.3)" },
      { backgroundColor: "rgba(255,255,255,.04)", duration: 0.7, ease: "power1.out", immediateRender: false },
      at
    );
  });

  tl.from(q(".mock-audit"), { y: 24, autoAlpha: 0, duration: 0.45, ease: "power3.out" }, 3)
    .fromTo(
      q(".mock-audit p"),
      { clipPath: "inset(0% 100% 0% 0%)" },
      { clipPath: "inset(0% 0% 0% 0%)", duration: 0.8, ease: "steps(28)" },
      3.2
    );

  return () => secrets.forEach((el, i) => (el.textContent = masked[i]));
};

/** The counter QR assembles, is scanned, and the store's rating comes in. */
const review: Build = (frame, tl) => {
  const q = gsap.utils.selector(frame);
  const score = q(".mock-score")[0];
  const final = score.textContent ?? "";
  const count = { value: 0 };

  tl.from(q(".mock-qr i"), { scale: 0, duration: 0.3, ease: "power2.out", stagger: { amount: 0.7, from: "center", grid: [7, 7] } }, 0.05)
    .fromTo(
      q(".mg-scan"),
      { yPercent: 0, opacity: 1 },
      { yPercent: 100, duration: 0.55, ease: "power1.inOut", repeat: 1, yoyo: true, immediateRender: false },
      1.05
    )
    .to(q(".mg-scan"), { opacity: 0, duration: 0.15 }, 2.15)
    .from(q(".mock-stars > span"), { scale: 0, rotation: -40, autoAlpha: 0, duration: 0.4, stagger: 0.12, ease: "power3.out" }, 2.2)
    .fromTo(
      count,
      { value: 0 },
      {
        value: parseFloat(final),
        duration: 1.1,
        ease: "power2.out",
        onUpdate: () => {
          score.textContent = count.value.toFixed(1);
        },
      },
      2.25
    )
    .from(q(".mock-sub"), { autoAlpha: 0, duration: 0.4 }, 2.7)
    .from(q(".mock-bars b"), { scaleX: 0, transformOrigin: "0% 50%", duration: 0.7, stagger: 0.1, ease: "power3.out" }, 2.7);

  return () => {
    score.textContent = final;
  };
};

/*
 * The two covers below are wiped by sliding the cover out while its sheet slides
 * back by the same amount, so the drawing appears to stay put. Transforms only:
 * animating clip-path at this size stalls weak GPUs.
 */

/** The site is drawn as a wireframe; the rocket's climb uncovers the real page. */
const rocket: Build = (frame, tl) => {
  const q = gsap.utils.selector(frame);

  tl.fromTo(
    q(".mg-cover"),
    { autoAlpha: 1, yPercent: 0 },
    { yPercent: -100, duration: 1.1, ease: "power2.in" },
    2.35
  )
    .fromTo(q(".mg-sheet"), { yPercent: 0 }, { yPercent: 100, duration: 1.1, ease: "power2.in" }, 2.35)
    .from(q(".mg-draw > *"), { drawSVG: "0%", duration: 0.9, stagger: 0.07, ease: "power2.inOut" }, 0.05)
    .from(q(".mg-blocks > *"), { scaleX: 0, transformOrigin: "0% 50%", duration: 0.45, stagger: 0.05, ease: "power3.out" }, 0.6)
    // Same start, length and ease as the uncovering, so its tail stays on the edge.
    .fromTo(
      q(".mg-rocket"),
      { autoAlpha: 1, yPercent: 100 },
      { yPercent: 78, duration: 0.6, ease: "power2.out" },
      1.7
    )
    .to(q(".mg-rocket"), { yPercent: -45, duration: 1.25, ease: "power2.in" }, 2.35)
    .fromTo(
      q(".mg-flame"),
      { scaleY: 0.6, transformOrigin: "50% 0%" },
      { scaleY: 1.15, duration: 0.09, repeat: 20, yoyo: true, ease: "none" },
      1.7
    );
};

/** An architect's floor plan draws itself, then opens onto the finished site. */
const plan: Build = (frame, tl) => {
  const q = gsap.utils.selector(frame);

  tl.fromTo(
    q(".mg-cover"),
    { autoAlpha: 1, xPercent: 0 },
    { xPercent: 100, duration: 0.95, ease: "power3.inOut" },
    3.05
  )
    .fromTo(q(".mg-sheet"), { xPercent: 0 }, { xPercent: -100, duration: 0.95, ease: "power3.inOut" }, 3.05)
    .from(q(".mg-walls > *"), { drawSVG: "0%", duration: 1.2, stagger: 0.2, ease: "power2.inOut" }, 0.05)
    .from(q(".mg-fittings > *"), { drawSVG: "0%", duration: 0.7, stagger: 0.08, ease: "power2.inOut" }, 1.1)
    .from(q(".mg-dims > *"), { drawSVG: "50% 50%", duration: 0.7, stagger: 0.15, ease: "power2.out" }, 1.9);
};

const builds: Record<StoryProject["visual"], Build> = {
  launchpad,
  vault,
  review,
  image: rocket,
  iframe: plan,
};

/**
 * One short, paused timeline per project. Each plays once per visit (about four
 * seconds, no looping) and ends on the project's normal static visual.
 * Call inside a gsap.matchMedia handler, and run `restore` when it reverts.
 */
export function buildScenes(panels: HTMLElement[], projects: StoryProject[]) {
  const restores: (() => void)[] = [];

  const scenes = panels.map((panel, i) => {
    // Start styles must land now, not on GSAP's next lazy flush: a
    // ScrollTrigger.refresh() in between would revert them.
    const tl = gsap.timeline({ paused: true, defaults: { lazy: false } });
    const frame = panel.querySelector<HTMLElement>(".browser-frame");
    const restore = frame && builds[projects[i].visual](frame, tl);
    if (restore) restores.push(restore);
    return tl;
  });

  return { scenes, restore: () => restores.forEach((fn) => fn()) };
}
