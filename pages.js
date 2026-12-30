/* Aerostar Edge: what each course, sign-up and learning page does. The page is named in <main data-page="...">.
   Everything here is a preview: no form, code or payment is sent anywhere until you connect your own server. */
(() => {
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const PHOTO={"ai": "../images/ai-for-all.webp", "english": "../images/english-communication.webp", "personality": "../images/personality-development.webp", "grooming": "../images/professional-grooming.webp", "cabin": "../images/cabin-crew.webp", "management": "../images/airport-management.webp", "ground": "../images/airport-ground-staff.webp", "marketing": "../images/digital-marketing.webp", "interview": "../images/interview-preparation.webp"};
const PAGE={
'courses'(){
/* Filters, search and sort. The choices are kept in the page address, so a filtered list can be shared. */
const cards=$$('.course-card'),grid=$('.card-grid'),boxes=$$('.opt input'),searches=$$('.search'),q=$('.search input'),sort=$('.list-bar select');
const subj={aviation:'Aviation',digital:'Digital and AI',career:'Career skills'};
const name=c=>$('h3',c).textContent;let term='';
const apply=()=>{
  const on=n=>boxes.filter(b=>b.name===n&&b.checked).map(b=>b.value),s=on('subject'),l=on('level'),w=term.toLowerCase().split(/\s+/).filter(Boolean);let n=0;
  cards.forEach(c=>{const t=(c.textContent+' '+c.dataset.cat).toLowerCase();
    const ok=(!s.length||s.some(v=>subj[v]===c.dataset.cat))&&(!l.length||l.includes(c.dataset.level))&&w.every(x=>t.includes(x));
    c.hidden=!ok;n+=ok});
  const d={az:1,za:-1}[sort.value];
  grid.append(...(d?[...cards].sort((a,b)=>d*name(a).localeCompare(name(b))):cards));
  /* AI Series: follow the search box, and show unless another subject or level is chosen */
  const ai=$('.aiset.all'),fits=(!s.length||s.includes('digital'))&&(!l.length||l.includes('beginner'));let m=0;
  $$('li',ai).forEach(c=>{const ok=fits&&w.every(x=>c.dataset.find.toLowerCase().includes(x));c.hidden=!ok;m+=ok});ai.hidden=!m;
  $('#count').textContent=n+(n===1?' course':' courses')+(m&&term?' and '+m+' AI Series':'');grid.hidden=!n;$('.empty').hidden=n>0||m>0&&!!term;
  const p=new URLSearchParams();if(term)p.set('q',term);s.forEach(v=>p.append('subject',v));l.forEach(v=>p.append('level',v));if(d)p.set('sort',sort.value);
  try{history.replaceState(null,'',location.pathname+(p.size?'?'+p:''))}catch{}
};
const load=p=>{term=(p.get('q')||'').trim();q.value=term;boxes.forEach(b=>b.checked=p.getAll(b.name).includes(b.value));sort.value=['az','za'].includes(p.get('sort'))?p.get('sort'):'pop';apply()};
const clear=()=>{boxes.forEach(b=>b.checked=false);term=q.value='';apply()};
boxes.forEach(b=>b.onchange=apply);sort.onchange=apply;$('.side-filters').onsubmit=e=>e.preventDefault();
$('.clear').onclick=clear;$('.clear2').onclick=()=>{clear();$('.clear').focus()};
searches.forEach(f=>f.onsubmit=e=>{e.preventDefault();term=$('input',f).value.trim();q.value=term;$('#drawer').classList.remove('open');apply();$('.course-list').scrollIntoView()});
$$('a[href^="courses.html"]').forEach(a=>a.addEventListener('click',e=>{if(e.ctrlKey||e.metaKey||e.shiftKey)return;e.preventDefault();load(new URL(a.href).searchParams);scrollTo({top:0})}));

load(new URLSearchParams(location.search));
},

'course'(){
/* Section links: underline the section being read */
const tl=$$('.sect-tabs a'),secs=tl.map(a=>$(a.getAttribute('href'))),bar=$('.sect-tabs');let was;
const spy=()=>{const y=bar.getBoundingClientRect().bottom+60,end=scrollY+innerHeight>=document.documentElement.scrollHeight-2;let i=0;secs.forEach((s,k)=>{if(s.getBoundingClientRect().top<=y)i=k});if(end)i=secs.length-1;
  if(i===was)return;was=i;tl.forEach((a,k)=>{a.classList.toggle('on',k===i);k===i?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current')});bar.scrollLeft=tl[i].offsetLeft-20};
addEventListener('scroll',spy,{passive:true});spy();
},

'series'(){
/* Copy the sample prompt */
$('#copy').onclick=async e=>{const b=e.target,p=$('#prompt');let ok=true;
  try{await navigator.clipboard.writeText(p.textContent)}catch{getSelection().selectAllChildren(p);ok=document.execCommand('copy');if(ok)getSelection().removeAllRanges()}
  b.textContent=ok?'Copied':'Select the text and copy it';setTimeout(()=>b.textContent='Copy prompt',2500)};
},

'ai-series'(){
/* Copy the sample prompt */
$('#copy').onclick=async e=>{const b=e.target,p=$('#promptText');let ok=true;
  try{await navigator.clipboard.writeText(p.textContent)}catch{getSelection().selectAllChildren(p);ok=document.execCommand('copy');if(ok)getSelection().removeAllRanges()}
  b.textContent=ok?'Copied':'Select the text and copy it';setTimeout(()=>b.textContent='Copy prompt',2500)};
},

'join'(){
/* Join form. Preview only: nothing typed here is sent or saved, and no code goes out.
   Before launch, connect these three steps to your server and delete the sample values. */
const hasAccount=async mobile=>mobile==='9999999999';
const sendCode=async mobile=>{};
const checkCode=async(mobile,code)=>code==='123456';

/* After joining: the course they came from, or My learning */
const COURSES={"ai": {"name": "AI for All", "page": "ai-for-all.html", "path": "digital career path"}, "english": {"name": "English Communication", "page": "english-communication.html", "path": "cabin crew path"}, "personality": {"name": "Personality Development", "page": "personality-development.html", "path": "job-ready graduate path"}, "grooming": {"name": "Professional Grooming", "page": "professional-grooming.html", "path": "cabin crew path"}, "cabin": {"name": "Cabin Crew", "page": "cabin-crew.html", "path": "cabin crew path"}, "management": {"name": "Airport Management", "page": "airport-management.html", "path": "airport career path"}, "ground": {"name": "Airport Ground Staff", "page": "airport-ground-staff.html", "path": "airport career path"}, "marketing": {"name": "Digital Marketing", "page": "digital-marketing.html", "path": "digital career path"}, "interview": {"name": "Interview Preparation", "page": "interview-preparation.html", "path": "cabin crew path"}},from=new URLSearchParams(location.search).get('course');
const next=from==='cabin'?'lesson.html?new':Object.hasOwn(COURSES,from)?COURSES[from].page+'#modules':'my-learning.html?new';

const join=$('#join'),otp=$('#otp');let mobile='';
const err=(id,msg,html)=>{const i=$('#'+id),e=$('#e-'+id);i.setAttribute('aria-invalid',!!msg);e.hidden=!msg;e.textContent=msg||'';if(html)e.append(' ',html);return !msg};
$$('.f input').forEach(i=>i.addEventListener('input',()=>err(i.id,'')));
const clean=v=>{v=v.replace(/\D/g,'');return v.length===12&&v.startsWith('91')?v.slice(2):v.length===11&&v[0]==='0'?v.slice(1):v};
const sample='Preview: no real code is sent. Use 123456.';
join.onsubmit=async e=>{e.preventDefault();mobile=clean($('#mobile').value);
  const ok=[err('name',$('#name').value.trim()?'':'Enter your full name.'),err('mobile',/^[6-9]\d{9}$/.test(mobile)?'':'Enter a 10-digit mobile number.'),err('email',/^\S+@\S+\.\S+$/.test($('#email').value.trim())?'':'Enter a valid email address.')];
  if(ok.includes(false)){$('#join [aria-invalid=true]').focus();return}
  if(await hasAccount(mobile)){const a=document.createElement('a');a.href='login.html';a.textContent='Log in instead.';err('mobile','This number already has an account.',a);$('#mobile').focus();return}
  await sendCode(mobile);$('#sent').textContent='Enter the 6-digit code we sent to +91 '+mobile.slice(0,5)+' '+mobile.slice(5)+'.';
  $('#code').value='';err('code','');$('#note').textContent=sample;join.hidden=true;otp.hidden=false;$('#code').focus()};
otp.onsubmit=async e=>{e.preventDefault();if(await checkCode(mobile,$('#code').value.trim()))location.href=next;else{err('code','That code is not right. Check it or ask for a new one.');$('#code').focus()}};
$('#again').onclick=async()=>{await sendCode(mobile);$('#code').value='';err('code','');$('#note').textContent='New code sent. '+sample;$('#code').focus()};
$('#back').onclick=()=>{otp.hidden=true;join.hidden=false;$('#mobile').focus()};
},

'login'(){
/* Log in form. Preview only: nothing typed here is sent or saved, and no code goes out.
   Before launch, connect these steps to your server and delete the sample code. */
const sendCode=async to=>{};
const checkCode=async(to,code)=>code==='123456';
$('#google').onclick=()=>{const m=$('#gmsg');m.hidden=false;m.textContent='Google log in is not connected yet.'};

const login=$('#login'),otp=$('#otp');let to='';
const err=(id,msg)=>{const e=$('#e-'+id);$('#'+id).setAttribute('aria-invalid',!!msg);e.hidden=!msg;e.textContent=msg};
$$('.f input').forEach(i=>i.addEventListener('input',()=>err(i.id,'')));
const clean=v=>{v=v.replace(/\D/g,'');return v.length===12&&v.startsWith('91')?v.slice(2):v.length===11&&v[0]==='0'?v.slice(1):v};
const sample='Preview: no real code is sent. Use 123456.';
login.onsubmit=async e=>{e.preventDefault();const v=$('#who').value.trim(),m=clean(v),mail=/^\S+@\S+\.\S+$/.test(v);
  if(!mail&&!(/^[+\d\s()-]+$/.test(v)&&/^[6-9]\d{9}$/.test(m))){err('who','Enter a 10-digit mobile number or a valid email address.');$('#who').focus();return}
  to=mail?v:m;await sendCode(to);$('#sent').textContent='Enter the 6-digit code we sent to '+(mail?v:'+91 '+m.slice(0,5)+' '+m.slice(5))+'.';
  $('#code').value='';err('code','');$('#note').textContent=sample;login.hidden=true;otp.hidden=false;$('#code').focus()};
otp.onsubmit=async e=>{e.preventDefault();if(await checkCode(to,$('#code').value.trim()))location.href='my-learning.html';else{err('code','That code is not right. Check it or ask for a new one.');$('#code').focus()}};
$('#again').onclick=async()=>{await sendCode(to);$('#code').value='';err('code','');$('#note').textContent='New code sent. '+sample;$('#code').focus()};
$('#back').onclick=()=>{otp.hidden=true;login.hidden=false;$('#who').focus()};
},

'enrol'(){
/* Fill in your prices here: course fee, path fee, then GST and total for each. */
const FEES={course:{fee:'₹X,XXX',gst:'₹XXX',total:'₹X,XXX'},path:{fee:'₹X,XXX',gst:'₹XXX',total:'₹X,XXX'}};

/* The course comes from the address, for example ?course=ai */
const COURSES={"ai": {"name": "AI for All", "page": "ai-for-all.html", "path": "digital career path"}, "english": {"name": "English Communication", "page": "english-communication.html", "path": "cabin crew path"}, "personality": {"name": "Personality Development", "page": "personality-development.html", "path": "job-ready graduate path"}, "grooming": {"name": "Professional Grooming", "page": "professional-grooming.html", "path": "cabin crew path"}, "cabin": {"name": "Cabin Crew", "page": "cabin-crew.html", "path": "cabin crew path"}, "management": {"name": "Airport Management", "page": "airport-management.html", "path": "airport career path"}, "ground": {"name": "Airport Ground Staff", "page": "airport-ground-staff.html", "path": "airport career path"}, "marketing": {"name": "Digital Marketing", "page": "digital-marketing.html", "path": "digital career path"}, "interview": {"name": "Interview Preparation", "page": "interview-preparation.html", "path": "cabin crew path"}};
const key=new URLSearchParams(location.search).get('course'),k=Object.hasOwn(COURSES,key)?key:'cabin',c=COURSES[k];
$('h1').textContent='Enrol in '+c.name;$('#back').textContent=c.name;$('#back').href=c.page;$('#pname').textContent='Full '+c.path;
$('.sum img').src=PHOTO[k];$('#f-course').textContent=FEES.course.fee;$('#f-path').textContent=FEES.path.fee;
const form=$('.pay'),plan=()=>$('[name=plan]:checked').value;
const sum=()=>{const p=plan(),x=FEES[p];$('#item').textContent=p==='path'?c.path[0].toUpperCase()+c.path.slice(1):c.name;$('#s-fee').textContent=x.fee;$('#s-gst').textContent=x.gst;$('#s-tot').textContent=x.total;$('#go').textContent='Pay '+x.total};
$$('[name=plan]').forEach(r=>r.onchange=sum);sum();

/* Payment. Preview only: replace pay() with your payment provider's own checkout.
   Never collect card numbers, UPI PINs or bank passwords in this page.
   To see the failed message, add &pay=fail (or ?pay=fail) to the address. */
const pay=async()=>new URLSearchParams(location.search).get('pay')!=='fail';
const err=(id,msg)=>{const e=$('#e-'+id);$('#'+id).setAttribute('aria-invalid',!!msg);e.hidden=!msg;e.textContent=msg;return !msg};
$$('.f input').forEach(i=>i.addEventListener('input',()=>err(i.id,'')));
const clean=v=>{v=v.replace(/\D/g,'');return v.length===12&&v.startsWith('91')?v.slice(2):v.length===11&&v[0]==='0'?v.slice(1):v};
form.onsubmit=async e=>{e.preventDefault();
  const ok=[err('name',$('#name').value.trim()?'':'Enter your full name.'),err('mobile',/^[6-9]\d{9}$/.test(clean($('#mobile').value))?'':'Enter a 10-digit mobile number.')];
  if(ok.includes(false)){$('.pay [aria-invalid=true]').focus();return}
  const paid=await pay(),h=$('.res h2'),b=document.createElement(paid?'a':'button');b.className='btn';
  h.textContent=paid?'Payment received. All five modules are open now. We have emailed your receipt.':'The payment did not go through and you are not enrolled yet. Try again or use another method.';
  b.textContent=paid?'Continue learning':'Try again';
  if(paid)b.href=k==='cabin'?'lesson.html':'my-learning.html';else b.onclick=()=>{$('#after').hidden=true;form.hidden=false;$('[name=how]:checked').focus()};
  $('.res').classList.toggle('no',!paid);$('#next').replaceChildren(b);form.hidden=true;$('#after').hidden=false;scrollTo({top:0});h.focus({preventScroll:true})};
},

'my-learning'(){
/* In progress and Completed */
const tabs=$$('[role=tab]');
const pick=t=>tabs.forEach(b=>{const on=b===t;b.setAttribute('aria-selected',on);b.tabIndex=on?0:-1;document.getElementById(b.getAttribute('aria-controls')).hidden=!on});
tabs.forEach((t,i)=>{t.onclick=()=>pick(t);t.onkeydown=e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){const n=tabs[1-i];pick(n);n.focus()}}});

/* New learner: add ?new to the address to see this version */
if(new URLSearchParams(location.search).has('new')){$$('.has').forEach(e=>e.hidden=true);$('.new').hidden=false;$('h1').textContent='Welcome, Riya'}
},

'lesson'(){
/* Lesson text. Add the other lessons here, using the lesson number:
   7:{about:'...',task:'...'} */
const text={6:{about:$('.about').textContent,task:$('.try p').textContent}};
const total=20,items=$$('.lesson-list li button'),h=$('h1'),status=$('#status'),answers={};let cur=6;
const name=n=>items[n-1].textContent;
const say=t=>{status.textContent=t;status.hidden=!t};
const count=()=>{const d=$$('.lesson-list li.done').length;$('.prog progress').value=d;$('#count').textContent=d+' of '+total+' lessons done'};
const open=n=>{
  answers[cur]=$('#ans').value;cur=n;
  items.forEach((b,i)=>i===n-1?b.setAttribute('aria-current','true'):b.removeAttribute('aria-current'));
  h.textContent=name(n);document.title='Lesson: '+name(n)+' | Aerostar Edge';
  const t=text[n];$('.about').textContent=t?t.about:'The text for this lesson has not been added yet.';
  $('.try').hidden=!t;if(t)$('.try p').textContent=t.task;$('#ans').value=answers[n]||'';
  play(false);seek(n===6?520:0);lock(null)};
items.forEach((b,i)=>b.onclick=()=>{say('');open(i+1);if(innerWidth<=900)$('.room').scrollIntoView()});

/* Mark as done. Send the finished lesson to your server here, once accounts are connected. */
$('#next').onclick=()=>{
  items[cur-1].parentNode.classList.add('done');count();
  if(cur<items.length){const n=cur+1;open(n);say('Lesson done. Next: '+name(n)+'.');h.focus({preventScroll:true})}
  else{say('Lesson done. Enrol to open modules 4 and 5. After them comes the ');const a=document.createElement('a');a.href='assessment.html';a.textContent='final assessment (preview)';a.className='text-link';status.append(a,'.');lock($('.locked'))}
};

/* Locked modules */
const box=$('#lock');
const lock=b=>{$$('.locked').forEach(x=>x.setAttribute('aria-expanded',x===b));box.hidden=!b;if(b)b.parentNode.after(box)};
$$('.locked').forEach(b=>b.onclick=()=>lock(b.getAttribute('aria-expanded')==='true'?null:b));

/* Player controls. There is no video file yet, so only the clock moves. */
const v=$('.video'),bar=$('.ctrl input'),pb=$('.play');let timer;
const mmss=s=>String(s/60|0).padStart(2,'0')+':'+String(s%60).padStart(2,'0');
const seek=s=>{bar.value=s;bar.style.setProperty('--p',s/bar.max*100+'%');$('#now').textContent=mmss(+s);bar.setAttribute('aria-valuetext',mmss(+s))};
const play=on=>{clearInterval(timer);v.classList.toggle('on',on);pb.setAttribute('aria-label',on?'Pause':'Play');
  if(on)timer=setInterval(()=>{+bar.value<+bar.max?seek(+bar.value+1):play(false)},1000)};
pb.onclick=()=>play(!v.classList.contains('on'));bar.oninput=()=>seek(bar.value);seek(520);
$('#cc').onclick=e=>{const on=e.target.getAttribute('aria-pressed')!=='true';e.target.setAttribute('aria-pressed',on);$('.cap').hidden=!on};

/* Connection message */
const net=()=>$('#offline').hidden=navigator.onLine;addEventListener('online',net);addEventListener('offline',net);net();

/* A new learner, sent here by the Join page, starts at lesson 1 */
if(new URLSearchParams(location.search).has('new')){$$('.lesson-list li.done').forEach(l=>l.classList.remove('done'));count();open(1)}
},

'assessment'(){
/* Pass mark in percent. This is a suggestion: please confirm it. */
const PASS=60;
/* Sample questions. "right" is the position of the correct answer, counting from 0.
   For real exams, keep the answers and the marking on your server, not in this page. */
const Q=[
 {q:'A passenger wants to swap seats during boarding. What should you do first?',a:['Let them sit anywhere that is free','Ask them to take their assigned seat until boarding is complete','Tell them to leave the aircraft','Ignore the request'],right:1},
 {q:'The meal a passenger chose has run out. What should you say?',a:['Tell them they should have asked earlier','Skip the row and carry on','Apologise and offer the choices you still have','Tell them to wait until landing'],right:2},
 {q:'A passenger complains loudly about a delay. How should you begin?',a:['Listen calmly and let them explain','Ask them to stop talking','Say that delays are not your problem','Walk away until they are quiet'],right:0},
 {q:'A passenger who uses a wheelchair is boarding. What is the best way to help?',a:['Move the wheelchair without asking','Speak only to the person travelling with them','Leave them to manage alone','Ask them what help they would like'],right:3},
 {q:'Who gives you the safety training you need before you fly as crew?',a:['Your friends who already fly','The airline, after it selects you','A travel agent','Nobody, as it is not needed'],right:1}];
const form=$('.quiz'),box=$('fieldset'),need=$('.need'),res=$('.res');let n=0,picked=[];
const show=focus=>{const x=Q[n];$('.q-step').textContent='Question '+(n+1)+' of '+Q.length;$('.quiz progress').value=n+1;$('#q').textContent=x.q;
  box.replaceChildren(...x.a.map((t,i)=>{const l=document.createElement('label'),r=document.createElement('input');l.className='ans';r.type='radio';r.name='answer';r.value=i;l.append(r,t);return l}));
  form.querySelector('.btn').textContent=n===Q.length-1?'See my result':'Next question';need.hidden=true;if(focus){$('#q').focus({preventScroll:true});scrollTo({top:0})}};
box.onchange=()=>need.hidden=true;
form.onsubmit=e=>{e.preventDefault();const c=box.querySelector(':checked');if(!c){need.hidden=false;box.querySelector('input').focus();return}
  picked[n]=+c.value;if(++n<Q.length)show(true);else finish()};
const btn=(t,h,cls='')=>{const b=document.createElement(h?'a':'button');b.className='btn '+cls;b.textContent=t;if(h)b.href=h;else b.onclick=()=>{n=0;picked=[];res.hidden=true;form.hidden=false;show(true)};return b};
const finish=()=>{const p=Math.round(Q.filter((x,i)=>x.right===picked[i]).length/Q.length*100),ok=p>=PASS;
  form.hidden=true;res.hidden=false;res.classList.toggle('no',!ok);
  $('.res h1').textContent=ok?'You passed with '+p+'%. Your certificate for Cabin Crew is ready.':'You scored '+p+'%. You need '+PASS+'% to pass. Review the lessons, then try again.';
  $('.res .actions').replaceChildren(...(ok?[btn('View certificate','certificate.html')]:[btn('Review lessons','lesson.html'),btn('Try again','','b')]));
  $('.res h1').focus({preventScroll:true});scrollTo({top:0})};
show(false);
},

'certificate'(){
/* Download: opens the print window, where "Save as PDF" saves the certificate */
$('#dl').onclick=()=>print();
/* The course comes from the address, for example ?course=grooming */
const COURSES={"ai": {"name": "AI for All", "page": "ai-for-all.html", "path": "digital career path"}, "english": {"name": "English Communication", "page": "english-communication.html", "path": "cabin crew path"}, "personality": {"name": "Personality Development", "page": "personality-development.html", "path": "job-ready graduate path"}, "grooming": {"name": "Professional Grooming", "page": "professional-grooming.html", "path": "cabin crew path"}, "cabin": {"name": "Cabin Crew", "page": "cabin-crew.html", "path": "cabin crew path"}, "management": {"name": "Airport Management", "page": "airport-management.html", "path": "airport career path"}, "ground": {"name": "Airport Ground Staff", "page": "airport-ground-staff.html", "path": "airport career path"}, "marketing": {"name": "Digital Marketing", "page": "digital-marketing.html", "path": "digital career path"}, "interview": {"name": "Interview Preparation", "page": "interview-preparation.html", "path": "cabin crew path"}},key=new URLSearchParams(location.search).get('course'),course=COURSES[Object.hasOwn(COURSES,key)?key:'cabin'];
$('#cn').textContent=course.name;$('#nx').href=''+course.path.replaceAll(' ','-')+'.html';

/* Share: opens a LinkedIn post for the learner to check and send */
$('#li').href='https://www.linkedin.com/feed/?shareActive=true&text='+encodeURIComponent('I have completed the '+course.name+' online course with Aerostar Edge.');

/* Verify. Preview only: this list holds one sample. Before launch, replace find() with a call to
   your server, so real certificates are checked against your records. */
const sample={'AE-XXXX-XXXX':{name:'Riya S.',course:'Cabin Crew',date:'24 December 2026'}};
const find=async id=>sample[id];
$('.verify form').onsubmit=async e=>{e.preventDefault();const f=$('#cid'),out=$('.ans');
  const id=f.value.trim().toUpperCase().replace(/\s+/g,'');
  const c=id&&await find(id);out.hidden=false;out.classList.toggle('no',!c);
  out.textContent=!id?'Enter a certificate ID.':c?'This certificate is genuine. It was issued to '+c.name+' for '+c.course+' on '+c.date+'. (Sample result)':'We cannot find this ID. Check the letters and numbers and try again.';if(!c)f.focus()};
},

'contact'(){
/* Message form. Preview only: nothing is sent or saved. Before launch, make send() post the
   details to your server, and delete the "Preview only" line under the "Message sent" text. */
const send=async details=>{};
const form=$('.boxed form');
const err=(id,msg)=>{const e=$('#e-'+id);$('#'+id).setAttribute('aria-invalid',!!msg);e.hidden=!msg;e.textContent=msg;return !msg};
$$('.f input,.f textarea').forEach(i=>i.addEventListener('input',()=>err(i.id,'')));
const digits=v=>{v=v.replace(/\D/g,'');return v.length===12&&v.startsWith('91')?v.slice(2):v.length===11&&v[0]==='0'?v.slice(1):v};
form.onsubmit=async e=>{e.preventDefault();const v=id=>$('#'+id).value.trim(),mobile=digits(v('mobile'));
  const ok=[err('name',v('name')?'':'Enter your full name.'),err('mobile',/^[6-9]\d{9}$/.test(mobile)?'':'Enter a 10-digit mobile number.'),err('msg',v('msg')?'':'Write your message.')];
  if(ok.includes(false)){$('.boxed [aria-invalid=true]').focus();return}
  await send({name:v('name'),mobile,topic:v('topic'),message:v('msg')});form.hidden=true;$('#sent').hidden=false;$('#sent h2').focus()};

/* Links such as ?topic=Placement&job=... fill in part of the form */
{const p=new URLSearchParams(location.search),t=p.get('topic'),j=p.get('job'),s=p.get('series');if([...$('#topic').options].some(o=>o.value===t))$('#topic').value=t;
if(j||s){$('#msg').value=j?'Please tell me more about this job: '+j+'.':'Please tell me more about the AI Series: '+s+'.';$('.boxed').scrollIntoView({block:'center'})}}
}
};
const run=PAGE[$('main').dataset.page];if(run)run();
})();
