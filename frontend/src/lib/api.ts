import type {AuthResponse, User} from './types';
const base = import.meta.env.DEV ? '/api' : 'https://imeneee.pythonanywhere.com/api';
export class ApiError extends Error {constructor(public status:number, public code:string|undefined, message:string){super(message);this.name='ApiError'}}
export const getToken=()=>sessionStorage.getItem('jwt');
export function saveAuth(auth:AuthResponse){sessionStorage.setItem('jwt',auth.token);sessionStorage.setItem('user',JSON.stringify(auth.user));}
export function clearAuth(){sessionStorage.removeItem('jwt');sessionStorage.removeItem('user');}
export function updateUser(user:User){sessionStorage.setItem('user',JSON.stringify(user))}
export async function api<T>(path:string,method='GET',body?:unknown,signal?:AbortSignal):Promise<T>{
  if(!path.startsWith('/') || path.startsWith('//') || path.split('?')[0].includes('..')) throw new Error('Invalid API path');
  const headers:Record<string,string>={};
  if(body!==undefined)headers['Content-Type']='application/json';
  const token=getToken();
  if(token)headers.Authorization='Bearer '+token;
  let response:Response;
  try {response=await fetch(base+path,{method,headers,body:body===undefined?undefined:JSON.stringify(body),signal,cache:'no-store',redirect:'error'});}
  catch(e){if(e instanceof DOMException&&e.name==='AbortError')throw e;throw new Error('Cannot reach ClinicalRoots. Please check your connection and try again.')}
  const data=await response.json().catch(()=>({}));
  if(!response.ok){
    if(response.status===401&&token&&path!=='/login'&&path!=='/signup'){clearAuth();window.dispatchEvent(new Event('clinicalroots:expired'))}
    throw new ApiError(response.status,data.code,data.message||'Request failed ('+response.status+').');
  }
  return data as T;
}
export function message(e:unknown){return e instanceof Error?e.message:'Something went wrong.'}
