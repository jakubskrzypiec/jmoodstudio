const stage = document.querySelector(".visual-stage");
const frame = document.querySelector(".project-frame");
const stamp = document.querySelector(".mood-stamp");
const wordRotator = document.querySelector(".word-rotator");
const rotatingWord = document.querySelector("[data-rotating-word]");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (wordRotator && rotatingWord && !reducedMotion) {
  const words = ["NASTROJU", "STYLU", "RYTMIE", "ŚWIETLE"];
  let wordIndex = 0;

  window.setInterval(() => {
    wordRotator.classList.remove("is-visible");
    wordRotator.classList.add("is-changing");

    window.setTimeout(() => {
      wordIndex = (wordIndex + 1) % words.length;
      rotatingWord.textContent = words[wordIndex];
      wordRotator.classList.remove("is-changing");
      wordRotator.classList.add("is-visible");
    }, 380);
  }, 2800);
}

const canAnimate =
  stage &&
  frame &&
  stamp &&
  window.matchMedia("(pointer: fine)").matches &&
  !reducedMotion;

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
