'use client';
import {useEffect} from 'react';
export default function Behaviors(){useEffect(()=>{if(window.__fb)return;window.__fb=1;(function(){

const d=document,R=matchMedia('(prefers-reduced-motion:reduce)').matches;d.documentElement.classList.add('js');
(function(){const pt=d.querySelector('.pt'),hr=d.querySelector('.hero');if(!pt||!hr)return;
const cw=d.querySelector('.script');if(cw&&!cw.dataset.w){const t=cw.textContent;cw.dataset.w=1;cw.innerHTML='<span class="sr">'+t+'</span>'+[...t].map((c,i)=>'<span aria-hidden="true" style="--i:'+i+'">'+c+'</span>').join('')}
if(R)return;
const g=d.createElement('div'),h=d.createElement('div');g.className='fx g';g.style.webkitMaskImage=g.style.maskImage='url('+pt.querySelector('img').src+')';h.className='fx h';h.innerHTML='<span style="right:0;top:10%">&lt;/&gt;</span><span style="right:2%;top:30%">{ build }</span><span style="right:0;top:50%">01</span>';pt.append(g,h);
let tm;const set=s=>{hr.classList.toggle('cx',s==='c');hr.classList.toggle('tx',s==='t')};
const side=e=>{const r=pt.getBoundingClientRect();return e.clientX<r.left+r.width/2?'c':'t'};
hr.addEventListener('pointermove',e=>{if(e.pointerType==='mouse')set(side(e))});
hr.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse')set('')});
hr.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'||e.target.closest('a,button,.id'))return;set(side(e));clearTimeout(tm);tm=setTimeout(()=>set(''),3400)});
if(matchMedia('(hover:none)').matches)setTimeout(()=>{set('c');tm=setTimeout(()=>{set('t');tm=setTimeout(()=>set(''),2600)},2600)},1500)})();
const CH=matchMedia('(hover:hover) and (pointer:fine)').matches;
d.querySelectorAll('.card').forEach(c=>{const b=c.querySelector('.ch');if(!b)return;const set=o=>{c.classList.toggle('open',o);b.setAttribute('aria-expanded',o)};
if(CH){c.addEventListener('pointerenter',()=>set(true));c.addEventListener('pointerleave',()=>set(false))}
b.addEventListener('click',e=>{if(CH&&e.detail>0)return;const o=!c.classList.contains('open');if(o&&!CH)d.querySelectorAll('.card.open').forEach(x=>{if(x!==c){x.classList.remove('open');x.querySelector('.ch').setAttribute('aria-expanded',false)}});set(o)})});
const T=[...d.querySelectorAll('[role=tab]')];T.forEach(t=>t.onclick=()=>T.forEach(x=>{x.setAttribute('aria-selected',x==t);d.getElementById(x.getAttribute('aria-controls')).hidden=x!=t}));
const tl=d.querySelector('.tl'),li=[...tl.children];function s(){const r=tl.getBoundingClientRect(),h=innerHeight*.7;tl.style.setProperty('--p',Math.min(1,Math.max(0,(h-r.top)/r.height)));li.forEach(l=>l.classList.toggle('on',l.getBoundingClientRect().top<h))}addEventListener('scroll',s,{passive:true});s();
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.08});d.querySelectorAll('.rv').forEach(x=>io.observe(x));

d.getElementById('f').onsubmit=e=>{e.preventDefault();const f=new FormData(e.target);location.href='mailto:sonoikiemmanuel777@gmail.com?subject='+encodeURIComponent('Hello from '+f.get('n'))+'&body='+encodeURIComponent(f.get('m')+'\n\n'+f.get('e'))};

const fi=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){const t=e.target;t.classList.add('in');setTimeout(()=>{t.style.transitionDelay=''},1600);fi.unobserve(t)}}),{threshold:.12,rootMargin:'0px 0px -6% 0px'});
const els=[...d.querySelectorAll('.hero>*,.lab,h2,.band>p,.band .g>*,.wrap>.g>*,[role=tablist],#p1,.tl li,.cta>*,.wrap>p')];
els.forEach(el=>{el.classList.add('fi');const sib=[...el.parentElement.children].filter(x=>els.includes(x));el.style.transitionDelay=(sib.indexOf(el)*90)+'ms';fi.observe(el)});
const nums=[...d.querySelectorAll('.n b[data-to]')];
const run=b=>{const v=+b.dataset.to,dec=+b.dataset.dec,suf=b.dataset.suf,t0=performance.now(),c=b.closest('.n');const tick=t=>{const p=Math.min(1,(t-t0)/1300),e=1-Math.pow(1-p,3);b.textContent=(v*e).toFixed(dec)+suf;if(p<1)requestAnimationFrame(tick);else c.classList.add('done')};requestAnimationFrame(tick)};
if(R){nums.forEach(b=>b.closest('.n').classList.add('done'))}else{nums.forEach(b=>{b.textContent='0'+b.dataset.suf});const no=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){run(e.target);no.unobserve(e.target)}}),{threshold:.6});nums.forEach(b=>no.observe(b))}
})()},[]);return null}
