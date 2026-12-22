// Screenshots and smoke check for the 3D prototype (not served; the website copies only index.html and lib/three.min.js).
//   node docs/mockup3d/tools/shots.mjs            retakes every README screenshot (540 px wide PNG)
//   node docs/mockup3d/tools/shots.mjs --check    runs every route and fails on console errors or external requests
//   node docs/mockup3d/tools/shots.mjs room letter   retakes only the named screenshots
// Runs several pages at once (all but one CPU core, at most 4); --jobs=1 runs them one after another.
import {createRequire} from 'module';import {execSync} from 'child_process';import {fileURLToPath,pathToFileURL} from 'url';import path from 'path';import fs from 'fs';import os from 'os';
const require=createRequire(import.meta.url);let pw;try{pw=require('playwright')}catch{pw=require(path.join(execSync('npm root -g').toString().trim(),'playwright'))}
const dir=path.dirname(path.dirname(fileURLToPath(import.meta.url))),url=pathToFileURL(path.join(dir,'index.html')).href,out=path.join(dir,'screenshots');
const args=process.argv.slice(2),check=args.includes('--check'),only=args.filter(a=>!a.startsWith('--'));
const jobs=+((args.find(a=>a.startsWith('--jobs='))||'').slice(7))||Math.max(1,Math.min(4,os.cpus().length-1));
async function pool(list,fn,n=jobs){const q=list.slice();await Promise.all(Array.from({length:n},async()=>{while(q.length)await fn(q.shift())}))}
const inDays=n=>{const d=new Date();d.setHours(12,0,0,0);d.setDate(d.getDate()+n);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const launch={args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']};
// A fresh visitor who has seen the tour, German, with sample data
const seed=(o={})=>({set:Object.assign({lang:'de',langSet:true,toured:true,onboarded:true,revealed:true,hints:{sheet:1,pinch:1,longpress:1,edit:1},lastVisit:0},o.set||{}),room:o.room||{},status:o.status||{noah:'zimmer',mila:'zimmer'},news:o.news||{mail:true,boxes:true,photos:false},meet:inDays(o.days===undefined?3:o.days),...(o.data||{})});
const S=(name,run,o={})=>({name,run,o});
// run: code evaluated in the page (cb is the prototype's test hook); wait: ms to let springs settle
const SHOTS=[
 S('room',''),S('room-bar','document.getElementById("dockBtn").click()'),S('room-dark','',{set:{theme:'dark'}}),S('room-en-bar-always','',{set:{lang:'en',dock:'always'}}),
 S('room-nordic','cb.openEdit("stimmung");document.querySelectorAll("#trayBody .o")[1].click();cb.closeEdit(true)'),S('room-smitten','cb.openEdit("stimmung");document.querySelectorAll("#trayBody .o")[4].click();cb.closeEdit(true)'),
 S('icons-off','cb.reveal()',{set:{icons:'tap'}}),
 S('status','cb.open("status")'),S('near','cb.open("near")'),S('ping','cb.open("ping")'),
 S('letter-1','cb.open("mail")',{timed:true,wait:430}),S('letter-2','cb.open("mail")',{timed:true,wait:640}),S('letter','cb.open("mail")',{wait:2600}),S('letter-reply','cb.open("mail",{reply:true,text:"Ich freu mich so auf den Weihnachtsmarkt mit dir."})'),
 S('games','cb.open("games")'),S('quiz-partner','cb.open("know")'),S('daily','cb.open("daily")'),S('this-or-that','cb.open("tot")'),S('who-is-more-likely','cb.open("who")'),S('memory','cb.open("memory")',{wait:1500}),S('doodle','cb.open("doodle")'),
 S('dates','cb.open("dates")'),S('date-match','cb.open("dates");setTimeout(()=>document.querySelector(".round.yes").click(),900)',{wait:2200}),
 S('moments','cb.open("photos")',{wait:1800}),S('moment-new','cb.open("photos");setTimeout(()=>document.querySelector("#body .btn").click(),900)',{wait:1600}),S('moment-fullscreen','cb.open("photos");setTimeout(()=>document.querySelector(".ph").click(),1300)',{wait:2000}),
 S('map','cb.open("map")',{wait:2600}),S('map-dark','cb.open("map",{year:""})',{wait:2600,set:{theme:'dark'}}),S('map-story','cb.open("map");setTimeout(()=>document.querySelector(".playb").click(),1500)',{wait:4600}),
 S('map-place','cb.open("map",{placing:{id:"m2",from:"map"}})',{wait:1500}),S('timeline','cb.open("photos",{view:"time"})',{wait:1500}),
 S('suitcase','cb.open("suitcase")',{wait:1700}),S('visit-day','cb.visit(true)',{timed:true,wait:4300}),
 S('notes','cb.open("list")'),S('visit','cb.open("calendar")',{wait:2200}),S('us','cb.open("us")'),S('us-dark','cb.open("us")',{set:{theme:'dark'}}),S('plant','cb.open("plant")'),
 S('open-when','cb.open("boxes")',{wait:1500}),S('capsules','cb.open("boxes");setTimeout(()=>{document.getElementById("body").scrollTop=999},900)',{wait:1600}),
 S('settings','cb.open("settings")'),S('settings-more','cb.open("settings");setTimeout(()=>{document.getElementById("body").scrollTop=760},900)',{wait:1500}),
 S('about','cb.open("about")'),S('offline','',{set:{offline:true}}),S('onboarding','cb.onboarding(0)'),
 S('lock-distance','cb.openLock("dist")'),S('lock-ping','cb.openLock("ping")'),S('lock-status-private','cb.openLock("state")'),S('widgets','cb.openHome()'),
 S('gesture-hug','cb.gesture("hug","Du umarmst Mila.")',{wait:1300}),
 ...['zimmer','online','arbeit','kocht','liest','unterwegs','schlaeft','naehe','weg'].map(k=>S('state-'+k,'cb.setState("mila","'+k+'",true)',{wait:2600})),
 S('door','cb.setState("mila","weg",true)',{timed:true,wait:620,status:{noah:'zimmer',mila:'zimmer'}}),S('lights-out','cb.setState("noah","schlaeft",true);cb.lightsOut()',{wait:2200,set:{theme:'dark'}}),
 S('edit-colors','cb.openEdit("stimmung")'),S('edit-room','cb.openEdit("zimmer")',{room:{items:{wand:{form:'botanik',color:'#C9D8C2'},boden:{form:'fischgraet',color:'#A9764F'}}}}),
 S('edit-inspector','cb.openEdit("moebel");cb.sel("sofa","form");setTimeout(()=>{const i=document.querySelector("#trayBody .insp");i&&i.scrollIntoView()},200)',{room:{items:{sofa:{form:'chesterfield',mat:'samt',color:'#33567F'}}}}),
 S('edit-colour-picker','cb.openEdit("moebel");cb.sel("sofa","farbe");setTimeout(()=>{document.querySelector("#trayBody .insp .sc.more").click();setTimeout(()=>{const i=document.querySelector("#trayBody .hsv");i&&i.scrollIntoView({block:"end"})},200)},300)',{wait:1400}),
 S('edit-decor','cb.openEdit("deko")'),S('edit-window','cb.openEdit("fenster")',{room:{twoSkies:true}}),S('edit-figures','cb.openEdit("figuren")'),
 S('window','cb.openWindow()',{wait:1500}),S('accent-custom','cb.open("settings")',{set:{accent:'custom',accentHex:'#4E8069'}}),
 S('tour','cb.tour()',{wait:1400,set:{toured:false}}),
];
const ROUTES=['status','near','ping','mail','games','quiz','daily','tot','know','who','memory','doodle','dates','photos','map','suitcase','list','calendar','us','plant','boxes','settings','about','morning'];
async function page(b,o={},vp={width:412,height:945}){const ctx=await b.newContext({viewport:vp,deviceScaleFactor:o.scale||1,reducedMotion:o.reduced?'reduce':'no-preference',locale:o.locale||'de-DE',hasTouch:!!o.touch});
 const p=await ctx.newPage(),errs=[],ext=[];p.on('console',m=>{const t=m.text();if((m.type()==='error'||m.type()==='warning')&&!/deprecated with r150|GPU stall|ReadPixels/.test(t))errs.push(m.type()+': '+t)});p.on('pageerror',e=>errs.push('pageerror: '+e.message));
 p.on('request',r=>{if(!/^(file|data|blob):/.test(r.url()))ext.push(r.url())});
 if(o.seed!==false)await p.addInitScript(s=>{if(!sessionStorage.getItem('seeded')){localStorage.setItem('cb3d.v3',s);sessionStorage.setItem('seeded','1')}},JSON.stringify(seed(o)));
 if(o.v2)await p.addInitScript(s=>{localStorage.removeItem('cb3d.v3');localStorage.setItem('cb3d.v2',s)},o.v2);
 await p.goto(url+(o.hash||''));await p.waitForTimeout(o.boot||1200);return {p,ctx,errs,ext}}
const wait=(p,ms)=>p.waitForTimeout(ms);
async function shots(){fs.mkdirSync(out,{recursive:true});const b=await pw.chromium.launch(launch);let bad=0;
 const take=async s=>{const o=Object.assign({scale:540/412,vp:{width:412,height:916}},s.o),{p,ctx,errs,ext}=await page(b,o,o.vp);
  if(s.run)await p.evaluate(s.run);
  await wait(p,s.o.wait||1100);await p.evaluate(()=>document.activeElement&&document.activeElement.blur());await p.screenshot({path:path.join(out,s.name+'.png')});
  if(errs.length||ext.length){bad++;console.log('✗',s.name,errs.concat(ext).join(' | '))}else console.log('✓',s.name);await ctx.close()};
 // Frames caught in the middle of an animation run alone, so a busy machine does not shift them
 const list=SHOTS.filter(s=>!only.length||only.includes(s.name));await pool(list.filter(s=>!s.o.timed),take);await pool(list.filter(s=>s.o.timed),take,1);
 await b.close();process.exit(bad?1:0)}
async function smoke(){const b=await pw.chromium.launch(launch),fail=[],tasks=[];//  --check "map" "visit" runs only the checks whose name contains one of these words
 const run=(label,o,fn)=>tasks.push([label,o,fn]);
 async function exec([label,o,fn]){const {p,ctx,errs,ext}=await page(b,o,o.vp);try{await fn(p)}catch(e){errs.push('script: '+e.message)}await wait(p,300);if(errs.length||ext.length)fail.push(label+': '+errs.concat(ext).join(' | '));console.log((errs.length||ext.length?'✗ ':'✓ ')+label);await ctx.close()}
 const apps=async p=>{for(const id of ROUTES){await p.evaluate(id=>cb.open(id),id);await wait(p,650);await p.evaluate(()=>cb.close());await wait(p,120)}};
 const room=async p=>{for(const k of ['online','arbeit','kocht','liest','unterwegs','schlaeft','naehe','weg','zimmer']){await p.evaluate(k=>{cb.setState('mila',k,true);cb.setState('noah',k,true)},k);await wait(p,700)}
  for(const t of ['stimmung','zimmer','moebel','deko','fenster','figuren']){await p.evaluate(t=>{cb.openEdit(t)},t);await wait(p,150)}
  await p.evaluate(()=>{var F={sofa:['klassisch','ecke','chesterfield','daybed','kissen'],sessel:['ohren','rund','sitzsack','schaukel'],tisch:['eckig','rund','oval','satz'],post:['eckig','rund','oval','satz'],regal:['hoch','schweben','wuerfel','leiter'],schreibtisch:['studio','sekretaer','zeichen'],lampe:['herz','pilz','bogen','laterne'],teppich:['rund','eckig','herz','laeufer','wolke'],vorhang:['lang','leicht','rollo','keiner'],fenster:['gitter','bogen','breit'],kueche:['retro','modern'],rahmen:['schlicht','holz','messing','polaroid','galerie'],pinnwand:['kork','filz','draht'],pflanze:['busch','monstera','kaktus','farn'],wand:['matt','akzent','streifen','botanik','punkte','paneel','ziegel'],boden:['dielen','fischgraet','fliesen','beton']};
   Object.keys(F).forEach(function(id){F[id].forEach(function(f){cb.item(id,'form',f)});cb.sel(id,'farbe');cb.sel(id,'material');cb.sel(id,'lage')});['stoff','samt','leder'].forEach(function(m){cb.item('sofa','mat',m)});['holz','lack','terrazzo','glas'].forEach(function(m){cb.item('tisch','mat',m)});cb.undo();cb.closeEdit(true)});
  await wait(p,400);await p.evaluate(()=>{cb.reveal();cb.lightsOut();cb.snapshot();cb.openWindow()});await wait(p,900);await p.keyboard.press('Escape')};
 run('every app, full animations',{},apps);
 run('every state and form, full animations',{},room);
 run('every app, reduced motion',{reduced:true},apps);
 run('every state and form, reduced motion',{reduced:true},room);
 run('every app, dark, english, animations off',{set:{theme:'dark',lang:'en',anim:'off'}},apps);
 run('every state and form, dark, english, animations off',{set:{theme:'dark',lang:'en',anim:'off'}},room);
 run('icons off, outline, left-handed, custom accent',{set:{icons:'off',hl:'outline',lefty:true,accent:'custom',accentHex:'#4E8069',tint:true,zoomBtns:true}},async p=>{await p.evaluate(()=>cb.reveal());await wait(p,600);await p.keyboard.press('ArrowRight');await p.keyboard.press('ArrowRight');await p.keyboard.press('Enter');await wait(p,1200)});
 run('guided tour runs to the end',{set:{toured:false,onboarded:false}},async p=>{await wait(p,1000);if(!(await p.evaluate(()=>cb.state().ui.tour)))throw new Error('tour did not start');for(let i=0;i<5;i++){await p.click('#tourCard .btn:not(.ghost)');await wait(p,900)}await p.click('#tourCard .btn:not(.ghost)');await wait(p,300);if(await p.evaluate(()=>cb.state().ui.tour))throw new Error('tour did not end')});
 run('deep links',{hash:'#lang=en&brief'},async p=>{await wait(p,1200);if((await p.evaluate(()=>cb.state().ui.prog))!=='mail')throw new Error('#brief did not open the letter');await p.evaluate(()=>{location.hash='einrichten/farben'});await wait(p,600);await p.evaluate(()=>{location.hash='status/kocht'});await wait(p,600);if((await p.evaluate(()=>cb.state().status.mila))!=='kocht')throw new Error('#status/kocht')});
 run('english browser without saved language',{seed:false,locale:'en-US'},async p=>{await p.evaluate(()=>cb.endTour());const t=await p.textContent('#editBtn');if(!/Decorate/.test(t))throw new Error('expected English, got '+t)});
 run('migration from cb3d.v2',{seed:false,v2:JSON.stringify({set:{lang:'de',labels:false,onboarded:true},room:{wall:'salbei',floor:'nuss',sofa:'tanne',rug:'herz',look:{noah:{hair:'#1D1B19',shirt:'#F4B942',cut:'dutt',glasses:true}}}})},async p=>{const r=await p.evaluate(()=>{var d=cb.state().data;return[d.room.items.wand.color,d.room.items.sofa.color,d.room.items.teppich.form,d.room.look.noah.glasses,d.room.look.noah.skin]});if(r.join()!=='#C9D8C2,#4E8069,herz,rund,#FFE0C2')throw new Error('migration: '+r.join())});
 run('touch: pinch, sheet swipe',{touch:true},async p=>{const c=await p.context().newCDPSession(p);const tp=(type,pts)=>c.send('Input.dispatchTouchEvent',{type,touchPoints:pts});
  await tp('touchStart',[{x:150,y:400,id:1},{x:260,y:400,id:2}]);for(let i=1;i<=6;i++)await tp('touchMove',[{x:150-i*12,y:400,id:1},{x:260+i*12,y:400,id:2}]);await tp('touchEnd',[]);await wait(p,500);
  await p.evaluate(()=>cb.open('games'));await wait(p,900);const g=await p.$('#grab'),bx=await g.boundingBox();await tp('touchStart',[{x:bx.x+bx.width/2,y:bx.y+10,id:3}]);for(let i=1;i<=8;i++)await tp('touchMove',[{x:bx.x+bx.width/2,y:bx.y+10+i*25,id:3}]);await tp('touchEnd',[]);await wait(p,600);
  if(await p.evaluate(()=>cb.state().ui.prog))throw new Error('sheet did not close on drag down')});
 run('phone viewport 360x740',{vp:{width:360,height:740}},async p=>{await p.evaluate(()=>cb.open('mail'));await wait(p,1500)});
 const must=(ok,m)=>{if(!ok)throw new Error(m)};
 run('names in the room never overlap',{},async p=>{for(const vp of [[412,945],[360,740],[390,844]]){await p.setViewportSize({width:vp[0],height:vp[1]});await wait(p,700);await p.evaluate(()=>cb.reveal());await wait(p,700);
  const bad=await p.evaluate(()=>{const r=[...document.querySelectorAll('.hs')].filter(e=>getComputedStyle(e).visibility!=='hidden'&&e.style.display!=='none'&&!e.classList.contains('quiet')).map(e=>e.querySelector('.t')).filter(t=>getComputedStyle(t).visibility!=='hidden').map(t=>[t.textContent,t.getBoundingClientRect()]);const o=[];r.forEach((a,i)=>r.slice(i+1).forEach(b=>{if(a[1].left<b[1].right-1&&b[1].left<a[1].right-1&&a[1].top<b[1].bottom-1&&b[1].top<a[1].bottom-1)o.push(a[0]+'/'+b[0])}));return{o,n:r.length}});
  must(bad.n>8,'only '+bad.n+' names visible at '+vp);must(!bad.o.length,vp+': '+bad.o.join())}});
 run('keyboard focus stays inside sheet and overlays',{},async p=>{const inside=sel=>p.evaluate(s=>!!document.activeElement.closest(s),sel);
  await p.evaluate(()=>cb.open('photos'));await wait(p,1200);must(await p.evaluate(()=>document.activeElement.id==='sTitle'),'title not focused');
  for(let i=0;i<28;i++){await p.keyboard.press('Tab');must(await inside('#sheet,#dock,#toast'),'Tab left the sheet')}for(let i=0;i<8;i++){await p.keyboard.press('Shift+Tab');must(await inside('#sheet,#dock,#toast'),'Shift+Tab left the sheet')}
  await p.focus('.ph');await p.keyboard.press('Enter');await wait(p,400);for(let i=0;i<9;i++){await p.keyboard.press('Tab');must(await inside('#viewer'),'Tab left the viewer')}
  await p.keyboard.press('Escape');await wait(p,400);must(await inside('.ph'),'focus did not return to the photo')});
 run('map: zoom, pan, year, story, place, delete',{touch:true},async p=>{await p.evaluate(()=>cb.open('map'));await wait(p,2200);const n=()=>p.evaluate(()=>[...document.querySelectorAll('.pol')].reduce((a,e)=>a+(e.querySelector('.n')?+e.querySelector('.n').textContent:1),0));
  must(await n()===6,'expected 6 moments on the map, got '+await n());const mv=()=>p.evaluate(()=>JSON.stringify(cb.state().ui.state.mv));let a=await mv();await p.click('.mapz .icb');await wait(p,900);must(await mv()!==a,'plus did not zoom');
  a=await mv();const bx=await(await p.$('.map')).boundingBox(),c=await p.context().newCDPSession(p),tp=(type,pts)=>c.send('Input.dispatchTouchEvent',{type,touchPoints:pts}),y=bx.y+bx.height*.75;
  await tp('touchStart',[{x:bx.x+60,y,id:1}]);for(let i=1;i<7;i++)await tp('touchMove',[{x:bx.x+60+i*15,y,id:1}]);await tp('touchEnd',[]);await wait(p,300);must(await mv()!==a,'drag did not pan');must(await p.evaluate(()=>cb.state().ui.prog)==='map','drag on the map changed the app');
  await p.focus('.map');a=await mv();await p.keyboard.press('ArrowLeft');must(await mv()!==a,'arrow key did not pan');
  await p.evaluate(()=>document.querySelector('.playb').click());await wait(p,8200);must(await p.evaluate(()=>document.querySelector('.story input').value==='6'),'story did not finish');
  await p.evaluate(()=>cb.open('map',{placing:{id:'m5',from:'map'}}));await wait(p,700);await p.click('text=Ort entfernen');await wait(p,900);must(await p.evaluate(()=>cb.state().data.moments.find(m=>m.id==='m5').place===null),'place not removed');must(await n()===5,'pin of the removed place still there');
  await p.click('text=Rückgängig');await wait(p,500);must(await n()===6,'undo did not bring the place back');
  await p.reload();await wait(p,1200);must(await p.evaluate(()=>cb.state().data.moments.length===6),'moments lost on reload')});
 run('dates: only ideas with a place become wish places',{data:{wishPlaces:[]}},async p=>{await p.evaluate(()=>cb.open('dates'));await wait(p,900);const seen=[];for(let i=0;i<9;i++){const y=await p.$('.round.yes');if(!y)break;await y.click();await wait(p,900);const t=await p.textContent('#body'),w=await p.evaluate(()=>cb.state().data.wishPlaces.length);if(/Ihr wollt beide/.test(t)){seen.push(/Wunschort/.test(t));must(/Wunschort/.test(t)===(w>seen.filter(Boolean).length-1&&w>0&&/Tromsø|Wien/.test(t)),'wrong text after match: '+t.slice(0,120));await p.click('text=Weiter swipen');await wait(p,500)}}must(seen.includes(false),'no ordinary match seen')});
 run('new moment has no place unless one is added',{},async p=>{await p.evaluate(()=>cb.open('photos',{adding:true}));await wait(p,700);await p.fill('#body input','Ohne Ort');await p.click('#body .btns .btn:last-child');await wait(p,700);must(await p.evaluate(()=>cb.state().data.moments.find(m=>m.t==='Ohne Ort').place===null),'place set by default')});
 run('moments saved before the map get date and place',{data:{moments:[{id:'m2',t:'Alt',v:'meer',m:'dusk',by:'noah',h:1},{id:'mabc',t:'Eigen',v:'ny',m:'day',by:'noah',h:0}]}},async p=>{const r=await p.evaluate(()=>cb.state().data.moments.map(m=>[m.id,!!m.d,m.place&&m.place.name[0]].join(':')));must(r.join().includes('m2:true:Warnemünde')&&/mabc:true:($|,)/.test(r.join()),'migration: '+r.join());for(const v of ['map','photos']){await p.evaluate(v=>cb.open(v),v);await wait(p,900)}});
 for(const reduced of [false,true])run('visit day'+(reduced?', reduced motion':''),{reduced,days:0},async p=>{await wait(p,reduced?1500:9500);must(await p.evaluate(()=>cb.state().visiting),'not visiting');must(/ist da/.test(await p.textContent('#appbar')),'headline');must(await p.evaluate(()=>cb.state().data.visitSeen===cb.state().data.meet),'scene did not play by itself')});
 run('visit preview leaves nothing behind',{status:{noah:'arbeit',mila:'schlaeft'},set:{invisible:true}},async p=>{await p.evaluate(()=>cb.visit(true));await wait(p,2500);await p.evaluate(()=>cb.endVisit());await wait(p,500);const r=await p.evaluate(()=>{const s=cb.state();return[s.status.noah,s.status.mila,s.data.set.invisible,s.visiting].join()});must(r==='arbeit,schlaeft,true,false',r)});
 run('a past visit moves on',{days:-20},async p=>{must(await p.evaluate(()=>!cb.state().visiting),'stuck on a past visit')});
 for(const h of ['karte','zeitachse','koffer','besuchstag'])run('deep link #'+h,{hash:'#'+h},async p=>{await wait(p,1500);const s=await p.evaluate(()=>[cb.state().ui.prog,(cb.state().ui.state||{}).view,cb.state().visiting].join());must({karte:/^map/,zeitachse:/^photos,time/,koffer:/^suitcase/,besuchstag:/true$/}[h].test(s),s)});
 await pool(tasks.filter(t=>!only.length||only.some(w=>t[0].includes(w))),exec);
 if(!only.length){const b2=await pw.chromium.launch({args:['--disable-3d-apis']});const ctx=await b2.newContext(),p=await ctx.newPage(),errs=[];p.on('pageerror',e=>errs.push(e.message));await p.goto(url);await wait(p,500);const ok=await p.$('.nogl');console.log((ok&&!errs.length?'✓ ':'✗ ')+'without WebGL a message is shown');if(!ok||errs.length)fail.push('no-webgl: '+errs.join(' | '));await b2.close()}
 await b.close();if(fail.length){console.log('\nFAILED\n'+fail.join('\n'));process.exit(1)}console.log('\nAll checks passed: no console errors, no external requests.')}
(check?smoke:shots)();
