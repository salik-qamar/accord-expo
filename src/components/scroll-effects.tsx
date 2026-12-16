"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

import {
  animate,
  inView,
  stagger,
} from "framer-motion";

export function ScrollEffects() {
  const pathname = usePathname();

  useEffect(() => {
    // ACCESSIBILITY

    if (
      window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches
    ) {
      return;
    }

    // HOMEPAGE ANIMATIONS

    if (pathname === "/") {
      return animateHome();
    }

    // OTHER PAGES ANIMATIONS

    const stops: (() => void)[] = [];

    const animations: {
      stop: () => void;
    }[] = [];

    const hero =
      document.querySelectorAll<HTMLElement>(
        ".hero-copy > *, .hero-media, .page-hero .shell > *"
      );

    if (hero.length) {
      animations.push(
        animate(
          hero,
          {
            opacity: [0.65, 1],
            y: [12, 0],
          },
          {
            duration: 0.48,
            delay: stagger(0.055),
            ease: "easeOut",
          }
        )
      );
    }

    const targets =
      document.querySelectorAll<HTMLElement>(
        `
        .trust-grid > div,
        .intro-grid > div,
        .split > *,
        .service-feature > div,
        .service-links > a,
        .industry-tile,
        .process-step,
        .plain-card,
        .home-service-card,
        .service-card,
        .industry-card,
        .contact-card,
        .editorial-row,
        .faq-item,
        .cta-panel,
        .detail-image,
        .quote-band blockquote
        `
      );

    targets.forEach((element, index) => {
      stops.push(
        inView(
          element,

          () => {
            animations.push(
              animate(
                element,
                {
                  opacity: [0.7, 1],
                  y: [14, 0],
                },
                {
                  duration: 0.45,
                  delay: (index % 3) * 0.045,
                  ease: "easeOut",
                }
              )
            );
          },

          {
            amount: 0.12,
          }
        )
      );
    });

    return () => {
      stops.forEach((stop) => stop());

      animations.forEach((animation) => {
        animation.stop();
      });

      [...hero, ...targets].forEach((element) => {
        element.style.removeProperty("opacity");
        element.style.removeProperty("transform");
      });
    };
  }, [pathname]);

  return null;
}

/* =====================================================
   HOMEPAGE ANIMATION SYSTEM
===================================================== */

function animateHome() {
  const root = document.querySelector("main");

  if (!root) return;

  const cleanup: (() => void)[] = [];

  // SMOOTH EASING

  const ease = [
    0.22,
    1,
    0.36,
    1,
  ] as const;

  /* =====================================================
     REUSABLE REVEAL FUNCTION
  ===================================================== */

  function reveal(
    selector: string,
    from: string,
    duration = 0.65,
    gap = 0.07,
    columns = 3,
    immediate = false
  ) {
    root
      ?.querySelectorAll<HTMLElement | SVGElement>(
        selector
      )
      .forEach((element, index) => {
        const play = () => {
          const animation = animate(
            element,

            {
              opacity: [0.12, 1],

              transform: [
                from,
                "translate(0px, 0px) rotate(0deg) scale(1)",
              ],
            },

            {
              duration,
              ease,
              delay: (index % columns) * gap,
            }
          );

          cleanup.push(() => {
            animation.stop();

            element.style.removeProperty("opacity");
            element.style.removeProperty("transform");
          });
        };

        if (immediate) {
          play();
        } else {
          cleanup.push(
            inView(
              element,
              play,
              {
                amount: 0.12,
              }
            )
          );
        }
      });
  }

  /* =====================================================
     HERO TEXT ANIMATION
  ===================================================== */

  reveal(
    ".hero-copy > *",
    "translateY(28px)",
    0.78,
    0.11,
    5,
    true
  );

  /* =====================================================
     HERO IMAGE ANIMATION
  ===================================================== */

  reveal(
    ".hero-media",
    "translateX(28px) scale(.95)",
    0.95,
    0,
    1,
    true
  );

  /* =====================================================
     ANIMATED SVG UNDERLINE
  ===================================================== */

  const path =
    root.querySelector<SVGPathElement>(
      "[data-route]"
    );

  if (path) {
    const line = animate(
      path,

      {
        pathLength: [0, 1],
      },

      {
        delay: 0.45,
        duration: 1.1,
        ease,
      }
    );

    cleanup.push(() => {
      line.stop();

      path.removeAttribute(
        "stroke-dasharray"
      );

      path.removeAttribute(
        "stroke-dashoffset"
      );

      path.removeAttribute(
        "pathLength"
      );
    });
  }

  /* =====================================================
     TRUST SECTION ANIMATION
  ===================================================== */

  reveal(
    ".trust-grid > div",
    "translateY(18px)",
    0.55,
    0.08,
    4
  );

  /* =====================================================
     ABOUT SECTION LEFT ANIMATION
  ===================================================== */

  reveal(
    ".intro-grid > :first-child, .split > :first-child",
    "translateX(-28px)",
    0.7,
    0
  );

  /* =====================================================
     ABOUT SECTION RIGHT ANIMATION
  ===================================================== */

  reveal(
    ".intro-grid > :last-child, .split > :last-child",
    "translateX(28px)",
    0.75,
    0
  );

  /* =====================================================
     SERVICES CARDS ANIMATION
  ===================================================== */

  reveal(
    ".home-service-card",
    "translateY(22px) scale(.94)",
    0.65,
    0.07,
    3
  );

  /* =====================================================
     SERVICES SVG ICON ANIMATION
  ===================================================== */

  reveal(
    ".home-service-card > svg:first-child",
    "rotate(-20deg) scale(.7)",
    0.75,
    0.07,
    3
  );

  /* =====================================================
     INDUSTRY IMAGE CURTAIN REVEAL
  ===================================================== */

  root
    .querySelectorAll<HTMLElement>(
      ".industry-tile"
    )
    .forEach((tile, index) => {
      cleanup.push(
        inView(
          tile,

          () => {
            const wipe = animate(
              tile,

              {
                clipPath: [
                  "inset(0 0 95% 0 round 9px)",
                  "inset(0 0 0% 0 round 9px)",
                ],
              },

              {
                duration: 0.8,
                ease,
                delay: (index % 3) * 0.07,
              }
            );

            cleanup.push(() => {
              wipe.stop();

              tile.style.removeProperty(
                "clip-path"
              );
            });
          },

          {
            amount: 0.12,
          }
        )
      );
    });

  /* =====================================================
     PARTICIPATION PROCESS ANIMATION
  ===================================================== */

  reveal(
    ".process-step",
    "translateY(20px)",
    0.6,
    0.1,
    4
  );

  /* =====================================================
     QUOTE SECTION ANIMATION
  ===================================================== */

  reveal(
    ".quote-band blockquote",
    "scale(.94)",
    0.85
  );

  /* =====================================================
     FAQ SECTION ANIMATION
  ===================================================== */

  reveal(
    "section:has(.faq-item) h2, .faq-item",
    "translateX(-16px)",
    0.55,
    0.06,
    5
  );

  /* =====================================================
     CALL TO ACTION ANIMATION
  ===================================================== */

  reveal(
    ".cta-panel",
    "translateY(30px) scale(.97)",
    0.85
  );

  /* =====================================================
     CLEANUP ON PAGE NAVIGATION
  ===================================================== */

  return () => {
    cleanup.forEach((stop) => {
      stop();
    });
  };
}