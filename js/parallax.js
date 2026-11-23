(() => {
  const visual = document.querySelector(".hero-visual");
  if (!visual) return;
  if (!window.matchMedia("(pointer:fine)").matches) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  visual.addEventListener("pointermove", (event) => {
    const rect = visual.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    visual.style.setProperty("--pointer-x", `${x * 9}px`);
    visual.style.setProperty("--pointer-y", `${y * 9}px`);
  });
  visual.addEventListener("pointerleave", () => {
    visual.style.setProperty("--pointer-x", "0px");
    visual.style.setProperty("--pointer-y", "0px");
  });
})();
