const reelDuration = 6000;

const shuffle = (items) => {
  for (let index = items.length - 1; index > 0; index--) {
    const other = Math.floor(Math.random() * (index + 1));
    [items[index], items[other]] = [items[other], items[index]];
  }
  return items;
};

document.addEventListener("DOMContentLoaded", () => {
  const reel = document.getElementById("hero-reel");
  const timeline = document.getElementById("hero-timeline");
  const glowImage = document.querySelector("#hero-glow .glow-image");
  if (!reel || !timeline) return;

  const videos = shuffle([...reel.querySelectorAll("video")]);
  reel.prepend(...videos);

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const glows = videos.map((video) => {
    const glow = document.createElement("img");
    glow.src = video.poster;
    glow.alt = "";
    glowImage?.append(glow);
    return glow;
  });

  const segments = videos.map((video, index) => {
    const segment = document.createElement("button");
    segment.type = "button";
    segment.className = "segment";
    segment.setAttribute("aria-label", video.dataset.game);
    if (video.dataset.color) segment.style.setProperty("--segment-color", video.dataset.color);
    segment.innerHTML = `<span class="segment-track"><span class="segment-fill"></span><i></i></span>`;
    segment.addEventListener("click", () => show(index));
    timeline.append(segment);
    return segment;
  });

  let current = 0;
  let startedAt = 0;

  const show = (index) => {
    current = index;
    startedAt = performance.now();

    videos.forEach((video, videoIndex) => {
      const active = videoIndex === index;
      video.classList.toggle("active", active);
      if (active) {
        video.preload = "auto";
        video.currentTime = 0;
        video.play().catch(() => {});
      }
    });

    videos[(index + 1) % videos.length].preload = "auto";

    glows.forEach((glow, glowIndex) => glow.classList.toggle("active", glowIndex === index));

    segments.forEach((segment, segmentIndex) => {
      const active = segmentIndex === index;
      segment.classList.toggle("active", active);
      segment.setAttribute("aria-pressed", String(active));
      if (active) segment.style.setProperty("--played", reducedMotion ? "100%" : "0%");
    });
  };

  show(0);

  if (reducedMotion) return;

  const tick = (time) => {
    const progress = Math.min((time - startedAt) / reelDuration, 1);
    segments[current].style.setProperty("--played", `${progress * 100}%`);
    if (progress >= 1) show((current + 1) % videos.length);
    requestAnimationFrame(tick);
  };

  requestAnimationFrame(tick);
});
