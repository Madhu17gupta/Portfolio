"use client";

import { useRef } from "react";
import Image, { StaticImageData } from "next/image";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { CINEMATIC, STACKED_MOTION } from "@/lib/motion";
import { buildScenes } from "@/lib/project-scenes";
import { FloorPlan, LabelPrinter, RocketLaunch } from "@/components/ProjectGraphics";
import {
  retailRocketsIntro,
  storyProjects,
  StoryProject,
} from "@/content/retail-rockets";
import retailRocketsShot from "@/public/projects/retailrockets-site.jpg";
import spazioShot from "@/public/projects/spazio-site.jpg";
import launchpadConcept from "@/public/projects/launchpad-concept.webp";

/** Screenshots of the real sites, shown behind the live preview frame. */
const shots: Record<string, { src: StaticImageData; alt: string }> = {
  retailrockets: {
    src: retailRocketsShot,
    alt: "Home page of the live RETAIL ROCKETS website",
  },
  spazio: {
    src: spazioShot,
    alt: "Home page of the live Spazio website",
  },
};

/** A concept visual for the desktop product, clearly identified in the frame. */
function LaunchPadVisual() {
  return (
    <div className="browser appshot launchpad-shot">
      <div className="browser-bar">
        <i /><i /><i />
        <span className="browser-url">LaunchPad · Retail operations</span>
      </div>
      <div className="browser-frame">
        <Image
          src={launchpadConcept}
          alt="Illustrative LaunchPad retail operations dashboard with label print queue, stock refill suggestions, and ERP status"
          sizes="(max-width: 1179px) 92vw, 46vw"
          placeholder="blur"
          loading="eager"
        />
        <LabelPrinter />
        <span className="concept-badge">Concept visual</span>
      </div>
    </div>
  );
}

function VaultVisual() {
  return (
    <div className="browser appshot">
      <div className="browser-bar">
        <i /><i /><i />
        <span className="browser-url">BlackBox Vault · Credentials</span>
      </div>
      <div className="browser-frame mock-stack">
        <div className="mock-shield">
          <strong>AES-256</strong>
          <span>ENCRYPTED AT REST</span>
        </div>
        <ul className="mock-rows">
          <li><span>prod-db / admin</span><b>••••••••</b></li>
          <li><span>erp-server / root</span><b>••••••••</b></li>
          <li><span>smtp / mailer</span><b>••••••••</b></li>
        </ul>
        <div className="mock-audit">
          <span>AUDIT LOG</span>
          <p>credential updated · old → new captured · user · 14:06</p>
        </div>
      </div>
    </div>
  );
}

function ReviewVisual() {
  return (
    <div className="browser appshot">
      <div className="browser-bar">
        <i /><i /><i />
        <span className="browser-url">ServiceRR · Store feedback</span>
      </div>
      <div className="browser-frame mock-review">
        <div className="mock-qr" aria-hidden="true">
          {Array.from({ length: 49 }).map((_, i) => (
            <i key={i} data-on={(i * 7 + (i % 5)) % 3 === 0 ? "1" : "0"} />
          ))}
          <span className="mg-scan" />
        </div>
        <div className="mock-review-side">
          <span className="mock-stars" aria-hidden="true">
            {Array.from({ length: 5 }).map((_, i) => (
              <span key={i}>★</span>
            ))}
          </span>
          <strong>
            <span className="mock-score">4.6</span> / 5
          </strong>
          <span className="mock-sub">VERIFIED STORE REVIEWS</span>
          <div className="mock-bars" aria-hidden="true">
            {[92, 74, 58, 31].map((w) => (
              <i key={w}><b style={{ width: `${w}%` }} /></i>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function LivePreview({ project }: { project: StoryProject }) {
  if (project.visual === "launchpad") return <LaunchPadVisual />;
  if (project.visual === "vault") return <VaultVisual />;
  if (project.visual === "review") return <ReviewVisual />;
  if (!project.live) return <LaunchPadVisual />;

  const shot = shots[project.id];

  return (
    <a
      className="browser"
      href={project.live.url}
      target="_blank"
      rel="noreferrer"
      aria-label={`Open the live ${project.name} site at ${project.live.label}`}
    >
      <div className="browser-bar">
        <i /><i /><i />
        <span className="browser-url">{project.live.url}</span>
      </div>
      <div className="browser-frame">
        {shot ? (
          <Image src={shot.src} alt={shot.alt} sizes="(max-width: 1023px) 92vw, 46vw" />
        ) : (
          <span className="browser-loading" aria-hidden="true">
            {project.live.label.toUpperCase()}
          </span>
        )}
        {/* Only framed where the site allows it — retailrockets.in sends
            X-Frame-Options: DENY, so that one shows its screenshot instead. */}
        {project.visual === "iframe" && (
          <iframe
            src={project.live.url}
            title={`Live preview of ${project.name}`}
            loading="lazy"
            tabIndex={-1}
            scrolling="no"
          />
        )}
        {project.visual === "image" && <RocketLaunch />}
        {project.visual === "iframe" && <FloorPlan />}
        <span className="browser-open" aria-hidden="true">
          Open live site ↗
        </span>
      </div>
    </a>
  );
}

export default function ProjectStory() {
  const root = useRef<HTMLDivElement>(null);
  const scroller = useRef<HTMLDivElement>(null);
  const counter = useRef<HTMLSpanElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const label = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const total = storyProjects.length;
      const panels = gsap.utils.toArray<HTMLElement>(".cine-panel", root.current);
      if (!panels.length) return;

      const mm = gsap.matchMedia();

      // Laptops, desktops and landscape tablets: the pinned scene.
      mm.add(CINEMATIC, () => {
        // Switch the layout only now that GSAP is live, so the section stays
        // readable if the script never arrives.
        root.current?.classList.add("cine-armed");

        const { scenes, restore } = buildScenes(panels, storyProjects);

        let active = 0;
        const tl = gsap.timeline({
          defaults: { ease: "power2.inOut" },
          onUpdate: () => {
            const next = Math.min(total - 1, Math.floor(tl.progress() * total));

            // Rewind a scene only once its panel is fully off stage, so it
            // plays again on the next visit without a visible jump.
            const now = tl.time();
            scenes.forEach((scene, i) => {
              const offStage = now < i - 0.2 || now > i + 1.25;
              if (offStage && i !== next && scene.time() > 0) scene.pause(0, false);
            });

            if (next === active) return;
            scenes[next].play();
            active = next;
            if (counter.current) counter.current.textContent = storyProjects[next].index;
            if (label.current) label.current.textContent = storyProjects[next].name;
          },
          scrollTrigger: {
            trigger: scroller.current,
            start: "top top+=78",
            end: "bottom bottom",
            // Lenis already smooths the wheel. Touch scrolling is native, so
            // there the timeline eases towards the finger instead.
            scrub: ScrollTrigger.isTouch === 1 ? 0.4 : true,
            invalidateOnRefresh: true,
          },
        });

        // Each project gets one unit of the timeline; this also fixes its length.
        tl.fromTo(bar.current, { scaleX: 0 }, { scaleX: 1, duration: total, ease: "none" }, 0);

        panels.forEach((panel, i) => {
          if (i > 0) {
            tl.set(panel, { visibility: "visible" }, i - 0.2);
            tl.fromTo(
              panel,
              { xPercent: i % 2 ? 100 : -100 },
              { xPercent: 0, duration: 0.45, immediateRender: false },
              i - 0.2
            );
            tl.set(panels[i - 1], { visibility: "hidden" }, i + 0.25);
          }

          tl.to(panel.querySelector(".cine-visual"), { yPercent: -3, duration: 1, ease: "none" }, i);
          tl.to(
            panel.querySelector(".cine-ghost"),
            { xPercent: i % 2 ? 8 : -8, yPercent: -3, duration: 1, ease: "none" },
            i
          );
        });

        // The first project has no slide-in to start it.
        ScrollTrigger.create({
          trigger: scroller.current,
          start: "top 45%",
          onEnter: () => scenes[active].play(),
          onLeaveBack: () => scenes[0].pause(0, false),
        });

        ScrollTrigger.refresh();
        return () => {
          root.current?.classList.remove("cine-armed");
          restore();
        };
      });

      // Phones, portrait tablets and very short windows: the cards stay in the
      // normal flow, and each one plays the same side-to-side entrance.
      mm.add(STACKED_MOTION, () => {
        const { scenes, restore } = buildScenes(panels, storyProjects);

        panels.forEach((panel, i) => {
          ScrollTrigger.create({
            trigger: panel.querySelector(".browser"),
            start: "top 62%",
            onEnter: () => scenes[i].play(),
            onLeaveBack: () => scenes[i].pause(0, false),
          });

          const visual = panel.querySelector(".cine-visual");
          const copy = panel.querySelectorAll(".cine-reveal");

          gsap.from(visual, {
            xPercent: i % 2 ? 18 : -18,
            autoAlpha: 0,
            duration: 0.7,
            ease: "power3.out",
            scrollTrigger: { trigger: panel, start: "top 82%", once: true },
          });
          gsap.from(copy, {
            y: 18,
            autoAlpha: 0,
            duration: 0.5,
            stagger: 0.05,
            ease: "power2.out",
            scrollTrigger: {
              trigger: panel.querySelector(".cine-copy"),
              start: "top 86%",
              once: true,
            },
          });
          gsap.fromTo(
            panel.querySelector(".cine-ghost"),
            { yPercent: 14 },
            {
              yPercent: -14,
              ease: "none",
              scrollTrigger: { trigger: panel, start: "top bottom", end: "bottom top", scrub: 0.4 },
            }
          );
        });

        return restore;
      });
    },
    { scope: root }
  );

  return (
    <div className="cine" ref={root}>
      <div className="cine-intro section-container">
        <span className="cine-eyebrow">{retailRocketsIntro.company}</span>
        <h3>
          Products built at Retail Rockets.
          <em> {retailRocketsIntro.tagline}.</em>
        </h3>
        <p>{retailRocketsIntro.description}</p>
      </div>

      <div className="cine-scroll" ref={scroller}>
        <div className="cine-stage">
          <div className="cine-head">
            <span className="cine-count">
              <span ref={counter}>01</span>
              <i>/ {String(storyProjects.length).padStart(2, "0")}</i>
            </span>
            <span className="cine-bar" aria-hidden="true">
              <span ref={bar} />
            </span>
            <span className="cine-now" ref={label}>
              {storyProjects[0].name}
            </span>
          </div>

          <div className="cine-panels">
            {storyProjects.map((project, i) => (
              <article
                className="cine-panel"
                key={project.id}
                style={
                  {
                    "--accent": project.accent,
                    "--glow": project.glow,
                    "--backdrop": project.backdrop,
                    zIndex: i + 1,
                  } as React.CSSProperties
                }
                aria-labelledby={`cine-${project.id}`}
              >
                <span className="cine-ghost" aria-hidden="true">
                  {project.index}
                </span>

                <div className="cine-copy">
                  <span className="cine-kind cine-reveal">
                    {project.index} — {project.kind}
                  </span>
                  <h4 id={`cine-${project.id}`} className="cine-reveal">
                    {project.name}
                  </h4>
                  <p className="cine-subtitle cine-reveal">{project.subtitle}</p>
                  <p className="cine-overview cine-reveal">{project.overview}</p>

                  <ul className="cine-features cine-reveal">
                    {project.features.map((feature) => (
                      <li key={feature}>{feature}</li>
                    ))}
                  </ul>

                  <div className="cine-stack cine-reveal">
                    {project.stack.map((tool) => (
                      <span key={tool}>{tool}</span>
                    ))}
                  </div>

                  <p className="cine-value cine-reveal">{project.value}</p>
                  {project.note && <p className="cine-note cine-reveal">{project.note}</p>}

                  <div className="cine-foot cine-reveal">
                    <span className="cine-role">
                      <b>Role</b> {project.role}
                    </span>
                    {project.live && (
                      <a
                        className="cine-live"
                        href={project.live.url}
                        target="_blank"
                        rel="noreferrer"
                      >
                        <span className="cine-live-dot" /> {project.live.label}
                        <span aria-hidden="true">↗</span>
                      </a>
                    )}
                  </div>
                </div>

                <div className="cine-visual">
                  <LivePreview project={project} />
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
