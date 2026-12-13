/* Controls the one-time opening signature animation. */
document.addEventListener("DOMContentLoaded", () => {
  const intro = document.getElementById("intro");
  const skipButton = document.getElementById("skip-intro");
  if (!intro) return;

  const finishIntro = () => {
    intro.classList.add("is-hidden");
    document.body.classList.remove("is-loading");
    window.setTimeout(() => intro.remove(), 1000);
  };

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const duration = reducedMotion ? 350 : 3200;
  const timer = window.setTimeout(finishIntro, duration);

  skipButton?.addEventListener("click", () => {
    window.clearTimeout(timer);
    finishIntro();
  });
});
