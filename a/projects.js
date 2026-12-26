(function(){
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],calm=matchMedia('(prefers-reduced-motion:reduce)').matches,fr=document.documentElement.lang=='fr';
const nf=n=>Math.round(n).toLocaleString('en-US').replace(/,/g,fr?'\u202f':','),usd=n=>fr?nf(n)+'\u00a0$':'$'+nf(n);
const nav=$('#nav'),mn=$('#mn'),bg=$('.bg'),menu=o=>{mn.classList.toggle('op',o);bg.setAttribute('aria-expanded',o)};
bg.onclick=()=>menu(!mn.classList.contains('op'));mn.onclick=()=>menu(false);addEventListener('keydown',e=>{if(e.key=='Escape')menu(false)});document.addEventListener('click',e=>{if(!nav.contains(e.target))menu(false)});
/* un bloc deja depasse (arrivee par une ancre) apparait aussi */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting||e.boundingClientRect.top<0){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});$$('.rv,.nm').forEach(e=>io.observe(e));
const mb=$('#mb'),end=$('#contact'),sec=$$('.tr li');
function mark(){const h=innerHeight;nav.classList.toggle('up',scrollY>40);mb.classList.toggle('sh',scrollY>h*.9&&end.getBoundingClientRect().top>h*.8);
 if(!matchMedia('(hover:hover)').matches)sec.forEach(l=>{const r=l.getBoundingClientRect(),c=(r.top+r.bottom)/2;l.classList.toggle('on',c>h*.36&&c<h*.52)})}
addEventListener('scroll',mark,{passive:true});addEventListener('resize',mark);mark();
/* hotels : semaine par semaine ; l'etat final est celui du HTML */
const B=[{at:80,wk:7,tot:21},{at:40,wk:3,tot:18}],T=$$('.bd').map(g=>$$('.rm',g)),N=[$('#n1'),$('#n2')];
const mix=(a,b,t)=>'rgb('+a.map((x,i)=>Math.round(x+(b[i]-x)*t))+')',C0=[243,250,242],CM=[196,226,207],C1=[11,80,56],col=w=>w<=3?mix(C0,CM,w/3):mix(CM,C1,(w-3)/4);
function week(w){B.forEach((b,k)=>{const done=Math.min(w,b.tot);T[k].forEach((r,i)=>{const s=Math.floor(i/b.at)*b.wk,c=Math.max(0,Math.min(b.wk,done-s));r.style.fill=col(c);r.classList.toggle('hot',c>0&&c<b.wk)});N[k].textContent=nf(Math.floor(done)*b.at*7)})}
if(!calm){week(0);const t0=performance.now()+900,D=7500;(function f(n){const w=Math.max(0,Math.min(21,(n-t0)/D*21));week(w);if(w<21)requestAnimationFrame(f)})(performance.now())}
/* feuille */
const r=$('#r'),o=$('#o');function calc(){const v=r.value*o.value/100,a=11760*v,b=5040*v;$('#or').textContent=usd(+r.value);$('#oo').textContent=o.value+(fr?'\u00a0%':'%');$('#l1').textContent=usd(a);$('#l2').textContent=usd(b);$('#t1').textContent=usd(6e6+a);$('#t2').textContent=usd(6e6+b);$('#gap').textContent=usd(a-b)}
r.oninput=o.oninput=calc;calc();
const fm=$('#fm'),ms=$('.ms'),say=(k,c)=>{ms.textContent=ms.dataset[k];ms.className='ms '+c};
fm.addEventListener('input',e=>e.target.classList.remove('bad'));
fm.addEventListener('submit',async e=>{e.preventDefault();const bad=$$('[required]',fm).filter(i=>{const b=!i.value.trim()||!i.checkValidity();i.classList.toggle('bad',b);i.setAttribute('aria-invalid',b);return b});if(bad.length){say('rq','ko');bad[0].focus();return}
 const f=new FormData(fm),b=$('button',fm),t=b.textContent;f.set('subject','Nisibis Partners: major project, '+f.get('company'));b.disabled=true;b.textContent=b.dataset.w;
 try{const r=await fetch(fm.action,{method:'POST',body:f,headers:{Accept:'application/json'}}),j=await r.json();if(!j.success)throw 0;fm.reset();say('ok','ok')}catch(_){say('ko','ko')}b.disabled=false;b.textContent=t});
})();
