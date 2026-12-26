import {useEffect} from 'react';
import {createRoot} from 'react-dom/client';
import DOMPurify from 'dompurify';
import {Navigation} from './original/Navigation';
import {PlansPage,HomePage,HighYieldPage,LibraryPage,CategoryPage,SubcategoryPage,NotePage,GuidePage,AIPage,AboutPage} from './original/ContentPages';
import {AdminDashboard,AdminNotesPage,AddNotePage,AdminQuestionBankPage,QuestionEditorPage} from './original/AdminPages';
import {Footer} from './original/Footer';
import {AboutEditorModal,SubscriptionModal} from './original/Dialogs';
import {AuthModals} from './original/AuthModals';
import {QuestionFlow} from './original/QuestionFlow';
import '@fortawesome/fontawesome-free/css/all.min.css';
import './original/original.css';
function OriginalClinicalRoots(){
 useEffect(()=>{
  // The compatibility controller boots only after React renders the original page components.
  // Accounts and the student question bank have native React state; remaining existing note/admin
  // editing interactions remain intact, behind the named-action bridge.
  (window as unknown as {DOMPurify:typeof DOMPurify}).DOMPurify=DOMPurify;
  const controller=document.createElement('script');
  controller.src=new URL('legacy-controller.js',document.baseURI).href;
  controller.async=false;
  controller.onerror=()=>{console.error('ClinicalRoots content controller failed to load.')};
  document.body.appendChild(controller);
 },[]);
 return <><Navigation/><main className="main-content"><PlansPage/><HomePage/><HighYieldPage/><LibraryPage/><CategoryPage/><SubcategoryPage/><NotePage/><AdminDashboard/><AdminNotesPage/><AddNotePage/><AdminQuestionBankPage/><QuestionEditorPage/><GuidePage/><QuestionFlow/><AIPage/><AboutPage/></main><Footer/><AuthModals/><AboutEditorModal/><SubscriptionModal/></>
}
createRoot(document.getElementById('root')!).render(<OriginalClinicalRoots/>);
