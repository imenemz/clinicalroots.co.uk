import {chromium} from '@playwright/test';
import serverChromium from '@sparticuz/chromium';
import assert from 'node:assert/strict';
import {readFileSync,writeFileSync,mkdirSync,cpSync,rmSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {resolve} from 'node:path';
// Baseline comes from the original repository root; the test does not commit it.
const baselineSource=process.env.CLINICALROOTS_BASELINE||fileURLToPath(new URL('../../index.html',import.meta.url));
const frontendOrigin='http://127.0.0.1:'+(process.env.CR_TEST_PORT||'5173');
const fixtureOrigin='http://127.0.0.1:'+(process.env.CR_FIXTURE_PORT||'5055');
const project=fileURLToPath(new URL('../',import.meta.url));
const artifactDir=process.env.CR_TEST_PROD==='1'?'dist':'public';
const baseline=resolve(project,artifactDir,'baseline.html');
const baselineFonts=resolve(project,artifactDir,'baseline-fontawesome');
mkdirSync(resolve(baselineFonts,'css'),{recursive:true});
cpSync(resolve(project,'node_modules/@fortawesome/fontawesome-free/css/all.min.css'),resolve(baselineFonts,'css/all.min.css'));
cpSync(resolve(project,'node_modules/@fortawesome/fontawesome-free/webfonts'),resolve(baselineFonts,'webfonts'),{recursive:true});
writeFileSync(baseline,readFileSync(baselineSource,'utf8').replace(/<script src="main\.js"><\/script>/,'').replace('https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css','baseline-fontawesome/css/all.min.css'));

const browser=await chromium.launch({executablePath:await serverChromium.executablePath(),args:serverChromium.args});
const context=await browser.newContext({viewport:{width:1366,height:900},colorScheme:'light'});
// Never allow the fixture browser to contact a live service. Production mode calls the real
// configured API origin, so redirect that request to the isolated local Flask fixture.
await context.route('**/*',async route=>{
 const url=new URL(route.request().url());
 if(url.origin===frontendOrigin&&url.pathname.startsWith('/api/')){await route.fulfill({response:await route.fetch({url:fixtureOrigin+url.pathname+url.search,maxRedirects:0})});return}
 if(url.origin===frontendOrigin||url.origin===fixtureOrigin){await route.continue();return}
 if(url.origin==='https://imeneee.pythonanywhere.com'&&url.pathname.startsWith('/api/')){
  const cors={'access-control-allow-origin':frontendOrigin,'access-control-allow-methods':'GET,POST,PUT,DELETE,OPTIONS','access-control-allow-headers':'Content-Type, Authorization'};
  if(route.request().method()==='OPTIONS'){await route.fulfill({status:204,headers:cors});return}
  const fixture=await route.fetch({url:fixtureOrigin+url.pathname+url.search,maxRedirects:0});
  await route.fulfill({response:fixture,headers:{...fixture.headers(),...cors}});return;
 }
 await route.abort();
});
const page=await context.newPage();const issues=[];page.setDefaultTimeout(12000);
page.on('pageerror',e=>issues.push(e.message));
const wait=async s=>page.getByText(s,{exact:true}).filter({visible:true}).waitFor();
const go=async()=>{await page.goto(frontendOrigin+'/');await page.waitForFunction(()=>typeof window.showHome==='function')};
const visible=(sel)=>page.locator(sel).filter({visible:true});
const screenshot=async path=>{if(process.env.CR_TEST_NO_SCREENSHOTS==='1')return;await page.mouse.move(0,0);await page.evaluate(()=>document.fonts.ready);await page.screenshot({path,fullPage:true,animations:'disabled',timeout:30000})};
try{
 await go();await visible('#homePage').waitFor();
 assert.equal(await page.locator('footer').getByRole('link',{name:'Terms of Service'}).getAttribute('href'),'/fixture-terms.html');
 assert.equal(await page.locator('footer').getByRole('link',{name:'Privacy Notice'}).getAttribute('href'),'/fixture-privacy.html');
 await screenshot('/tmp/cr-original-react-desktop.png');
 await page.goto(frontendOrigin+'/baseline.html');await screenshot('/tmp/cr-original-baseline-desktop.png');
 await page.setViewportSize({width:390,height:844});await screenshot('/tmp/cr-original-baseline-mobile.png');await go();await screenshot('/tmp/cr-original-react-mobile.png');
 assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth),true);
 await page.setViewportSize({width:1366,height:900});
 await page.getByRole('button',{name:'Toggle Dark/Light Mode'}).click();await page.waitForFunction(()=>document.body.dataset.theme==='dark');await screenshot('/tmp/cr-original-react-dark.png');
 await page.goto(frontendOrigin+'/baseline.html');await page.evaluate(()=>document.body.setAttribute('data-theme','dark'));await screenshot('/tmp/cr-original-baseline-dark.png');
 await go();await page.getByRole('button',{name:'Toggle Dark/Light Mode'}).click();
 // Native React auth preserves the original modal appearance and adds required fields.
 await page.locator('#signupBtn').click();await visible('#signupModal').waitFor();
 assert.equal(await page.locator('#signupModal input[name=phone_number]').count(),0);
 assert.equal(await page.locator('#signupModal label').filter({hasText:'Privacy Notice'}).count(),0);
 const email='student'+Date.now()+'@example.test';
 await page.locator('#signupFullName').fill('Fixture Student');await page.locator('#signupUsername').fill('fixture_'+Date.now());await page.locator('#signupEmail').fill(email);await page.locator('#signupPassword').fill('fixture-pass-123');await page.locator('#signupPasswordConfirm').fill('fixture-pass-123');await page.locator('#signupForm input[name=terms]').check();await page.locator('#signupForm button[type=submit]').click();await visible('#loginModal').waitFor();
 const mail=JSON.parse(readFileSync(process.env.CR_FIXTURE_MAILBOX||'/tmp/cr-foundation-fixture-mail.json','utf8'));assert.equal(mail.email,email);
 await page.goto(frontendOrigin+'/#account=verify&token='+mail.token);await page.locator('#accountPassword').fill('fixture-pass-123');await page.getByRole('button',{name:'Verify email',exact:true}).click();
 await visible('#loginModal').waitFor();assert.equal(new URL(page.url()).hash,'');
 await page.locator('#loginEmail').fill(email);await page.locator('#loginPassword').fill('fixture-pass-123');await page.locator('#loginForm button[type=submit]').click();await visible('#userMenu').waitFor();
 // Fixture entitlement was granted by the isolated database, not production.
 await page.reload();await page.waitForFunction(()=>typeof window.showHome==='function');await page.waitForFunction(()=>JSON.parse(sessionStorage.getItem('user')||'{}').subscription_plan==='premium');
 await page.locator('#userMenu .user-btn').click();await page.locator('#navQuestionBankLink').click();await visible('#questionBankPage').waitFor();await wait('Question bank dashboard');await wait('Your journey starts here');
 await page.setViewportSize({width:390,height:844});assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth),true);
 await page.setViewportSize({width:1366,height:900});await page.getByRole('button',{name:/Cardiology/}).click();await wait('1 questions available for your current selection');await page.locator('#qbQuestionCountOptions').getByRole('button',{name:'All',exact:true}).click();await page.locator('#qbStartButton').click();await visible('#questionSessionPage').waitFor();await wait('Fixture question: select answer A.');
 await page.locator('.qb-answer-option').filter({hasText:'Fixture A'}).click();await page.locator('.qb-answer-option.selected').waitFor();await page.locator('#qbFlagButton').click();await page.locator('#qbFlagButton.active').waitFor();
 page.once('dialog',d=>d.accept());await page.getByRole('button',{name:'Exit session'}).click();await page.getByRole('button',{name:'Resume session'}).waitFor();await wait('Questions flagged');
 // Browser reload and login on a separate account session restores the same answer and flag.
 page.on('dialog',d=>d.accept());
 await page.locator('#userMenu .user-btn').click();await page.locator('#userDropdownContent').getByText('Logout').click();
 await page.locator('#loginBtn').click();await page.locator('#loginEmail').fill(email);await page.locator('#loginPassword').fill('fixture-pass-123');await page.locator('#loginForm button[type=submit]').click();await visible('#userMenu').waitFor();
 await page.locator('#userMenu .user-btn').click();await page.locator('#navQuestionBankLink').click();await page.getByRole('button',{name:'Resume session'}).click();await page.locator('#qbFlagButton.active').waitFor();await page.locator('.qb-answer-option.selected').waitFor();
 await page.locator('#qbSubmitAnswerButton').click();await wait('✓ Correct');await page.getByRole('button',{name:'End Session'}).click();await wait('Your Results');await wait('100%');
 // Account recovery in the browser retains the saved student record and revokes older sessions.
 const oldJwt=await page.evaluate(()=>sessionStorage.getItem('jwt'));
 await page.locator('#userMenu .user-btn').click();await page.locator('#userDropdownContent').getByText('Logout').click();
 await page.locator('#loginBtn').click();await page.getByRole('button',{name:'Forgot password?'}).click();await page.locator('#accountEmail').fill(email);await page.getByRole('button',{name:'Send email',exact:true}).click();
 await visible('#loginModal').waitFor();
 const resetMail=JSON.parse(readFileSync(process.env.CR_FIXTURE_MAILBOX||'/tmp/cr-foundation-fixture-mail.json','utf8'));assert.equal(resetMail.purpose,'reset');assert.equal(resetMail.email,email);
 await page.goto(frontendOrigin+'/#account=reset&token='+resetMail.token);
 await page.locator('#accountPassword').fill('fixture-new-password-123');await page.locator('#newPasswordConfirm').fill('fixture-new-password-123');await page.getByRole('button',{name:'Update password',exact:true}).click();
 await visible('#loginModal').waitFor();await page.locator('#loginEmail').fill(email);await page.locator('#loginPassword').fill('fixture-new-password-123');await page.locator('#loginForm button[type=submit]').click();await visible('#userMenu').waitFor();
 assert.equal(await page.evaluate(async jwt=>(await fetch('/api/me',{headers:{Authorization:'Bearer '+jwt}})).status,oldJwt),401);
 // Verify the same saved history remains available after password recovery.
 await page.locator('#userMenu .user-btn').click();await page.locator('#navQuestionBankLink').click();await wait('Question bank dashboard');
 await page.locator('.qb-student-dashboard').getByText('100%',{exact:true}).waitFor();await page.getByText('Cardiology · Fixture topic',{exact:true}).waitFor();
 await page.getByRole('button',{name:'Review flagged'}).click();await wait('Your Results');assert.equal(await page.locator('.qb-review-filters button').filter({hasText:'Flagged'}).getAttribute('aria-pressed'),'true');await page.getByRole('button',{name:'Review answer'}).click();await page.getByText('Correct answer:',{exact:true}).waitFor();
 await page.getByRole('button',{name:'Start New Session'}).click();await wait('Question bank dashboard');
 // The repeat attempt should count as incorrect in the dashboard but not a new distinct question.
 await page.getByRole('button',{name:/Cardiology.*1 questions/}).click();await wait('1 questions available for your current selection');await page.locator('#qbQuestionCountOptions').getByRole('button',{name:'All',exact:true}).click();await page.locator('#qbStartButton').click();await wait('Fixture question: select answer A.');
 await page.locator('.qb-answer-option').filter({hasText:'Fixture B'}).click();await page.locator('.qb-answer-option.selected').waitFor();await page.locator('#qbSubmitAnswerButton').click();await wait('✕ Incorrect');await page.getByRole('button',{name:'End Session'}).click();await wait('Your Results');
 await page.getByRole('button',{name:'Start New Session'}).click();await wait('Question bank dashboard');await page.locator('.qb-student-dashboard').getByText('50%',{exact:true}).waitFor();await page.getByRole('button',{name:'Review mistakes'}).click();await wait('Your Results');assert.equal(await page.locator('.qb-review-filters button').filter({hasText:'Incorrect'}).getAttribute('aria-pressed'),'true');
 await page.getByRole('button',{name:'Start New Session'}).click();await wait('Question bank dashboard');
 await page.setViewportSize({width:390,height:844});assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth),true);await page.evaluate(()=>window.scrollTo({top:0,behavior:'instant'}));await page.waitForFunction(()=>window.scrollY===0&&document.querySelector('.qb-student-dashboard').getBoundingClientRect().top>=document.querySelector('.navbar').getBoundingClientRect().bottom);if(process.env.CR_TEST_NO_SCREENSHOTS!=='1')await page.screenshot({path:'/tmp/cr-combined-dashboard-mobile.png',animations:'disabled',timeout:45000});
 await page.setViewportSize({width:1366,height:900});await page.evaluate(()=>window.scrollTo({top:0,behavior:'instant'}));await page.waitForFunction(()=>window.scrollY===0&&document.querySelector('.qb-student-dashboard').getBoundingClientRect().top>=document.querySelector('.navbar').getBoundingClientRect().bottom);if(process.env.CR_TEST_NO_SCREENSHOTS!=='1')await page.screenshot({path:'/tmp/cr-combined-dashboard-desktop.png',animations:'disabled',timeout:45000});
 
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
 assert.deepEqual(issues,[]);console.log('PASS: original desktop/mobile/dark layouts, signup, verification, login, password reset and revocation, persisted selection/flag, resumed after logout, submit/results, saved dashboard accuracy, topic performance, filtered review, responsive dashboard, admin editor');
}finally{await browser.close();rmSync(baseline,{force:true});rmSync(baselineFonts,{recursive:true,force:true})}
