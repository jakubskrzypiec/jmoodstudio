const stage = document.querySelector(".visual-stage");
const frame = document.querySelector(".project-frame");
const stamp = document.querySelector(".mood-stamp");

const canAnimate =
  stage &&
  frame &&
  stamp &&
  window.matchMedia("(pointer: fine)").matches &&
  !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (canAnimate) {
  let animationFrame;

  stage.addEventListener("pointermove", (event) => {
    const bounds = stage.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;

    cancelAnimationFrame(animationFrame);
    animationFrame = requestAnimationFrame(() => {
      frame.style.translate = `${x * 7}px ${y * 7}px`;
      stamp.style.translate = `${x * -5}px ${y * -5}px`;
    });
  });

  stage.addEventListener("pointerleave", () => {
    frame.style.translate = "0 0";
    stamp.style.translate = "0 0";
  });
}
