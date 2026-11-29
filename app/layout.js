import './globals.css';
import ThemeToggle from '../components/ThemeToggle';
export const metadata={title:'FERAN — Sonoiki Emmanuel',description:'Portfolio of Sonoiki Emmanuel (FERAN). I turn ideas into things that work.',metadataBase:new URL('https://feran.dev')};
export const viewport={width:'device-width',initialScale:1,viewportFit:'cover'};
const nav=[['Work','/#work'],['Capabilities','/#capabilities'],['Journey','/#journey'],['About','/#about'],['Contact','/#contact']];
export default function Root({children}){return(<html lang="en" suppressHydrationWarning><head><script dangerouslySetInnerHTML={{__html:"try{document.documentElement.dataset.theme=localStorage.getItem('theme')||'light'}catch(e){document.documentElement.dataset.theme='light'}"}}/><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500&family=Mrs+Saint+Delafield&family=Space+Grotesk:wght@500;700&display=swap"/></head><body>
<header><div className="wrap"><a className="logo" href="/">FERAN<i>.</i></a><div className="hr"><nav aria-label="Main">{nav.map(([t,h])=><a key={t} href={h}>{t}</a>)}</nav><ThemeToggle/><details className="menu"><summary>Menu</summary><div>{nav.map(([t,h])=><a key={t} href={h}>{t}</a>)}</div></details></div></div></header>
{children}<footer><div className="wrap">FERAN. · I turn ideas into things that work. · © 2026 Sonoiki Emmanuel</div></footer></body></html>)}
