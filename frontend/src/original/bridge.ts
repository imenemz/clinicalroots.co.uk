/** Compatibility seam for the not-yet-replaced rich note editor and content controller.
 *  Existing page actions stay explicitly named; no inline handler strings or eval.
 */
export function invokeLegacy(name:string,...args:unknown[]):unknown {
 const action=(window as unknown as Record<string,unknown>)[name];
 if(typeof action!=='function'){console.warn('ClinicalRoots action not ready:',name);return}
 try{
   const result=(action as (...args:unknown[])=>unknown)(...args);
   if(result instanceof Promise)result.catch((e:unknown)=>{console.error('ClinicalRoots action failed',name,e);window.alert(e instanceof Error?e.message:'Something went wrong. Please try again.')});
   return result;
 }catch(e){console.error('ClinicalRoots action failed',name,e);window.alert(e instanceof Error?e.message:'Something went wrong. Please try again.')}
}
export function event<T>(name:string,detail:T){window.dispatchEvent(new CustomEvent(name,{detail}));}
