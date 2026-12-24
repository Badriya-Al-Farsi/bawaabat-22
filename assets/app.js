'use strict';
const q=document.querySelector('#q'),cards=[...document.querySelectorAll('.card')],empty=document.querySelector('#empty'),clearSearch=document.querySelector('#clearSearch'),resultCount=document.querySelector('#resultCount');
const normalize=t=>t.toLowerCase().normalize('NFKD').replace(/[أإآٱ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/[\u064B-\u065F\u0670\u0640]/g,'').replace(/\s+/g,' ').trim();
function filterCards(){
  const input=normalize(q.value);
  let n=0;
  cards.forEach(c=>{const match=input.split(' ').every(word=>normalize(c.dataset.name).includes(word));c.hidden=!match;if(match)n++});
  empty.hidden=n!==0;clearSearch.hidden=!q.value;
  resultCount.textContent=input?'نتائج البحث: '+n+' من '+cards.length+' قسمًا':'عرض جميع الأقسام الـ'+cards.length;
}
function resetSearch(){q.value='';filterCards();q.focus()}
q.addEventListener('input',filterCards);
clearSearch.addEventListener('click',resetSearch);
document.querySelector('#resetSearch').addEventListener('click',resetSearch);
const themeToggle=document.querySelector('#themeToggle'),themeIcon=document.querySelector('#themeIcon'),themeLabel=document.querySelector('#themeLabel');
const moon='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M20 15.1A9 9 0 1 1 8.9 4a7 7 0 0 0 11.1 11.1Z"/></svg>';
const sun='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19M5 19l1.4-1.4M17.6 6.4 19 5"/></svg>';
function applyTheme(theme,save=false){document.documentElement.dataset.theme=theme;themeIcon.innerHTML=theme==='dark'?sun:moon;themeLabel.textContent=theme==='dark'?'الوضع النهاري':'الوضع الليلي';themeToggle.setAttribute('aria-label',themeLabel.textContent);themeToggle.setAttribute('aria-pressed',theme==='dark'?'true':'false');if(save){try{localStorage.setItem('schoolPortalTheme',theme)}catch{}}}
applyTheme(document.documentElement.dataset.theme==='dark'?'dark':'light');themeToggle.addEventListener('click',()=>applyTheme(document.documentElement.dataset.theme==='dark'?'light':'dark',true));
document.querySelector('#backToTop').addEventListener('click',e=>{e.preventDefault();window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})});
filterCards();
