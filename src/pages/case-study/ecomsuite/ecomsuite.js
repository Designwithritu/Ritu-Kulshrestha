export default function initEcomSuite(){
 var off=[];


 var stage=document.getElementById('stage'),imgs=[].slice.call(stage.querySelectorAll('img[data-s]')),steps=[].slice.call(document.querySelectorAll('.psteps [data-s]')),cur=document.getElementById('cur'),rip=document.getElementById('rip'),busy=document.getElementById('busy'),mask=document.getElementById('mask'),rvb=document.getElementById('rv-bar'),rvc=document.getElementById('rv-chk');
 var fields=[].slice.call(stage.querySelectorAll('.t'));
 function $(i){return document.getElementById(i)}
 function show(n){imgs.forEach(function(i,k){i.classList.toggle('on',k===n)});steps.forEach(function(b,k){b.classList.toggle('on',k===n)});if(n!==0){fields.forEach(function(f){if(!f.classList.contains('si')){f.textContent=''}});rvb.classList.remove('show');rvc.classList.remove('show')}if(n!==1){fields.forEach(function(f){if(f.classList.contains('si')){f.textContent=''}});mask.classList.remove('show')}}
 function sleep(ms){return new Promise(function(r){setTimeout(r,ms)})}
 function at(x,y,ms){cur.style.transitionDuration=(ms||1200)+'ms,'+(ms||1200)+'ms,.3s,.12s';cur.style.left=x+'%';cur.style.top=y+'%'}
 async function click(x,y){rip.style.left=x+'%';rip.style.top=y+'%';cur.classList.add('press');rip.classList.remove('go');void rip.offsetWidth;rip.classList.add('go');await sleep(180);cur.classList.remove('press')}
 function reset(){fields.forEach(function(f){f.textContent='';f.classList.remove('on')});rvb.classList.remove('show');rvc.classList.remove('show');mask.classList.remove('show');busy.style.display='none'}
 var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches,visible=true,alive=0;
 async function loop(){
  var id=++alive;function ok(){return id===alive&&visible}
  async function typ(el,txt,ms){el.classList.add('on');for(var i=1;i<=txt.length&&ok();i++){el.textContent=txt.slice(0,i);await sleep(ms||70)}el.classList.remove('on')}
  async function fill(el,x,y,txt,ms){at(x,y,650);await sleep(750);if(!ok())return;await click(x,y);await sleep(150);await typ(el,txt,ms);await sleep(200)}
  while(ok()){
   reset();show(0);cur.classList.remove('show');cur.style.transition='none';at(92,90,1);void cur.offsetWidth;cur.style.transition='';
   await sleep(900);if(!ok())break;cur.classList.add('show');await sleep(200);
   await fill($('f-first'),45,26.1,'Jane');if(!ok())break;
   await fill($('f-last'),70,26.1,'Austin');if(!ok())break;
   await fill($('f-phone'),50,35,'9876543210');if(!ok())break;
   await fill($('f-email'),70,35,'jane.austin@example.com',55);if(!ok())break;
   await fill($('f-pw'),45,43.9,'••••••••••••',90);if(!ok())break;
   rvb.classList.add('show');await sleep(700);
   await fill($('f-cpw'),70,43.9,'••••••••••••',90);if(!ok())break;
   at(40.5,58.8,700);await sleep(800);if(!ok())break;await click(40.5,58.8);rvc.classList.add('show');await sleep(600);if(!ok())break;
   at(76.2,68.9,800);await sleep(900);if(!ok())break;await click(76.2,68.9);await sleep(300);
   cur.classList.remove('show');busy.textContent='Check your email to activate your account…';busy.style.display='block';await sleep(1500);busy.style.display='none';if(!ok())break;
   show(1);mask.classList.add('show');cur.classList.add('show');at(75,50,1);await sleep(700);if(!ok())break;
   await fill($('s-email'),56,42.2,'jane.austin@example.com',55);if(!ok())break;
   await fill($('s-pw'),56,51.5,'••••••••••••',90);if(!ok())break;
   at(59.8,57.8,700);await sleep(800);if(!ok())break;await click(59.8,57.8);await sleep(450);if(!ok())break;
   show(2);await sleep(1300);if(!ok())break;
   at(79.9,18.8,1500);await sleep(1600);if(!ok())break;
   await click(79.9,18.8);await sleep(300);cur.classList.remove('show');busy.textContent='Linking your Amazon account…';busy.style.display='block';await sleep(1100);busy.style.display='none';if(!ok())break;
   show(3);await sleep(4200);
  }
 }
 if(reduce){show(3)}else{
  var io=new IntersectionObserver(function(e){visible=e[0].isIntersecting;if(visible){loop()}else{alive++;busy.style.display='none'}},{threshold:.35});io.observe(stage);off.push(function(){io.disconnect()});
 }
 var secs=[].slice.call(document.querySelectorAll('section[data-label]')),nav=document.getElementById('nav');
 secs.forEach(function(s){var a=document.createElement('a');a.href='#'+s.id;a.innerHTML='<i></i><span>'+s.dataset.label+'</span>';nav.appendChild(a)});
 var links=[].slice.call(nav.children),bar=document.getElementById('bar');
 function upd(){var h=document.documentElement,sc=h.scrollTop||document.body.scrollTop,max=h.scrollHeight-h.clientHeight;
  bar.style.width=(max>0?sc/max*100:0)+'%';var cur=0;secs.forEach(function(s,i){if(s.getBoundingClientRect().top<window.innerHeight*.4)cur=i});
  links.forEach(function(l,i){l.classList.toggle('on',i===cur)})}
 addEventListener('scroll',upd,{passive:true});addEventListener('resize',upd);upd();off.push(function(){removeEventListener('scroll',upd);removeEventListener('resize',upd)});
 document.querySelectorAll('#tabs button').forEach(function(b){b.addEventListener('click',function(){document.querySelectorAll('#tabs button').forEach(function(x){x.classList.remove('on')});b.classList.add('on')})});
 var pgb=[].slice.call(document.querySelectorAll('#pg button'));
 pgb.forEach(function(b){b.addEventListener('click',function(){var n=b.textContent;if(/^\d+$/.test(n)){pgb.forEach(function(x){x.classList.remove('on')});b.classList.add('on')}})});
 var pw=document.getElementById('pw');
 if(pw){pw.addEventListener('input',function(){var v=pw.value,a=v.length>=6,b=/[^A-Za-z0-9]/.test(v),c=/[a-z]/.test(v)&&/[A-Z]/.test(v),d=/\d/.test(v),n=(a?1:0)+(b?1:0)+(c?1:0)+(d?1:0);if(!v)n=0;
  document.getElementById('r1').className=a?'ok':'';document.getElementById('r2').className=b?'ok':'';
  var cols=['#D92D21','#F5D547','#4DAF51','#4DAF51'];[].slice.call(document.querySelectorAll('#sb i')).forEach(function(e,i){e.style.background=i<n?cols[i]:''})})}
 var lb=document.getElementById('lb'),li=lb.querySelector('img');
 document.querySelectorAll('figure img').forEach(function(im){im.addEventListener('click',function(){li.src=im.src;li.alt=im.alt;lb.classList.add('on')})});
 lb.addEventListener('click',function(){lb.classList.remove('on')});var onKey=function(e){if(e.key==='Escape')lb.classList.remove('on')};addEventListener('keydown',onKey);off.push(function(){removeEventListener('keydown',onKey)});
 return function(){alive++;off.forEach(function(f){f()})}
}
