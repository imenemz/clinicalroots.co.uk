export interface User {id:number; username:string; full_name:string|null; email:string; role:'admin'|'student'; subscription_plan:string; subscription_status:string; subscription_expires_at:string|null; email_verified:boolean}
export interface AuthResponse {token:string;user:User;message:string}
export interface Category {id:number;name:string;parent_id:number|null;children:Category[]}
export interface NoteSummary {id:number;title:string;category_id:number;access_level:string;views:number}
export interface Note extends NoteSummary {content:string;high_yield_glance:string}
export interface Module {id:number;name:string;question_count:number}
export interface SessionSummary {session_token:string;status:'active'|'completed';total_questions:number;started_at:string;completed_at:string|null;answered:number;correct:number}
export interface Position {position:number;submitted:boolean;correct:boolean|null;flagged:boolean;skipped:boolean;selected_option_id:number|null}
export interface Session {session_token:string;status:string;total_questions:number;questions:Position[]}
export interface Option {id:number;text:string}
export interface Feedback {correct:boolean;correct_option_id:number|null;overall_explanation:string;correct_answer_explanation:string;key_learning_point:string;clinical_tip:string;common_mistake:string;fy1_safety_point:string;references:string;option_explanations:{option_id:number;explanation:string;is_correct:boolean}[]}
export interface Question {id:number;position:number;stem:string;module:string;topic:string|null;difficulty:string;selected_option_id:number|null;submitted:boolean;flagged:boolean;skipped:boolean;excluded_option_ids:number[];options:Option[];feedback?:Feedback}
export interface Result {score:number;total:number;correct:number;incorrect:number;unanswered:number;percentage:number;total_time_seconds:number;modules:Record<string,{correct:number;total:number}>;difficulties:Record<string,{correct:number;total:number}>;questions:(Position&{stem:string;module:string;topic:string|null})[]}
