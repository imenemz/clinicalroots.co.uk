/** Public, approved policy configuration. No credentials or draft content are bundled. */
function legalUrl(value:unknown):string|undefined {
  if(typeof value!=='string'||!value.trim()) return undefined;
  const url=value.trim();
  if(url.startsWith('/')&&!url.startsWith('//')&&!url.includes('\\')) return url;
  try {const parsed=new URL(url);return parsed.protocol==='https:'&&!parsed.username&&!parsed.password?parsed.href:undefined;}
  catch{return undefined;}
}
export const termsUrl=legalUrl(import.meta.env.VITE_TERMS_URL);
export const privacyUrl=legalUrl(import.meta.env.VITE_PRIVACY_URL);
export const termsVersion=String(import.meta.env.VITE_TERMS_VERSION||'').trim();
export const signupReady=!!(termsUrl&&privacyUrl&&termsVersion);
