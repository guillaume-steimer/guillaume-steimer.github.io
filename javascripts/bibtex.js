// Boutons "BibTeX" de la page Research : un clic copie l'entrée dans le
// presse-papiers. Si la copie est impossible, le lien ouvre le fichier .bib.
document$.subscribe(() => {
  document.querySelectorAll("a.pub-link--bib").forEach((link) => {
    link.addEventListener("click", async (event) => {
      if (!navigator.clipboard) return;
      event.preventDefault();
      try {
        const response = await fetch(link.href);
        if (!response.ok) throw new Error(response.statusText);
        await navigator.clipboard.writeText(await response.text());
        const label = link.textContent;
        link.textContent = "Copied!";
        link.classList.add("pub-link--done");
        setTimeout(() => {
          link.textContent = label;
          link.classList.remove("pub-link--done");
        }, 1500);
      } catch {
        window.location.href = link.href;
      }
    });
  });
});
