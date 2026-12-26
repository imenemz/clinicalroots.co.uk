import {useState} from 'react';
import {useLoad} from '../lib/useLoad';
import type {SessionSummary} from '../lib/types';

type Counts={answered:number;correct:number};
type Topic=Counts&{module_id:number;module:string;topic_id:number|null;topic:string|null};
type History=SessionSummary&{flagged:number;modules:string|null};
type Dashboard={summary:Counts&{sessions:number;completed:number;active:number;flagged:number;unique_answered:number};topics:Topic[];activity:(Counts&{day:string})[];sessions:History[]};
export type ReviewFilter='all'|'incorrect'|'correct'|'flagged'|'unanswered';
const accuracy=(c:Counts)=>c.answered?Math.round(c.correct/c.answered*100):null;
const dateLabel=(date:string)=>new Date(date.slice(0,10)+'T12:00:00Z').toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric',timeZone:'UTC'});
function Metric({label,value}:{label:string;value:string|number}){return <div className="qb-result-stat"><strong>{value}</strong><span>{label}</span></div>}
function ScoreRow({title,counts}:{title:string;counts:Counts}){
 const pct=accuracy(counts);
 return <div className="qb-performance-row"><div className="qb-performance-row-top"><strong>{title}</strong><span>{counts.correct}/{counts.answered} ({pct===null?'—':pct+'%'})</span></div><div className="qb-performance-bar" role="progressbar" aria-label={title+' accuracy'} aria-valuenow={pct??0} aria-valuemax={100} aria-valuemin={0}><div className="qb-performance-fill" style={{width:(pct??0)+'%'}}/></div></div>
}
export function StudentDashboard({version,onNew,onPractice,onResume,onReview}:{version:number;onNew:()=>void;onPractice:(id:number)=>void;onResume:(token:string)=>void;onReview:(token:string,filter?:ReviewFilter)=>void}){
 const [attempt,setAttempt]=useState(0),[filter,setFilter]=useState<'all'|'active'|'completed'|'flagged'>('all'),[showCount,setShowCount]=useState(10);
 const data=useLoad<Dashboard>('/question-bank/dashboard?refresh='+version+'&retry='+attempt);
 const d=data.data;
 if(!d)return <section className="qb-config-section" aria-label="Your question bank dashboard"><h2>Your progress</h2>{data.error?<><p role="alert">{data.error}</p><button className="btn btn-secondary" onClick={()=>setAttempt(a=>a+1)}>Retry dashboard</button></>:<p role="status">Loading your saved progress…</p>}</section>;
 const s=d.summary;
 const moduleMap=new Map<number,Topic>();
 for(const t of d.topics){const row=moduleMap.get(t.module_id);if(row){row.answered+=t.answered;row.correct+=t.correct}else{moduleMap.set(t.module_id,{...t})}}
 const modules=[...moduleMap.values()].sort((a,b)=>(accuracy(a)??0)-(accuracy(b)??0)||b.answered-a.answered);
 const topics=[...d.topics].filter(t=>t.topic).sort((a,b)=>(accuracy(a)??0)-(accuracy(b)??0)||b.answered-a.answered);
 const weak=modules.find(m=>m.answered>=3&&(accuracy(m)??100)<70);
 const all=d.sessions.filter(h=>filter==='all'||(filter==='flagged'?h.flagged>0:h.status===filter));
 const recent=all.slice(0,showCount);
 const activity=d.activity.reduce((total,row)=>total+row.answered,0);
 return <section className="qb-config-section qb-student-dashboard" aria-label="Your question bank dashboard">
 <div className="qb-section-heading"><div><span className="qb-eyebrow">YOUR LEARNING</span><h2>Question bank dashboard</h2><p>Your saved performance across all sessions, including in-progress answers.</p></div><button className="btn btn-primary" onClick={onNew}>Build new session</button></div>
 <div className="qb-result-stat-grid"><Metric label="Answers submitted" value={s.answered}/><Metric label="Overall accuracy" value={accuracy(s)===null?'—':accuracy(s)+'%'}/><Metric label="Sessions completed" value={s.completed}/><Metric label="Questions flagged" value={s.flagged}/></div>
 <p className="qb-dashboard-note">{s.unique_answered} distinct questions answered · {s.active} active sessions. Accuracy counts submitted attempts only, including retries.</p>
 {!s.sessions?<div className="qb-results-section"><h3>Your journey starts here</h3><p>Complete your first questions to see performance and revision suggestions.</p><button className="btn btn-secondary" onClick={onNew}>Start practising</button></div>:<>
 {weak&&<div className="qb-results-section"><h3>Suggested revision: {weak.module}</h3><p>Your accuracy is {accuracy(weak)}% from {weak.answered} submitted attempts in this module.</p><button className="btn btn-secondary" onClick={()=>onPractice(weak.module_id)}>Practise this module</button></div>}
 <div className="qb-dashboard-columns">
 <section className="qb-results-section"><h3>Performance by module</h3>{modules.length?modules.map(m=><ScoreRow key={m.module_id} title={m.module} counts={m}/>):<p>Submit an answer to see module performance.</p>}</section>
 <section className="qb-results-section"><h3>Performance by topic</h3>{topics.length?topics.map(t=><ScoreRow key={t.module_id+':'+t.topic_id} title={t.module+' · '+t.topic} counts={t}/>):<p>Topic scores appear when you answer questions assigned to topics.</p>}</section>
 </div>
 <section className="qb-results-section"><h3>Recent activity</h3><p>{activity} answers submitted in the last 30 days (UTC).</p>{d.activity.length?<div className="qb-dashboard-days">{d.activity.map(a=><div key={a.day}><span>{dateLabel(a.day)}</span><strong>{a.answered}</strong><small>{accuracy(a)}% correct</small></div>)}</div>:<p>No recent activity yet.</p>}</section>
 <section className="qb-results-section"><h3>Saved sessions</h3><p>Resume your sessions or review your completed answers. Showing up to your 100 most recent sessions.</p><div className="qb-review-filters">{(['all','active','completed','flagged'] as const).map(f=><button key={f} aria-pressed={filter===f} onClick={()=>{setFilter(f);setShowCount(10)}}>{f==='active'?'In progress':f[0].toUpperCase()+f.slice(1)}</button>)}</div>
 {!recent.length&&<p>No sessions match this filter.</p>}{recent.map(h=><article key={h.session_token} className="qb-dashboard-history qb-performance-row"><div className="qb-performance-row-top"><strong>{h.status==='active'?'In progress':'Completed'} · {dateLabel(h.started_at)}</strong><span>{h.answered}/{h.total_questions} answered</span></div><p>{h.modules||'Question session'} · {h.flagged} flagged{h.status==='completed'?' · Score '+(h.total_questions?Math.round(h.correct/h.total_questions*100):0)+'%':''}</p><div className="qb-inline-actions">{h.status==='active'?<button className="btn btn-secondary" onClick={()=>onResume(h.session_token)}>Resume session</button>:<><button className="btn btn-secondary" onClick={()=>onReview(h.session_token)}>View results</button>{h.answered>h.correct&&<button className="qb-text-button" onClick={()=>onReview(h.session_token,'incorrect')}>Review mistakes</button>}{h.flagged>0&&<button className="qb-text-button" onClick={()=>onReview(h.session_token,'flagged')}>Review flagged</button>}</>}</div></article>)}
 {all.length>recent.length&&<button className="btn btn-secondary" onClick={()=>setShowCount(c=>c+10)}>Show more sessions</button>}</section>
 </>}
 </section>
}
