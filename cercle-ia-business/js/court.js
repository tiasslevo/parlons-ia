// Page des agents : le lieu qui change, l'agent au travail, le formulaire.
(() => {
  /* ---------- PLACES : modifier ici le compteur (« 3 places sur 5 déjà réservées ») ---------- */
  const PLACES = { total: 5, reserved: 3 };

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));

  const visible = new Set();
  const io = new IntersectionObserver((l) => l.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); visible.add(e.target); } else visible.delete(e.target); }), { threshold: .12 });
  $$('.rv').forEach((e) => io.observe(e));

  /* ---------- le lieu : le mot bascule, le dessin suit ---------- */
  const fw = $('.flip-word'), lieux = $$('.lieu img');
  if (!reduce) (async () => {
    const pose = (w, cls) => { fw.textContent = ''; [...w].forEach((c, i) => { const s = document.createElement('span'); s.className = 'ch ' + cls; s.textContent = c === ' ' ? '\u00a0' : c; s.style.animationDelay = i * (cls === 'in' ? 28 : 14) + 'ms'; fw.append(s); }); };
    for (let i = 0; ; i = (i + 1) % lieux.length) {
      await wait(2900);
      const n = (i + 1) % lieux.length;
      pose(lieux[i].dataset.w, 'out'); await wait(440);
      lieux.forEach((e, k) => e.classList.toggle('on', k === n)); pose(lieux[n].dataset.w, 'in');
    }
  })();

  /* ---------- l'agent au travail ---------- */
  // [qui, contenu, pause avant] ; qui : c = client, t = toi, a = agent, d = bloc de travail
  const devis = [['Préparation des murs', '372 €'], ['Peinture, deux couches', '868 €'], ['Protection et nettoyage', '140 €'], ['Total', '1 380 €']];
  const SC = [
    { h: 'WhatsApp de ta boutique', t: '21:47', l: [['c', 'Bonsoir, la veste verte existe en M ?'], ['a', 'Bonsoir ! Oui, il en reste deux, à 79 €. Je vous en garde une ?'], ['c', 'Oui, je passe demain'], ['a', 'C’est noté. On ouvre à 10 h, à demain !']], f: 'Une veste réservée' },
    { h: 'Toi et ton agent', t: '14:05', l: [['t', 'Fais le devis de Mme Morel : 62 m² à peindre'], ['d', devis], ['a', 'Il est prêt. Je l’envoie ?'], ['t', 'Oui, envoie']], f: 'Devis envoyé à Mme Morel' },
    { h: 'Factures en retard', t: '09:00', l: [['a', 'Deux factures sont en retard. Je m’en occupe.'], ['r', [['Garage Petit', '640 €', '12 jours'], ['Studio Nord', '1 200 €', '8 jours']]], ['a', 'Les deux clients sont relancés. Je te préviens dès qu’ils répondent.']], f: 'Deux relances envoyées' },
  ];
  const sc = $('.scene'), fil = $('.fil'), bt = $$('.choix button'), fait = $('.fait'), tetes = $$('.tetes .mz');
  let tour = 0;
  const bulle = ([q, c]) => {
    const d = document.createElement('div'); d.className = 'm ' + q;
    if (q === 'd') d.innerHTML = '<b>Devis</b>' + c.map(([a, b], i) => `<p style="--i:${i}"><span>${a}</span><span>${b}</span></p>`).join('');
    else if (q === 'r') d.innerHTML = c.map(([a, b, j], i) => `<p style="--i:${i}"><span><b>${a}</b><small>${b}, ${j} de retard</small></span><em>Relancé</em></p>`).join('');
    else d.textContent = c;
    return d;
  };
  async function joue(k) {
    const moi = ++tour, S = SC[k];
    const p = async (ms) => { await wait(ms); while (!visible.has(sc) && moi === tour) await wait(250); return moi === tour; };
    bt.forEach((b, i) => b.setAttribute('aria-pressed', i === k));
    tetes.forEach((e, i) => e.classList.toggle('la', i === k));
    $('.ecran header b').textContent = S.h; $('.ecran time').textContent = S.t;
    $('span', fait).textContent = S.f; fait.classList.remove('on'); fil.textContent = '';
    if (reduce) { fil.append(...S.l.map(bulle)); fait.classList.add('on'); return; }
    for (const m of S.l) {
      if (!await p(m[0] === 'a' ? 500 : 900)) return;
      if (m[0] === 'a') { const e = document.createElement('div'); e.className = 'm a ec'; e.innerHTML = '<i></i><i></i><i></i>'; fil.append(e); fil.scrollTo({ top: fil.scrollHeight, behavior: 'smooth' }); const ok = await p(1100); e.remove(); if (!ok) return; }
      fil.append(bulle(m)); fil.scrollTo({ top: fil.scrollHeight, behavior: 'smooth' });
      if (m[0] === 'd' || m[0] === 'r') { if (!await p(2200)) return; }
    }
    if (!await p(700)) return;
    fait.classList.add('on'); tetes[k].classList.remove('saute'); void tetes[k].offsetWidth; tetes[k].classList.add('saute');
    if (await p(4200)) joue((k + 1) % SC.length);
  }
  bt.forEach((b, i) => b.addEventListener('click', () => joue(i)));
  joue(0);

  /* ---------- formulaire ---------- */
  const NUMBERS = { boris: '33782988589', kevin: '33781270587' };
  const NAMES = { boris: 'Boris', kevin: 'Kévin' };
  // Google Sheet « Candidatures Cercle IA Business » (Apps Script déployé en application Web) ; vide = pas d'envoi
  const SHEET_URL = 'https://script.google.com/macros/s/AKfycbzNhuNVqCzlvgKOu8sC5cCTNcDCM0-cVM4FFIkQKiThEn-P4Cf69c8uIMw3sJEjCu6_oA/exec';
  // fuseau du visiteur, lu sur son téléphone, et décalage avec Paris
  const TZ = (Intl.DateTimeFormat().resolvedOptions().timeZone || 'Europe/Paris');
  const offsetOf = (tz) => { const d = new Date(); const l = new Date(d.toLocaleString('en-US', { timeZone: tz })); const u = new Date(d.toLocaleString('en-US', { timeZone: 'UTC' })); return Math.round((l - u) / 36e5); };
  const DIFF = offsetOf('Europe/Paris') - offsetOf(TZ);
  const CITY = TZ.split('/').pop().replace(/_/g, ' ');
  const toParis = (txt) => (DIFF === 0 ? txt : txt.replace(/(\d{1,2}) h/g, (m, h) => `${(+h + DIFF + 24) % 24} h`));
  const WAIT_S = 10; // secondes de lecture avant de pouvoir confirmer
  const PATHS = {
    apprendre: { label: 'Cercle – apprendre', offre: '500 € · accompagnement de 2 mois' },
    installer: { label: 'Cercle – mise en place', offre: 'Mise en place, sur devis' },
  };
  /* ---------- compteur de places (réglé par PLACES en haut du fichier) ---------- */
  $$('[data-places-text]').forEach((el) => (el.textContent = `${PLACES.reserved} places sur ${PLACES.total} déjà réservées`));
  $$('[data-places-left]').forEach((el) => { const n = PLACES.total - PLACES.reserved; el.textContent = n > 1 ? `il reste ${n} places` : n === 1 ? 'il reste 1 place' : 'complet'; });
  $$('[data-places] .places-bar i').forEach((el) => (el.style.width = `${Math.round((PLACES.reserved / PLACES.total) * 100)}%`));

  /* ---------- un seul formulaire : sous « Demande ton devis », ou sous le Cercle ---------- */
  let formSync = null;
  function va(p, saut) {
    document.body.dataset.path = p;
    $(`[data-place="${p}"]`).append($('#form'));
    $('.retour').hidden = p === 'installer';
    formSync && formSync();
    if (saut) $(p === 'installer' ? '#demande' : '[data-place="apprendre"]').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
  }
  $$('[data-va]').forEach((b) => b.addEventListener('click', (e) => { e.preventDefault(); va(b.dataset.va, true); }));

  const form = $('#form');
  if (form) {
    const err = $('.form-error', form);
    const path = () => (document.body.dataset.path === 'installer' ? 'installer' : 'apprendre');
    const sync = () => {
      const p = path();
      $$('.path-apprendre', form).forEach((el) => (el.style.display = p === 'apprendre' ? '' : 'none'));
      $$('.path-installer', form).forEach((el) => (el.style.display = p === 'installer' ? '' : 'none'));
      err.textContent = '';
    };
    formSync = () => sync();
    $$('select', form).forEach((s) => {
      const paint = () => (s.style.color = s.value ? '' : 'var(--ink3)');
      s.addEventListener('change', paint); paint();
    });
    va(new URLSearchParams(location.search).get('parcours') === 'apprendre' ? 'apprendre' : 'installer');
    if (path() === 'apprendre') addEventListener('load', () => $('#cercle').scrollIntoView());
    const tz = $('.dispo .tz', form);
    if (tz) tz.textContent = DIFF === 0 ? `Heures de ${CITY}, là où tu es.` : `Heures de ${CITY}, là où tu es (${DIFF > 0 ? '+' : '−'}${Math.abs(DIFF)} h à Paris).`;
    form.addEventListener('submit', (ev) => {
      ev.preventDefault();
      const v = (n) => (form.elements[n] && form.elements[n].value ? form[n].value.trim() : '');
      const p = path(), learn = p === 'apprendre';
      const picked = (n) => $$(`input[name="${n}"]:checked`, form).map((i) => i.value);
      const need = ['nom', 'activite', 'tache'].concat(learn ? ['temps'] : []);
      if (need.some((n) => !v(n))) {
        err.textContent = learn ? 'Il manque ton nom, ton activité, ce que tu veux déléguer ou ton temps par semaine.' : 'Il manque ton nom, ton activité ou ce que l’agent doit faire.';
        return;
      }
      const sem = picked('semaine'), we = picked('weekend');
      if (!sem.length && !we.length) { err.textContent = 'Coche au moins un créneau pour qu’on puisse t’appeler.'; return; }
      if (learn && !form.budget.checked) { err.textContent = 'L’accompagnement coûte 500 € : coche la case pour confirmer que tu peux investir cette somme dès ton acceptation.'; return; }
      if (learn && !form.engage.checked) { err.textContent = 'Coche l’engagement à avancer chaque semaine.'; return; }
      if (!learn && !form.budgetInstall.checked) { err.textContent = 'La création d’un agent est payante, sur devis : coche la case pour confirmer que c’est noté.'; return; }
      err.textContent = '';
      const to = form.to.value;
      const lines = (learn ? [
        `Bonjour ${NAMES[to]}, je souhaite rejoindre le Cercle IA Business pour apprendre à créer mes agents IA (accompagnement de 2 mois).`,
        '',
        `Nom : ${v('nom')}`,
        `Activité / rôle : ${v('activite')}`,
        `Ce que je veux déléguer : ${v('tache')}`,
        `Temps que je peux consacrer chaque semaine à construire mes agents (en dehors du point de 30 min) : ${v('temps')}`,
        'Je confirme pouvoir investir 500 € dès mon acceptation.',
        'Je m’engage à avancer chaque semaine et à partager où j’en suis.',
      ] : [
        `Bonjour ${NAMES[to]}, je souhaite que vous créiez un agent IA pour moi.`,
        '',
        `Nom : ${v('nom')}`,
        `Activité / rôle : ${v('activite')}`,
        `Tâche : ${v('tache')}`,
      ]).concat([
        '',
        `Disponible pour un appel (heure de ${CITY}) :`,
        sem.length ? `• En semaine : ${sem.join(', ')}` : null,
        we.length ? `• Le week-end : ${we.join(', ')}` : null,
        '',
        learn ? 'J’ai bien noté : 500 € pour 2 mois d’accompagnement.' : 'J’ai bien noté : c’est payant, sur devis, avec des frais de fonctionnement à prévoir.',
      ]).filter((l) => l !== null);
      // Le Sheet ne lit que les anciennes clés : les réponses propres au parcours partent sous leurs clés
      // ET sont recopiées dans « tache » (colonne « Ce qui prend du temps »).
      const toSheet = () => {
        if (!SHEET_URL) return;
        const extra = (learn ? [
          `Parcours : apprendre`,
          `Temps/semaine pour construire ses agents (hors point de 30 min) : ${v('temps')}`,
          `Confirme pouvoir investir 500 € : ${form.budget.checked ? 'oui' : 'non'}`,
        ] : [
          `Parcours : mise en place`,
          `A noté que c’est payant, sur devis : ${form.budgetInstall.checked ? 'oui' : 'non'}`,
        ]).join(' · ');
        const data = { nom: v('nom'), profil: learn ? v('profil') : '', activite: v('activite'), equipe: v('equipe'), invest: learn ? v('invest') : '',
          tache: `${v('tache')}\n— ${extra}`,
          semaine: sem.join(', '), weekend: we.join(', '), precision: v('precision'), fuseau: TZ,
          heureParis: [sem.length ? 'Semaine : ' + toParis(sem.join(', ')) : '', we.length ? 'Week-end : ' + toParis(we.join(', ')) : ''].filter(Boolean).join(' · '),
          to: NAMES[to], intention: PATHS[p].label,
          // nouvelles clés (à lire dans l'Apps Script quand il sera mis à jour)
          parcours: p, offre: PATHS[p].offre, tacheSeule: v('tache'),
          premier: learn ? v('premier') : '', temps: learn ? v('temps') : '', budget500: learn ? (form.budget.checked ? 'oui' : 'non') : '', engage: learn ? (form.engage.checked ? 'oui' : 'non') : '',
          agent: learn ? '' : v('agent'), outils: '', volume: learn ? '' : v('volume'), delai: learn ? '' : v('delai'),
          budgetMiseEnPlace: learn ? '' : (form.budgetInstall.checked ? 'oui' : 'non') };
        try { fetch(SHEET_URL, { method: 'POST', mode: 'no-cors', keepalive: true, headers: { 'Content-Type': 'text/plain' }, body: JSON.stringify(data) }); } catch (e) {}
      };
      const send = () => { toSheet(); window.open(`https://wa.me/${NUMBERS[to]}?text=${encodeURIComponent(lines.join('\n'))}`, '_blank', 'noopener'); };
      confirmPrice(p, send);
    });
  }
  function confirmPrice(p, onOk) {
    const old = document.querySelector('.cf-overlay'); if (old) old.remove();
    const learn = p === 'apprendre';
    const o = document.createElement('div');
    o.className = 'cf-overlay';
    o.setAttribute('role', 'dialog'); o.setAttribute('aria-modal', 'true'); o.setAttribute('aria-labelledby', 'cf-title');
    const price = learn
      ? `<div class="cfx-price"><div><b>500 €</b><span>pour 2 mois d’accompagnement</span></div><em>Réglé après l’appel, si ta candidature est acceptée</em></div>`
      : `<div class="cfx-price"><div><b>Sur devis</b></div><em>Selon la complexité. Les frais de fonctionnement (hébergement, numéro WhatsApp, IA) sont détaillés au devis.</em></div>`;
    const intro = learn
      ? 'On t’accompagne personnellement pendant 2 mois, jusqu’à ce que tes agents tournent.'
      : 'On crée ton agent et on l’installe dans tes outils.';
    const items = learn
      ? ['Créer tes agents IA, un par travail à déléguer', 'Un point individuel de 30 min chaque semaine', 'Des retours sur ton travail et le groupe', 'Toutes les ressources Parlons IA, et les formations dès leur sortie']
      : ['Un appel détaillé sur ton besoin', 'Un devis clair, selon la complexité', 'Ton agent construit et installé dans tes outils', 'La prise en main, puis un suivi des premiers jours'];
    o.innerHTML = `
      <div class="cf-card cfx">
        <div class="cfx-body">
          <div class="cfx-head">
            <span class="cfx-art"><img src="./img/${learn ? 'porte-apprendre' : 'porte-installer'}.webp" alt=""></span>
            <div><span class="cfx-k" id="cf-title">${learn ? 'Le Cercle' : 'Ton agent IA'}</span><p class="cfx-t">Avant d’envoyer ${learn ? 'ta candidature' : 'ta demande'}</p></div>
          </div>
          ${price}
          <p class="cfx-s">${intro}</p>
          <ul class="cfx-r">${items.map((t) => `<li><svg><use href="#check"/></svg>${t}</li>`).join('')}</ul>
        </div>
        <div class="cfx-foot">
          <p class="cf-wait" aria-live="polite"></p>
          <button type="button" class="btn btn-primary btn-wide cf-ok" data-cf-ok disabled><span class="cf-lab"></span><i class="cf-bar" style="--cf-d:${WAIT_S}s"></i></button>
          <button type="button" class="btn btn-ghost btn-wide cfx-back" data-cf-back>Revenir</button>
        </div>
      </div>`;
    document.body.appendChild(o);
    requestAnimationFrame(() => o.classList.add('on'));
    const ok = o.querySelector('[data-cf-ok]'), lab = o.querySelector('.cf-lab'), note = o.querySelector('.cf-wait');
    let left = WAIT_S, timer = 0;
    const paint = () => {
      if (left > 0) {
        lab.textContent = `Lis le récapitulatif · ${left} s`;
        note.innerHTML = `Le bouton s’active dans <b>${left} s</b>, le temps de tout lire.`;
      } else {
        ok.disabled = false;
        lab.textContent = `C’est bon, j’envoie ma ${learn ? 'candidature' : 'demande'}`;
        note.textContent = `Tu peux envoyer ta ${learn ? 'candidature' : 'demande'}.`;
      }
    };
    paint();
    timer = setInterval(() => { left--; paint(); if (left <= 0) { clearInterval(timer); ok.focus(); } }, 1000);
    const close = () => { clearInterval(timer); o.classList.remove('on'); setTimeout(() => o.remove(), 250); };
    ok.addEventListener('click', () => { if (ok.disabled) return; onOk(); close(); });
    o.querySelector('[data-cf-back]').addEventListener('click', close);
    o.addEventListener('click', (e) => { if (e.target === o) close(); });
    document.addEventListener('keydown', function esc(e) { if (e.key === 'Escape') { close(); document.removeEventListener('keydown', esc); } });
    o.querySelector('[data-cf-back]').focus();
  }
})();
