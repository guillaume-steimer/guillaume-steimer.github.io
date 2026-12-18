// Ambiance sous-marine du mode sombre : rayons de lumière qui ondulent et
// quelques bulles qui montent lentement, derrière le contenu.
// Rien n'est créé si le visiteur a demandé moins d'animations.
const BUBBLE_COUNT = 16;

function random(min, max) {
  return min + Math.random() * (max - min);
}

function createOcean() {
  const ocean = document.createElement("div");
  ocean.className = "ocean";
  ocean.setAttribute("aria-hidden", "true");

  const rays = document.createElement("div");
  rays.className = "ocean__rays";
  ocean.appendChild(rays);

  for (let i = 0; i < BUBBLE_COUNT; i++) {
    const bubble = document.createElement("span");
    bubble.className = "ocean__bubble";
    const size = random(4, 14);
    const duration = random(16, 34);
    bubble.style.setProperty("--size", `${size}px`);
    bubble.style.setProperty("--left", `${random(0, 100)}%`);
    bubble.style.setProperty("--sway", `${random(6, 18)}px`);
    bubble.style.setProperty("--duration", `${duration}s`);
    // délai négatif : les bulles sont déjà réparties à l'arrivée sur la page
    bubble.style.setProperty("--delay", `${-random(0, duration)}s`);
    ocean.appendChild(bubble);
  }
  return ocean;
}

document$.subscribe(() => {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const main = document.querySelector(".md-main");
  if (!main || main.querySelector(".ocean")) return;
  main.prepend(createOcean());
});
