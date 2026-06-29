/* tracker logic — vanilla JS, no build step.
   State (which tickets are ticked) is saved to localStorage. */

const T = TICKETS.map(r => ({
  id:r[0], epic:r[1], title:r[2], month:r[3], prio:r[4],
  crit:r[5], time:r[6], note:r[7], who:r[8]
}));
const EPIC_MAP = Object.fromEntries(EPICS.map(e => [e.key, e]));

const KEY = 'jay-relo-tracker-v1';
let done = {};
let view = 'epic';
let filterCrit = false, hideDone = false;

function loadState(){
  try { const r = localStorage.getItem(KEY); done = r ? JSON.parse(r) : {}; }
  catch(e){ done = {}; }
}
function saveState(){
  try { localStorage.setItem(KEY, JSON.stringify(done)); } catch(e){}
}

function esc(s){ return String(s).replace(/[&<>]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;'}[c])); }

function buildRail(){
  const rail = document.getElementById('rail');
  const start = new Date('2026-06-15'), end = new Date('2026-10-31');
  const span = end - start;
  const nodes = [['JUL','2026-07-01'],['AUG','2026-08-01'],['SEP','2026-09-01'],['OCT','2026-10-01','TENANT IN']];
  nodes.forEach((m,i) => {
    const d = new Date(m[1]);
    const pct = Math.max(0, Math.min(1,(d-start)/span)) * 100;
    const n = document.createElement('div');
    n.className = 'node' + (i===nodes.length-1 ? ' end' : '');
    n.style.left = pct + '%';
    n.innerHTML = '<div class="dot"></div><div class="mlab">' + (m[2]||m[0]) + '</div>';
    rail.appendChild(n);
  });
  const today = new Date(); today.setHours(0,0,0,0);
  const f = Math.max(0, Math.min(1,(today-start)/span)) * 100;
  const mk = document.createElement('div'); mk.className = 'marker'; mk.style.left = f + '%';
  rail.appendChild(mk);
  document.getElementById('rail-done').style.width = f + '%';
}

function refreshStats(){
  const total = T.length;
  const nDone = T.filter(t => done[t.id]).length;
  const pct = total ? Math.round(nDone/total*100) : 0;
  const critLeft = T.filter(t => t.crit && !done[t.id]).length;
  document.getElementById('t-pct').innerHTML = pct + '<small>%</small>';
  document.getElementById('t-done').innerHTML = nDone + '<small>/' + total + '</small>';
  document.getElementById('t-crit').textContent = critLeft;
  document.getElementById('bar').style.width = pct + '%';
  const target = new Date(MOVE_TARGET); const now = new Date(); now.setHours(0,0,0,0);
  document.getElementById('t-days').textContent = Math.max(0, Math.ceil((target-now)/86400000));
}

function ticketHTML(t){
  const e = EPIC_MAP[t.epic];
  const flags = (t.crit ? '<span class="flag crit">Critical path</span>' : '')
              + (t.time ? '<span class="flag time">Time-sensitive</span>' : '');
  const who = (t.who && t.who !== '—') ? '<span class="chip who">' + esc(t.who) + '</span>' : '';
  return '<div class="ticket' + (done[t.id] ? ' done' : '') + '" data-id="' + t.id + '">'
    + '<label class="box"><input type="checkbox" ' + (done[t.id] ? 'checked' : '') + ' aria-label="Done: ' + esc(t.title) + '"></label>'
    + '<div class="tbody">'
      + '<div class="row1"><span class="tid">' + t.id + '</span><span class="ttl">' + esc(t.title) + '</span></div>'
      + '<div class="meta">'
        + '<span class="chip epic" style="background:' + e.color + '">' + t.epic + '</span>'
        + '<span class="chip month">' + t.month + '</span>'
        + '<span class="chip prio ' + t.prio + '">' + t.prio + '</span>'
        + who + flags
      + '</div>'
      + (t.note ? '<div class="note">' + esc(t.note) + '</div>' : '')
    + '</div></div>';
}

function visible(t){
  if (filterCrit && !t.crit) return false;
  if (hideDone && done[t.id]) return false;
  return true;
}

function groupHTML(label, color, items){
  if (!items.length) return '';
  const nDone = items.filter(t => done[t.id]).length;
  return '<section class="group" data-grp="' + esc(label) + '">'
    + '<div class="ghead" style="border-left-color:' + color + '">'
      + '<h2>' + esc(label) + '</h2>'
      + '<span class="gcount">' + nDone + ' / ' + items.length + '</span>'
      + '<span class="gcaret">▼</span>'
    + '</div>'
    + '<div class="glist">' + items.map(ticketHTML).join('') + '</div>'
  + '</section>';
}

function render(){
  const board = document.getElementById('board');
  let html = '';
  if (view === 'epic') {
    EPICS.forEach(e => { html += groupHTML(e.label, e.color, T.filter(t => t.epic===e.key && visible(t))); });
  } else {
    MONTHS.forEach(m => { html += groupHTML(m + ' 2026', 'var(--ground)', T.filter(t => t.month===m && visible(t))); });
  }
  board.innerHTML = html || '<p style="text-align:center;color:var(--faint);padding:40px">Nothing matches these filters.</p>';
  refreshStats();
}

function renderTeam(){
  document.getElementById('team-grid').innerHTML = PARTIES.map(p =>
    '<div class="party"><div><div class="pn">' + esc(p[0]) + '</div><div class="pr">' + esc(p[1]) + '</div></div>'
    + '<span class="status ' + p[2] + '">' + esc(p[3]) + '</span></div>'
  ).join('');
}

function toMarkdown(){
  let out = '# Balaclava → Sydney — Project Tracker\n\n';
  EPICS.forEach(e => {
    const items = T.filter(t => t.epic === e.key);
    if (!items.length) return;
    out += '## ' + e.label + '\n';
    items.forEach(t => {
      const tags = [t.month, t.prio, t.crit?'CRITICAL':null, t.time?'TIME':null,
        (t.who && t.who!=='—') ? '@ ' + t.who : null].filter(Boolean).join(', ');
      out += '- [' + (done[t.id]?'x':' ') + '] **' + t.id + '** ' + t.title + '  _(' + tags + ')_'
           + (t.note ? '\n      - ' + t.note : '') + '\n';
    });
    out += '\n';
  });
  out += '## Team & parties\n';
  PARTIES.forEach(p => { out += '- **' + p[0] + '** — ' + p[1] + ' — _' + p[3] + '_\n'; });
  return out;
}

function toast(msg){
  const el = document.getElementById('toast');
  el.textContent = msg; el.classList.add('show');
  clearTimeout(el._t); el._t = setTimeout(() => el.classList.remove('show'), 1800);
}

function setView(v){
  view = v;
  document.getElementById('view-epic').classList.toggle('on', v==='epic');
  document.getElementById('view-month').classList.toggle('on', v==='month');
  document.getElementById('view-epic').setAttribute('aria-selected', v==='epic');
  document.getElementById('view-month').setAttribute('aria-selected', v==='month');
  render();
}

function wire(){
  document.getElementById('board').addEventListener('change', e => {
    if (e.target.matches('input[type=checkbox]')) {
      const id = e.target.closest('.ticket').dataset.id;
      if (e.target.checked) done[id] = true; else delete done[id];
      saveState();
      if (hideDone) { render(); }
      else {
        e.target.closest('.ticket').classList.toggle('done', !!done[id]);
        const grp = e.target.closest('.group');
        const items = [...grp.querySelectorAll('.ticket')];
        grp.querySelector('.gcount').textContent = items.filter(x => done[x.dataset.id]).length + ' / ' + items.length;
        refreshStats();
      }
    }
  });
  document.getElementById('board').addEventListener('click', e => {
    const head = e.target.closest('.ghead');
    if (head) head.parentElement.classList.toggle('collapsed');
  });
  document.getElementById('view-epic').onclick = () => setView('epic');
  document.getElementById('view-month').onclick = () => setView('month');
  document.getElementById('f-crit').onchange = e => { filterCrit = e.target.checked; render(); };
  document.getElementById('f-hide').onchange = e => { hideDone = e.target.checked; render(); };
  document.getElementById('copy').onclick = async () => {
    const md = toMarkdown();
    try { await navigator.clipboard.writeText(md); toast('Copied as Markdown'); }
    catch(e){
      const ta = document.createElement('textarea'); ta.value = md; document.body.appendChild(ta);
      ta.select(); try { document.execCommand('copy'); toast('Copied as Markdown'); } catch(_){ toast('Copy failed'); }
      ta.remove();
    }
  };
  document.getElementById('reset').onclick = () => {
    if (confirm('Clear all ticks? This cannot be undone.')) { done = {}; saveState(); render(); toast('Ticks cleared'); }
  };
}

loadState();
buildRail();
wire();
render();
renderTeam();
