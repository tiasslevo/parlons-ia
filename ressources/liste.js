// La liste des ressources : une seule source pour la page Ressources et l'accueil.
// Nouvelle ressource : l'ajouter EN PREMIER. Elle s'affiche alors en grand sur la page Ressources
// et dans la pastille « Vu en vidéo » de l'accueil (champ court).
//   groupe : images | decisions | claude | packs      lien et image : depuis la racine du site
//   image : fichier de ressources/vignettes (600 x 750) ; sans image, mettre « exemple » si elle passe en premier
window.RESSOURCES = [
  { groupe: "decisions", court: "Le manuel d’avion", titre: "Écris comme un manuel d’avion", texte: "Une ligne dans tes instructions, et ton IA répond court et clair.", lien: "ressources/manuel-avion/", temps: "2 min",
    exemple: { q: "Comment relancer un client qui ne m’a pas payé ?", r: ["Rappel poli aujourd’hui.", "Date limite : 7 jours.", "Sans réponse, tu appelles."] } },
  { groupe: "images", court: "Portraits de studio", titre: "Tes portraits de studio, sans studio", texte: "Ta photo, un prompt, et ton visage reste le tien.", lien: "ressources/portraits-ia/", temps: "3 min", image: "portrait-rouge" },
  { groupe: "decisions", court: "Red Team + OODA", titre: "Trouver la faille de ton projet", texte: "Ton IA attaque ton idée, puis te donne le plan de la semaine.", lien: "ressources/decider-avec-ia/", temps: "3 min" },
  { groupe: "images", court: "301 commandes", titre: "301 commandes pour tes images", texte: "Tu importes ta photo, tu tapes la commande.", lien: "ressources/commandes-chatgpt-images/", temps: "2 min", mots: ["/packshot", "/fashionmodel", "/minimalposter"] },
  { groupe: "images", titre: "Refaire une affiche vue sur Pinterest", texte: "ChatGPT la refait avec ton produit et tes infos.", lien: "articles/affiche-pinterest/", temps: "4 min", image: "canard" },
  { groupe: "images", titre: "Un logo sans les clichés de l’IA", texte: "Le skill, puis ton logo mis en situation.", lien: "articles/logo-sans-cliches/", temps: "4 min", image: "devanture" },
  { groupe: "images", titre: "Ta photo produit en visuel pub", texte: "Une photo au téléphone, l’étiquette reste intacte.", lien: "articles/product-photo-prompt/", temps: "4 min", image: "karite" },
  { groupe: "images", titre: "Tes photos stylées, sans studio", texte: "Une photo Pinterest, ton selfie, la même scène.", lien: "articles/photos-stylees/", temps: "3 min", image: "foule" },
  { groupe: "images", titre: "Des affiches propres et lisibles", texte: "Un modèle à remplir, pour chaque affiche.", lien: "articles/poster-prompt/", temps: "3 min", image: "assiette" },
  { groupe: "decisions", titre: "Cinq conseillers pour ton idée", texte: "Ils se disputent, se relisent à l’aveugle, et un président tranche.", lien: "skills/conseil/" },
  { groupe: "decisions", titre: "Un vrai plan avant de te lancer", texte: "L’IA t’interroge une question à la fois, avec une réponse déjà proposée.", lien: "skills/grill-me/" },
  { groupe: "decisions", titre: "Creuser une idée avant d’écrire", texte: "Claude te pose les bonnes questions avant de produire quoi que ce soit.", lien: "skills/brainstorming-fr/" },
  { groupe: "claude", titre: "Il apprend pendant que tu dors", texte: "Chaque soir, Claude relit ta journée et te propose de nouvelles règles.", lien: "skills/nuit/" },
  { groupe: "claude", titre: "Des textes qui sonnent humains", texte: "Humanizer FR réécrit tes textes comme une vraie personne.", lien: "skills/humanizer-fr/" },
  { groupe: "claude", titre: "Écrire sans les tics de l’IA", texte: "NoSlop FR retire les tournures qui trahissent ChatGPT.", lien: "skills/no-slop-fr/" },
  { groupe: "claude", titre: "Tes PDF, Word, Excel et PowerPoint", texte: "Le pack de skills pour que Claude te rende de vrais fichiers.", lien: "skills/file-skills/" },
  { groupe: "claude", titre: "Utiliser Claude plus longtemps", texte: "Caveman raccourcit les réponses et ménage ton quota.", lien: "skills/caveman/" },
  { groupe: "claude", titre: "Quatre questions qui élèvent le niveau", texte: "Claude relit son travail comme un pro, puis le refait.", lien: "skills/ambition/" },
  { groupe: "claude", titre: "Des sites plus soignés", texte: "Les règles de design d’Apple, et l’audit de ton site.", lien: "skills/apple-design/" },
  { groupe: "claude", titre: "Des pages qui ne font pas IA", texte: "Frontend Design, le skill d’Anthropic pour tes interfaces.", lien: "skills/frontend-design/" },
  { groupe: "claude", titre: "Ton compte Instagram avec Claude", texte: "13 skills : idées, Reels, légendes, planning, commentaires.", lien: "skills/instagram-agent/" },
  { groupe: "claude", titre: "Un CV adapté à chaque offre", texte: "Ton CV réécrit pour le poste que tu vises.", lien: "skills/tailored-resume-generator/" },
  { groupe: "claude", titre: "Écrire un document à deux", texte: "Propositions, comptes rendus, guides : Claude structure avec toi.", lien: "skills/doc-coauthoring/" },
  { groupe: "packs", titre: "Ta marque et tes affiches", texte: "Ta charte, puis toutes tes affiches dans ton style.", lien: "articles/branding-chatgpt/", prix: "5 000 FCFA", euros: "7,60 €", fond: "#2f35d8", affiches: ["krok3", "krok2", "krok1"] },
  { groupe: "packs", titre: "Ton film animé", texte: "Ton produit ou ton service, présenté par un vrai film.", lien: "articles/pub-motion-design-claude/", prix: "6 500 FCFA", euros: "9,90 €", fond: "#ffb39c", film: "koya" },
  { groupe: "packs", titre: "Tes vidéos montées", texte: "Tu te filmes, Claude coupe, habille et rythme.", lien: "articles/skill-montage/", prix: "6 500 FCFA", euros: "9,90 €", fond: "#cfe0ff", film: "montage" },
  { groupe: "packs", titre: "Ton personnage dessiné", texte: "Il explique à ta place, d’une vidéo à l’autre.", lien: "articles/video-faceless/", prix: "5 000 FCFA", euros: "7,60 €", fond: "#ffd966", film: "faceless" }
];

(() => {
  const racine = document.currentScript.src.replace(/ressources\/liste\.js.*$/, "");
  const R = window.RESSOURCES, un = (g) => R.filter((r) => r.groupe === g), tous = (s) => document.querySelectorAll(s);
  const fleche = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  const visuel = (r) => r.image ? `<img src="${racine}ressources/vignettes/${r.image}.webp" width="600" height="750" alt="" loading="lazy">`
    : r.mots ? `<span class="mo">${r.mots.map((m) => `<i>${m}</i>`).join("")}</span>`
    : `<span class="ex"><i class="q">${r.exemple.q}</i><i class="r">${r.exemple.r.map((l, i) => `<u>${i + 1}. ${l}</u>`).join("")}</i></span>`;

  // les packs, avec leur prix (accueil et page Ressources)
  tous('[data-liste="packs"]').forEach((z) => {
    const anime = z.hasAttribute("data-anime"), f = racine + "accueil/f/";
    z.innerHTML = un("packs").map((r) => `<a href="${racine + r.lien}"><span class="vi" style="background:${r.fond}">${r.film
      ? (anime ? `<video data-v src="${f + r.film}.mp4" poster="${f + r.film}.jpg" muted loop playsinline preload="none"></video>` : `<img class="te" src="${f + r.film}.jpg" alt="" loading="lazy">`)
      : r.affiches.map((a, i) => `<img class="a${i + 1}" src="${f + a}.jpg" alt="" loading="lazy">`).join("")}</span><b>${r.titre}</b><small>${r.texte}</small><em>${r.euros} <i>· ${r.prix}</i></em></a>`).join("");
  });

  // la dernière ressource : pastille de l'accueil et grande carte de la page Ressources
  const d = R[0];
  tous("[data-derniere]").forEach((p) => { p.href = racine + d.lien; p.querySelector("b").textContent = d.court || d.titre; });
  tous("[data-vedette]").forEach((v) => {
    v.href = racine + d.lien;
    v.innerHTML = `<span class="tx"><small>La dernière ressource</small><b>${d.titre}</b><span>${d.texte}</span><i class="bt">Ouvrir la ressource</i></span><span class="vi">${visuel(d)}</span>`;
  });
  tous('[data-liste="images"]').forEach((z) => { z.innerHTML = un("images").map((r) => `<a href="${racine + r.lien}"><span class="vi">${visuel(r)}</span><b>${r.titre}</b><small>${r.texte}</small></a>`).join(""); });
  tous('[data-liste="decisions"],[data-liste="claude"]').forEach((z) => { z.innerHTML = un(z.dataset.liste).map((r) => `<a href="${racine + r.lien}"><b>${r.titre}</b><span>${r.texte}</span>${fleche}</a>`).join(""); });

  // les filtres : on descend jusqu'au bon groupe
  tous("[data-vers]").forEach((b) => b.addEventListener("click", () => document.getElementById(b.dataset.vers).scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" })));
})();
