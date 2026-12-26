import {chromium} from '@playwright/test';
import serverChromium from '@sparticuz/chromium';
import assert from 'node:assert/strict';
import {readFileSync,writeFileSync,mkdirSync,cpSync,rmSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {resolve} from 'node:path';
// Baseline comes from the original repository root; the test does not commit it.
const baselineSource=process.env.CLINICALROOTS_BASELINE||fileURLToPath(new URL('../../index.html',import.meta.url));
const project=fileURLToPath(new URL('../',import.meta.url));
const baseline=resolve(project,'public/baseline.html');
const baselineFonts=resolve(project,'public/baseline-fontawesome');
mkdirSync(resolve(baselineFonts,'css'),{recursive:true});
cpSync(resolve(project,'node_modules/@fortawesome/fontawesome-free/css/all.min.css'),resolve(baselineFonts,'css/all.min.css'));
cpSync(resolve(project,'node_modules/@fortawesome/fontawesome-free/webfonts'),resolve(baselineFonts,'webfonts'),{recursive:true});
writeFileSync(baseline,readFileSync(baselineSource,'utf8').replace(/<script src="main\.js"><\/script>/,'').replace('https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css','baseline-fontawesome/css/all.min.css'));

const browser=await chromium.launch({executablePath:await serverChromium.executablePath(),args:serverChromium.args});
const context=await browser.newContext({viewport:{width:1366,height:900},colorScheme:'light'});
const page=await context.newPage();const issues=[];
page.on('pageerror',e=>issues.push(e.message));
const wait=async s=>page.getByText(s,{exact:true}).filter({visible:true}).waitFor();
const go=async()=>{await page.goto('http://127.0.0.1:5173/');await page.waitForFunction(()=>typeof window.showHome==='function')};
const visible=(sel)=>page.locator(sel).filter({visible:true});
const screenshot=async path=>{await page.evaluate(()=>document.fonts.ready);await page.screenshot({path,fullPage:true,animations:'disabled'})};
try{
 await go();await visible('#homePage').waitFor();
 await screenshot('/tmp/cr-original-react-desktop.png');
 await page.goto('http://127.0.0.1:5173/baseline.html');await screenshot('/tmp/cr-original-baseline-desktop.png');
 await page.setViewportSize({width:390,height:844});await screenshot('/tmp/cr-original-baseline-mobile.png');await go();await screenshot('/tmp/cr-original-react-mobile.png');
 assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth),true);
 await page.setViewportSize({width:1366,height:900});
 await page.getByRole('button',{name:'Toggle Dark/Light Mode'}).click();await page.waitForFunction(()=>document.body.dataset.theme==='dark');await screenshot('/tmp/cr-original-react-dark.png');
 await page.goto('http://127.0.0.1:5173/baseline.html');await page.evaluate(()=>document.body.setAttribute('data-theme','dark'));await screenshot('/tmp/cr-original-baseline-dark.png');
 await go();await page.getByRole('button',{name:'Toggle Dark/Light Mode'}).click();
 // Native React auth preserves the original modal appearance and adds required fields.
 await page.locator('#signupBtn').click();await visible('#signupModal').waitFor();
 const email='student'+Date.now()+'@example.test';
 await page.locator('#signupFullName').fill('Fixture Student');await page.locator('#signupUsername').fill('fixture_'+Date.now());await page.locator('#signupEmail').fill(email);await page.locator('#signupPassword').fill('fixture-pass-123');await page.locator('#signupPasswordConfirm').fill('fixture-pass-123');await page.locator('#signupForm input[name=terms]').check();await page.locator('#signupForm button[type=submit]').click();await visible('#userMenu').waitFor();
 // Fixture entitlement was granted by the isolated database, not production.
 await page.reload();await page.waitForFunction(()=>typeof window.showHome==='function');await page.waitForFunction(()=>JSON.parse(sessionStorage.getItem('user')||'{}').subscription_plan==='premium');
 await page.locator('#userMenu .user-btn').click();await page.locator('#navQuestionBankLink').click();await visible('#questionBankPage').waitFor();await page.getByRole('button',{name:/Cardiology/}).click();await wait('1 questions available for your current selection');await page.getByRole('button',{name:'All',exact:true}).click();await page.locator('#qbStartButton').click();await visible('#questionSessionPage').waitFor();await wait('Fixture question: select answer A.');
 await page.locator('.qb-answer-option').filter({hasText:'Fixture A'}).click();await page.locator('.qb-answer-option.selected').waitFor();await page.locator('#qbFlagButton').click();await page.locator('#qbFlagButton.active').waitFor();
 page.once('dialog',d=>d.accept());await page.getByRole('button',{name:'Exit session'}).click();await page.getByRole('button',{name:'Resume session'}).waitFor();
 // Browser reload and login on a separate account session restores the same answer and flag.
 page.on('dialog',d=>d.accept());
 await page.locator('#userMenu .user-btn').click();await page.locator('#userDropdownContent').getByText('Logout').click();
 await page.locator('#loginBtn').click();await page.locator('#loginEmail').fill(email);await page.locator('#loginPassword').fill('fixture-pass-123');await page.locator('#loginForm button[type=submit]').click();await visible('#userMenu').waitFor();
 await page.locator('#userMenu .user-btn').click();await page.locator('#navQuestionBankLink').click();await page.getByRole('button',{name:'Resume session'}).click();await page.locator('#qbFlagButton.active').waitFor();await page.locator('.qb-answer-option.selected').waitFor();
 await page.locator('#qbSubmitAnswerButton').click();await wait('✓ Correct');await page.getByRole('button',{name:'End Session'}).click();await wait('Your Results');await wait('100%');
 // Existing original admin page and saved-question editor still work, rendered in React.
 await page.locator('#userMenu .user-btn').click();await page.locator('#userDropdownContent').getByText('Logout').click();
 await page.locator('#loginBtn').click();await page.locator('#loginEmail').fill('admin@example.test');await page.locator('#loginPassword').fill('fixture-admin-123');await page.locator('#loginForm button[type=submit]').click();await visible('#adminDashboard').waitFor();
 await page.locator('#adminDashboard .category-card').filter({hasText:'Question Bank'}).click();await visible('#questionBankAdminPage').waitFor();
 await page.getByRole('button',{name:/New Question/}).click();await visible('#questionEditorPage').waitFor();
 await page.locator('#qbEditorInternalTitle').fill('Visual migration fixture');
 await page.locator('#qbEditorModule').selectOption({label:'Cardiology'});await page.locator('#qbEditorStem').fill('Synthetic question for the migration test');
 const options=page.locator('#qbEditorOptions input.form-input');await options.first().waitFor();
 await options.nth(0).fill('Answer one');await options.nth(1).fill('Answer two');await page.locator('#qbEditorOptions input[type=radio]').first().check();
 await page.getByRole('button',{name:'Publish',exact:true}).click();
 await visible('#questionBankAdminPage').waitFor();
 await page.getByText('Visual migration fixture',{exact:true}).filter({visible:true}).waitFor();
 await screenshot('/tmp/cr-original-react-editor.png');
 assert.deepEqual(issues,[]);console.log('PASS: original desktop/mobile/dark layouts, signup, login, persisted selection/flag, resumed after logout, submit/results, admin editor');
}finally{await browser.close();rmSync(baseline,{force:true});rmSync(baselineFonts,{recursive:true,force:true})}
