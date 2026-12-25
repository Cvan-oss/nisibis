(function(){
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],calm=matchMedia('(prefers-reduced-motion:reduce)').matches,cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),ez=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
/* menu */
const nav=$('#nav'),mn=$('#mn'),bg=$('.bg'),menu=o=>{mn.classList.toggle('op',o);bg.setAttribute('aria-expanded',o)};
bg.onclick=()=>menu(!mn.classList.contains('op'));mn.onclick=()=>menu(false);addEventListener('keydown',e=>{if(e.key=='Escape')menu(false)});document.addEventListener('click',e=>{if(!nav.contains(e.target))menu(false)});
/* apparitions */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -10% 0px'});$$('.rv,.nm').forEach(e=>io.observe(e));
/* defilement */
const st=$('#story'),big=$('.big'),[bl,bm,br]=$$('.big>i'),ph=$$('.ph li'),duo=$('#duo'),sg=$$('.sg i'),file=$('#file'),sp=$$('.sp li'),sec=$$('.tr li'),end=$('#contact'),mb=$('#mb'),hj=$('#ho .jx'),hp=$$('#ho .jx>i');
let p=0,tp=0,mx=0,my=0,cx=0,cy=0,run=0,ready=0;setTimeout(()=>ready=1,2600);
function mark(){const h=innerHeight,y=scrollY;nav.classList.toggle('up',y>40);
 mb.classList.toggle('sh',y>h*.9&&end.getBoundingClientRect().top>h*.8);
 const s=st.getBoundingClientRect();tp=cl(-s.top/(s.height-h));
 const d=duo.getBoundingClientRect();duo.style.setProperty('--d',(1-ez(cl((h*.98-d.top)/(h*.5)))).toFixed(3));
 let n=0;sp.forEach((l,i)=>{if(l.getBoundingClientRect().top<h*.62)n=i+1});sp.forEach((l,i)=>l.classList.toggle('on',i==Math.max(0,n-1)));
 if(innerWidth>820&&!calm){file.dataset.n=n}else file.dataset.n=4;const k=+file.dataset.n;$$('.x',file).forEach(x=>x.classList.toggle('ok',k>=+x.dataset.at));
 if(!matchMedia('(hover:hover)').matches)sec.forEach(l=>{const r=l.getBoundingClientRect(),c=(r.top+r.bottom)/2;l.classList.toggle('on',c>h*.36&&c<h*.52)});
 if(!run){run=1;requestAnimationFrame(tick)}}
function tick(){p+=(tp-p)*.14;cx+=(mx-cx)*.08;cy+=(my-cy)*.08;
 if(!calm){const g=innerWidth<821?5:11,r2=ez(cl((p-.24)/.2)),dock=ez(cl((p-.56)/.26)),m=ez(cl((p-.52)/.14)),gap=g*(1-dock);
  /* le premier module est centre, puis laisse la place au second */
  bl.style.transform='translateX('+(27.65*(1-r2)*2.2368-gap*r2).toFixed(2)+'%) scale('+(1+(innerWidth<821?.75:.12)*(1-r2)).toFixed(3)+')';
  br.style.transform='translateX('+(gap+(1-r2)*16).toFixed(2)+'%)';br.style.opacity=cl((r2-.5)/.45);bm.style.opacity=m;bm.style.transform='scale('+(.86+.14*m)+')';
  big.classList.toggle('on',p>.8);[[0,.37],[.37,.64],[.64,.9]].forEach(([u,v],i)=>sg[i].style.setProperty('--f',cl((p-u)/(v-u)).toFixed(3)));const a=p<.37?0:p<.64?1:2;ph.forEach((l,i)=>{l.classList.toggle('on',i==a);l.classList.toggle('was',i<a)});
  if(ready&&innerWidth>820){hj.style.transform='translateY('+(scrollY*.05).toFixed(1)+'px)';[7,13,7].forEach((k,i)=>{hp[i].style.animation='none';hp[i].style.transform='translate('+(cx*k).toFixed(2)+'px,'+(cy*k*.6).toFixed(2)+'px)'})}}
 if(Math.abs(tp-p)>.0004||Math.abs(mx-cx)>.004||Math.abs(my-cy)>.004)requestAnimationFrame(tick);else run=0}
if(calm)ph.forEach(l=>l.classList.add('on'));
addEventListener('scroll',mark,{passive:true});addEventListener('resize',mark);mark();
if(matchMedia('(hover:hover)').matches){addEventListener('pointermove',e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5;if(!run){run=1;requestAnimationFrame(tick)}},{passive:true});
 $$('.si').forEach(c=>c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect();c.style.setProperty('--mx',e.clientX-r.left+'px');c.style.setProperty('--my',e.clientY-r.top+'px')}))}
/* formulaire */
const fm=$('#fm'),ml=$('#ml'),ms=$('.ms'),rd=$$('[name=profile]',fm),lab=()=>ml.textContent=ml.dataset[rd[0].checked?'s':'o'];rd.forEach(r=>r.onchange=lab);
$$('[data-who]').forEach(a=>a.addEventListener('click',()=>{rd[a.dataset.who=='s'?0:1].checked=true;lab()}));
const say=(k,c)=>{ms.textContent=ms.dataset[k];ms.className='ms '+c};
fm.addEventListener('input',e=>e.target.classList.remove('bad'));
fm.addEventListener('submit',async e=>{e.preventDefault();const bad=$$('[required]',fm).filter(i=>{const b=!i.value.trim()||!i.checkValidity();i.classList.toggle('bad',b);i.setAttribute('aria-invalid',b);return b});if(bad.length){say('rq','ko');bad[0].focus();return}
 const f=new FormData(fm),b=$('button',fm),t=b.textContent;f.set('subject','Nisibis Partners: '+f.get('profile')+', '+f.get('company'));
 if(!f.get('access_key')){say('ml','');location.href='mailto:contact@nisibispartners.com?subject='+encodeURIComponent(f.get('subject'))+'&body='+encodeURIComponent(f.get('message')+'\n\n'+f.get('name')+'\n'+f.get('company')+'\n'+f.get('email'));return}
 b.disabled=true;b.textContent=b.dataset.w;
 try{const r=await fetch(fm.action,{method:'POST',body:f,headers:{Accept:'application/json'}}),j=await r.json();if(!j.success)throw 0;fm.reset();lab();say('ok','ok')}catch(_){say('ko','ko')}b.disabled=false;b.textContent=t});
})();
