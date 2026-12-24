// Keeps the prototype's documents in step with index.html (not served).
//   node docs/mockup3d/tools/docs.mjs            writes REFERENCE.md from the prototype's source
//   node docs/mockup3d/tools/docs.mjs --check    fails if a document is out of date or incomplete
// The check covers: REFERENCE.md equals the source; every close-up, app, state, setting, deep link and catalogue item is named in
// FEATURES.md; every stored field is named in REBUILD.md; links, anchors and pictures exist; every screenshot is used somewhere.
import fs from 'fs';import path from 'path';import vm from 'vm';import {fileURLToPath} from 'url';
const dir=path.dirname(path.dirname(fileURLToPath(import.meta.url))),src=fs.readFileSync(path.join(dir,'index.html'),'utf8'),check=process.argv.includes('--check');

/* ---------- Reading the source ---------- */
// End of the expression that starts at i: the first top-level , ; ) or ] outside strings, templates, comments and regular expressions
function endOf(s,i){let d=0,prev='';for(;i<s.length;i++){const c=s[i];
  if(c==="'"||c==='"'||c==='`'){i=skipString(s,i);prev='x';continue}
  if(c==='/'&&s[i+1]==='*'){i=s.indexOf('*/',i)+1;continue}
  if(c==='/'&&s[i+1]==='/'){i=s.indexOf('\n',i);continue}
  if(c==='/'&&/[(,=:[!&|?{};]/.test(prev)){let set=false;for(i++;s[i]!=='/'||set;i++){if(s[i]==='\\')i++;else if(s[i]==='[')set=true;else if(s[i]===']')set=false}prev='x';continue}
  if('([{'.includes(c))d++;else if(')]}'.includes(c)){if(!d)return i;d--}else if((c===','||c===';')&&!d)return i;
  if(/\S/.test(c))prev=c}return i}
function skipString(s,i){const q=s[i];for(i++;s[i]!==q;i++)if(s[i]==='\\')i++;return i}
const box=vm.createContext({});
vm.runInContext("function ago(n){return n===0?'today':n<0?'in '+-n+' days':n+' days ago'}",box);
function take(name){const m=new RegExp('(?:var |,)'+name+'=').exec(src);if(!m)throw new Error('not found in index.html: '+name);const a=m.index+m[0].length;return src.slice(a,endOf(src,a))}
// JSON round trip: plain objects of this realm, functions dropped
function read(name){vm.runInContext(name+'=('+take(name)+')',box);return JSON.parse(JSON.stringify(vm.runInContext(name,box)))}
const V={};for(const n of ['STATES','MOODS','MATS','CAT','ORDER','PALETTE','PRESETS','HAIRS','SHIRTS','SKINS','PANTS','CUTS','OUTFITS','GLASSES','VIEWS','BUZZ','FEATURES','FORDER','GROUPS','ROW','LINKS','TRAYLINK','PACK','PINGS','PLIGHT','MKNOCK','PAPERS','RIBS','DISH','FOOD','WISHES','DATES','DT','TOT','KNOW','DAILYQ','DAILYA','OPENW','HANG','LINES','ITEMDEF','CITIES'])V[n]=read(n);
read('LOOKDEF');vm.runInContext('function look(o){return Object.assign({},LOOKDEF,o)}',box);V.DEF=read('DEF');
const DATETIME=/'(\w+)'\.split\(''\)\.forEach\(function\(k,i\)\{DATES\[i\]\.tm=k/.exec(src)[1],DATEGEO=Object.fromEntries([...src.matchAll(/DATES\[(\d+)\]\.geo=\{lat:([-\d.]+),lng:([-\d.]+)\}/g)].map(m=>[m[1],m[2]+', '+m[3]]));
const stations=[...src.matchAll(/^STATIONS\.(\w+)=\{/gm)].map(m=>{const a=m.index+m[0].length-1,body=src.slice(a,endOf(src,a)),g=re=>(re.exec(body)||[])[1];
  return{id:m[1],item:g(/item:'(\w+)'/)||'figures',px:g(/[{, ]px:(\d+)/)||'depends on the form',at:g(/at:\[([\d,]+)\]/),place:JSON.parse((g(/place:(\['[^\]]*'\])/)||"['','']").replace(/'/g,'"'))}});
const QUIET=JSON.parse(/^(\[.*\])\.forEach\(function\(k\)\{FEATURES\[k\]=\{quiet:1\}/m.exec(src)[1].replace(/'/g,'"'));// can be tapped, but show no name
const progs=[...src.matchAll(/^\s*def\('(\w+)'/gm)].map(m=>m[1]);

/* ---------- Texts ---------- */
// L('de','en') and ['de','en'] pairs; what the code inserts is shown as {name}
function unescape_(s){return vm.runInContext(s,box)}
const NAMES=[[/^N\('mila'\)$|^data\.names\.mila$/,'partner'],[/^N\('noah'\)$/,'me'],[/^N\(/,'name'],[/^dayWord/,'day|days'],[/^daysTogether/,'daysTogether'],[/^daysTo/,'days'],[/^fmtDate/,'date'],[/^esc\(T?\(?(\w+)/,'title'],[/^ic\(|^kz\(|^badge\(/,'']];
function hole(e){e=e.trim();for(const [re,n] of NAMES)if(re.test(e))return n?'{'+n+'}':'';return'{n}'}
// Top-level positions of the characters in chars
function cuts(e,chars){const at=[];for(let i=0,d=0;i<e.length;i++){const ch=e[i];if(ch==="'"||ch==='"'){i=skipString(e,i);continue}if('([{'.includes(ch))d++;else if(')]}'.includes(ch))d--;else if(!d&&chars.includes(ch))at.push(i)}return at}
function parts(e){e=e.trim();if(e[0]==='('&&endOf(e,1)===e.length-1)return parts(e.slice(1,-1));const q=cuts(e,'?')[0];
  if(q!==undefined){let depth=0,colon=-1;for(const i of cuts(e,'?:')){if(i<=q)continue;if(e[i]==='?')depth++;else if(depth)depth--;else{colon=i;break}}const a=parts(e.slice(q+1,colon)),b=parts(e.slice(colon+1));return a||b?'{'+a+'|'+b+'}':''}
  const plus=cuts(e,'+');if(plus.length&&/'/.test(e)){let a=0,out='';for(const i of plus.concat(e.length)){out+=parts(e.slice(a,i));a=i+1}return out}
  return/^'(?:[^'\\]|\\.)*'$/.test(e)?unescape_(e):hole(e)}
function plain(e){return parts(e).replace(/<br>/g,' / ').replace(/<[^>]+>/g,'').replace(/&amp;/g,'&').replace(/\s+/g,' ').trim()}
const SECTIONS=[['var DEF=','Sample data'],['var STATES=','States'],['var MATS=','Decorating: catalogue'],['function drawView','Map and calendar in the room'],['/* ================= Oberfläche','Toasts and hints'],['/* ---------- Kopf, Zimmer-Fläche','Header, row at the bottom'],['var FEATURES=','Names of the objects'],['var hsLayer=','Room gestures'],['/* ---------- Status ---------- */','Status messages and page beside the phone'],['/* ---------- Einrichten:','Decorating'],["def('status'",'Status (`status`)'],["def('near'",'Close to your partner (`near`)'],['var PINGS=','Lamp (`ping`)'],["def('mail'",'Letter (`mail`)'],["def('list'",'Fridge (`list`)'],["def('calendar'",'Calendar (`calendar`)'],["def('morning'",'Morning note (`morning`)'],["def('games'",'Games (`games`), puzzle'],["def('quiz'",'Shelf (`quiz`), our book (`buch`)'],['var DAILYQ=','Question of the day (`daily`)'],['var TOT=','Dies oder das (`tot`)'],['var KNOW=','Partner quiz (`know`)'],["def('who'",'Who is more likely (`who`)'],['var MEM=','Memory (`memory`)'],["def('doodle'",'Doodle (`doodle`)'],['var DATES=','Dates (`dates`)'],['function byDate','Moments and map (`photos`, `map`)'],["def('suitcase'",'Suitcase and visit day (`suitcase`)'],["def('us'",'Us (`us`)'],["def('plant'",'Plant (`plant`)'],['var opened=','Parcels (`boxes`)'],["def('window'",'Window (`window`)'],['/* Am Ende eines Spiels','Room snapshot'],["def('settings'",'Settings (`settings`)'],["def('about'",'About (`about`)'],['function openLock','Lock screen'],['function openHome','Widgets'],['function onboarding','Introduction'],['var CARD=','Photo mode'],['function tour()','Guided tour'],['function newsTour','Since your last visit'],['/* ---------- Direkte Links','']].map(([a,t])=>{const i=src.indexOf(a);if(i<0)throw new Error('section not found: '+a);return[i,t]});
function texts(){const all=[],re=/\bL\(|\[(?=')/g;let m;const from=src.indexOf('var DEF=');re.lastIndex=from;
  while((m=re.exec(src))){const a=m.index+m[0].length;let e1;if(m[0]==='['){if(src[a]!=="'")continue;e1=skipString(src,a)+1;if(src[e1]!==','||src[e1+1]!=="'"||/^'[a-z][\w]*'$/.test(src.slice(a,e1)))continue;const e2=skipString(src,e1+1)+1;if(src[e2]!==']')continue;all.push([m.index,src.slice(a,e1),src.slice(e1+1,e2)])}
    else{e1=endOf(src,a);if(src[e1]!==',')continue;const e2=endOf(src,e1+1);if(src[e2]!==')')continue;const de=src.slice(a,e1);if(/^\w+$/.test(de))continue;all.push([m.index,de,src.slice(e1+1,e2)])}}
  const by=new Map(SECTIONS.filter(s=>s[1]).map(s=>[s[1],new Map()]));
  for(const [at,de,en] of all){let sec=null;for(const s of SECTIONS)if(at>=s[0])sec=s[1];if(!sec)continue;const D=plain(de),E=plain(en);if(!/[a-zäöüß]{2}/i.test(D.replace(/\{[^}]*\}/g,''))||/^(de-DE|#)/.test(D)||(D===E&&/^[a-z_\d]+$/.test(D)))continue;by.get(sec).set(D+'\u0000'+E,[D,E])}
  return by}

/* ---------- Writing REFERENCE.md ---------- */
const c=x=>'`'+x+'`',cell=s=>String(s).replace(/\|/g,'\\|').replace(/\n/g,' '),two=p=>Array.isArray(p)?p[0]===p[1]?p[0]:p[0]+' / '+p[1]:p;
const table=(head,rows)=>'| '+head.join(' | ')+' |\n| '+head.map(()=>'---').join(' | ')+' |\n'+rows.map(r=>'| '+r.map(cell).join(' | ')+' |').join('\n')+'\n';
const opts=o=>Object.keys(o).map(k=>c(k)+' '+two(o[k])).join(', ');
function reference(){const o=[],p=s=>o.push(s),R=V.DEF.room;
  p('# Reference: every value and text of the 3D room\n\n<!-- Generated by tools/docs.mjs from index.html. Do not edit by hand: run `node docs/mockup3d/tools/docs.mjs`. -->\n\nThis file is **generated from the prototype\'s source**, so it always shows what the prototype really uses. What the features do is in [FEATURES.md](FEATURES.md), how to build them in [REBUILD.md](REBUILD.md), the overview in [README.md](README.md). Texts are written „German / English“.\n');
  p('**Contents:** [States](#states) · [Light](#light) · [Furniture catalogue](#furniture-catalogue) · [Default room](#default-room) · [Colours and figures](#colours-and-figures) · [Moods](#moods) · [Close-ups](#close-ups) · [Objects in the room](#objects-in-the-room) · [Settings and their defaults](#settings-and-their-defaults) · [Other small tables](#other-small-tables) · [Sample content](#sample-content) · [Deep links](#deep-links) · [All texts](#all-texts)\n');
  p('## States\n');p(table(['Key','Name','Sentence','Second line','Icon','Dot','Light'],Object.entries(V.STATES).map(([k,s])=>[c(k),two(s.label),two(s.does),two(s.sub),c(s.icon),c(s.dot),s.mood])));
  p('## Light\n\nThe light follows the partner\'s state. `night` is how strongly windows and lamps take over (0 to 1).\n');p(table(['Light','Backdrop, light theme','Backdrop, dark theme','Sun colour','Sun','Sky light','Lamp','`night`'],Object.entries(V.MOODS).map(([k,m])=>[c(k),c(m.sky),c(m.dsky),c(m.sun),m.sunI,m.hemi,m.lamp,m.night])));
  p('## Furniture catalogue\n\n'+V.ORDER.length+' items. `form`, `mat` and every colour are stored per item in `room.items`.\n');
  p(table(['Item','Name','Forms','Materials','Colours','Details'],V.ORDER.map(k=>{const i=V.CAT[k];return[c(k),two(i.label),i.forms?opts(i.forms):'one form',(i.mats||[]).map(m=>c(m)+' '+two(V.MATS[m])).join(', ')||'–',(i.parts||[]).map(x=>c(x[0])+' '+two(x[1])).join(', ')||'–',(i.opts||[]).map(x=>c(x[0])+' '+two(x[1])+': '+opts(x[2])).concat((i.flags||[]).map(x=>c(x[0])+' '+two(x[1])+': on, off')).join('; ')||'–']})));
  p('## Default room\n');p(table(['Item','Values'],V.ORDER.filter(k=>V.ITEMDEF[k]).map(k=>[c(k),Object.entries(V.ITEMDEF[k]).map(([a,b])=>c(a)+' '+(typeof b==='string'?c(b):b)).join(', ')])));
  p(table(['Room field','Default'],Object.entries(R).filter(([k])=>!['items','look'].includes(k)).map(([k,v])=>[c(k),c(JSON.stringify(v))])));
  p(table(['Figure','Defaults'],Object.entries(R.look).map(([k,l])=>[c(k),Object.entries(l).map(([a,b])=>c(a)+' '+(typeof b==='string'?c(b):b)).join(', ')])));
  p('## Colours and figures\n');p('**Palette for furniture and accent** ('+V.PALETTE.length+'): '+V.PALETTE.map(c).join(' ')+'\n');
  p(table(['Part','Choices'],[['Hair colour',V.HAIRS],['Top colour',V.SHIRTS],['Skin tone',V.SKINS],['Trousers',V.PANTS]].map(([n,l])=>[n,l.map(x=>c(x[0])+' '+two(x[1])).join(', ')]).concat([['Hairstyle',opts(V.CUTS)],['Clothes',opts(V.OUTFITS)],['Glasses',opts(V.GLASSES)],['Accessories','`hat` Mütze / Beanie, `scarf` Schal / Scarf, `earrings` Ohrringe / Earrings']])));
  p('**Views** (window and pictures of the sample moments): '+opts(V.VIEWS)+'\n');
  p('## Moods\n\nA mood changes only the values listed here; everything else in the room stays.\n');p(table(['Mood','Changes'],V.PRESETS.map(x=>[two(x[0]),Object.entries(x[1]).map(([k,v])=>c(k)+' '+Object.entries(v).map(([a,b])=>a+' '+c(b)).join(' ')).join('; ')])));
  p('## Close-ups\n\nWidth and centre of the surface on the virtual screen (412 × 915).\n');p(table(['`STATIONS`','Object','Width in px','Centre x, y','Name on the way back'],stations.map(s=>[c(s.id),c(s.item),s.px,s.at,two(s.place)])));
  p('## Objects in the room\n\nThe six objects with a name, in the order the arrow keys visit them; the two figures come on top. `ay` is the height of the touch point within the object, from 0 (bottom) to 1.\n');p(table(['Object','Name','For screen readers','Icon','ay'],V.FORDER.map(k=>{const f=V.FEATURES[k];return[c(k),two(f.label),two(f.full||f.label),c(f.icon),f.ay??'above'];})));p('\nCan be tapped too, but show no name: '+QUIET.map(c).join(', ')+'.\n');
  p('## Settings and their defaults\n');p(table(['Key in `set`','Default'],Object.entries(V.DEF.set).map(([k,v])=>[c(k),c(JSON.stringify(v))])));
  p('## Other small tables\n');p(table(['What','Values'],[['Vibration in ms (on, off, on …)',Object.entries(V.BUZZ).map(([k,v])=>c(k)+' '+[].concat(v).join(', ')).join('; ')],['Bottom row, from left to right (`morning` only while a note waits)',Object.entries(V.ROW).map(([k,v])=>c(k)+' '+two(v[1])).join(', ')],['Belongs together: swiping sideways goes through these, back leads to the first',V.GROUPS.map(g=>g.map(c).join(', ')).join('; ')],['Greetings and their light',V.PINGS.map((x,i)=>two(x[1])+' '+c(V.PLIGHT[i][0])+' ('+two(V.PLIGHT[i][1])+')').join('; ')],['Sample knock in ms',V.MKNOCK.join(', ')],['Wrapping paper',V.PAPERS.map(x=>two(x[1])+' '+c(x[0])).join(', ')],['Ribbon',V.RIBS.map(x=>two(x[1])+' '+c(x[0])).join(', ')],['Places of 1 to 4 notes on the fridge (x, y)',Object.entries(V.HANG).map(([k,l])=>k+': '+l.map(q=>q.join(', ')).join(' · ')).join('; ')],['Lines shown per note',Object.entries(V.LINES).map(([k,l])=>k+': '+l.join(', ')).join('; ')],['Cities offered as a place name ('+V.CITIES.length+')',V.CITIES.map(x=>x[1]?x[0]+' / '+x[1]:x[0]).join(', ')]]));
  p('## Sample content\n\nEverything the prototype shows on a first visit. An app replaces it with real data.\n');
  p(table(['Content','Values'],[['Suitcase, one thing per day',V.PACK.map(x=>two(x[0])).join('; ')],['Next cooking date',two(V.DISH)+': '+V.FOOD.map(f=>two(f[1])).join(', ')],['Wish list for the visit',V.WISHES.map(x=>two(x[0])+' ('+x[1]+')').join('; ')],['Question of the day',two(V.DAILYQ)],['Partner\'s answer',two(V.DAILYA)],['Shared list',V.DEF.list.map(x=>two(x.t)+(x.c?' (ticked)':'')).join('; ')]]));
  p('**Date ideas**\n');p(table(['Idea','Length','Line','Time filter','Place'],V.DATES.map((d,i)=>[two(d[1]),two(d[2]),two(d[3]),two(V.DT[DATETIME[i]]),DATEGEO[i]||'–'])));
  p('**This or That**\n');p(table(['Left','Right','Partner chooses'],V.TOT.map(t=>[two(t[0]),two(t[1]),t[4]?'right':'left'])));
  p('**How well do you know your partner**\n');p(table(['Question','Answers (the right one in bold)'],V.KNOW.map(k=>[two(k[0]),k[1].map((a,i)=>i===k[2]?'**'+two(a)+'**':two(a)).join('; ')])));
  p('**Open when …**\n');p(table(['Label','Note inside','Hint when shaken'],V.OPENW.map(x=>x.map(two))));
  p('**Moments**\n');p(table(['Id','Title','Picture','By','Hearts','Date','Place'],V.DEF.moments.map(m=>[c(m.id),two(m.t),two(V.VIEWS[m.v])+', '+m.m,m.by,m.h,m.d,two(m.place.name)+' ('+m.place.lat+', '+m.place.lng+')'])));
  p('## Deep links\n\nCombine with `&`, for example `#lang=en&brief`.\n');const inv={};Object.entries(V.LINKS).forEach(([k,v])=>(inv[v]=inv[v]||[]).push(c('#'+k)));
  p(table(['Opens','Links'],Object.entries(inv).map(([k,l])=>[c(k),l.join(', ')]).concat([['Decorate mode',c('#einrichten')+', '+Object.keys(V.TRAYLINK).map(k=>c('#einrichten/'+k)).join(', ')+' or an item, for example '+c('#einrichten/sofa')],['Partner\'s state',Object.keys(V.STATES).map(k=>c('#status/'+k)).join(', ')],['Timeline',c('#zeitachse')],['Preview of the visit day',c('#besuchstag')],['Lock screen, widgets',c('#sperrbildschirm')+', '+c('#widgets')],['Guided tour',c('#tour')+', '+c('#rundgang')],['Language',c('#lang=de')+', '+c('#lang=en')],['Any app by its id',progs.map(k=>c('#'+k)).join(', ')]])));
  const by=texts(),n=[...by.values()].reduce((a,m)=>a+m.size,0);
  p('## All texts\n\n'+n+' pairs, grouped by the place they appear, ready for `values/strings.xml` and `values-en/strings.xml`. `{partner}`, `{me}`, `{days}`, `{date}`, `{title}` and other names in braces are filled in while the page runs; `{n}` is a number, and a choice such as `{Moment|Momente}` becomes a plural or two strings. A text made of several parts appears as its parts.\n');
  for(const [t,m] of by){if(!m.size)continue;p('### '+t+'\n');p(table(['German','English'],[...m.values()]))}
  return o.join('\n').replace(/\n{3,}/g,'\n\n')}

/* ---------- Checking ---------- */
const file=n=>path.join(dir,n),want=reference(),fail=[];
if(!check){fs.writeFileSync(file('REFERENCE.md'),want);console.log('REFERENCE.md written ('+Math.round(want.length/1024)+' KB)');process.exit(0)}
const get=n=>fs.existsSync(file(n))?fs.readFileSync(file(n),'utf8'):(fail.push(n+' is missing'),'');
if(get('REFERENCE.md')!==want)fail.push('REFERENCE.md is out of date: run node docs/mockup3d/tools/docs.mjs');
const feat=get('FEATURES.md'),build=get('REBUILD.md'),names=(doc,docName,list,what)=>list.forEach(k=>{if(!doc.includes('`'+k+'`'))fail.push(docName+' does not name the '+what+' `'+k+'`')});
names(feat,'FEATURES.md',stations.map(s=>s.id),'close-up');names(feat,'FEATURES.md',progs,'app');names(feat,'FEATURES.md',Object.keys(V.STATES),'state');names(feat,'FEATURES.md',Object.keys(V.DEF.set),'setting');names(feat,'FEATURES.md',V.ORDER,'catalogue item');
names(feat,'FEATURES.md',[...Object.keys(V.FEATURES),...QUIET],'object');names(build,'REBUILD.md',Object.keys(V.DEF),'stored field');names(build,'REBUILD.md',Object.keys(V.DEF.room),'room field');
// Links: files, anchors and pictures; GitHub's rule for heading anchors
const slug=h=>h.trim().toLowerCase().replace(/<[^>]+>/g,'').replace(/\[([^\]]*)\]\([^)]*\)/g,'$1').replace(/[^\p{L}\p{N}\s_-]/gu,'').replace(/\s/g,'-');
const strip=t=>t.replace(/```[\s\S]*?```/g,''),anchors=t=>{const seen={};return new Set([...strip(t).matchAll(/^#{1,6} (.+)$/gm)].map(m=>{const s=slug(m[1]),n=seen[s]=(seen[s]??-1)+1;return n?s+'-'+n:s}))};
const used=new Set(),docs=['README.md','FEATURES.md','REBUILD.md','REFERENCE.md','../../README.md','../../AGENTS.md'];
for(const d of docs){const t=get(d),here=path.dirname(file(d));for(const m of strip(t).matchAll(/\]\(([^)\s]+)\)|(?:src|href)="([^"]+)"/g)){const u=m[1]||m[2];if(/^[a-z]+:/i.test(u))continue;const [f,a]=u.split('#'),abs=f?path.resolve(here,f):file(d);
    if(!fs.existsSync(abs)){fail.push(d+': '+u+' does not exist');continue}if(/\.png$/.test(abs))used.add(abs);if(a&&/\.md$/.test(abs)&&!anchors(fs.readFileSync(abs,'utf8')).has(a))fail.push(d+': no heading for #'+a+(f?' in '+f:''))}
  for(const m of t.matchAll(/<img (?![^>]*alt="[^"]+")[^>]*>/g))fail.push(d+': picture without a description: '+m[0].slice(0,80))}
for(const sub of ['','ideas'])for(const f of fs.readdirSync(file('screenshots/'+sub)))if(/\.png$/.test(f)&&!used.has(file(path.join('screenshots',sub,f))))fail.push('screenshots/'+(sub?sub+'/':'')+f+' is not shown in any document');
const shots=fs.readFileSync(file('tools/shots.mjs'),'utf8');for(const f of fs.readdirSync(file('screenshots')))if(/\.png$/.test(f)&&!/^(strip|state)-/.test(f)&&!shots.includes("S('"+f.slice(0,-4)+"'")&&!shots.includes("'"+f.slice(0,-4)+"':[["))fail.push('screenshots/'+f+' cannot be retaken: no entry in shots.mjs');
if(Buffer.byteLength(src)>520000)fail.push('index.html is larger than 520 KB');
if(fail.length){console.log('✗ '+fail.join('\n✗ '));process.exit(1)}
console.log('✓ documents match the prototype: '+stations.length+' close-ups, '+progs.length+' apps, '+Object.keys(V.DEF.set).length+' settings, '+used.size+' pictures');
