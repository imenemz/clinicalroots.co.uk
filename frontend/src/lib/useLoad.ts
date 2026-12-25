import {useEffect,useState} from 'react';
import {api,message} from './api';
export function useLoad<T>(path:string|null){
 const [state,setState]=useState<{data:T|null;error:string;loading:boolean}>({data:null,error:'',loading:!!path});
 useEffect(()=>{const controller=new AbortController();setState({data:null,error:'',loading:!!path});if(path)api<T>(path,'GET',undefined,controller.signal).then(data=>{if(!controller.signal.aborted)setState({data,error:'',loading:false})}).catch(e=>{if(!controller.signal.aborted)setState({data:null,error:message(e),loading:false})});return()=>controller.abort()},[path]);
 return state;
}
