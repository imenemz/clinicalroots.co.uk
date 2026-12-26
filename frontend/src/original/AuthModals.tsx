import {useEffect,useRef,useState,type FormEvent} from 'react';
import {api,ApiError,message,saveAuth} from '../lib/api';
import type {AuthResponse} from '../lib/types';
import {invokeLegacy} from './bridge';
import {termsUrl as terms,privacyUrl as privacy,termsVersion,signupReady} from '../lib/policy';

type Modal = 'login'|'signup'|'resend'|'forgot'|'verify'|'reset'|null;
export function AuthModals(){
 const [modal,setModal]=useState<Modal>(null),[busy,setBusy]=useState(false),[error,setError]=useState(''),[mfa,setMfa]=useState(false);
 const [notice,setNotice]=useState(''),[actionToken,setActionToken]=useState('');
 const lock=useRef(false),login=useRef<HTMLFormElement>(null),signup=useRef<HTMLFormElement>(null);
 function show(next:Modal){if(lock.current)return;setModal(next);setError('');setNotice('');setMfa(false);login.current?.reset();signup.current?.reset()}
 useEffect(()=>{
  const readLink=()=>{const hash=new URLSearchParams(location.hash.slice(1));const action=hash.get('account'), token=hash.get('token');
   if((action==='verify'||action==='reset')&&token){setActionToken(token);show(action);history.replaceState(null,'',location.pathname+location.search)}}
  readLink();window.addEventListener('hashchange',readLink);return()=>window.removeEventListener('hashchange',readLink)
 },[]);
 useEffect(()=>{const listener=(e:Event)=>show((e as CustomEvent<Modal>).detail);window.addEventListener('clinicalroots:auth-modal',listener);return()=>window.removeEventListener('clinicalroots:auth-modal',listener)},[]);
 async function submit(e:FormEvent<HTMLFormElement>,create:boolean){
  e.preventDefault();if(lock.current||(create&&!signupReady))return;
  const f=new FormData(e.currentTarget);const email=String(f.get('email')).trim();const password=String(f.get('password'));
  if(create&&password!==f.get('confirm')){setError('Passwords do not match.');return}
  if(create&&f.get('terms')!=='on'){setError('Please agree to the Terms of Service.');return}
  lock.current=true;setBusy(true);setError('');
  try{
   if(create){
    const response=await api<{message:string}>('/signup','POST',{full_name:String(f.get('full_name')).trim(),username:String(f.get('username')).trim(),email,password,accept_terms:true,terms_version:termsVersion});
    signup.current?.reset();setModal('login');setNotice(response.message);return;
   }
   const response=await api<AuthResponse>('/login','POST',{email,password,mfa_code:String(f.get('mfa')||'').trim()});
   saveAuth(response);login.current?.reset();signup.current?.reset();setModal(null);setMfa(false);invokeLegacy('completeReactAuth');
  }catch(e){if(e instanceof ApiError&&e.code==='mfa_required')setMfa(true);setError(message(e))}
  finally{lock.current=false;setBusy(false)}
 }
 async function submitAction(e:FormEvent<HTMLFormElement>){
  e.preventDefault();if(lock.current)return;
  const f=new FormData(e.currentTarget),password=String(f.get('password')||'');
  if(modal==='reset'&&password!==f.get('confirm')){setError('Passwords do not match.');return}
  const path=modal==='resend'?'/auth/resend-verification':modal==='forgot'?'/auth/request-password-reset':modal==='verify'?'/auth/verify-email':'/auth/reset-password';
  const email=String(f.get('email')||'').trim();
  lock.current=true;setBusy(true);setError('');setNotice('');
  try{
   const response=await api<{message:string}>(path,'POST',modal==='resend'||modal==='forgot'?{email}:{token:actionToken,password});
   setActionToken('');setModal('login');setNotice(response.message);
  }catch(e){setError(message(e))}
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
    {modal==='login'&&notice&&<p role="status" className="auth-field-help">{notice}</p>}
    {modal==='login'&&error&&<p role="alert" style={{color:'var(--danger)',marginBottom:'1rem'}}>{error}</p>}
    <div className="form-group"><button type="submit" className="btn btn-primary" style={{width:'100%'}} disabled={busy}>{busy?'Signing in…':'Login'}</button></div>
    <p className="auth-switch-text"><button type="button" className="auth-switch-button" onClick={()=>show('forgot')}>Forgot password?</button> · <button type="button" className="auth-switch-button" onClick={()=>show('resend')}>Resend verification</button></p>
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
    <label className="qb-check-row" style={{marginBottom:'1rem'}}><input type="checkbox" name="terms" required/> <span>I agree to the {terms?<a href={terms} target="_blank" rel="noopener noreferrer">Terms of Service</a>:'Terms of Service'}.</span></label>
    {privacy&&<p className="auth-field-help" style={{marginBottom:'1rem'}}>Read how we handle your information in our <a href={privacy} target="_blank" rel="noopener noreferrer">Privacy Notice</a>.</p>}
    {modal==='signup'&&error&&<p role="alert" style={{color:'var(--danger)',marginBottom:'1rem'}}>{error}</p>}
    {!signupReady&&<p className="auth-field-help">Registration will open when the approved legal policies are linked.</p>}
    <button type="submit" className="btn btn-primary auth-submit-btn" disabled={busy||!signupReady}>{busy?'Creating account…':'Create account'}</button>
    <p className="auth-switch-text">Already have an account? <button type="button" className="auth-switch-button" onClick={()=>show('login')}>Sign in</button></p>
   </form>
  </div>
 </div>
 {modal&&['resend','forgot','verify','reset'].includes(modal)&&<div className="modal" style={{display:'flex'}} onClick={e=>{if(e.target===e.currentTarget){setActionToken('');show(null)}}}>
  <div className="modal-content" role="dialog" aria-modal="true" aria-labelledby="accountActionTitle">
   <div className="modal-header"><h2 id="accountActionTitle">{modal==='resend'?'Resend verification':modal==='forgot'?'Reset password':modal==='verify'?'Verify your email':'Choose a new password'}</h2><button className="close-btn" type="button" onClick={()=>{setActionToken('');show(null)}}>&times;</button></div>
   <form key={modal} onSubmit={submitAction}>
    {(modal==='resend'||modal==='forgot')?<div className="form-group"><label htmlFor="accountEmail" className="form-label">Email</label><input id="accountEmail" name="email" type="email" autoComplete="email" className="form-input" maxLength={254} required/></div>:<div className="form-group"><label htmlFor="accountPassword" className="form-label">{modal==='verify'?'Your signup password':'New password'}</label><input id="accountPassword" name="password" type="password" className="form-input" autoComplete={modal==='verify'?'current-password':'new-password'} minLength={8} maxLength={128} required/></div>}
    {modal==='reset'&&<div className="form-group"><label className="form-label" htmlFor="newPasswordConfirm">Confirm new password</label><input id="newPasswordConfirm" name="confirm" type="password" className="form-input" autoComplete="new-password" minLength={8} maxLength={128} required/></div>}
    {error&&<p role="alert" style={{color:'var(--danger)'}}>{error}</p>}
    <button className="btn btn-primary auth-submit-btn" type="submit" disabled={busy}>{busy?'Please wait…':modal==='verify'?'Verify email':modal==='reset'?'Update password':'Send email'}</button>
    <p className="auth-switch-text"><button className="auth-switch-button" type="button" onClick={()=>{setActionToken('');show('login')}}>Back to sign in</button></p>
   </form>
  </div>
 </div>}
 </>
}
