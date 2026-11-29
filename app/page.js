import fs from 'fs';import path from 'path';import Behaviors from '../components/Behaviors';
export default function Home(){const html=fs.readFileSync(path.join(process.cwd(),'content/home.html'),'utf8');return(<><main id="top" dangerouslySetInnerHTML={{__html:html}}/><Behaviors/></>)}
