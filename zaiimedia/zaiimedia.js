// ── Theme Toggle ────────────────────────────────────────
const html = document.documentElement;
const saved = localStorage.getItem('zaii-theme') || 'light';
html.setAttribute('data-theme', saved);
const lbl = document.getElementById('themeLabel');
if(lbl) lbl.textContent = saved === 'dark' ? 'Light' : 'Dark';

document.getElementById('themeToggle')?.addEventListener('click', () => {
  const cur = html.getAttribute('data-theme');
  const next = cur === 'dark' ? 'light' : 'dark';
  html.setAttribute('data-theme', next);
  localStorage.setItem('zaii-theme', next);
  const l = document.getElementById('themeLabel');
  if(l) l.textContent = next === 'dark' ? 'Light' : 'Dark';
});

// ── Nav scroll ──────────────────────────────────────────
const nav = document.getElementById('nav');
if(nav) window.addEventListener('scroll',()=>{nav.classList.toggle('scrolled',scrollY>40)});

// ── Pricing tabs ────────────────────────────────────────
function showTab(id){
  document.querySelectorAll('.pkg-section').forEach(s=>s.classList.remove('visible'));
  document.querySelectorAll('.ptab').forEach(t=>t.classList.remove('active'));
  const el = document.getElementById('tab-'+id);
  if(el) el.classList.add('visible');
  event.target.classList.add('active');
}

// ── FAQ accordion ───────────────────────────────────────
document.querySelectorAll('.faq-q').forEach(q=>{
  q.addEventListener('click',()=>{
    const item=q.parentElement;
    const open=item.classList.contains('open');
    document.querySelectorAll('.faq-item').forEach(i=>i.classList.remove('open'));
    if(!open)item.classList.add('open');
  });
});

// ── Scroll reveal ───────────────────────────────────────
const obs=new IntersectionObserver(entries=>{
  entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add('vis')});
},{threshold:0.08});
document.querySelectorAll('.reveal').forEach(el=>obs.observe(el));

// ── Counter animation ───────────────────────────────────
function animCount(el){
  const target=+el.dataset.target;
  let start=0;
  const dur=1800;
  const step=ts=>{
    if(!start)start=ts;
    const prog=Math.min((ts-start)/dur,1);
    const eased=1-Math.pow(1-prog,3);
    el.textContent=Math.floor(eased*target).toLocaleString('en-IN');
    if(prog<1)requestAnimationFrame(step);
    else el.textContent=target.toLocaleString('en-IN');
  };
  requestAnimationFrame(step);
}
const cobs=new IntersectionObserver(entries=>{
  entries.forEach(e=>{
    if(e.isIntersecting&&!e.target.dataset.counted){
      e.target.dataset.counted='1';
      animCount(e.target);
    }
  });
},{threshold:0.5});
document.querySelectorAll('.count-num').forEach(el=>cobs.observe(el));