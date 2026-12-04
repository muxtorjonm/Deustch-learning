(() => {
  const $ = s => document.querySelector(s);
  const STAGES = [['0', 'Boshlang‘ich'], ['A1', 'A1'], ['A2', 'A2'], ['B1', 'B1']];
  const store = {
    get(k, d) { try { const v = JSON.parse(localStorage.getItem(k)); return v ?? d; } catch { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* storage o‘chiq */ } }
  };
  const done = new Set(store.get('de_done_v2', []));
  const saved = new Set(store.get('de_saved_v1', []));
  let current = 0, attempts = 0;

  const esc = s => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
  const norm = s => s.toLowerCase().replace(/ß/g, 'ss').replace(/ä/g, 'a').replace(/ö/g, 'o').replace(/ü/g, 'u')
    .replace(/[‘’'`´]/g, '').replace(/[.,!?…:;"“”]/g, '').replace(/\s+/g, ' ').trim();
  const art = t => t.replace(/\b([Dd]er|[Dd]ie|[Dd]as)\s+([A-ZÄÖÜ])/g, (m, a, c) => `<span class="art ${a.toLowerCase()}">${a}</span> ${c}`);
  const rows = t => t.split(';').map(s => s.trim()).filter(Boolean).map(s => `<p>${art(s)}</p>`).join('');

  function isCorrect(l, input) {
    const n = norm(input);
    if (!n) return false;
    if (l.contains) return l.contains.every(c => n.includes(c));
    if (l.prefix) return n.startsWith(norm(l.prefix));
    return [l.answer, ...(l.accept || [])].map(norm).includes(n);
  }

  const canSpeak = 'speechSynthesis' in window;
  function speak(t) {
    if (!canSpeak) return;
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(t);
    u.lang = 'de-DE'; u.rate = 0.85;
    const v = speechSynthesis.getVoices().find(v => v.lang.startsWith('de'));
    if (v) u.voice = v;
    speechSynthesis.speak(u);
  }

  function save() { store.set('de_done_v2', [...done]); updateProgress(); makeNav(); }

  function updateProgress() {
    const percent = LESSONS.length ? Math.round(done.size / LESSONS.length * 100) : 0;
    $('#segs').innerHTML = STAGES.map(([k, name]) => {
      const all = LESSONS.filter(l => l.stage === k), d = all.filter(l => done.has(LESSONS.indexOf(l))).length;
      return `<i style="flex:${all.length};--p:${all.length ? d / all.length * 100 : 0}%" title="${name}: ${d}/${all.length}"></i>`;
    }).join('');
    $('#segs').setAttribute('aria-valuenow', percent);
    $('#progressText').textContent = `${done.size} / ${LESSONS.length} dars`;
    $('#statDone').textContent = done.size;
    $('#statRemaining').textContent = Math.max(0, LESSONS.length - done.size);
    $('#statPercent').textContent = `${percent}%`;
  }

  function makeNav() {
    const query = norm($('#lessonSearch').value);
    const filter = $('#stageFilter').value;
    const matches = LESSONS.map((l, i) => [l, i]).filter(([l, i]) => {
      const text = norm(`${l.title} ${l.de} ${l.stage} ${l.explanation}`);
      return (!query || text.includes(query)) &&
        (filter === 'all' || filter === 'saved' ? filter !== 'saved' || saved.has(i) : l.stage === filter);
    });
    $('#emptyNav').hidden = matches.length > 0;
    $('#nav').innerHTML = STAGES.map(([k, name]) => {
      const items = matches.filter(([l]) => l.stage === k);
      if (!items.length) return '';
      const d = items.filter(([, i]) => done.has(i)).length;
      return `<div class="stage-group"><h3>${name} <span>${d}/${items.length}</span></h3>` + items.map(([l, i]) =>
        `<button data-i="${i}" class="${i === current ? 'active' : ''} ${done.has(i) ? 'done' : ''}" ${i === current ? 'aria-current="true"' : ''}><span class="dot"></span><span class="nav-title">${l.id}. ${l.title}</span>${saved.has(i) ? '<span class="saved-star" aria-label="Saqlangan">★</span>' : ''}</button>`).join('') + '</div>';
    }).join('');
  }

  function show(i) {
    current = Math.max(0, Math.min(LESSONS.length - 1, i)); attempts = 0;
    const l = LESSONS[current];
    const grammar = GRAMMAR[l.id];
    if (!grammar) throw new Error(`Grammatika topilmadi: dars ${l.id}`);
    store.set('de_last', current);
    try { history.replaceState(null, '', '#dars-' + l.id); } catch { /* file:// */ }
    const chips = canSpeak && l.say ? `<div class="chips"><span>Eshitish uchun bos:</span>${l.say.map(s => `<button class="chip" data-say="${esc(s)}">🔊 ${esc(s)}</button>`).join('')}</div>` : '';
    $('#lesson').innerHTML = `
      <div class="lesson-head"><div class="lesson-topline"><span class="pill">${l.stage}</span><button class="save-lesson ${saved.has(current) ? 'is-saved' : ''}" data-bookmark type="button" aria-pressed="${saved.has(current)}">${saved.has(current) ? '★ Saqlangan' : '☆ Saqlab qo‘yish'}</button></div><h2>${l.title}</h2><p class="de">${l.de}</p></div>
      <section class="step"><h3><b>1</b>Tushuntirish</h3><div><p>${l.explanation}</p></div></section>
      <section class="step"><h3><b>2</b>Qoida va lug‘at</h3><div class="rule">${rows(l.rule)}</div></section>
      <section class="step"><h3><b>3</b>Grammatika</h3><div class="grammar-card">
        <h4>${esc(grammar.name)}</h4><p>${esc(grammar.rule)}</p>
        <p class="grammar-pattern"><b>Gap qolipi:</b> <code>${esc(grammar.pattern)}</code></p>
        <div class="grammar-examples">${grammar.examples.map(example => `<p><span>${art(esc(example.de))}</span><span class="translation">— ${esc(example.uz)}</span></p>`).join('')}</div>
      </div></section>
      <section class="step"><h3><b>4</b>Namuna</h3><div><div class="example">${rows(l.example)}</div>${chips}</div></section>
      <section class="step"><h3><b>5</b>O‘zingni tekshir</h3><div>
        <p class="q">${l.question}</p><p class="hint">${l.fill}</p>
        <div class="answerbox"><input id="answer" placeholder="Javobni yoz…" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Javob"><button id="check">Tekshir</button></div>
        <div class="feedback" id="feedback" aria-live="polite"></div>
        <button id="showAns" class="link">Javobni ko‘rsat</button><p id="ans" class="reveal" hidden><b>${esc(l.answer)}</b></p>
      </div></section>
      <section class="step"><h3><b>6</b>Noodatiy mashq</h3><div class="challenge">${l.challenge}
        <details><summary>Namuna javob</summary><p>${l.solution}</p></details></div></section>
      <p class="watch">▶ Videoda ko‘r: <a target="_blank" rel="noopener" href="https://www.youtube.com/results?search_query=${encodeURIComponent('Nicos Weg ' + l.de)}">Nicos Weg</a> • <a target="_blank" rel="noopener" href="https://www.youtube.com/results?search_query=${encodeURIComponent('Easy German ' + l.de)}">Easy German</a></p>`;
    $('#check').onclick = check;
    $('#answer').addEventListener('keydown', e => { if (e.key === 'Enter') check(); });
    $('#showAns').onclick = () => { $('#ans').hidden = false; $('#showAns').hidden = true; };
    $('#prev').disabled = current === 0;
    $('#next').disabled = current === LESSONS.length - 1;
    $('#complete').textContent = done.has(current) ? 'Tugallangan ✓ (bekor qilish)' : 'Darsni tugatdim ✓';
    makeNav();
    const act = $('#nav .active'); if (act && act.scrollIntoView) act.scrollIntoView({ block: 'nearest', inline: 'center' });
    window.scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  }

  function check() {
    const inp = $('#answer'), f = $('#feedback'), l = LESSONS[current];
    if (!inp.value.trim()) { f.className = 'feedback no'; f.textContent = 'Avval javob yoz.'; return; }
    if (isCorrect(l, inp.value)) {
      f.className = 'feedback ok'; f.textContent = 'To‘g‘ri! Endi jumlani ovoz chiqarib ayt.'; inp.classList.remove('bad'); inp.classList.add('good');
    } else {
      attempts++; inp.classList.add('bad'); f.className = 'feedback no';
      f.textContent = attempts < 2 ? 'Mos kelmadi. Qoidani qayta o‘qib, yana urin.' : `Yaqinlashding: javob «${l.answer.slice(0, 3)}…» bilan boshlanadi. Yoki «Javobni ko‘rsat»ni bos.`;
    }
  }

  $('#nav').addEventListener('click', e => { const b = e.target.closest('button[data-i]'); if (b) show(+b.dataset.i); });
  $('#lesson').addEventListener('click', e => { const c = e.target.closest('[data-say]'); if (c) speak(c.dataset.say); });
  $('#lesson').addEventListener('click', e => {
    const b = e.target.closest('[data-bookmark]');
    if (!b) return;
    if (saved.has(current)) saved.delete(current); else saved.add(current);
    store.set('de_saved_v1', [...saved]);
    makeNav();
    show(current);
  });
  $('#lessonSearch').addEventListener('input', makeNav);
  $('#stageFilter').addEventListener('change', makeNav);
  $('#prev').onclick = () => show(current - 1);
  $('#next').onclick = () => show(current + 1);
  $('#complete').onclick = () => {
    if (done.has(current)) { done.delete(current); save(); show(current); return; }
    done.add(current); save();
    if (current < LESSONS.length - 1) show(current + 1);
    else { show(current); alert('Tabriklaymiz! Barcha darslar belgilandi. Endi noodatiy mashqlarni takrorlang.'); }
  };
  $('#reset').onclick = () => { if (confirm('Barcha progress tozalansinmi?')) { done.clear(); save(); show(0); } };
  $('#continue').onclick = () => {
    const next = LESSONS.findIndex((_, i) => i >= current && !done.has(i));
    const first = next >= 0 ? next : LESSONS.findIndex((_, i) => !done.has(i));
    show(first >= 0 ? first : current);
    $('#lesson').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  };
  const themeToggle = $('#themeToggle');
  try {
    const theme = localStorage.getItem('de_theme_v1');
    if (theme === 'light' || theme === 'dark') document.documentElement.dataset.theme = theme;
  } catch { /* storage o‘chiq */ }
  function syncThemeButton() {
    const dark = document.documentElement.dataset.theme === 'dark' ||
      (!document.documentElement.dataset.theme && matchMedia('(prefers-color-scheme: dark)').matches);
    themeToggle.textContent = dark ? '☀' : '☾';
    themeToggle.title = dark ? 'Yorug‘ mavzuga o‘tish' : 'Qorong‘i mavzuga o‘tish';
    themeToggle.setAttribute('aria-label', themeToggle.title);
  }
  themeToggle.onclick = () => {
    const dark = document.documentElement.dataset.theme === 'dark' ||
      (!document.documentElement.dataset.theme && matchMedia('(prefers-color-scheme: dark)').matches);
    const theme = dark ? 'light' : 'dark';
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem('de_theme_v1', theme); } catch { /* storage o‘chiq */ }
    syncThemeButton();
  };
  syncThemeButton();
  document.addEventListener('keydown', e => {
    if (e.key === '/' && !/INPUT|TEXTAREA|SELECT/.test(e.target.tagName) && !e.altKey && !e.ctrlKey && !e.metaKey) {
      e.preventDefault(); $('#lessonSearch').focus();
    }
    if (e.key === 'Escape' && e.target === $('#lessonSearch')) { $('#lessonSearch').value = ''; makeNav(); }
  });
  document.addEventListener('keydown', e => {
    if (/INPUT|TEXTAREA/.test(e.target.tagName) || e.altKey || e.ctrlKey || e.metaKey) return;
    if (e.key === 'ArrowLeft') show(current - 1); else if (e.key === 'ArrowRight') show(current + 1);
  });
  if (canSpeak) speechSynthesis.getVoices();

  const h = /^#dars-(\d+)$/.exec(location.hash), hi = h ? LESSONS.findIndex(l => l.id === +h[1]) : -1;
  updateProgress();
  show(hi >= 0 ? hi : Math.min(store.get('de_last', 0), LESSONS.length - 1));
})();
