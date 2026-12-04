import fs from 'fs';import Tilt from '../../../components/Tilt';import path from 'path';
const dir=path.join(process.cwd(),'content/projects');
const all=()=>fs.readdirSync(dir).filter(f=>f.endsWith('.json')).map(f=>JSON.parse(fs.readFileSync(path.join(dir,f),'utf8')));
export const dynamicParams=false;
export function generateStaticParams(){return all().map(p=>({slug:p.slug}))}
export async function generateMetadata({params}){const {slug}=await params;const p=all().find(x=>x.slug===slug);return{title:p.title,description:p.description}}
export default async function Page({params}){const {slug}=await params;const p=all().find(x=>x.slug===slug);
return(<div className={'cs'+(p.theme?' theme-'+p.theme:'')}>{p.theme==='osmi'&&<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,600;0,700;1,600&display=swap" precedence="default"/>}{p.theme&&<Tilt/>}<main><div className="wrap"><div className="hd">{p.logo&&<img className="brand" src={p.logo} alt={p.logoAlt||''}/>}<p className="tag">{p.tag}</p><h1>{p.h1}</h1><p className="s">{p.subtitle}</p><div className="facts">{p.facts.map(f=>(<div key={f.label}><small>{f.label}</small><b dangerouslySetInnerHTML={{__html:f.html}}/></div>))}</div></div>
{p.sections.map(s=>(<section key={s.label}><p className="lab">{s.label}</p><h2>{s.title}</h2><div dangerouslySetInnerHTML={{__html:s.html}}/></section>))}</div></main></div>)}
