'use client';
import {useEffect} from 'react';
export default function Behaviors(){useEffect(()=>{if(window.__fb)return;window.__fb=1;(function(){

const d=document,R=matchMedia('(prefers-reduced-motion:reduce)').matches;d.documentElement.classList.add('js');
if(!R){const sp=d.getElementById('splash'),pt=d.querySelector('.pt'),hr=d.querySelector('.hero');hr.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;const r=pt.getBoundingClientRect(),c=r.left+r.width/2;if(e.clientX>c){sp.style.transform='';return}const x=Math.max(-1.2,(e.clientX-c)/r.width),y=(e.clientY-(r.top+r.height/2))/r.height;sp.style.transform='translate('+(x*10)+'px,'+(y*8)+'px) rotate('+(x*1.2)+'deg)'});hr.addEventListener('pointerleave',()=>{sp.style.transform=''})}
d.querySelectorAll('.card').forEach(c=>{const b=c.querySelector('.ch');if(!b)return;const set=o=>{c.classList.toggle('open',o);b.setAttribute('aria-expanded',o)};c.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')set(true)});c.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse')set(false)});b.addEventListener('click',e=>{if(e.pointerType!=='mouse')set(!c.classList.contains('open'))})});
const T=[...d.querySelectorAll('[role=tab]')];T.forEach(t=>t.onclick=()=>T.forEach(x=>{x.setAttribute('aria-selected',x==t);d.getElementById(x.getAttribute('aria-controls')).hidden=x!=t}));
const tl=d.querySelector('.tl'),li=[...tl.children];function s(){const r=tl.getBoundingClientRect(),h=innerHeight*.7;tl.style.setProperty('--p',Math.min(1,Math.max(0,(h-r.top)/r.height)));li.forEach(l=>l.classList.toggle('on',l.getBoundingClientRect().top<h))}addEventListener('scroll',s,{passive:true});s();
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.08});d.querySelectorAll('.rv').forEach(x=>io.observe(x));
if(!R){const pt=d.querySelector('.pt'),hr=d.querySelector('.hero'),g=d.createElement('div'),h=d.createElement('div');g.className='fx g';g.style.webkitMaskImage=g.style.maskImage='url('+pt.querySelector('img').src+')';h.className='fx h';h.innerHTML='<span style="right:0;top:10%">&lt;/&gt;</span><span style="right:2%;top:30%">{ build }</span><span style="right:0;top:50%">01</span>';pt.append(g,h);hr.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;const r=pt.getBoundingClientRect();hr.classList.toggle('tx',e.clientX>r.left+r.width/2)});hr.addEventListener('pointerleave',()=>hr.classList.remove('tx'))}
d.getElementById('f').onsubmit=e=>{e.preventDefault();const f=new FormData(e.target);location.href='mailto:sonoikiemmanuel777@gmail.com?subject='+encodeURIComponent('Hello from '+f.get('n'))+'&body='+encodeURIComponent(f.get('m')+'\n\n'+f.get('e'))};

const fi=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){const t=e.target;t.classList.add('in');setTimeout(()=>{t.style.transitionDelay=''},1600);fi.unobserve(t)}}),{threshold:.12,rootMargin:'0px 0px -6% 0px'});
const els=[...d.querySelectorAll('.hero>*,.lab,h2,.band>p,.band .g>*,.wrap>.g>*,[role=tablist],#p1,.tl li,.cta>*,.wrap>p')];
els.forEach(el=>{el.classList.add('fi');const sib=[...el.parentElement.children].filter(x=>els.includes(x));el.style.transitionDelay=(sib.indexOf(el)*90)+'ms';fi.observe(el)});
})()},[]);return null}
