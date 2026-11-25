(() => {
  /* ---------- PLACES : modifier ici le compteur (« 3 places sur 5 déjà réservées ») ---------- */
  const PLACES = { total: 5, reserved: 3 };

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));

  /* ---------- titres découpés en mots ---------- */
  $$('.sec-head h2').forEach((h) => {
    const parts = h.innerHTML.split(/(<br\s*\/?>)/);
    let i = 0;
    h.innerHTML = parts.map((p) => /^<br/.test(p) ? p : p.split(/(\s+)/).map((w) => /^\s*$/.test(w) ? w : `<span class="w" style="--i:${i++}">${w}</span>`).join('')).join('');
    h.classList.add('split');
  });

  /* ---------- barre de progression + parallaxe du hero ---------- */
  const fls = $$('.fl');
  let sr = 0;
  const onScroll = () => {
    sr = 0;
    const max = document.documentElement.scrollHeight - innerHeight;
    document.documentElement.style.setProperty('--sp', (scrollY / max).toFixed(4));
    if (scrollY < innerHeight * 1.2) fls.forEach((f, i) => f.style.setProperty('--py', (scrollY * (i % 2 ? -.22 : -.12)).toFixed(1)));
  };
  addEventListener('scroll', () => { if (!sr) sr = requestAnimationFrame(onScroll); }, { passive: true });
  onScroll();

  /* ---------- reveal ---------- */
  const visible = new Set();
  const io = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add('in'); visible.add(e.target); onShow(e.target); }
    else visible.delete(e.target);
  }), { threshold: 0.15, rootMargin: '0px 0px -6% 0px' });
  $$('.rv').forEach((el) => io.observe(el));
  const alive = (el) => visible.has(el.closest('.rv'));

  /* ---------- hero : mot qui bascule lettre à lettre ---------- */
  const fw = $('.flip-word');
  if (fw && !reduce) {
    const words = ['ton restaurant', 'ta boutique', 'ton cabinet', 'ton agence', 'ton entreprise', 'ton activité'];
    const set = (w, cls) => {
      fw.textContent = '';
      [...w].forEach((c, i) => {
        const s = document.createElement('span');
        s.className = 'ch ' + cls; s.textContent = c === ' ' ? ' ' : c;
        s.style.animationDelay = (i * (cls === 'in' ? 28 : 14)) + 'ms';
        fw.append(s);
      });
    };
    (async () => {
      let i = 0;
      for (;;) {
        await wait(2800);
        set(words[i % words.length], 'out');
        await wait(260 + words[i % words.length].length * 14);
        i++;
        set(words[i % words.length], 'in');
      }
    })();
  }

  /* ---------- exemples : boucle infinie ---------- */
  const track = $('.rail-track');
  if (track) track.append(...[...track.children].map((n) => { const c = n.cloneNode(true); c.setAttribute('aria-hidden', 'true'); return c; }));

  /* ---------- segmented controls ---------- */
  const placeInd = (seg) => {
    const on = $('[aria-selected="true"]', seg) || $('input:checked', seg)?.parentElement;
    const ind = $('.seg-ind', seg);
    if (!on || !ind) return;
    ind.style.width = on.offsetWidth + 'px';
    ind.style.transform = `translateX(${on.offsetLeft}px)`;
  };
  const segs = $$('.seg');
  const placeAll = () => segs.forEach(placeInd);
  placeAll(); addEventListener('resize', placeAll); document.fonts?.ready.then(placeAll);

  /* ---------- pour qui ---------- */
  const who = $('.who');
  const week = $('.week');
  const sets = week ? JSON.parse(week.dataset.sets) : [];
  let weekRun = 0;
  async function playWeek(k) {
    const run = ++weekRun, items = $$('li', week);
    items.forEach((li, j) => {
      li.classList.remove('done', 'enter'); void li.offsetWidth;
      $('span', li).textContent = sets[k][j]; li.classList.add('enter');
      li.style.animationDelay = j * 70 + 'ms';
    });
    if (reduce) { items.forEach((li) => li.classList.add('done')); return; }
    await wait(900);
    for (const li of items) { if (run !== weekRun) return; li.classList.add('done'); await wait(650); }
  }
  let whoTouched = false;
  const showWho = (k) => {
    $$('[data-who]', who).forEach((x) => x.setAttribute('aria-selected', +x.dataset.who === k));
    $$('.who-t', who).forEach((p, i) => p.classList.toggle('is-on', i === k));
    $$('.who-art img', who).forEach((p, i) => p.classList.toggle('is-on', i === k));
    placeInd($('.seg', who)); playWeek(k);
  };
  if (who) $$('[data-who]', who).forEach((t) => t.addEventListener('click', () => { whoTouched = true; showWho(+t.dataset.who); }));
  async function whoLoop() {
    playWeek(0);
    if (reduce) return;
    let k = 0;
    for (;;) {
      await wait(6500);
      if (whoTouched) return;
      if (!visible.has(who)) continue;
      k = (k + 1) % 3; showWho(k);
    }
  }

  /* ---------- composer ---------- */
  const typed = $('.c-typed');
  const prompts = ['Fais l’affiche de ma promo du mois', 'Anime la présentation de ma nouvelle offre', 'Monte ma vidéo avec des sous-titres', 'Transforme mes notes en présentation client', 'Prépare le devis pour ce client', 'Fais ma veille de la semaine', 'Écris mes posts de la semaine', 'Réponds aux questions de mes clients'];
  async function typeLoop() {
    let i = 0;
    for (;;) {
      const s = prompts[i++ % prompts.length];
      for (let k = 1; k <= s.length; k++) { typed.textContent = s.slice(0, k); await wait(40 + Math.random() * 40); }
      await wait(2000);
      for (let k = s.length; k >= 0; k--) { typed.textContent = s.slice(0, k); await wait(15); }
      await wait(300);
    }
  }

  /* ---------- cartes animées ---------- */
  async function think(el) {
    const rows = $$('p', el);
    for (;;) {
      rows.forEach((r) => (r.className = ''));
      for (const r of rows) { r.className = 'on'; await wait(1300); r.className = 'done'; }
      await wait(1800);
      while (!alive(el)) await wait(500);
    }
  }
  async function flow(el) {
    const parts = $$('.node, .edge', el);
    for (;;) {
      parts.forEach((p) => p.classList.remove('lit'));
      await wait(500);
      for (const p of parts) { p.classList.add('lit'); await wait(p.classList.contains('edge') ? 520 : 420); }
      await wait(2000);
      while (!alive(el)) await wait(500);
    }
  }
  async function gen(el) {
    const n = $('.gen-n', el);
    for (;;) {
      el.classList.remove('done');
      for (let k = 3; k >= 1; k--) { n.textContent = k; await wait(900); }
      el.classList.add('done');
      await wait(3200);
      while (!alive(el)) await wait(500);
    }
  }

  /* ---------- agents : messages qui arrivent, tâches qui se cochent ---------- */
  async function chatLoop(el) {
    const msgs = $$('.msg', el);
    el.classList.add('anim');
    for (;;) {
      msgs.forEach((m) => m.classList.remove('show'));
      await wait(400);
      for (const m of msgs) { m.classList.add('show'); await wait(m.classList.contains('in') ? 1100 : 1500); }
      await wait(3200);
      while (!alive(el)) await wait(500);
    }
  }
  async function todoLoop(el) {
    const items = $$('li', el);
    el.classList.add('anim');
    for (;;) {
      items.forEach((li) => li.classList.remove('done'));
      await wait(700);
      for (const li of items) { li.classList.add('done'); await wait(800); }
      await wait(3000);
      while (!alive(el)) await wait(500);
    }
  }

  const started = new Set();
  const once = (el, fn) => { if (started.has(el)) return; started.add(el); fn(el); };
  function onShow(el) {
    if (el === who) once(el, whoLoop);
    if (typed && el.contains(typed)) once(typed, reduce ? () => (typed.textContent = prompts[0]) : typeLoop);
    if (reduce) {
      $$('.p-gen', el).forEach((g) => g.classList.add('done'));
      $$('.p-think p', el).forEach((p) => (p.className = 'done'));
      return;
    }
    $$('[data-chat]', el).forEach((x) => once(x, chatLoop));
    $$('[data-todo]', el).forEach((x) => once(x, todoLoop));
    $$('.p-think', el).forEach((x) => once(x, think));
    $$('.p-flow', el).forEach((x) => once(x, flow));
    $$('.p-gen', el).forEach((x) => once(x, gen));
  }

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
    installer: { label: 'Cercle – mise en place', offre: 'Mise en place à partir de 500 €, sur devis' },
  };
  /* ---------- compteur de places (réglé par PLACES en haut du fichier) ---------- */
  $$('[data-places-text]').forEach((el) => (el.textContent = `${PLACES.reserved} places sur ${PLACES.total} déjà réservées`));
  $$('[data-places-left]').forEach((el) => { const n = PLACES.total - PLACES.reserved; el.textContent = n > 1 ? `il reste ${n} places` : n === 1 ? 'il reste 1 place' : 'complet'; });
  $$('[data-places] .places-bar i').forEach((el) => (el.style.width = `${Math.round((PLACES.reserved / PLACES.total) * 100)}%`));

  /* ---------- parcours choisi : « apprendre » (défaut) ou « installer » ---------- */
  // mémorisé dans l'URL (?parcours=installer) et dans localStorage
  let formSync = null;
  const PATH_KEY = 'cercle-parcours';
  const validPath = (p) => (p === 'installer' || p === 'apprendre' ? p : null);
  const placeSwitch = (sw) => {
    const on = $('[aria-checked="true"]', sw), ind = $('.pswitch-ind', sw);
    if (!on || !ind) return;
    ind.style.width = on.offsetWidth + 'px';
    ind.style.transform = `translateX(${on.offsetLeft}px)`;
  };
  const placeSwitches = () => $$('.pswitch').forEach(placeSwitch);
  // Repère visible le plus proche du bas du menu : on mémorise sa position à l'écran avant la bascule,
  // puis on recale le défilement d'autant après, pour que la page ne « saute » pas.
  const navBottom = () => { const n = $('.nav'); return n ? n.getBoundingClientRect().bottom : 0; };
  const pickAnchor = () => {
    const nb = navBottom();
    let best = null, bestD = Infinity;
    $$('[data-anchor]').forEach((el) => {
      if (!el.offsetParent && el.tagName !== 'SECTION') return;
      const r = el.getBoundingClientRect();
      if (!r.height || r.bottom < nb) return;
      const d = Math.abs(r.top - nb);
      if (d < bestD) { best = el; bestD = d; }
    });
    return best;
  };
  function setPath(p, first) {
    p = validPath(p) || 'apprendre';
    const changed = document.body.dataset.path !== p;
    const anchor = changed && !first ? pickAnchor() : null;
    const before = anchor ? anchor.getBoundingClientRect().top : 0;
    document.body.dataset.path = p;
    $$('[data-path-name]').forEach((el) => (el.textContent = p === 'apprendre' ? 'Créer mes agents' : 'On les crée pour moi'));
    $$('[data-set-path]').forEach((b) => b.setAttribute('aria-checked', b.dataset.setPath === p));
    placeSwitches();
    try { localStorage.setItem(PATH_KEY, p); } catch (e) {}
    const u = new URL(location.href);
    if (p === 'apprendre') u.searchParams.delete('parcours'); else u.searchParams.set('parcours', p);
    history.replaceState(null, '', u);
    if (formSync) formSync(p);
    if (anchor) {
      const delta = anchor.getBoundingClientRect().top - before;
      if (Math.abs(delta) > 1) scrollTo({ top: scrollY + delta, behavior: 'instant' });
    }
    if (changed && !first && !reduce) {
      $$(p === 'apprendre' ? '.only-a' : '.only-i').forEach((el) => { el.classList.remove('swap-in'); void el.offsetWidth; el.classList.add('swap-in'); });
    }
  }
  $$('[data-set-path]').forEach((b) => b.addEventListener('click', () => setPath(b.dataset.setPath)));
  $$('[data-toggle-path]').forEach((b) => b.addEventListener('click', () => setPath(document.body.dataset.path === 'apprendre' ? 'installer' : 'apprendre')));
  addEventListener('resize', placeSwitches);
  document.fonts?.ready.then(placeSwitches);
  let stored = null; try { stored = localStorage.getItem(PATH_KEY); } catch (e) {}
  setPath(validPath(new URLSearchParams(location.search).get('parcours')) || validPath(stored) || 'apprendre', true);
  // l'interrupteur du menu apparaît une fois celui du hero dépassé
  const heroSwitch = $('.hero .pswitch');
  const navTick = () => {
    if (!heroSwitch) return;
    const past = heroSwitch.getBoundingClientRect().bottom < 70;
    if (past !== document.body.classList.contains('past-switch')) { document.body.classList.toggle('past-switch', past); placeSwitches(); }
  };
  addEventListener('scroll', navTick, { passive: true }); navTick();

  const form = $('#form');
  if (form) {
    const err = $('.form-error', form);
    const path = () => (document.body.dataset.path === 'installer' ? 'installer' : 'apprendre');
    const sync = () => {
      const p = path();
      $$('.path-apprendre', form).forEach((el) => (el.style.display = p === 'apprendre' ? '' : 'none'));
      $$('.path-installer', form).forEach((el) => (el.style.display = p === 'installer' ? '' : 'none'));
      $('#tache').placeholder = p === 'apprendre' ? 'Ex. : faire mes affiches, préparer les devis, répondre aux clients…' : 'Ex. : répondre aux clients sur WhatsApp, prendre les rendez-vous';
      err.textContent = '';
    };
    formSync = () => sync();
    $$('select', form).forEach((s) => {
      const paint = () => (s.style.color = s.value ? '' : 'var(--ink3)');
      s.addEventListener('change', paint); paint();
    });
    sync();
    const tz = $('.dispo .tz', form);
    if (tz) tz.textContent = DIFF === 0 ? `Heures de ${CITY}, là où tu es.` : `Heures de ${CITY}, là où tu es (${DIFF > 0 ? '+' : '−'}${Math.abs(DIFF)} h à Paris).`;
    form.addEventListener('submit', (ev) => {
      ev.preventDefault();
      const v = (n) => (form[n] && form[n].value ? form[n].value.trim() : '');
      const p = path(), learn = p === 'apprendre';
      const picked = (n) => $$(`input[name="${n}"]:checked`, form).map((i) => i.value);
      const need = learn ? ['nom', 'profil', 'activite', 'premier', 'temps', 'tache'] : ['nom', 'activite', 'agent', 'volume', 'delai', 'tache'];
      if (need.some((n) => !v(n))) {
        err.textContent = learn
          ? 'Merci de remplir ton nom, ton profil, ton activité, ce que tu veux déléguer en premier, le temps que tu peux y consacrer et ce qui te prend du temps.'
          : 'Merci de remplir ton nom, ton activité, l’agent voulu, le volume, le délai et la tâche à confier.';
        return;
      }
      const outils = picked('outils');
      if (!learn && !outils.length) { err.textContent = 'Coche au moins un de tes outils actuels.'; return; }
      const sem = picked('semaine'), we = picked('weekend');
      if (!sem.length && !we.length) { err.textContent = 'Coche au moins un créneau pour qu’on puisse t’appeler.'; return; }
      if (learn && !form.budget.checked) { err.textContent = 'L’accompagnement coûte 500 € : coche la case pour confirmer que tu peux investir cette somme dès ton acceptation.'; return; }
      if (learn && !form.engage.checked) { err.textContent = 'Coche l’engagement à avancer chaque semaine.'; return; }
      if (!learn && !form.budgetInstall.checked) { err.textContent = 'Une mise en place commence à 500 € : coche la case pour confirmer ce budget.'; return; }
      err.textContent = '';
      const to = form.to.value;
      const lines = (learn ? [
        `Bonjour ${NAMES[to]}, je souhaite rejoindre le Cercle IA Business pour apprendre à créer mes agents IA (accompagnement de 2 mois).`,
        '',
        `Nom : ${v('nom')}`,
        `Profil : ${v('profil')}`,
        `Activité / rôle : ${v('activite')}`,
        v('equipe') ? `Équipe : ${v('equipe')}` : null,
        `À déléguer en premier : ${v('premier')}`,
        `Ce qui me prend le plus de temps : ${v('tache')}`,
        `Temps que je peux consacrer chaque semaine à construire mes agents (en dehors du point de 30 min) : ${v('temps')}`,
        v('invest') ? `Déjà investi dans un outil, une formation ou un prestataire : ${v('invest')}` : null,
        'Je confirme pouvoir investir 500 € dès mon acceptation.',
        'Je m’engage à avancer chaque semaine et à partager où j’en suis.',
      ] : [
        `Bonjour ${NAMES[to]}, je souhaite que vous créiez un agent IA pour moi.`,
        '',
        `Nom : ${v('nom')}`,
        `Activité / rôle : ${v('activite')}`,
        v('equipe') ? `Équipe : ${v('equipe')}` : null,
        `Agent voulu : ${v('agent')}`,
        `Tâche : ${v('tache')}`,
        `Mes outils : ${outils.join(', ')}`,
        `Volume : ${v('volume')}`,
        `Délai souhaité : ${v('delai')}`,
        'Je confirme un budget à partir de 500 € pour la mise en place.',
      ]).concat([
        '',
        `Disponible pour un appel (heure de ${CITY}) :`,
        sem.length ? `• En semaine : ${sem.join(', ')}` : null,
        we.length ? `• Le week-end : ${we.join(', ')}` : null,
        v('precision') ? `• Précision : ${v('precision')}` : null,
        '',
        learn ? 'J’ai bien noté : 500 € pour 2 mois d’accompagnement.' : 'J’ai bien noté : à partir de 500 €, sur devis, avec des frais de fonctionnement à prévoir.',
      ]).filter((l) => l !== null);
      // Le Sheet ne lit que les anciennes clés : les réponses propres au parcours partent sous leurs clés
      // ET sont recopiées dans « tache » (colonne « Ce qui prend du temps »).
      const toSheet = () => {
        if (!SHEET_URL) return;
        const extra = (learn ? [
          `Parcours : apprendre`,
          `À déléguer en premier : ${v('premier')}`,
          `Temps/semaine pour construire ses agents (hors point de 30 min) : ${v('temps')}`,
          `Confirme pouvoir investir 500 € : ${form.budget.checked ? 'oui' : 'non'}`,
        ] : [
          `Parcours : mise en place`,
          `Agent : ${v('agent')}`,
          `Outils : ${outils.join(', ')}`,
          `Volume : ${v('volume')}`,
          `Délai : ${v('delai')}`,
          `Confirme budget à partir de 500 € : ${form.budgetInstall.checked ? 'oui' : 'non'}`,
        ]).join(' · ');
        const data = { nom: v('nom'), profil: learn ? v('profil') : '', activite: v('activite'), equipe: v('equipe'), invest: learn ? v('invest') : '',
          tache: `${v('tache')}\n— ${extra}`,
          semaine: sem.join(', '), weekend: we.join(', '), precision: v('precision'), fuseau: TZ,
          heureParis: [sem.length ? 'Semaine : ' + toParis(sem.join(', ')) : '', we.length ? 'Week-end : ' + toParis(we.join(', ')) : ''].filter(Boolean).join(' · '),
          to: NAMES[to], intention: PATHS[p].label,
          // nouvelles clés (à lire dans l'Apps Script quand il sera mis à jour)
          parcours: p, offre: PATHS[p].offre, tacheSeule: v('tache'),
          premier: learn ? v('premier') : '', temps: learn ? v('temps') : '', budget500: learn ? (form.budget.checked ? 'oui' : 'non') : '', engage: learn ? (form.engage.checked ? 'oui' : 'non') : '',
          agent: learn ? '' : v('agent'), outils: learn ? '' : outils.join(', '), volume: learn ? '' : v('volume'), delai: learn ? '' : v('delai'),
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
      : `<div class="cfx-price"><div><span>à partir de</span><b>500 €</b><span>sur devis</span></div><em>Selon la complexité. Les frais de fonctionnement (hébergement, numéro WhatsApp, IA) sont détaillés au devis.</em></div>`;
    const intro = learn
      ? 'On t’accompagne personnellement pendant 2 mois, jusqu’à ce que tes agents tournent.'
      : 'On crée ton agent et on l’installe dans tes outils.';
    const items = learn
      ? ['Créer tes agents IA, un par travail à déléguer', 'Un point individuel de 30 min chaque semaine', 'Des retours sur ton travail et le groupe', 'Accès illimité aux formations et ressources Parlons IA']
      : ['Un appel détaillé sur ton besoin', 'Un devis clair, selon la complexité', 'Ton agent construit et installé dans tes outils', 'La prise en main, puis un suivi des premiers jours'];
    o.innerHTML = `
      <div class="cf-card cfx">
        <div class="cfx-body">
          <div class="cfx-head">
            <span class="cfx-art"><img src="./img/${learn ? 'porte-apprendre' : 'porte-installer'}.webp" alt=""></span>
            <div><span class="cfx-k" id="cf-title">${learn ? 'Créer mes agents' : 'On les crée pour moi'}</span><p class="cfx-t">Avant d’envoyer ta candidature</p></div>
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
        lab.textContent = 'C’est bon, j’envoie ma candidature';
        note.textContent = 'Tu peux envoyer ta candidature.';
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
