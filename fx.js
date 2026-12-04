const $=s=>document.querySelector(s);
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches;

// ঘড়ি
setInterval(()=>$('#clock').textContent=new Date().toLocaleTimeString('bn-BD'),1000);

// টাইপিং
const line='জন্ম থেকে মৃত্যু — শেষ যাত্রাও হোক সম্মানের, স্বচ্ছ ও ডিজিটাল।';
const G=window.Intl&&Intl.Segmenter?[...new Intl.Segmenter('bn',{granularity:'grapheme'}).segment(line)].map(s=>s.segment):Array.from(line);
let k=0;(function t(){$('#type').textContent=G.slice(0,k++).join('');if(k<=G.length)setTimeout(t,RM?0:50)})();

// চুল্লির লাইভ তাপমাত্রা
const T=[1020,980,1000];
function heat(){document.querySelectorAll('.f').forEach((f,i)=>{
  T[i]=Math.max(820,Math.min(1190,T[i]+Math.round(Math.random()*18-9)));
  f.querySelector('.t').textContent=T[i].toLocaleString('bn-BD');
  f.querySelector('u').style.width=(T[i]-800)/4+'%';
})}
heat();setInterval(heat,1200);

// সংখ্যা
document.querySelectorAll('[data-n]').forEach(el=>{
  let i=0;const n=+el.dataset.n;
  const id=setInterval(()=>{el.textContent=(++i).toLocaleString('bn-BD');if(i>=n)clearInterval(id)},90);
});
const tick=()=>$('#wait').textContent=(20+Math.floor(Math.random()*15)).toLocaleString('bn-BD');
tick();setInterval(tick,4000);

// ফর্ম ও স্মৃতির দেয়াল
$('#form').addEventListener('submit',e=>{
  e.preventDefault();
  $('#msg').textContent='অনুরোধ গৃহীত হয়েছে (ডেমো)। শীঘ্রই ফোন করা হবে।';
  e.target.reset();
});
['রামকৃষ্ণ দাস','সুমিত্রা দেবী','অনিল ঘোষ','কমলা রায়','গোপাল মণ্ডল','মালতী সেন'].forEach(n=>{
  const d=document.createElement('div');
  d.innerHTML='<span class="d"></span>'+n;
  $('#wall').appendChild(d);
});

// স্ক্রল রিভিল
const io=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&e.target.classList.add('in')),{threshold:.15});
document.querySelectorAll('.rv').forEach(s=>io.observe(s));

// কালীর ৩D হেলে পড়া
addEventListener('pointermove',e=>{
  const k=$('#kali');
  k.style.setProperty('--dx',(e.clientX/innerWidth-.5).toFixed(2));
  k.style.setProperty('--dy',(e.clientY/innerHeight-.5).toFixed(2));
});

// বিদ্যুৎ চমক
function bolt(){
  const f=$('#flash');f.classList.remove('on');void f.offsetWidth;f.classList.add('on');
  setTimeout(bolt,6000+Math.random()*9000);
}
if(!RM)setTimeout(bolt,4000);

// ধোঁয়া ও অঙ্গার
const c=$('#fx'),x=c.getContext('2d');let W,H;
const rs=()=>{W=c.width=innerWidth;H=c.height=innerHeight};
addEventListener('resize',rs);rs();
const sp=document.createElement('canvas');sp.width=sp.height=128;
{const g=sp.getContext('2d'),r=g.createRadialGradient(64,64,0,64,64,64);
 r.addColorStop(0,'rgba(255,255,255,.5)');r.addColorStop(1,'rgba(255,255,255,0)');
 g.fillStyle=r;g.fillRect(0,0,128,128)}
const S=[],E=[];
const puff=(px,py)=>{if(S.length<110)S.push({x:px,y:py,s:26+Math.random()*34,a:.22,vx:Math.random()-.5,vy:-(.5+Math.random()*.9),g:.5+Math.random()*.6})};
const ember=()=>E.push({x:Math.random()*W,y:H+8,r:Math.random()*2+.5,v:Math.random()*.9+.3,a:Math.random()*.7+.2});
addEventListener('pointermove',e=>puff(e.clientX,e.clientY));
function loop(){
  x.clearRect(0,0,W,H);
  if(Math.random()<.45)puff(Math.random()*W,H+20);
  if(Math.random()<.25)ember();
  for(let i=S.length-1;i>=0;i--){
    const p=S[i];p.x+=p.vx+Math.sin(p.y/60)*.6;p.y+=p.vy;p.s+=p.g;p.a-=.0016;
    if(p.a<=0){S.splice(i,1);continue}
    x.globalAlpha=p.a;x.drawImage(sp,p.x-p.s,p.y-p.s,p.s*2,p.s*2);
  }
  x.globalAlpha=1;
  for(let i=E.length-1;i>=0;i--){
    const p=E[i];p.y-=p.v;p.x+=Math.sin(p.y/40)*.5;p.a-=.0012;
    if(p.y<-10||p.a<=0){E.splice(i,1);continue}
    x.fillStyle=`rgba(255,255,255,${p.a})`;x.beginPath();x.arc(p.x,p.y,p.r,0,7);x.fill();
  }
  requestAnimationFrame(loop);
}
if(!RM)loop();