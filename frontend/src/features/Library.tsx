import {useState} from 'react';
import {sanitizeRichText} from '../lib/sanitize';
import {useLoad} from '../lib/useLoad';
import type {Category,Note,NoteSummary} from '../lib/types';
import {ErrorBox,Loading,PageTitle} from '../components/Status';
function flatten(categories:Category[]):Category[]{return categories.flatMap(c=>[c,...flatten(c.children)])}
function CategoryList({cats,selected,onSelect}:{cats:Category[];selected:number|null;onSelect:(id:number)=>void}){return <ul className="categorical">{cats.map(c=><li key={c.id}><button className={selected===c.id?'selected':'quiet'} onClick={()=>onSelect(c.id)}>{c.name}</button>{c.children.length>0&&<CategoryList cats={c.children} selected={selected} onSelect={onSelect}/>}</li>)}</ul>}
export function Library({query='',highYield=false}:{query?:string;highYield?:boolean}){
 const tree=useLoad<Category[]>('/categories/tree');const notes=useLoad<NoteSummary[]>('/notes');const [selected,setSelected]=useState<number|null>(null),[search,setSearch]=useState(query);
 const roots=(tree.data||[]).filter(c=>highYield?c.name==='High-Yield':c.name!=='High-Yield');
 const visibleCats=flatten(roots);const parent=visibleCats.find(c=>c.id===selected);const allowed=new Set(flatten(parent?[parent]:roots).map(c=>c.id));
 const matches=(notes.data||[]).filter(n=>allowed.has(n.category_id)&&n.title.toLowerCase().includes(search.toLowerCase()));
 return <><PageTitle eyebrow="KNOWLEDGE LIBRARY" title={highYield?'High-yield revision':'Clinical notes'} description="Find focused explanations arranged by clinical area."/><ErrorBox message={tree.error||notes.error}/><div className="library-grid"><aside className="card"><h3>Categories</h3><button className="quiet" onClick={()=>setSelected(null)}>All categories</button><CategoryList cats={roots} selected={selected} onSelect={setSelected}/></aside><div><label className="search-label">Search notes<input type="search" value={search} onChange={e=>setSearch(e.target.value)} placeholder="Condition, topic or clinical concept"/></label>{notes.loading||tree.loading?<Loading/>:<div className="note-list">{matches.map(n=><a className="card note-row" key={n.id} href={'#note/'+n.id}><div><span className="eyebrow">{visibleCats.find(c=>c.id===n.category_id)?.name}</span><h3>{n.title}</h3></div><span className="badge">{n.access_level}</span></a>)}{!matches.length&&<div className="card muted">No matching notes.</div>}</div>}</div></div></>
}
export function NoteView({id}:{id:number}){
 const result=useLoad<Note>('/note/'+id);
 return <><a href="#library">← Back to library</a>{result.loading?<Loading/>:<ErrorBox message={result.error}/>}
 {result.data&&<article className="card reading"><span className="badge">{result.data.access_level}</span><h1>{result.data.title}</h1>{result.data.high_yield_glance&&<aside className="callout"><h3>At a glance</h3><div dangerouslySetInnerHTML={{__html:sanitizeRichText(result.data.high_yield_glance)}}/></aside>}<div className="rich-text" dangerouslySetInnerHTML={{__html:sanitizeRichText(result.data.content)}}/></article>}</>
}
