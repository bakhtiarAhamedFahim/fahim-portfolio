async function loadPortfolioContent(){
  try{
    const r=await fetch('/api/content',{cache:'no-store'}); if(!r.ok) return;
    const d=await r.json(), p=d.profile||{};
    const set=(s,v)=>{const e=document.querySelector(s);if(e&&v)e.textContent=v};
    set('.logo', (p.shortName||'FAHIM')+'®');
    const heroTitle=document.querySelector('.hero h1');
    if(heroTitle && p.heroTitle){
      const words=p.heroTitle.trim().split(/\s+/);
      heroTitle.innerHTML=words.map((w,i)=>`<span class="${i===1?'stroke':i===words.length-1?'orange':'reveal-word'}">${escapeHTML(w)}</span>`).join(' ');
    }
    const intro=document.querySelector('.hero-sub');
    if(intro) intro.innerHTML=`I’m <b>${escapeHTML(p.name||'')}</b> — ${escapeHTML(p.headline||'')} ${escapeHTML(p.intro||'')}`;
    const aboutImg=document.querySelector('.photo-stage img'); if(aboutImg&&p.photo) aboutImg.src=p.photo;
    const aboutCopy=document.querySelector('.about-copy');
    if(aboutCopy){
      aboutCopy.innerHTML=`<p class="lead">“${escapeHTML(p.aboutLead||'')}”</p><p>${escapeHTML(p.about||'')}</p><div class="facts"><div class="fact"><small>EDUCATION</small><b>${escapeHTML(p.education||'')}</b></div><div class="fact"><small>LOCATION</small><b>${escapeHTML(p.location||'')}</b></div><div class="fact"><small>EMAIL</small><b>${escapeHTML(p.email||'')}</b></div><div class="fact"><small>AVAILABILITY</small><b>${escapeHTML(p.availability||'')}</b></div></div>`;
    }
    const skills=document.querySelector('.skills-grid');
    if(skills&&Array.isArray(d.skills)) skills.innerHTML=d.skills.map((x,i)=>`<article class="skill"><span>${String(i+1).padStart(2,'0')} / ${escapeHTML(x.category||'SKILL')}</span><h3>${escapeHTML(x.title||'')}</h3><p>${escapeHTML(x.description||'')}</p></article>`).join('');
    const work=document.querySelector('.work-list');
    if(work&&Array.isArray(d.projects)) work.innerHTML=d.projects.map((x,i)=>`<article class="work-item"><span class="num">${String(i+1).padStart(2,'0')}</span><div><h3>${escapeHTML(x.title||'')}</h3><p>${escapeHTML(x.description||'')}</p></div><span class="arrow">↗</span></article>`).join('');
    const experience=document.querySelector('.timeline');
    if(experience&&Array.isArray(d.experience)) experience.innerHTML=d.experience.map(x=>`<div class="timeline-item"><time>${escapeHTML(x.period||'')}</time><h3>${escapeHTML(x.role||'')}</h3><small>${escapeHTML(x.organization||'')}</small><p>${escapeHTML(x.description||'')}</p></div>`).join('');
    const certs=document.querySelector('.certs');
    if(certs&&Array.isArray(d.certifications)) certs.innerHTML=d.certifications.map(x=>`<div class="cert"><b>${escapeHTML(x.name||'')}</b><span>${escapeHTML(x.year||'')}</span></div>`).join('');
    const gallery=(d.achievements||[]).filter(x=>x.image);
    const blogs=(d.blogs||[]).filter(x=>x.status==='published');
    const root=document.querySelector('#cms-sections');
    if(root) root.innerHTML=`
      <section id="achievements"><div class="section-top"><div><div class="section-num">05 — MILESTONES</div><h2 class="section-title">Moments worth<br>remembering.</h2></div><p class="section-intro">Achievements, events and experiences from the journey.</p></div>
      <div class="cms-gallery">${gallery.length?gallery.map(x=>`<article class="cms-card"><img src="${safeURL(x.image)}" alt="${escapeHTML(x.alt||x.title||'Achievement photo')}"><div><small>${escapeHTML(x.date||'')}</small><h3>${escapeHTML(x.title||'')}</h3><p>${escapeHTML(x.description||'')}</p></div></article>`).join(''):'<p class="empty-note">Achievement photographs will appear here.</p>'}</div></section>
      <section id="journal"><div class="section-top"><div><div class="section-num">06 — NOTES & IDEAS</div><h2 class="section-title">The journal.</h2></div><p class="section-intro">Thoughts, technical notes and lessons from the field.</p></div>
      <div class="cms-blogs">${blogs.length?blogs.map(x=>`<article class="blog-row"><small>${escapeHTML(x.date||'')} · ${escapeHTML(x.category||'GENERAL')}</small><h3>${escapeHTML(x.title||'')}</h3><p>${escapeHTML(x.excerpt||'')}</p><a href="/blog/${encodeURIComponent(x.slug||'')}" class="blog-link">READ ARTICLE ↗</a></article>`).join(''):'<p class="empty-note">New articles will be published here.</p>'}</div></section>`;
    const email=document.querySelector('.contact p a[href^="mailto:"]'); if(email&&p.email){email.href='mailto:'+p.email;email.textContent=p.email}
    const phone=document.querySelector('.contact p a[href^="tel:"]'); if(phone&&p.phone){phone.href='tel:'+p.phone.replace(/[^\d+]/g,'');phone.textContent=p.phone}
    const title=document.querySelector('title'); if(title)title.textContent=(p.name||'Portfolio')+' — Beyond the Network';
  }catch(e){console.warn('Portfolio content could not be loaded',e)}
}
function escapeHTML(v){return String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function safeURL(v){return String(v||'').startsWith('/')?v:'#'}
loadPortfolioContent();