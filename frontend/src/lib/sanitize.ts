import DOMPurify from 'dompurify';
const config={USE_PROFILES:{html:true},FORBID_TAGS:['iframe','object','embed','form','input','button','select','textarea','style','link','meta','base','template'],FORBID_ATTR:['id','name','srcset','formaction','ping','contenteditable'],ALLOW_DATA_ATTR:false,SANITIZE_NAMED_PROPS:true};
export function sanitizeRichText(html:string):string{
 const fragment=DOMPurify.sanitize(html||'',{...config,RETURN_DOM_FRAGMENT:true});
 if(!fragment)return "";
 for(const el of fragment.querySelectorAll('*')){
  const style=el.getAttribute('style');
  if(style&&/(?:url\s*\(|@import|expression\s*\(|behavior\s*:|\\|--|position\s*:|z-index)/i.test(style))el.removeAttribute('style');
  if(el.tagName==='IMG'){
   const src=el.getAttribute('src')||'';
   if(/^data:/i.test(src)&&!/^data:image\/(?:png|jpeg|gif|webp|bmp);base64,[a-z0-9+/=]+$/i.test(src))el.removeAttribute('src');
  }
  if(el.tagName==='A')el.setAttribute('rel','noopener noreferrer');
 }
 const container=document.createElement('div');container.appendChild(fragment);
 return DOMPurify.sanitize(container.innerHTML,config);
}
