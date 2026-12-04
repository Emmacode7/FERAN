'use client';
import {useEffect,useState} from 'react';
export default function ThemeToggle(){const[t,setT]=useState('light');
useEffect(()=>{setT(document.documentElement.dataset.theme==='dark'?'dark':'light')},[]);
const flip=()=>{const n=t==='dark'?'light':'dark';document.documentElement.dataset.theme=n;try{localStorage.setItem('theme',n)}catch(e){}setT(n)};
return(<button type="button" className="tg" role="switch" aria-checked={t==='dark'} aria-label="Dark mode" onClick={flip}><span className="tgk"/></button>)}
