import {useEffect,useRef,useState,type FormEvent} from 'react';
import {api,ApiError,message,saveAuth} from '../lib/api';
import type {AuthResponse} from '../lib/types';
import {invokeLegacy} from './bridge';

type Modal = 'login'|'signup'|null;
const terms = import.meta.env.VITE_TERMS_URL;
const privacy = import.meta.env.VITE_PRIVACY_URL;
const signupReady=!import.meta.env.PROD||!!(terms&&privacy);
export function AuthModals(){
 const [modal,setModal]=useState<Modal>(null),[busy,setBusy]=useState(false),[error,setError]=useState(''),[mfa,setMfa]=useState(false);
 const lock=useRef(false),login=useRef<HTMLFormElement>(null),signup=useRef<HTMLFormElement>(null);
 function show(next:Modal){if(lock.current)return;setModal(next);setError('');setMfa(false);login.current?.reset();signup.current?.reset()}
 useEffect(()=>{const listener=(e:Event)=>show((e as CustomEvent<Modal>).detail);window.addEventListener('clinicalroots:auth-modal',listener);return()=>window.removeEventListener('clinicalroots:auth-modal',listener)},[]);
 async function submit(e:FormEvent<HTMLFormElement>,create:boolean){
  e.preventDefault();if(lock.current||(create&&!signupReady))return;
  const f=new FormData(e.currentTarget);const email=String(f.get('email')).trim();const password=String(f.get('password'));
  if(create&&password!==f.get('confirm')){setError('Passwords do not match.');return}
  if(create&&f.get('terms')!=='on'){setError('Please agree to the Terms of Service and acknowledge the Privacy Notice.');return}
  lock.current=true;setBusy(true);setError('');
  try{
   const response=await api<AuthResponse>(create?'/signup':'/login','POST',create
    ?{full_name:String(f.get('full_name')).trim(),username:String(f.get('username')).trim(),email,password,accept_terms:true}
    :{email,password,mfa_code:String(f.get('mfa')||'').trim()});
   saveAuth(response);login.current?.reset();signup.current?.reset();setModal(null);setMfa(false);invokeLegacy('completeReactAuth');
  }catch(e){if(e instanceof ApiError&&e.code==='mfa_required')setMfa(true);setError(message(e))}
  finally{lock.current=false;setBusy(false)}
 }
 return <>
 <div id="loginModal" className="modal" style={{display:modal==='login'?'flex':'none'}} onClick={e=>{if(e.target===e.currentTarget)show(null)}}>
  <div className="modal-content" role="dialog" aria-modal="true" aria-labelledby="loginTitle">
   <div className="modal-header"><h2 id="loginTitle">Sign in</h2><button className="close-btn" onClick={()=>show(null)} type="button">&times;</button>
    <p className="auth-switch-text">Don't have an account? <button type="button" className="auth-switch-button" onClick={()=>show('signup')}>Create an account</button></p></div>
   <form id="loginForm" ref={login} onSubmit={e=>submit(e,false)}>
    <div className="form-group"><label className="form-label" htmlFor="loginEmail">Email</label><input type="email" name="email" className="form-input" id="loginEmail" autoComplete="email" required/></div>
    <div className="form-group"><label className="form-label" htmlFor="loginPassword">Password</label><input type="password" name="password" className="form-input" id="loginPassword" autoComplete="current-password" required/></div>
    <div id="loginMfaBlock" className="form-group" hidden={!mfa}><label className="form-label" htmlFor="loginMfaCode">Authenticator or recovery code</label><input id="loginMfaCode" name="mfa" type="text" className="form-input" autoComplete="one-time-code" maxLength={80} required={mfa}/></div>
    {modal==='login'&&error&&<p role="alert" style={{color:'var(--danger)',marginBottom:'1rem'}}>{error}</p>}
    <div className="form-group"><button type="submit" className="btn btn-primary" style={{width:'100%'}} disabled={busy}>{busy?'Signing in…':'Login'}</button></div>
   </form>
  </div>
 </div>
 <div id="signupModal" className="modal" style={{display:modal==='signup'?'flex':'none'}} onClick={e=>{if(e.target===e.currentTarget)show(null)}}>
  <div className="modal-content auth-modal-content" role="dialog" aria-modal="true" aria-labelledby="signupTitle">
   <div className="modal-header"><div><h2 id="signupTitle">Create your account</h2><p className="auth-modal-subtitle">Save your Question Bank progress and performance.</p></div><button type="button" className="close-btn" onClick={()=>show(null)}>&times;</button></div>
   <form id="signupForm" ref={signup} onSubmit={e=>submit(e,true)}>
    <div className="form-group"><label className="form-label" htmlFor="signupFullName">Full name</label><input id="signupFullName" name="full_name" type="text" className="form-input" maxLength={100} autoComplete="name" required/></div>
    <div className="form-group"><label className="form-label" htmlFor="signupUsername">Username</label><input id="signupUsername" name="username" type="text" className="form-input" maxLength={30} minLength={3} pattern="[A-Za-z0-9_]+" autoComplete="username" required/></div>
    <div className="form-group"><label className="form-label" htmlFor="signupEmail">Email</label><input id="signupEmail" name="email" type="email" className="form-input" maxLength={254} autoComplete="email" required/></div>
    <div className="form-group"><label className="form-label" htmlFor="signupPassword">Password</label><input id="signupPassword" name="password" type="password" className="form-input" minLength={8} maxLength={128} autoComplete="new-password" required/><small className="auth-field-help">At least 8 characters.</small></div>
    <div className="form-group"><label className="form-label" htmlFor="signupPasswordConfirm">Confirm Password</label><input id="signupPasswordConfirm" name="confirm" type="password" className="form-input" minLength={8} maxLength={128} autoComplete="new-password" required/></div>
    <label className="qb-check-row" style={{marginBottom:'1rem'}}><input type="checkbox" name="terms" required/> <span>I agree to the {terms?<a href={terms} target="_blank" rel="noopener noreferrer">Terms of Service</a>:'Terms of Service'} and acknowledge the {privacy?<a href={privacy} target="_blank" rel="noopener noreferrer">Privacy Notice</a>:'Privacy Notice'}.</span></label>
    {modal==='signup'&&error&&<p role="alert" style={{color:'var(--danger)',marginBottom:'1rem'}}>{error}</p>}
    {!signupReady&&<p className="auth-field-help">Registration will open when the approved legal policies are linked.</p>}
    <button type="submit" className="btn btn-primary auth-submit-btn" disabled={busy||!signupReady}>{busy?'Creating account…':'Create account'}</button>
    <p className="auth-switch-text">Already have an account? <button type="button" className="auth-switch-button" onClick={()=>show('login')}>Sign in</button></p>
   </form>
  </div>
 </div>
 </>
}
