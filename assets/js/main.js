// Natural Mystic homepage behaviour. No libraries.

// 1. Nav shrinks smoothly as you scroll (over the first 260px).
//    The height is set in whole pixels so the bottom border never flickers.
function setupShrinkingNav() {
  const nav = document.getElementById("site-nav");
  if (!nav) return;

  // Read the full and scrolled heights from the CSS variables in _nav.scss
  const probe = document.createElement("div");
  probe.style.cssText = "position:absolute;visibility:hidden;pointer-events:none";
  document.body.append(probe);
  const measure = (cssVar) => {
    probe.style.height = `var(${cssVar})`;
    return probe.offsetHeight;
  };

  const update = () => {
    const progress = Math.min(1, Math.max(0, window.scrollY / 260));
    const eased = progress * progress * (3 - 2 * progress); // smoothstep
    const full = measure("--nav-full");
    const min = measure("--nav-min");
    nav.style.setProperty("--p", eased.toFixed(4));
    nav.style.height = `${Math.round(full - (full - min) * eased)}px`;
  };

  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update);
  update();
}

// 2. Banner: copy the phrase group once so the loop has no gap.
function setupBanner() {
  const track = document.getElementById("banner-track");
  const group = track?.firstElementChild;
  if (group) track.append(group.cloneNode(true));
}

// 3. Add .is-visible to [data-reveal] elements when they scroll into view
//    (draws the menu underline, rolls in the footer logo).
function setupReveal() {
  const items = document.querySelectorAll("[data-reveal]");
  if (!("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("is-visible"));
    return;
  }
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.35 }
  );
  items.forEach((el) => observer.observe(el));
}

// 4. Hero video plays a little slower for a calmer feel.
//    Set to 1 once the slowed landscape edit is in.
function setupHeroVideo() {
  const video = document.getElementById("hero-video");
  if (!video) return;
  video.defaultPlaybackRate = 0.75;
  video.playbackRate = 0.75;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) video.pause();
}

setupShrinkingNav();
setupBanner();
setupReveal();
setupHeroVideo();
