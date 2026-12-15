const svgNamespace = "http://www.w3.org/2000/svg";

const timings = {
  footerBoatWait: 3 * 60 * 1000,
  footerBoatSail: 7 * 60 * 1000,
  // The extra minute makes moon-bound boats recur every 31 minutes.
  footerBoatWaitAfterMoonBoat: 4 * 60 * 1000,
  moonBoatSail: 8 * 1000,
  moonBoatFade: 15 * 60 * 1000,
  moonShadowSpeedUp: 500,
  moonShadowHold: 500,
  moonShadowFade: 700,
};

let themeTimer: number | undefined;
let footerBoatTimer: number | undefined;
let footerBoatAnimation: Animation | undefined;
let footerBoatScheduled = false;
let completedFooterBoats = 0;

const createSvgElement = <K extends keyof SVGElementTagNameMap>(
  name: K,
): SVGElementTagNameMap[K] => document.createElementNS(svgNamespace, name);

const getThemeTransitionDuration = (root: HTMLElement) => {
  const value = window
    .getComputedStyle(root)
    .getPropertyValue("--theme-transition-duration")
    .trim();
  const duration = Number.parseFloat(value);

  if (!Number.isFinite(duration)) return 0;
  return value.endsWith("ms") ? duration : duration * 1000;
};

const createMoonShadowPath = (progress: number) => {
  const radius = 15;
  const center = 24;
  const points = 40;
  const point = (y: number, edge: "limb" | "terminator") => {
    const ratio = y / radius;
    const offset = Math.sqrt(Math.max(0, 1 - ratio * ratio)) * radius;
    const x =
      edge === "limb" ? center + offset : center + (1 - 2 * progress) * offset;
    return `${x.toFixed(2)} ${(center + y).toFixed(2)}`;
  };

  const litEdge = Array.from({ length: points + 1 }, (_, index) =>
    point(-radius + (2 * radius * index) / points, "limb"),
  );
  const shadowEdge = Array.from({ length: points + 1 }, (_, index) =>
    point(radius - (2 * radius * index) / points, "terminator"),
  );

  return `M ${litEdge.join(" L ")} L ${shadowEdge.join(" L ")} Z`;
};

const animateMoonShadow = (
  moonShadow: SVGPathElement,
  duration: number,
  hold: number,
  fadeDuration: number,
  onComplete: () => void,
) => {
  const startedAt = performance.now();

  const animate = (now: number) => {
    const progress =
      duration === 0 ? 1 : Math.min((now - startedAt) / duration, 1);
    moonShadow.setAttribute("d", createMoonShadowPath(progress));

    if (progress < 1) {
      window.requestAnimationFrame(animate);
      return;
    }

    window.setTimeout(() => {
      const fade = moonShadow.animate([{ opacity: 1 }, { opacity: 0 }], {
        duration: fadeDuration,
        easing: "ease-out",
      });
      fade.onfinish = () => {
        moonShadow.setAttribute("d", "");
        moonShadow.style.opacity = "";
        onComplete();
      };
    }, hold);
  };

  window.requestAnimationFrame(animate);
};

const setupThemeToggle = (root: HTMLElement, button: HTMLButtonElement) => {
  if (button.dataset.themeListener) return;
  button.dataset.themeListener = "true";

  button.addEventListener("click", () => {
    if (button.disabled) return;

    const nextTheme = root.dataset.theme === "sketch" ? "sand" : "sketch";
    const themeDuration = getThemeTransitionDuration(root);
    const shadowDuration = Math.max(
      0,
      themeDuration - timings.moonShadowSpeedUp,
    );
    const shadowHold = themeDuration === 0 ? 0 : timings.moonShadowHold;
    const shadowFade = themeDuration === 0 ? 0 : timings.moonShadowFade;
    const moonShadow = document.querySelector<SVGPathElement>(".moon-phase");

    button.disabled = true;
    root.classList.add("is-theme-transitioning");
    root.dataset.theme = nextTheme;
    localStorage.setItem("site-theme", nextTheme);

    if (themeTimer !== undefined) window.clearTimeout(themeTimer);
    themeTimer = window.setTimeout(
      () => {
        button.disabled = false;
        root.classList.remove("is-theme-transitioning");
        themeTimer = undefined;
      },
      shadowDuration + shadowHold + shadowFade,
    );

    if (moonShadow) {
      animateMoonShadow(
        moonShadow,
        shadowDuration,
        shadowHold,
        shadowFade,
        () => {
          if (themeTimer !== undefined) {
            window.clearTimeout(themeTimer);
          }
          button.disabled = false;
          root.classList.remove("is-theme-transitioning");
          themeTimer = undefined;
        },
      );
    } else {
      button.disabled = false;
      root.classList.remove("is-theme-transitioning");
    }
  });
};

const getMoonCenter = () => {
  const moon = document.querySelector<SVGSVGElement>(".header-moon");
  const bounds = moon?.getBoundingClientRect();
  return bounds
    ? {
        x: bounds.left + bounds.width / 2,
        y: bounds.top + bounds.height / 2,
        radius: (bounds.width / 48) * 15,
      }
    : undefined;
};

const prepareOverlay = (overlay: SVGSVGElement) => {
  overlay.setAttribute(
    "viewBox",
    `0 0 ${window.innerWidth} ${window.innerHeight}`,
  );
};

const startMoonBoat = () => {
  const overlay = document.querySelector<SVGSVGElement>(".lunar-journey");
  const center = getMoonCenter();
  if (!overlay || !center) return;
  prepareOverlay(overlay);

  const boat = createSvgElement("path");
  boat.setAttribute("class", "journey-boat");
  boat.setAttribute("d", "M 0 0 C -5 -7 -4 -15 0 -21 C 4 -15 5 -7 0 0 Z");
  boat.style.opacity = "1";
  overlay.append(boat);

  const startedAt = performance.now();
  const startX = window.innerWidth + 24;
  const endX = center.x + center.radius + 25;

  const fly = (now: number) => {
    const progress = Math.min((now - startedAt) / timings.moonBoatSail, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const x = startX + (endX - startX) * eased;
    boat.setAttribute("transform", `translate(${x} ${center.y}) rotate(-90)`);

    if (progress < 1) {
      window.requestAnimationFrame(fly);
      return;
    }

    const fade = boat.animate([{ opacity: 1 }, { opacity: 0 }], {
      duration: timings.moonBoatFade,
      easing: "linear",
      fill: "forwards",
    });
    fade.onfinish = () => boat.remove();
  };

  window.requestAnimationFrame(fly);
};

const startFooterBoat = (footerBoat: HTMLElement) => {
  footerBoat.style.opacity = "1";
  const animation = footerBoat.animate(
    [{ left: "-2.5rem" }, { left: "100%" }],
    { duration: timings.footerBoatSail, easing: "linear" },
  );
  footerBoatAnimation = animation;
  animation.onfinish = () => {
    footerBoat.style.opacity = "0";
    footerBoat.style.left = "-2.5rem";
    animation.cancel();
    completedFooterBoats += 1;

    const moonBoatDue = completedFooterBoats % 3 === 0;
    if (moonBoatDue) {
      startMoonBoat();
    }

    footerBoatTimer = window.setTimeout(
      () => startFooterBoat(footerBoat),
      moonBoatDue
        ? timings.footerBoatWaitAfterMoonBoat
        : timings.footerBoatWait,
    );
  };
};

const setupBoatJourney = () => {
  if (
    footerBoatScheduled ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    return;
  }

  const footerBoat = document.querySelector<HTMLElement>(".footer-boat");
  if (!footerBoat) return;

  footerBoatScheduled = true;
  footerBoat.style.left = "-2.5rem";
  footerBoatTimer = window.setTimeout(
    () => startFooterBoat(footerBoat),
    timings.footerBoatWait,
  );
};

export const setupLunarJourney = (
  root: HTMLElement,
  themeToggle: HTMLButtonElement | null,
) => {
  if (themeToggle) setupThemeToggle(root, themeToggle);
  setupBoatJourney();
};
