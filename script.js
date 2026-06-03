document.addEventListener("DOMContentLoaded", () => {
  const counters = document.querySelectorAll(".counter");
  let hasAnimated = false;

  const animateCounter = (counter) => {
    const target = parseInt(counter.dataset.count);
    const duration = 1800;
    const startTime = performance.now();

    const update = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);

      counter.textContent = Math.floor(progress * target);

      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        counter.textContent = target;
      }
    };

    requestAnimationFrame(update);
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && !hasAnimated) {
          counters.forEach((counter) => animateCounter(counter));
          hasAnimated = true;
          observer.disconnect();
        }
      });
    },
    {
      threshold: 0.3,
    }
  );

  const trustStrip = document.querySelector(".trust-strip");

  if (trustStrip) {
    observer.observe(trustStrip);
  }
});