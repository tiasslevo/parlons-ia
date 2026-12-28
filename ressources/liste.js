// Les ressources du site : une seule liste, dont vient toute la page Ressources.
// Nouvelle ressource : l'ajouter EN PREMIER. Elle passe alors en tête de la page.
//   theme : images | packs | textes | decisions | ia | sites
//   type  : ce que la personne trouve en ouvrant (« Prompt à copier », « Skill à installer »…) ; pour un pack, son prix
//   visuel, au choix :
//     photo: "canard"                fichier de ressources/vignettes, plein cadre (600 x 750)
//     fond + photos: [a, b, c]       trois photos en éventail
//     fond + objet: "manuel"         dessin animé de ressources/dessins.js
//     fond + film ou affiches        les packs, images de accueil/f
window.RESSOURCES = [
  { theme: "ia", titre: "Écris comme un manuel d’avion", texte: "Une ligne dans tes instructions, et ton IA répond court et clair.", type: "Ligne à copier", lien: "ressources/manuel-avion/", fond: "#8fcbff", objet: "manuel" },
  { theme: "images", titre: "Tes portraits de studio, sans studio", texte: "Ta photo, un prompt, et ton visage reste le tien.", type: "Prompts à copier", lien: "ressources/portraits-ia/", fond: "#cfe0ff", photos: ["portrait-nb", "portrait-rouge", "portrait-rue"] },
  { theme: "decisions", titre: "Trouve la faille de ton projet", texte: "Ton IA attaque ton idée, puis te donne le plan de la semaine.", type: "Prompts à copier", lien: "ressources/decider-avec-ia/", fond: "#ffc93c", objet: "faille" },
  { theme: "images", titre: "301 commandes pour tes images", texte: "Tu importes ta photo, tu tapes la commande.", type: "Commandes à copier", lien: "ressources/commandes-chatgpt-images/", fond: "#2f35d8", objet: "commandes" },
  { theme: "images", titre: "Refais une affiche vue sur Pinterest", texte: "ChatGPT la refait avec ton produit et tes infos.", type: "Prompt à copier", lien: "articles/affiche-pinterest/", photo: "canard" },
  { theme: "images", titre: "Un logo sans les clichés de l’IA", texte: "Le skill, puis ton logo mis en situation.", type: "Skill à installer", lien: "articles/logo-sans-cliches/", photo: "devanture" },
  { theme: "images", titre: "Ta photo produit en visuel pub", texte: "Une photo au téléphone, l’étiquette reste intacte.", type: "Prompt à copier", lien: "articles/product-photo-prompt/", photo: "karite" },
  { theme: "images", titre: "Tes photos stylées, sans studio", texte: "Une photo Pinterest, ton selfie, la même scène.", type: "Prompt à copier", lien: "articles/photos-stylees/", photo: "foule" },
  { theme: "images", titre: "Des affiches propres et lisibles", texte: "Un modèle à remplir, pour chaque affiche.", type: "Prompt à copier", lien: "articles/poster-prompt/", photo: "assiette" },
  { theme: "decisions", titre: "Cinq conseillers pour ton idée", texte: "Ils se disputent, se relisent à l’aveugle, et un président tranche.", type: "Prompt à copier", lien: "skills/conseil/", fond: "#7b61ff", objet: "conseil" },
  { theme: "decisions", titre: "Un vrai plan avant de te lancer", texte: "L’IA t’interroge une question à la fois, avec une réponse déjà proposée.", type: "Skill à installer", lien: "skills/grill-me/", fond: "#ffb8d2", objet: "grill" },
  { theme: "decisions", titre: "Creuse une idée avant d’écrire", texte: "Claude te pose les bonnes questions avant de produire quoi que ce soit.", type: "Skill à installer", lien: "skills/brainstorming-fr/", fond: "#d3f3e1", objet: "brain" },
  { theme: "textes", titre: "Tes PDF, Word, Excel et PowerPoint", texte: "Claude te rend de vrais fichiers, prêts à envoyer.", type: "Skills à installer", lien: "skills/file-skills/", fond: "#b9d4ff", objet: "fichiers" },
  { theme: "textes", titre: "Des textes qui sonnent humains", texte: "Tes textes réécrits comme une vraie personne.", type: "Skill à installer", lien: "skills/humanizer-fr/", fond: "#ff8fb8", objet: "humain" },
  { theme: "textes", titre: "Écris sans les tics de l’IA", texte: "Il retire les tournures qui trahissent ChatGPT.", type: "Skill à installer", lien: "skills/no-slop-fr/", fond: "#ffd84d", objet: "slop" },
  { theme: "textes", titre: "Un CV adapté à chaque offre", texte: "Ton CV réécrit pour le poste que tu vises.", type: "Skill à installer", lien: "skills/tailored-resume-generator/", fond: "#2f6bff", objet: "cv" },
  { theme: "textes", titre: "Écris un document à deux", texte: "Propositions, comptes rendus, guides : Claude structure avec toi.", type: "Skill à installer", lien: "skills/doc-coauthoring/", fond: "#a5e8c6", objet: "deux" },
  { theme: "ia", titre: "Elle apprend pendant que tu dors", texte: "Chaque soir, Claude relit ta journée et te propose de nouvelles règles.", type: "Guide à suivre", lien: "skills/nuit/", fond: "#1d1660", objet: "nuit" },
  { theme: "ia", titre: "Quatre questions qui élèvent le niveau", texte: "Ton IA relit son travail comme un pro, puis le refait.", type: "Questions à copier", lien: "skills/ambition/", fond: "#5b8cff", objet: "niveau" },
  { theme: "ia", titre: "Utilise Claude plus longtemps", texte: "Des réponses plus courtes, qui ménagent ton quota.", type: "Skill à installer", lien: "skills/caveman/", fond: "#12a565", objet: "caveman" },
  { theme: "sites", titre: "Ton compte Instagram avec Claude", texte: "Idées, Reels, légendes, planning, commentaires.", type: "13 skills à installer", lien: "skills/instagram-agent/", fond: "#ffc2d8", objet: "insta" },
  { theme: "sites", titre: "Un site plus soigné", texte: "Les règles de design d’Apple, et l’audit de ton site.", type: "Skill à installer", lien: "skills/apple-design/", fond: "#ff8f73", objet: "apple" },
  { theme: "sites", titre: "Des pages qui ne font pas IA", texte: "Le skill d’Anthropic pour tes pages web.", type: "Skill à installer", lien: "skills/frontend-design/", fond: "#7b61ff", objet: "front" },
  { theme: "packs", titre: "Ta marque et tes affiches", texte: "Ta charte, puis toutes tes affiches dans ton style.", type: "7,60 €", lien: "articles/branding-chatgpt/", fond: "#2f35d8", affiches: ["krok3", "krok1", "krok2"] },
  { theme: "packs", titre: "Ton film animé", texte: "Ton produit ou ton service, présenté par un vrai film.", type: "9,90 €", lien: "articles/pub-motion-design-claude/", fond: "#ffb39c", film: "koya" },
  { theme: "packs", titre: "Tes vidéos montées", texte: "Tu te filmes, Claude coupe, habille et rythme.", type: "9,90 €", lien: "articles/skill-montage/", fond: "#cfe0ff", film: "montage" },
  { theme: "packs", titre: "Ton personnage dessiné", texte: "Il explique à ta place, d’une vidéo à l’autre.", type: "7,60 €", lien: "articles/video-faceless/", fond: "#ffd966", film: "faceless" }
];

(() => {
  const racine = document.currentScript.src.replace(/ressources\/liste\.js.*$/, "");
  const V = racine + "ressources/vignettes/", F = racine + "accueil/f/", R = window.RESSOURCES;
  const img = (src, c, tot) => `<img class="${c}" src="${src}" alt=""${tot ? "" : ' loading="lazy"'}>`;
  const eventail = (l) => l.map((s, i) => img(s, "e e" + (i + 1))).join("");
  const visuel = (r, tot) => `<span class="vi" style="background:${r.fond || "#e4f6ec"}">${
    r.photo ? img(`${V}${r.photo}.webp`, "ph", tot)
    : r.photos ? eventail(r.photos.map((p) => `${V}${p}.webp`))
    : r.affiches ? eventail(r.affiches.map((p) => `${F}${p}.jpg`))
    : r.film ? img(`${F}${r.film}.jpg`, "te")
    : `<res-dessin nom="${r.objet}"></res-dessin>`}</span>`;

  // une seule grille, toutes les cartes de la même taille ; les boutons du haut filtrent par thème
  const z = document.querySelector("[data-liste]"), b = [...document.querySelectorAll("[data-theme]")];
  if (!z) return;
  z.innerHTML = R.map((r, i) => `<a data-t="${r.theme}" href="${racine + r.lien}">${visuel(r, i < 4)}<b>${r.titre}</b><small>${r.texte}</small><em>${r.type}</em></a>`).join("");
  const filtre = (t) => {
    if (!b.some((x) => x.dataset.theme === t)) t = "";
    b.forEach((x) => x.setAttribute("aria-pressed", x.dataset.theme === t));
    [...z.children].forEach((a) => (a.hidden = !!t && a.dataset.t !== t));
  };
  b.forEach((x) => x.addEventListener("click", () => { filtre(x.dataset.theme); history.replaceState(null, "", x.dataset.theme ? "#" + x.dataset.theme : location.pathname); }));
  filtre(location.hash.slice(1));
})();
