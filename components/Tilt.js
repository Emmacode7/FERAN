'use client';
import {useEffect} from 'react';
export default function Tilt(){useEffect(()=>{
if(!matchMedia('(hover:hover) and (pointer:fine)').matches||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
const off=[];document.querySelectorAll('.facts>div,.sh figure').forEach(el=>{el.style.transition='transform .2s ease-out';
const mv=e=>{const r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;el.style.transform='perspective(800px) rotateX('+(-y*8)+'deg) rotateY('+(x*8)+'deg)'};
const lv=()=>{el.style.transform=''};el.addEventListener('pointermove',mv);el.addEventListener('pointerleave',lv);off.push(()=>{el.removeEventListener('pointermove',mv);el.removeEventListener('pointerleave',lv)})});
return()=>off.forEach(f=>f())},[]);return null}
