export function ErrorBox({message}:{message:string}){return message?<div className="notice error" role="alert">{message}</div>:null}
export function Loading(){return <p role="status" className="muted">Loading…</p>}
export function PageTitle({eyebrow,title,description}:{eyebrow:string;title:string;description:string}){return <div className="page-title"><span className="eyebrow">{eyebrow}</span><h1>{title}</h1><p>{description}</p></div>}
