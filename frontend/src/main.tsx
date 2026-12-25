import {useEffect,useState,type FormEvent} from 'react';
import {createRoot} from 'react-dom/client';
import type {User} from './lib/types';
import {api,clearAuth,getToken,updateUser} from './lib/api';
import {Auth} from './features/Auth';
import {Library, NoteView} from './features/Library';
import {QuestionBank,Practice,Results} from './features/QuestionBank';
import {AdminQuestions,AdminEditor} from './features/AdminQuestions';
import {PageTitle,Loading} from './components/Status';
import './style.css';

const route=()=>location.hash.replace(/^#\/?/,'')||'home';
function legacy(page:string){return 'legacy/index.html#'+page}
function Home({user}:{user:User|null}){
 const [query,setQuery]=useState('');
 function search(e:FormEvent){e.preventDefault();location.hash='library?'+encodeURIComponent(query)}
 return <><section className="hero"><div className="hero-copy"><span className="eyebrow">CONCEPT-FIRST MEDICAL LEARNING</span><h1>Deepen your roots.<br/><em>Grow your clinical practice.</em></h1><p>Understand the why behind every condition. Build the foundations to think and act clinically.</p><div className="hero-actions"><a className="primary button-link" href="#library">Explore the library →</a><a className="secondary button-link" href="#questions">Practice questions</a></div></div><div className="hero-art"><div className="art-ring"><img src="images/kitty-light.png" alt="ClinicalRoots illustration of a resting cat"/></div><div className="art-tag"><span>✦</span> Learn with confidence</div></div></section><form className="search-bar" onSubmit={search}><label htmlFor="home-search">Find a medical topic</label><div><input id="home-search" type="search" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search clinical notes, conditions, and procedures"/><button className="primary" type="submit">Search</button></div></form><div className="section-head"><div><span className="eyebrow">LEARN YOUR WAY</span><h2>Your clinical toolkit</h2></div><a href="#plans">Explore plans →</a></div><div className="feature-grid">{[
 {n:'01',icon:'✚',title:'Clinical library',text:'Browse medical, surgical and specialty notes.',href:'#library'},
 {n:'02',icon:'◎',title:'Question bank',text:'Practice single-best-answer questions and keep track of your progress.',href:'#questions'},
 {n:'03',icon:'ϟ',title:'High-yield revision',text:'Focus on the key clinical facts that matter most.',href:'#high-yield'},
 {n:'04',icon:'↗',title:'Study guide',text:'Get more out of your learning time.',href:legacy('guide')},
 {n:'05',icon:'✦',title:'AI tutor',text:'Explore the existing ClinicalRoots AI feature.',href:legacy('ai')},
 {n:'06',icon:'♡',title:'About ClinicalRoots',text:'Discover the platform and its approach to medical learning.',href:legacy('about')}
 ].map(f=><a className="card feature" key={f.title} href={f.href}><div className="section-head"><span className="feature-icon">{f.icon}</span><span className="muted small">{f.n}</span></div><h3>{f.title}</h3><p>{f.text}</p><span className="feature-arrow">Explore →</span></a>)}</div>{!user&&<section className="card join"><div><h2>Make your learning count.</h2><p>Build your study history and return to your saved sessions.</p></div><a className="primary button-link" href="#signup">Create an account</a></section>}</>
}
function Plans(){return <><PageTitle eyebrow="FIND YOUR FIT" title="Choose your ClinicalRoots plan" description="Start with the essentials and choose the learning experience that's right for you."/><div className="feature-grid">{[{name:'Free',price:'£0',items:['Free sample clinical notes','ClinicalRoots account','Preview the learning platform']},{name:'Standard',price:'£3.99',items:['Everything in Free','Standard clinical notes','Core medical learning library']},{name:'Premium',price:'£6.99',items:['Everything in Standard','High-yield revision notes','Question bank','AI tutor','AI ward rounds and clinics']}].map(plan=><article key={plan.name} className="card plan"><span className="eyebrow">{plan.name}</span><h2>{plan.price}</h2><ul>{plan.items.map(i=><li key={i}>{i}</li>)}</ul>{plan.name==='Free'?<a className="primary button-link" href="#signup">Create free account</a>:<p className="muted">Subscription checkout is not yet available.</p>}</article>)}</div></>}
function App(){
 const [page,setPage]=useState(route),[user,setUser]=useState<User|null>(null),[checking,setChecking]=useState(!!getToken()),[dark,setDark]=useState(localStorage.getItem('cr-theme')==='dark');
 useEffect(()=>{const handle=()=>{setPage(route());window.scrollTo(0,0)};window.addEventListener('hashchange',handle);const expired=()=>{setUser(null);location.hash='login'};window.addEventListener('clinicalroots:expired',expired);return()=>{window.removeEventListener('hashchange',handle);window.removeEventListener('clinicalroots:expired',expired)}},[]);
 useEffect(()=>{document.documentElement.dataset.theme=dark?'dark':'light';localStorage.setItem('cr-theme',dark?'dark':'light')},[dark]);
 useEffect(()=>{let active=true;if(getToken())api<User>('/me').then(u=>{if(active){setUser(u);updateUser(u)}}).catch(()=>{if(active){clearAuth();setUser(null)}}).finally(()=>{if(active)setChecking(false)});return()=>{active=false}},[]);
 function onAuth(u:User){setUser(u);location.hash=u.role==='admin'?'admin':'home'}
 function logout(){clearAuth();setUser(null);location.hash='home'}
 const base=page.split(/[/?]/)[0];let body;
 if(checking)body=<Loading/>;
 else if(base==='home')body=<Home user={user}/>;
 else if(base==='library')body=<Library key={page} query={page.includes('?')?decodeURIComponent(page.slice(page.indexOf('?')+1)):''}/>;
 else if(base==='high-yield')body=<Library key={page} highYield/>;
 else if(base==='note')body=<NoteView key={page} id={Number(page.split('/')[1])}/>;
 else if(base==='login'||base==='signup')body=<Auth key={base} signup={base==='signup'} onAuth={onAuth}/>;
 else if(base==='questions')body=<QuestionBank key={user?.id??'guest'} user={user}/>;
 else if(base==='session'||base==='results')body=user?(base==='session'?<Practice key={page} token={page.split('/')[1]}/>:<Results key={page} token={page.split('/')[1]}/>):<Auth signup={false} onAuth={u=>{setUser(u);location.hash=page}}/>;
 else if(base==='plans')body=<Plans/>;
 else if(base==='admin-questions'||base==='admin-question')body=user?.role==='admin'?(base==='admin-questions'?<AdminQuestions/>:<AdminEditor key={page} id={page.endsWith('/new')?null:Number(page.split('/')[1])}/>):<div className="notice">Administrator access is required.</div>;
 else if(base==='admin')body=user?.role==='admin'?<><PageTitle eyebrow="CONTENT MANAGEMENT" title="Admin workspace" description="Manage your clinical content and platform security."/><div className="feature-grid"><a className="card feature" href="#admin-questions"><h3>Question bank editor</h3><p>Create, publish, and edit questions in the React editor.</p>Manage questions →</a><a className="card feature" href={legacy('admin')}><h3>Notes & site administration</h3><p>Manage categories, content, site features and account security.</p>Open administration →</a><a className="card feature" href="#questions"><h3>Preview practice</h3><p>Test the student learning experience.</p>Open question bank →</a></div></>:<div className="notice">Administrator access is required. <a href="#login">Sign in</a></div>;
 else body=<PageTitle eyebrow="CLINICALROOTS" title="Page not found" description="Choose a section from the navigation."/>
 return <><header className="header"><div className="nav-wrap"><a className="brand" href="#home"><span className="brand-icon">✚</span>Clinical<span>Roots</span></a><nav aria-label="Main navigation"><a className={base==='home'?'current':''} href="#home">Home</a><a className={base==='library'?'current':''} href="#library">Library</a><a className={['questions','session','results'].includes(base)?'current':''} href="#questions">Question bank</a><a href="#high-yield">High-yield</a><a href={legacy('guide')}>Guide</a></nav><div className="account-actions"><button className="theme" onClick={()=>setDark(d=>!d)} aria-label="Toggle theme">{dark?'☀':'☾'}</button>{user?<><a href={user.role==='admin'?'#admin':'#questions'} className="profile">{user.role==='admin'?'Admin':'Account'}</a><button className="secondary" onClick={logout}>Sign out</button></>:<><a className="quiet" href="#login">Sign in</a><a className="primary button-link" href="#signup">Sign up</a></>}</div></div></header><main className="container" id="main">{body}</main><footer><div><a className="brand" href="#home">Clinical<span>Roots</span></a><p>Medical education, rooted in understanding.</p></div><div><a href="#library">Library</a><a href="#questions">Question bank</a><a href={legacy('about')}>About</a></div><small>© {new Date().getFullYear()} ClinicalRoots · For education, not individual clinical advice</small></footer></>
}
createRoot(document.getElementById('root')!).render(<App/>);
