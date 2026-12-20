// Instructor-only lesson switches. Shows nothing unless this browser holds a GitHub
// token saved on the /instructor/ page. Buttons run the "Release lessons" workflow.
(() => {
  const REPO = 'zy0531/cgdd4113';
  const KEY = 'cgdd4113-release-token';
  const API = 'https://api.github.com/repos/' + REPO;
  const token = localStorage.getItem(KEY);
  const base = '/cgdd4113/';

  const gh = (path, opts = {}) => fetch(API + path, {
    ...opts,
    headers: { Accept: 'application/vnd.github+json', Authorization: 'Bearer ' + localStorage.getItem(KEY), 'X-GitHub-Api-Version': '2022-11-28', ...(opts.headers || {}) },
  });
  const readRelease = async () => {
    const r = await gh('/contents/src/data/release.json?ref=main&t=' + Date.now());
    if (!r.ok) throw new Error('GitHub said ' + r.status);
    const j = await r.json();
    return JSON.parse(atob(j.content.replace(/\n/g, ''))).open || [];
  };
  const listLessons = async () => {
    const r = await gh('/contents/src/content/docs/modules?ref=main');
    if (!r.ok) throw new Error('GitHub said ' + r.status);
    return (await r.json()).map((f) => f.name.match(/^([a-z]\d+)-(.*)\.mdx?$/)).filter(Boolean)
      .map((m) => ({ code: m[1].toUpperCase(), slug: m[1] + '-' + m[2] }));
  };
  const run = async (action, lessons) => {
    const r = await gh('/actions/workflows/release.yml/dispatches', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ref: 'main', inputs: { action, lessons } }),
    });
    if (r.status !== 204) throw new Error('GitHub said ' + r.status + ' ' + (await r.text()).slice(0, 200));
  };
  const watch = async (el, msg) => {
    const since = Date.now() - 5000;
    el.textContent = msg + ' Starting...';
    for (let i = 0; i < 60; i++) {
      await new Promise((res) => setTimeout(res, 8000));
      const r = await gh('/actions/workflows/release.yml/runs?per_page=1');
      const run1 = (await r.json()).workflow_runs?.[0];
      if (!run1 || new Date(run1.created_at).getTime() < since) { el.textContent = msg + ' Waiting for GitHub...'; continue; }
      if (run1.status !== 'completed') { el.textContent = msg + ' Publishing (about 2 minutes)...'; continue; }
      el.textContent = run1.conclusion === 'success' ? msg + ' Done. Reload the page to see it.' : msg + ' Failed. Open the Actions tab on GitHub for details.';
      return;
    }
    el.textContent = msg + ' Still running. Check the Actions tab on GitHub.';
  };

  // Floating switch on lesson pages.
  const lessonMatch = location.pathname.match(/\/modules\/([a-z]\d+)-[^/]+\/?$/);
  if (token && lessonMatch) {
    const code = lessonMatch[1].toUpperCase();
    const box = document.createElement('div');
    box.className = 'rel-admin';
    box.innerHTML = '<b>Instructor · ' + code + '</b><span class="st">Checking...</span><button type="button" disabled>...</button>';
    document.body.appendChild(box);
    const st = box.querySelector('.st'), btn = box.querySelector('button');
    readRelease().then((open) => {
      const isOpen = open.includes(code);
      st.textContent = isOpen ? 'Open to students' : 'Closed to students';
      btn.textContent = isOpen ? 'Close this lesson' : 'Open this lesson';
      btn.disabled = false;
      btn.onclick = async () => {
        btn.disabled = true;
        const action = isOpen ? 'close' : 'open';
        try { await run(action, code); watch(st, (action === 'open' ? 'Opening ' : 'Closing ') + code + '.'); }
        catch (e) { st.textContent = e.message; btn.disabled = false; }
      };
    }).catch((e) => { st.textContent = 'Token problem: ' + e.message; });
  }

  // Control panel on /instructor/.
  const panel = document.getElementById('release-panel');
  if (panel) {
    const render = async () => {
      if (!localStorage.getItem(KEY)) {
        panel.innerHTML = '<p><b>Step 1.</b> Paste your GitHub token. It is saved only in this browser.</p><input type="password" id="rel-tok" placeholder="github_pat_..." style="width:100%;max-width:520px"> <button type="button" id="rel-save">Save token</button>';
        panel.querySelector('#rel-save').onclick = () => { const v = panel.querySelector('#rel-tok').value.trim(); if (v) { localStorage.setItem(KEY, v); render(); } };
        return;
      }
      panel.innerHTML = '<p class="rel-msg">Loading lessons...</p>';
      try {
        const [lessons, open] = await Promise.all([listLessons(), readRelease()]);
        const mods = [...new Set(lessons.map((l) => l.code[0]))];
        let h = '<p class="rel-msg">Token saved in this browser. <button type="button" id="rel-forget">Forget token</button></p>';
        h += '<p><button type="button" data-a="open" data-l="all">Open all</button> <button type="button" data-a="close" data-l="all">Close all</button></p>';
        h += '<table class="rel-table"><thead><tr><th>Module</th><th>Lessons</th></tr></thead><tbody>';
        for (const m of mods) {
          h += '<tr><td><b>' + m + '</b><br><button type="button" data-a="open" data-l="' + m + '">Open ' + m + '</button> <button type="button" data-a="close" data-l="' + m + '">Close ' + m + '</button></td><td>';
          for (const l of lessons.filter((x) => x.code[0] === m)) {
            const o = open.includes(l.code);
            h += '<div class="rel-row"><a href="' + base + 'modules/' + l.slug + '/">' + l.code + '</a> <span class="' + (o ? 'on' : 'off') + '">' + (o ? 'open' : 'closed') + '</span> <button type="button" data-a="' + (o ? 'close' : 'open') + '" data-l="' + l.code + '">' + (o ? 'Close' : 'Open') + '</button></div>';
          }
          h += '</td></tr>';
        }
        h += '</tbody></table>';
        panel.innerHTML = h;
        panel.querySelector('#rel-forget').onclick = () => { localStorage.removeItem(KEY); render(); };
        panel.querySelectorAll('button[data-a]').forEach((b) => b.onclick = async () => {
          panel.querySelectorAll('button[data-a]').forEach((x) => x.disabled = true);
          const msg = panel.querySelector('.rel-msg');
          try { await run(b.dataset.a, b.dataset.l); await watch(msg, (b.dataset.a === 'open' ? 'Opening ' : 'Closing ') + b.dataset.l + '.'); render(); }
          catch (e) { msg.textContent = e.message; panel.querySelectorAll('button[data-a]').forEach((x) => x.disabled = false); }
        });
      } catch (e) {
        panel.innerHTML = '<p>Could not read from GitHub (' + e.message + '). The token may be wrong or expired.</p><button type="button" id="rel-forget">Forget token</button>';
        panel.querySelector('#rel-forget').onclick = () => { localStorage.removeItem(KEY); render(); };
      }
    };
    render();
  }
})();
