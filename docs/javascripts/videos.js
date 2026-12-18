// Animations de la page Research : vidéos en boucle, chargées et lancées
// seulement quand elles sont visibles (donc seulement celles du thème affiché).
let videoObserver;

document$.subscribe(() => {
  if (videoObserver) videoObserver.disconnect();
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  videoObserver = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      const video = entry.target;
      if (entry.isIntersecting) {
        if (!video.getAttribute("src")) video.src = video.dataset.src;
        if (!reduceMotion) video.play().catch(() => {});
      } else {
        video.pause();
      }
    }
  });

  document.querySelectorAll("video.lazy-video").forEach((video) => {
    if (reduceMotion) video.controls = true;
    videoObserver.observe(video);
  });
});
