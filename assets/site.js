'use strict';
(() => {
 const $=(s,el=document)=>el.querySelector(s), $$=(s,el=document)=>[...el.querySelectorAll(s)];
 const root=document.documentElement;
 try{const t=localStorage.getItem('cf-theme');if(t==='light'||t==='dark')root.dataset.theme=t;}catch{}
 $('.theme')?.addEventListener('click',()=>{const dark=root.dataset.theme?root.dataset.theme==='dark':matchMedia('(prefers-color-scheme:dark)').matches;root.dataset.theme=dark?'light':'dark';try{localStorage.setItem('cf-theme',root.dataset.theme)}catch{}});
 const progress=$('.progress');const update=()=>{const max=root.scrollHeight-innerHeight;if(progress)progress.style.width=(max>0?Math.min(100,Math.max(0,scrollY/max*100)):0)+'%'};addEventListener('scroll',update,{passive:true});addEventListener('resize',update);update();
 const cards=$$('[data-article]'), search=$('#search'), filters=$$('[data-topic][aria-pressed]');let topic='all';
 const filter=()=>{const q=(search?.value||'').trim().toLowerCase();let visible=0;cards.forEach(c=>{const show=(topic==='all'||c.dataset.topic===topic)&&c.dataset.search.toLowerCase().includes(q);c.hidden=!show;visible+=Number(show)});if($('#empty'))$('#empty').hidden=visible!==0;};search?.addEventListener('input',filter);filters.forEach(b=>b.addEventListener('click',()=>{topic=b.dataset.topic;filters.forEach(x=>x.setAttribute('aria-pressed',String(x===b)));filter()}));
 const toc=$('#toc');if(toc){$$('#article h2').forEach((h,i)=>{h.id=h.id||'section-'+(i+1);const a=document.createElement('a');a.href='#'+encodeURIComponent(h.id);a.textContent=h.textContent;toc.append(a)});}
 $$('[data-garbling]').forEach(el=>{const slider=$('input',el),p=$('output',el),bar=$('.bar span',el);if(!slider||!p||!bar)return;const render=()=>{const n=Number(slider.value),a=90-.8*n;p.textContent=n+'% → '+a.toFixed(1)+'%';bar.style.width=a+'%'};slider.addEventListener('input',render);render()});
 $$('form[data-quiz]').forEach(form=>{form.addEventListener('submit',e=>{e.preventDefault();const data=new FormData(form);const answers=[...data.entries()].map(([k,v])=>k+'：'+v).join('；');const target=$('.result',form);if(target)target.textContent='你的作答：'+answers+'。请将这些答案带回学习对话进行评估（本网站不会上传或保存答题数据）。';});});
})();
