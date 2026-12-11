(() => {
const profile=window.PORTFOLIO||{};
const theme=document.getElementById('theme');
function syncTheme(){const dark=document.documentElement.dataset.theme==='dark';theme.textContent=dark?'☀ Light':'☾ Dark';theme.setAttribute('aria-label',dark?'Switch to light mode':'Switch to dark mode');}
if(theme){syncTheme();theme.addEventListener('click',()=>{const next=document.documentElement.dataset.theme==='dark'?'light':'dark';document.documentElement.dataset.theme=next;try{localStorage.setItem('ak-theme',next)}catch(e){}syncTheme()});}
const menu=document.getElementById('menu'),nav=document.getElementById('navigation');
if(menu&&nav){function closeMenu(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false')}menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open))});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});}
document.querySelectorAll('.filter').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('.filter').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));document.querySelectorAll('.project').forEach(p=>p.hidden=b.dataset.filter!=='all'&&!p.dataset.category.split(' ').includes(b.dataset.filter))}));
const portrait=document.getElementById('portrait');if(profile.photo&&portrait){portrait.addEventListener('load',()=>portrait.hidden=false);portrait.src=profile.photo;}
if(profile.cv){document.querySelectorAll('[data-cv]').forEach(a=>{a.href=profile.cv;a.textContent='Download CV ↓';a.setAttribute('download','');});}
document.querySelectorAll('[data-email]').forEach(a=>{if(profile.email){a.href='mailto:'+profile.email;a.hidden=false;}else a.hidden=true;});
const links=document.getElementById('contact-links');if(links){for(const [label,url] of Object.entries(profile.links||{})){if(!url||!/^https:\/\//i.test(url))continue;if(Array.from(links.querySelectorAll('a')).some(a=>a.getAttribute('href')===url))continue;const a=document.createElement('a');a.className='btn';a.href=url;a.target='_blank';a.rel='noopener noreferrer';a.textContent=label+' ↗';links.append(a)}}
document.querySelectorAll('.year').forEach(e=>e.textContent=new Date().getFullYear());
document.querySelectorAll('[data-print]').forEach(b=>b.addEventListener('click',()=>window.print()));
})();
