const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const el=(t,c,h)=>{const e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e};
const esc=s=>String(s).replace(/[&<>"]/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]));
const qs=new URLSearchParams(location.search);const STATIC=qs.get('static')==='1';if(STATIC)document.documentElement.dataset.static='1';
let lang=qs.get('lang')||localStorage.getItem('lang')||'en';let DATA=[];
const t=k=>I18N[lang][k]||I18N.en[k]||k;
function lb(src){const l=$('#lb');$('img',l).src=src;l.style.display='flex'}
$('#lb').onclick=()=>$('#lb').style.display='none';document.addEventListener('keydown',e=>{if(e.key==='Escape')$('#lb').style.display='none'});
const ICON={wa:'<svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 0 0-8.6 15L2 22l5.2-1.4A10 10 0 1 0 12 2zm5.2 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.2-4.6-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.8s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .5l-.3.5-.4.4c-.1.2-.3.3-.1.6.2.3.7 1.2 1.5 1.9 1 .9 1.9 1.2 2.2 1.3.3.1.4.1.6-.1l.8-1c.2-.3.4-.2.6-.1l1.9.9c.3.1.5.2.5.3.1.2.1.8-.1 1.4z"/></svg>',
fb:'<svg viewBox="0 0 24 24"><path d="M22 12a10 10 0 1 0-11.6 9.9v-7H7.9V12h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.5h-1.3c-1.2 0-1.6.8-1.6 1.6V12h2.8l-.4 2.9h-2.4v7A10 10 0 0 0 22 12z"/></svg>',
mail:'<svg viewBox="0 0 24 24"><path d="M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zm9 7.2L4.5 7.2V7L12 12.6 19.5 7v.2z"/></svg>',
tel:'<svg viewBox="0 0 24 24"><path d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.2 11 11 0 0 0 3.5.6 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.2.2 2.4.6 3.5a1 1 0 0 1-.2 1z"/></svg>'};
function contacts(){const c=$('#contacts');c.innerHTML='';const S=window.SITE||{};
 const add=(h,ic,label,ext)=>{if(!h)return;const a=el('a','btn',ICON[ic]+'<span>'+esc(label)+'</span>');a.href=h;if(ext){a.target='_blank';a.rel='noopener'}c.appendChild(a)};
 add(S.whatsapp&&'https://wa.me/'+S.whatsapp,'wa',t('c_wa'),1);add(S.phone&&'tel:'+S.phone,'tel',t('c_call'));add(S.email&&'mailto:'+S.email,'mail',t('c_mail'));add(S.facebook,'fb',t('c_fb'),1);
 const l=el('div','loc',esc(t('c_loc')));c.appendChild(l)}
function render(){
 document.documentElement.lang=lang;document.documentElement.dir=lang==='ar'?'rtl':'ltr';document.title=t('title');
 $$('[data-i18n]').forEach(n=>n.textContent=t(n.dataset.i18n));$('#langbtn').textContent=t('lang');
 const ar=lang==='ar';$('#chips').innerHTML='';$('#caselist').innerHTML='';
 DATA.forEach((s,i)=>{const id='sec'+i;const nm=ar&&SECS_AR[s.title]?SECS_AR[s.title]:[s.title,s.sub];
  const chip=el('a',null,esc(ar?nm[0]:s.title.replace(' Section','')));chip.href='#'+id;$('#chips').appendChild(chip);
  const sec=el('div','spec');sec.id=id;const h=el('div','head',`<h2>${esc(nm[0])}</h2><div class="rule"></div><div class="subt">${esc(nm[1])}</div>`);sec.appendChild(h);
  const grid=el('div','cases');
  s.cases.forEach(c=>{const tr=ar&&CASES_AR[c.n];
   const card=el('article','case'+(c.rows.length>1||c.rows.some(r=>r.images.length>3)?' wide':''));card.id='case'+c.n;
   card.appendChild(el('h3',null,`<span class="n">${t('case')} ${c.n}</span>${esc(tr?tr[0]:c.title)}`));
   const d=tr?tr[1]:c.desc;if(d)card.appendChild(el('p','d',esc(d)));
   c.rows.forEach(r=>{const row=el('div','row');
    r.images.forEach((im,k)=>{const fg=el('figure');const ratio=(im.w/im.h);fg.style.setProperty('--ar',ratio.toFixed(3));fg.style.flex=ratio.toFixed(3)+' 1 0';const img=new Image();img.src=im.src;img.loading='lazy';img.width=im.w;img.height=im.h;img.alt=t('case')+' '+c.n;img.onclick=()=>lb(im.src);fg.appendChild(img);
     if(r.labels&&r.labels.length===r.images.length)fg.appendChild(el('figcaption',null,esc(ar?(LABELS_AR[r.labels[k]]||r.labels[k]):r.labels[k])));row.appendChild(fg)});
    const sumAr=r.images.reduce((a,i)=>a+i.w/i.h,0);row.style.maxWidth=Math.round(Math.min(1180,540*sumAr))+'px';
    card.appendChild(row);
    if(r.labels&&r.labels.length&&r.labels.length!==r.images.length)card.appendChild(el('p','note',esc(r.labels.map(x=>ar?(LABELS_AR[x]||x):x).join(' / '))));});
   grid.appendChild(card)});
  sec.appendChild(grid);$('#caselist').appendChild(sec)});
 certs();contacts();observe()}
let CERTS=[];
function certs(){const g=$('#certgrid');g.innerHTML='';$('#certnote').textContent='';
 const sec=$('#certificates'),nav=$('#secnav a[href="#certificates"]');
 if(!CERTS.length){sec.style.display='none';if(nav)nav.style.display='none';return}
 sec.style.display='';if(nav)nav.style.display='';
 CERTS.forEach(c=>{const d=el('div','cert real');const img=new Image();img.src='certificates/'+c.file;img.loading='lazy';img.alt=c.title;img.onclick=()=>lb(img.src);d.appendChild(img);
  d.appendChild(el('div',null,'<b>'+esc(c.title)+'</b><br>'+(c.issuer?esc(c.issuer):'')+(c.date?' &middot; '+esc(c.date):'')));g.appendChild(d)})}
let io;function observe(){if(STATIC){document.querySelectorAll('.reveal,.case,.spec .head').forEach(n=>n.classList.add('in'));return}if(io)io.disconnect();io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -6% 0px',threshold:.04});
 $$('.reveal,.case,.spec .head').forEach(n=>{if(!n.classList.contains('in'))io.observe(n)})}
function countUp(){if(STATIC){document.querySelectorAll('.stats b').forEach(b=>b.textContent=b.dataset.to);return}$$('.stats b').forEach(b=>{const to=+b.dataset.to;let s=null;const f=ts=>{s=s||ts;const p=Math.min((ts-s)/1100,1);b.textContent=Math.round(to*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(f)};requestAnimationFrame(f)})}
$('#burger').onclick=()=>$('#secnav').classList.toggle('open');$$('#secnav a').forEach(a=>a.onclick=()=>$('#secnav').classList.remove('open'));
$('#langbtn').onclick=()=>{lang=lang==='ar'?'en':'ar';localStorage.setItem('lang',lang);render()};
$('#themebtn').onclick=()=>{const n=document.documentElement.dataset.theme==='dark'?'light':'dark';document.documentElement.dataset.theme=n;localStorage.setItem('theme',n)};
addEventListener('scroll',()=>{const h=document.documentElement;$('#prog').style.transform='scaleX('+(h.scrollTop/(h.scrollHeight-h.clientHeight||1))+')'},{passive:true});
Promise.all([fetch('cases.json').then(r=>r.json()),fetch('certificates/certificates.json').then(r=>r.json()).catch(()=>[])]).then(([d,c])=>{DATA=d;CERTS=c;
 const total=d.reduce((a,s)=>a+s.cases.length,0);$('#n_cases').dataset.to=total;render();countUp()});
