(function(){
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],calm=matchMedia('(prefers-reduced-motion:reduce)').matches,cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),ez=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
/* menu */
const nav=$('#nav'),mn=$('#mn'),bg=$('.bg'),menu=o=>{mn.classList.toggle('op',o);bg.setAttribute('aria-expanded',o)};
bg.onclick=()=>menu(!mn.classList.contains('op'));mn.onclick=()=>menu(false);addEventListener('keydown',e=>{if(e.key=='Escape')menu(false)});document.addEventListener('click',e=>{if(!nav.contains(e.target))menu(false)});
/* apparitions */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -10% 0px'});$$('.rv,.nm').forEach(e=>io.observe(e));
/* defilement */
const st=$('#story'),big=$('.big'),[bl,bm,br]=$$('.big>i'),ph=$$('.ph li'),duo=$('#duo'),tk=$$('.tk i'),file=$('#file'),sp=$$('.sp li'),sec=$$('.tr li'),end=$('#contact'),mb=$('#mb'),hj=$('#ho .jx'),hp=$$('#ho .jx>i');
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
  bl.style.transform='translateX('+(27.65*(1-r2)*2.2368-gap*r2).toFixed(2)+'%) scale('+(1+(innerWidth<821?.5:0)*(1-r2)).toFixed(3)+')';
  br.style.transform='translateX('+(gap+(1-r2)*16).toFixed(2)+'%)';br.style.opacity=cl((r2-.5)/.45);bm.style.opacity=m;bm.style.transform='scale('+(.86+.14*m)+')';
  big.classList.toggle('on',p>.8);[[0,.31],[.31,.6],[.6,.9]].forEach(([u,v],i)=>tk[i].style.setProperty('--f',cl((p-u)/(v-u)).toFixed(3)));const a=p<.31?0:p<.6?1:2;ph.forEach((l,i)=>{l.classList.toggle('on',i==a);l.classList.toggle('was',i<a)});
  if(ready&&innerWidth>820){hj.style.transform='translateY('+(scrollY*.05).toFixed(1)+'px)';[7,13,7].forEach((k,i)=>{hp[i].style.animation='none';hp[i].style.transform='translate('+(cx*k).toFixed(2)+'px,'+(cy*k*.6).toFixed(2)+'px)'})}}
 if(Math.abs(tp-p)>.0004||Math.abs(mx-cx)>.004||Math.abs(my-cy)>.004)requestAnimationFrame(tick);else run=0}
if(calm)ph.forEach(l=>l.classList.add('on'));
addEventListener('scroll',mark,{passive:true});addEventListener('resize',mark);mark();
if(matchMedia('(hover:hover)').matches){addEventListener('pointermove',e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5;if(!run){run=1;requestAnimationFrame(tick)}},{passive:true});
 $$('.si').forEach(c=>c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect();c.style.setProperty('--mx',e.clientX-r.left+'px');c.style.setProperty('--my',e.clientY-r.top+'px')}))}

/* liquide : l'anneau est plein par defaut, on dessine le verre vide au-dessus de la surface */
const W=267,H=685,GX=17,GR=191,TOP=118,BOT=640,vi=new Image();
function liq(pm,goal){const c=document.createElement('canvas');c.width=W;c.height=H;c.className='lq';pm.insertBefore(c,$('u',pm));
 const g=c.getContext('2d');let l=0,v=0,s=0,sv=0,am=0,on=0,last=0;
 const wave=(x,t,k)=>{const u=(x-GX)/(GR-GX);return BOT-(BOT-TOP)*l+s*(u-.5)+am*(Math.sin(u*4.6+t*2+k)*.78+Math.sin(u*7.8-t*2.7+k*1.7)*.22)};
 function draw(t){g.clearRect(0,0,W,H);if(l>.004){const p=(k,a)=>{g.beginPath();g.moveTo(GX-4,wave(GX-4,t,k)-a);for(let x=GX;x<=GR+4;x+=6)g.lineTo(x,wave(x,t,k)-a)};
   /* verre vide au-dessus de l'eau */
   g.save();p(0,0);g.lineTo(GR+4,0);g.lineTo(GX-4,0);g.closePath();g.clip();g.drawImage(vi,0,0,W,H);g.restore();
   /* fond de la surface, vu a travers le verre */
   g.save();g.globalCompositeOperation='source-atop';g.beginPath();for(let x=GX-4;x<=GR+4;x+=6)g.lineTo(x,wave(x,t,0)+1);for(let x=GR+4;x>=GX-4;x-=6)g.lineTo(x,wave(x,t,1.5)-13);g.closePath();g.fillStyle='rgba(74,160,126,.5)';g.fill();
   g.restore();
   /* menisque */
   g.save();g.beginPath();g.roundRect(GX+2,66,GR-GX-4,570,8);g.clip();p(0,0);g.lineWidth=1.9;g.strokeStyle='rgba(240,255,248,.85)';g.stroke();p(0,-4);g.lineWidth=4;g.strokeStyle='rgba(4,52,37,.2)';g.stroke();g.restore()}
  else g.drawImage(vi,0,0,W,H)}
 function step(n){if(!on)return;const dt=Math.min(.033,(n-last)/1000||.016);last=n;const e=goal(n);
  v+=((e-l)*16-v*7.6)*dt;l=cl(l+v*dt,0,1);sv+=(-s*46-sv*2.6+v*210)*dt;s+=sv*dt;am+=((2.6+Math.min(10,Math.abs(v)*15))*(l>.004&&1)-am)*Math.min(1,dt*3);
  draw(n/1000);requestAnimationFrame(step)}
 new IntersectionObserver(([e])=>{const o=e.isIntersecting;if(o&&!on){on=1;last=performance.now();requestAnimationFrame(step)}else if(!o)on=0}).observe(pm)}
if(!calm){vi.onload=()=>{const t0=performance.now();liq($('#ho .pm'),n=>n-t0>1750?1:0);liq($('.big .pm'),()=>cl((p-.74)/.17))};vi.src='/a/vide.webp'}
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
