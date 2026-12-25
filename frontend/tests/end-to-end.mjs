import {chromium} from '@playwright/test';
import serverChromium from '@sparticuz/chromium';
import assert from 'node:assert/strict';
const browser=await chromium.launch({executablePath:await serverChromium.executablePath(),args:serverChromium.args});
const context=await browser.newContext({viewport:{width:1366,height:900}});
const page=await context.newPage();const issues=[];
page.on('pageerror',e=>issues.push(e.message));
const wait=async s=>page.getByText(s,{exact:true}).waitFor();
const go=async route=>{await page.goto('http://127.0.0.1:5173/#'+route);};
try{
 await go('home');await page.getByRole('heading',{name:'Your clinical toolkit'}).waitFor();
 await page.screenshot({path:'/tmp/clinicalroots-home.png',fullPage:true});
 await go('signup');await page.getByLabel('Full name').fill('Fixture Student');await page.getByLabel('Username').fill('fixture_student_'+Date.now());const email='student'+Date.now()+'@example.test';await page.getByLabel('Email address').fill(email);await page.getByLabel('Password',{exact:true}).fill('fixture-pass-123');await page.getByLabel('Confirm password').fill('fixture-pass-123');await page.getByRole('checkbox').check();await page.getByRole('button',{name:'Create free account'}).click();await page.getByRole('button',{name:'Sign out'}).waitFor();await page.getByRole('heading',{name:'Your clinical toolkit'}).waitFor();
 await go('questions');await page.reload();await page.getByLabel('Cardiology').check();await page.getByLabel('Question count').selectOption('1');await wait('1 questions available for these filters.');await page.getByRole('button',{name:'Start practice'}).click();await page.getByRole('heading',{name:'Fixture question: select answer A.'}).waitFor();
 await page.getByRole('button',{name:'A Fixture A'}).click();await page.getByRole('button',{name:'Progress saved to account'}).count();await page.getByText('Progress saved to account',{exact:true}).waitFor();await page.getByRole('button',{name:'⚐ Flag'}).click();await page.getByRole('button',{name:'⚑ Flagged'}).waitFor();
 await page.getByRole('link',{name:'Save & exit'}).click();await page.getByRole('link',{name:'Resume session'}).waitFor();await page.getByRole('button',{name:'Sign out'}).click();await go('login');await page.getByLabel('Email address').fill(email);await page.getByLabel('Password').fill('fixture-pass-123');await page.getByRole('button',{name:'Sign in'}).click();await page.getByRole('button',{name:'Sign out'}).waitFor();await go('questions');await page.getByRole('link',{name:'Resume session'}).click();await page.getByRole('button',{name:'⚑ Flagged'}).waitFor();await page.getByRole('button',{name:'Submit answer'}).click();await page.getByRole('heading',{name:'✓ Correct'}).waitFor();
 page.once('dialog',d=>d.accept());await page.getByRole('button',{name:'Finish session'}).click();await page.getByRole('heading',{name:'Your performance'}).waitFor();await wait('100%');await page.getByRole('link',{name:'My question bank'}).click();await page.getByRole('link',{name:'View results'}).waitFor();
 // Administrator authoring in React against isolated backend.
 await page.getByRole('button',{name:'Sign out'}).click();await go('login');await page.getByLabel('Email address').fill('admin@example.test');await page.getByLabel('Password').fill('fixture-admin-123');await page.getByRole('button',{name:'Sign in'}).click();await page.getByRole('heading',{name:'Admin workspace'}).waitFor();await page.getByRole('link',{name:/Question bank editor/}).click();await page.getByRole('link',{name:'＋ New question'}).click();await page.getByLabel('Internal title').fill('UI fixture authored question');await page.getByLabel('Module',{exact:true}).selectOption({label:'Cardiology'});await page.getByLabel('Question stem').fill('New synthetic question');await page.getByLabel('Answer text').nth(0).fill('Answer one');await page.getByLabel('Answer text').nth(1).fill('Answer two');await page.getByLabel('Correct option 1').check();await page.getByRole('button',{name:'Publish question'}).click();await wait('Question published.');await page.getByRole('link',{name:'Question list'}).click();await page.getByRole('heading',{name:'UI fixture authored question'}).waitFor();
 // Mobile responsive layout (no horizontal overflow).
 await page.setViewportSize({width:390,height:844});await go('home');await page.getByRole('heading',{name:'Your clinical toolkit'}).waitFor();assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth),true);
 await page.screenshot({path:'/tmp/clinicalroots-mobile.png',fullPage:true});
 assert.deepEqual(issues,[]);console.log('PASS: signup, login, persisted selection/flag, resumed after logout, submit/results, admin publishing, mobile layout');
}finally{await browser.close()}
