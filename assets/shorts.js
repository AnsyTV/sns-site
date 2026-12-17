// Every short of the channel: [YouTube id, title, views, category]
// Category: science | cine | jeux. Add new videos at the top.
const SHORTS = [
  ["7xZj_wbjwGw", "Le problème de Drake", 118, "science"],
  ["ncOtGNJX_o4", "L'équation de Drake", 1369, "science"],
  ["UFDZsSq7hNg", "Le problème des maladies rares", 732, "science"],
  ["P-5eV-fneHM", "C'est quoi une maladie rare ?", 1188, "science"],
  ["FJMhYx3fxdM", "Ça veut dire quoi Téléthon ?", 1124, "science"],
  ["n78gRWhAH6g", "La grande théorie des téléréalités", 1369, "cine"],
  ["dBVoR-oZU_I", "Es-tu un Dark Coper ?", 539, "cine"],
  ["U-Txf0KULwE", "Es-tu un White Knuckler ?", 1166, "cine"],
  ["VaoKWBOaEuI", "Es-tu un Adrenaline J*nkie ?", 1224, "cine"],
  ["A5vA87UIPVQ", "Tout le monde est-il violent ?", 419, "cine"],
  ["gNQFCeKRr08", "Pourquoi on aime la violence ?", 1245, "cine"],
  ["A1giw_89VJE", "Le théâtre de l'horreur", 493, "cine"],
  ["ct0ypAHaEPs", "Bedlam, l'asile horrifique", 329, "cine"],
  ["RlZfOZxAvQc", "Des animaux plus forts que les X-Men ?", 1277, "science"],
  ["7op8GJ5OgIA", "Un film dans un corps humain ?", 759, "cine"],
  ["c2QS2JY6ud0", "Réflexion (tunnel) sur la médiation scientifique", 1000, "science"],
  ["k5izkyyRDjY", "Cinéma, science ou les deux ?", 730, "cine"],
  ["l2hcgrQxAqM", "Une technique révolutionnaire pour se moucher", 691, "science"],
  ["1D7D_7HyK_g", "Kubrick et l'objectif spatial", 1200, "cine"],
  ["HZ2K7xBhnfQ", "Des employés virés à cause de l'IA ?", 1000, "science"],
  ["MjK3u5-zVXo", "Pourquoi Mbappé a loupé son penalty ?", 1300, "science"],
  ["ggHgx_sdbtE", "Stratégie Pokémon #4 : attaques physiques et spéciales", 1400, "jeux"],
  ["R4jGyDl3MSw", "Michael Jackson hack ton cerveau ?", 24000, "science"],
  ["JPcbkNnevPs", "Stratégie Pokémon : épisode spécial EV/IV", 964, "jeux"],
  ["VGOIFCqX-fA", "Stratégie Pokémon #3 : natures et talents", 406, "jeux"],
  ["VeWYK-ElO94", "Pokestrat #2 : la deuxième génération", 1000, "jeux"],
  ["VaMdaXQkXoE", "Quand les séries jump the shark", 1500, "cine"],
  ["5HRkFGwDXac", "Pokestrat #1 : la première génération et Mewtwo", 3000, "jeux"],
  ["JzKn8uMGYtw", "On croit ce qu'on voit au ciné ?", 1400, "cine"],
  ["CFuYkGPKPM0", "Tomodachi Life : une thérapie du bonheur ?", 1700, "jeux"],
  ["gVhfawmUZv8", "La stratégie arrive sur Pokémon", 1000, "jeux"],
  ["AV2HAK3ZX-4", "Le Chat Potté nous manipule-t-il ?", 1400, "cine"],
  ["av0L4DRzcoA", "Venom VS Colibri : bataille de langue", 1400, "cine"],
  ["Q6wbTcUpqp4", "Le T-Rex avait-il une mauvaise vue ?", 2300, "science"],
  ["tT3Rhg8legU", "Les références cachées de Super Mario Galaxy", 1000, "jeux"],
  ["150eI_hIoQQ", "Les poules font-elles de bons parachutes ?", 1400, "science"],
  ["icwIc3IWwPk", "Les ruptures, ça fait vraiment mal ?", 2000, "science"],
  ["aPEkWhDlQx4", "La scène la plus triste de Pokémon", 1600, "jeux"],
  ["ESe7TesE1wM", "Les dinosaures avaient un pénis ?", 34, "science"],
  ["KNKMUQFlRMA", "Resident Evil n'a pas inventé le survival horror ?", 1000, "jeux"],
  ["tT7k-qYT8WE", "Un filtre IA sur tous les jeux vidéo ?", 1100, "jeux"],
  ["Bo5YjvPjP6U", "La vraie Raccoon City", 832, "jeux"],
  ["W2yzOptfI2g", "Les lianes de Saquedeneu", 892, "jeux"],
  ["xxiMbG_55xg", "Des notes de Galilée ?", 1100, "science"],
  ["9YSB7TgrGeo", "La Zone de la Mort", 1000, "science"],
  ["pi9K5N24AKg", "Les Game Awards sont une supercherie ?", 1200, "jeux"],
  ["chtvw3RwuKQ", "Un nouveau mob Minecraft ?", 959, "jeux"],
];

// Rendering: an element with id="shorts" gets the videos.
// data-limit="8" shows only the N most viewed (home page), without filters.
const fmt = n => n >= 1000 ? (n / 1000).toLocaleString("fr-FR", { maximumFractionDigits: 1 }) + " k vues" : n + " vues";
const grid = document.getElementById("shorts");
const limit = Number(grid.dataset.limit || 0);
const list = limit ? [...SHORTS].sort((a, b) => b[2] - a[2]).slice(0, limit) : SHORTS;
grid.innerHTML = list.map(([id, title, views, cat]) => `
  <a class="short${views >= 2000 ? " top" : ""}" data-cat="${cat}" href="https://www.youtube.com/shorts/${id}" target="_blank" rel="noopener">
    <img src="https://i.ytimg.com/vi/${id}/hqdefault.jpg" alt="" loading="lazy">
    <div class="meta"><b>${title}</b><span>${fmt(views)}</span></div>
  </a>`).join("");

document.querySelectorAll(".filter").forEach(btn => btn.addEventListener("click", () => {
  document.querySelectorAll(".filter").forEach(b => b.classList.toggle("on", b === btn));
  const cat = btn.dataset.cat;
  grid.querySelectorAll(".short").forEach(s => { s.hidden = cat !== "all" && s.dataset.cat !== cat; });
}));
