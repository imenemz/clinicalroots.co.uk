import {useState,type FormEvent} from 'react';
import {api,ApiError,message,saveAuth} from '../lib/api';
import type {AuthResponse,User} from '../lib/types';
import {PageTitle,ErrorBox} from '../components/Status';
export function Auth({signup,onAuth}:{signup:boolean;onAuth:(user:User)=>void}){
 const [error,setError]=useState(''),[busy,setBusy]=useState(false),[mfa,setMfa]=useState(false);
 const terms=import.meta.env.VITE_TERMS_URL, privacy=import.meta.env.VITE_PRIVACY_URL;
 const signupReady=!import.meta.env.PROD||!!(terms&&privacy);
 async function submit(e:FormEvent<HTMLFormElement>){e.preventDefault();if(busy||!signupReady&&signup)return;setError('');const f=new FormData(e.currentTarget);
 const email=String(f.get('email')).trim(),password=String(f.get('password'));
 if(signup&&password!==f.get('confirm')){setError('Passwords do not match.');return}
 if(signup&&f.get('terms')!=='on'){setError('Please accept the terms and privacy policy.');return}
 setBusy(true);
 try{const response=await api<AuthResponse>(signup?'/signup':'/login','POST',signup?{full_name:String(f.get('full_name')).trim(),username:String(f.get('username')).trim(),email,password,phone_number:String(f.get('phone')||'').trim(),accept_terms:true}:{email,password,mfa_code:String(f.get('mfa')||'').trim()});saveAuth(response);onAuth(response.user);}
 catch(e){if(e instanceof ApiError&&e.code==='mfa_required')setMfa(true);setError(message(e))}
 finally{setBusy(false)}
 }
 return <div className="auth-layout"><div><PageTitle eyebrow="YOUR LEARNING SPACE" title={signup?'Start growing your clinical knowledge.':'Welcome back.'} description={signup?'Create an account to keep your study activity together.':'Pick up exactly where you left off.'}/><div className="auth-art"><span>01</span><h2>Understand. Practice. Remember.</h2><p>Clinical notes, focused revision and a question bank designed around clinical reasoning.</p></div></div><form className="card form" onSubmit={submit}><h2>{signup?'Create account':'Sign in'}</h2><ErrorBox message={error}/>
 {signup&&<><label>Full name<input name="full_name" autoComplete="name" required maxLength={100}/></label><label>Username<input name="username" autoComplete="username" minLength={3} maxLength={30} pattern="[A-Za-z0-9_]+" required/></label></>}
 <label>Email address<input name="email" type="email" autoComplete="email" required maxLength={254}/></label>
 <label>Password<input name="password" type="password" autoComplete={signup?'new-password':'current-password'} minLength={signup?8:undefined} maxLength={128} required/></label>
 {signup&&<><label>Confirm password<input name="confirm" type="password" autoComplete="new-password" minLength={8} maxLength={128} required/></label><label>Phone number <span className="muted">(optional)</span><input name="phone" type="tel" autoComplete="tel" maxLength={30}/></label><label className="check"><input name="terms" type="checkbox" required/><span>I accept the {terms?<a href={terms} target="_blank" rel="noreferrer">Terms</a>:'Terms'} and {privacy?<a href={privacy} target="_blank" rel="noreferrer">Privacy Policy</a>:'Privacy Policy'}.</span></label>{(!terms||!privacy)&&<p className="muted small">Preview only: link the approved terms and privacy policy before public release.</p>}</>}
 {mfa&&<label>Authenticator or recovery code<input name="mfa" autoComplete="one-time-code" maxLength={64} required/></label>}
 <button type="submit" className="primary" disabled={busy||signup&&!signupReady}>{busy?'Please wait…':signup?'Create free account':'Sign in'}</button>
 <p className="small">{signup?'Already have an account?':'New to ClinicalRoots?'} <a href={signup?'#login':'#signup'}>{signup?'Sign in':'Create your account'}</a></p>
 </form></div>
}
