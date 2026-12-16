const d = window.PORTFOLIO;
const el = id => document.getElementById(id);
const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const safe = value => /^(https?:\/\/|mailto:|assets\/)/.test(value || '') ? esc(value) : '';
const link = (url, label, cls='text-link') => safe(url) ? `<a class="${cls}" href="${safe(url)}">${esc(label)}</a>` : '';
if (el('headline')) {
['headline','introduction','role','institution','location'].forEach(key => el(key).textContent = d[key]);
el('about-text').textContent = d.about;
el('profile-links').innerHTML = link(d.github,'GitHub') + link(d.linkedin,'LinkedIn') + link(d.cvUrl,'Download CV');
if (safe(d.portrait)) el('portrait').innerHTML = `<img src="${safe(d.portrait)}" alt="${esc(d.name)}" width="280" height="280">`;
el('research-list').innerHTML = d.research.map(r => `<article class="research-card"><div class="field-lines" aria-hidden="true"></div><p class="eyebrow">${esc(r.tag)}</p><h3>${esc(r.title)}</h3><p>${esc(r.description)}</p><div class="tags">${r.topics.map(t=>`<span>${esc(t)}</span>`).join('')}</div></article>`).join('');
}
const media = (item, kind) => `<div class="item-media">${safe(item.image) ? `<img src="${safe(item.image)}" alt="${esc(item.imageAlt || item.title)}" loading="lazy" width="640" height="400">` : `<div class="image-placeholder" role="img" aria-label="${esc(kind)} image placeholder"><span class="image-symbol" aria-hidden="true"></span><span>${esc(kind)} image</span><small>Coming soon</small></div>`}</div>`;
function publications(query='') {
 const rows = d.publications.filter(p => [p.title,p.authors,p.year,p.venue,p.status].join(' ').toLowerCase().includes(query.toLowerCase()));
 el('publication-list').innerHTML = rows.length ? rows.map(p=>`<article class="publication"><div class="pub-media">${media(p,'Publication')}<div class="pub-year">${esc(p.year)}</div></div><div><span class="status ${p.status==='In preparation'?'draft':''}">${esc(p.status)}</span><h3>${esc(p.title)}</h3><p>${esc(p.authors)}</p><p class="venue">${esc(p.venue)}</p>${p.note?`<p class="award-note">${esc(p.note)}</p>`:''}${link(p.url,p.doi ? 'DOI: '+p.doi : 'Read publication')}</div></article>`).join('') : '<p class="empty">No publications match your search.</p>';
}
if (el('publication-list')) {
publications(); el('publication-search').addEventListener('input', e=>publications(e.target.value));
}
if (el('project-list')) {
const categories = ['All',...new Set(d.projects.map(p=>p.category))];
el('project-filters').innerHTML = categories.map((c,i)=>`<button type="button" aria-pressed="${i===0}" data-category="${esc(c)}">${esc(c)}</button>`).join('');
}
function projects(category='All') {
 el('project-list').innerHTML = d.projects.filter(p=>category==='All'||p.category===category).map(p=>`<article class="project">${media(p,'Project')}<div class="project-meta"><span>${esc(p.category)}</span><span>${esc(p.date)}</span></div><h3>${esc(p.title)}</h3><p>${esc(p.summary)}</p><details><summary>Project details</summary><p>${esc(p.detail)}</p>${link(p.url,'View project')}</details></article>`).join('');
}
if (el('project-list')) {
projects(); el('project-filters').addEventListener('click', e=> {const b=e.target.closest('button');if(!b)return;el('project-filters').querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));projects(b.dataset.category);});
}
if (el('experience-list')) {
const timeline = rows => rows.map(r=>`<article class="timeline"><p class="date">${esc(r.date)}</p><h3>${esc(r.title)}</h3><p class="organization">${esc(r.organization)}</p><p>${esc(r.description)}</p></article>`).join('');
el('experience-list').innerHTML=timeline(d.experience); el('education-list').innerHTML=timeline(d.education);
el('skills-list').innerHTML=d.skills.map(s=>`<article><h3>${esc(s.title)}</h3><p>${esc(s.items)}</p></article>`).join('');
['awards','service','memberships'].forEach(k=>el(k+'-list').innerHTML=d[k].map(s=>`<li>${esc(s)}</li>`).join(''));
if(d.news.length){el('news').hidden=false;el('news-list').innerHTML=d.news.map(n=>`<article class="timeline"><p class="date">${esc(n.date)}</p><p>${esc(n.text)}</p>${link(n.url,'Read more')}</article>`).join('');}
el('contact-links').innerHTML=link('mailto:'+d.email,'Email me','button primary')+link(d.github,'GitHub','button')+link(d.linkedin,'LinkedIn','button');
}
el('year').textContent=new Date().getFullYear();el('updated').textContent='Updated '+d.updated;
el('menu').addEventListener('click',()=>{const open=el('menu').getAttribute('aria-expanded')!=='true';el('menu').setAttribute('aria-expanded',String(open));el('navigation').classList.toggle('open',open);});
el('navigation').addEventListener('click',e=>{if(e.target.closest('a')){el('menu').setAttribute('aria-expanded','false');el('navigation').classList.remove('open');}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){el('menu').setAttribute('aria-expanded','false');el('navigation').classList.remove('open');}});
