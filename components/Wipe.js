'use client';
import {useEffect} from 'react';
import {W} from './wipemap';
export default function Wipe(){useEffect(()=>{
const d=document.documentElement,c=document.getElementById('curtain');if(!c||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
if(d.dataset.wipe){setTimeout(()=>{d.dataset.wipeOut='1';setTimeout(()=>{delete d.dataset.wipe;delete d.dataset.wipeOut},850)},380)}
const set=s=>{const w=W[s];d.style.setProperty('--wc',w[0]);d.style.setProperty('--wa',w[1]);d.style.setProperty('--wt','"'+w[2]+'"')};
const go=e=>{const a=e.target.closest&&e.target.closest('a[href]');if(!a||e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||a.target==='_blank'||a.hasAttribute('download'))return;
const u=new URL(a.href,location.href);if(u.origin!==location.origin)return;const p=u.pathname,m=p.match(/^\/work\/([^/]+)\/?$/),s=m?m[1]:(p==='/'?'home':null);if(!s||!W[s])return;
if(p===location.pathname)return;
e.preventDefault();set(s);c.classList.add('in');try{sessionStorage.setItem('wipe',s)}catch(x){}setTimeout(()=>{location.href=a.href},540)};
const ps=()=>c.classList.remove('in');document.addEventListener('click',go);addEventListener('pageshow',ps);
return()=>{document.removeEventListener('click',go);removeEventListener('pageshow',ps)}},[]);return null}
