'use client';
import {useEffect} from 'react';
export default function Intro(){useEffect(()=>{
const d=document.documentElement,el=document.getElementById('intro');if(!el||!d.dataset.intro)return;
try{sessionStorage.setItem('intro','1')}catch(e){}
const n=document.getElementById('in-n');let done=false;const t0=performance.now(),D=1900;
const finish=()=>{if(done)return;done=true;n.textContent='100';el.style.setProperty('--p',100);setTimeout(()=>{d.dataset.introOut='1';setTimeout(()=>{delete d.dataset.intro;delete d.dataset.introOut},900)},220)};
const tick=t=>{if(done)return;const p=Math.min(1,(t-t0)/D),e=p<.5?2*p*p:1-Math.pow(-2*p+2,2)/2,v=Math.round(e*100);n.textContent=v;el.style.setProperty('--p',v);if(p<1)requestAnimationFrame(tick);else finish()};
requestAnimationFrame(tick);
const skip=()=>finish(),key=e=>{if(e.key==='Enter'||e.key===' '||e.key==='Escape')finish()};
el.addEventListener('click',skip);addEventListener('keydown',key);
return()=>removeEventListener('keydown',key)},[]);return null}
