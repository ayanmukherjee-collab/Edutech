// Empower Edutech
// The working page has no remote dependencies. Edit the source files, then run build.cjs.
'use strict';
const one = (q, root = document) => root.querySelector(q);
const all = (q, root = document) => [...root.querySelectorAll(q)];
const menu = one('.menu'), services = one('.services-btn'), mast = one('.mast');
const dialog = one('dialog'), form = one('#enquiry'), draft = one('#draft');
const scheme = matchMedia('(prefers-reduced-motion: reduce)');
const motionControl = all('.motion-switch');
let smooth, anim, gesturing, timer, currentService, showing;
let motion = !scheme.matches;
gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ignoreMobileResize:true});

function closeMenu(restoreFocus=false) {
  if (!showing) return;
  one('#'+showing.getAttribute('aria-controls')).hidden=true;
  showing.setAttribute('aria-expanded','false');
  menu.setAttribute('aria-label','Open menu');
  one('.veil').hidden=true;
  if (restoreFocus) showing.focus({preventScroll:true});
  showing=null;
}
for (const trigger of [menu, services]) {
  const panel=one('#'+trigger.getAttribute('aria-controls'));
  panel.setAttribute('data-lenis-prevent','');
  trigger.addEventListener('click',e=>{
    const closing=showing===trigger;
    closeMenu();
    if (closing) return;
    showing=trigger;
    trigger.setAttribute('aria-expanded','true');
    if(trigger===menu) menu.setAttribute('aria-label','Close menu');
    panel.hidden=false;
    one('.veil').hidden=false;
    if (e.detail===0) one('a',panel).focus({preventScroll:true});
  });
}
one('.veil').onclick=()=>closeMenu(true);
document.addEventListener('keydown',e=>{ if(e.key==='Escape') closeMenu(true) });
document.addEventListener('focusin',e=>{if(!mast.contains(e.target)) closeMenu()});
window.addEventListener('resize',()=>{if (showing && !showing.offsetWidth) closeMenu()});
function locate(target) {
  const offset= -mast.offsetHeight-mast.offsetTop-14;
  if(smooth) smooth.scrollTo(target.getBoundingClientRect().top+scrollY+offset,{duration:1.08,easing:t=>1-Math.pow(1-t,4),force:true});
  else window.scrollTo({top:target.getBoundingClientRect().top+scrollY+offset,behavior:motion?'smooth':'instant'});
}
function visit(target) {
  if(location.hash!=='#'+target.id) history.pushState(null,'','#'+target.id);
  locate(target);
  target.setAttribute('tabindex','-1');
  target.focus({preventScroll:true});
}
document.addEventListener('click',e=>{
  const trigger=e.target.closest('[data-service]');
  if(trigger) {
    e.preventDefault();
    const navChoice=trigger.closest('#dropdown');
    closeMenu(Boolean(navChoice));
    showService(Number(trigger.dataset.service));
    return;
  }
  const link=e.target.closest('a[href^="#"]');
  if(!link || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  const target=one(link.getAttribute('href'));
  if(!target) return;
  e.preventDefault();
  if(link.id==='ask'){
    form.elements.subject.selectedIndex=currentService+1;
    edit();
    dialog.close();
    smooth?.start();
  }
  closeMenu();
  visit(target);
});

function showService(index){
  currentService=index;
  const card=all('.card')[index];
  one('#detail-title').textContent=one('strong',card).textContent;
  one('#details').textContent=card.dataset.copy;
  one('.detail-cover').className='detail-cover tile'+index;
  smooth?.stop();
  dialog.showModal();
  one('.description',dialog).scrollTop=0;
  one('.close',dialog).focus({preventScroll:true});
}
dialog.addEventListener('close',()=>smooth?.start());
dialog.addEventListener('keydown',e=>{
  if(e.key!=='Tab') return;
  const first=one('.close',dialog),last=one('#ask',dialog);
  if(e.shiftKey && document.activeElement===first){
    e.preventDefault();
    last.focus();
  } else if(!e.shiftKey && document.activeElement===last){
    e.preventDefault();
    first.focus({preventScroll:true});
    one('.description',dialog).scrollTop=0;
  }
});
dialog.addEventListener('click',e=>{
  const b=dialog.getBoundingClientRect();
  if(e.target.closest('.close') || (e.target===dialog && (e.clientX<b.left || e.clientX>b.right || e.clientY<b.top || e.clientY>b.bottom))) dialog.close();
});
all('details').forEach(item=>item.addEventListener('toggle',()=>{
  if(item.open && motion) gsap.fromTo(one('p',item),{y:-5,opacity:.35},{opacity:1,y:0,duration:.3,clearProps:'opacity,transform'});
  ScrollTrigger.refresh();
}));
function edit(){
  draft.hidden=true;
  form.hidden=false;
  ScrollTrigger.refresh();
}
one('#revise').onclick=()=>{
  edit();
  form.elements.student.focus({preventScroll:true});
  locate(form);
};
form.addEventListener('submit',e=>{
  e.preventDefault();
  const get=k=>form.elements[k].value.trim();
  const topic=get('subject');
  const note=['Hello Empower Edutech,','I\u2019m '+get('student')+'. I\u2019d like to request a free first counselling session.','I\u2019d like help with '+topic.toLowerCase()+'.',get('message'),'You can reach me at '+get('email')+'.'].filter(Boolean).join('\n\n');
  one('#message').textContent=note;
  one('#whatsapp').href='https://wa.me/919446367687?text='+encodeURIComponent(note);
  one('#mail').href='mailto:empoweredutech07@gmail.com?subject='+encodeURIComponent('Free counselling | '+topic)+'&body='+encodeURIComponent(note);
  draft.hidden=false;
  form.hidden=true;
  ScrollTrigger.refresh();
  draft.setAttribute('tabindex','-1');
  draft.focus({preventScroll:true});
  locate(draft);
});
one('#copy-message').onclick=async function(){
  try{
    await navigator.clipboard.writeText(one('#message').textContent);
    this.textContent='Copied';
  }catch{
    const range=document.createRange();range.selectNodeContents(one('#message'));
    getSelection().removeAllRanges();getSelection().addRange(range);
    this.textContent='Message selected';
  }
  setTimeout(()=>this.textContent='Copy message',2300);
};

// Word groups retain the original spaces and reading order.
all('.reveal').forEach(heading=>{
 const words=heading.textContent.split(' ');
 heading.textContent='';
 words.forEach((w,i)=>{
    const word=document.createElement('span');
    word.className='word';
    word.textContent=w;
    if(i) heading.append(' ');
    heading.append(word);
 });
});
const left=one('.left'),right=one('.right'),hero=one('.hero'),slot=one('.about-art');
const still=one('.rider').cloneNode(true);
still.classList.add('stationary');
slot.append(still);
const route=one('#flight'),length=route.getTotalLength();
const landing=one('.plane').cloneNode(true);
landing.className='landing';
form.prepend(landing);

// Pivots are expressed in the shared 1260-unit local SVG coordinates.
// Nested rotations keep fingers attached to wrists, the hat to the head, and feet on the book.
const bones={
  surfer: {
    'wave-arm':[416,400], 'wave-hand':[222,312], 'surfer-body':[535,615],
    'surfer-head':[558,392], tassel:[688,132], balance:[713,443],
    crouch:[558,730],board:[632,975]
  },
  rider:{
    'rider-body':[540,600], 'rider-head':[586,377], pony:[461,267],
    reach:[639,424],peace:[922,239],boot:[839,806],
    'back-shoe':[404,1045],'trailing-leg':[415,697]
  }
};
function joint(tl,actor,id,angles,at,seconds){
 const [x,y]=bones[actor][id], el=one('.'+id,actor==='surfer'?right:left);
 const state={a:0};
 angles.forEach((a,i)=>tl.to(state,{a,duration:seconds[i],ease:'sine.inOut',onUpdate(){
   el.setAttribute('transform','rotate('+state.a.toFixed(2)+' '+x+' '+y+')');
 }},at+seconds.slice(0,i).reduce((s,v)=>s+v,0)));
}
function rest(){
  gesturing?.kill();
  gesturing=null;
  all('.player g[transform]').forEach(node=>{
    if(!node.hasAttribute('data-base') && node.getAttribute('transform').startsWith('rotate(')) node.removeAttribute('transform');
  });

}
function gesture(actor){
 if(!motion || gesturing || document.hidden || showing || dialog.open || ScrollTrigger.isScrolling()) return;
 const target=actor==='surfer'?right:left;
 const box=target.getBoundingClientRect();
 if(box.bottom<innerHeight*.28 || box.top>innerHeight*.87 || (scrollY>80 && scrollY<hero.offsetHeight*.76))return;
 const tl=gesturing=gsap.timeline({onComplete:rest});
 const turn=(...args)=>joint(tl,actor,...args);
 if(actor==='surfer'){
   turn('surfer-body',[-3,1,0],0,[.37,.61,.45]);
   turn('crouch',[1.7,0],0,[.45,.84]);
   turn('wave-arm',[14,10,12,0],.02,[.42,.26,.26,.55]);
   turn('wave-hand',[-6,18,-10,16,0],.12,[.22,.28,.28,.28,.36]);
   turn('surfer-head',[-7,2,0],.05,[.42,.53,.56]);
   turn('balance',[7,-3,0],.06,[.42,.56,.53]);
   turn('tassel',[14,-6,0],.24,[.47,.48,.56]);
 }else{
   turn('rider-body',[-3,1,0],0,[.43,.61,.45]);
   turn('rider-head',[-6,2,0],.06,[.41,.58,.43]);
   turn('reach',[-10,2,0],.06,[.45,.68,.41]);
   turn('peace',[-8,3,0],.19,[.42,.53,.46]);
   turn('pony',[12,-5,0],.17,[.55,.69,.58]);
   turn('boot',[-10,4,0],.17,[.45,.65,.45]);
   turn('trailing-leg',[6,-2,0],.11,[.46,.66,.41]);
   turn('back-shoe',[13,-4,0],.2,[.52,.62,.46]);
 }
}
let next='surfer';
function cue(){
 gesture(next);
 next=next==='surfer'?'rider':'surfer';
 timer=setTimeout(cue,13200);
}
for(const [player,who] of [[left,'rider'],[right,'surfer']]){
 player.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse') gesture(who)});
 player.addEventListener('pointerup',()=>gesture(who));
}
const drive=t=>smooth?.raf(t*1000);

function setMotion(enabled,initial=false) {
 motion=enabled;
 anim?.revert();
 clearTimeout(timer);
 rest();
 smooth?.destroy();
 smooth=null;
 gsap.ticker.remove(drive);
 document.documentElement.classList.toggle('no-motion',!motion);
 motionControl.forEach(button=>{
   button.setAttribute('aria-pressed',String(motion));
   button.textContent=motion?'Motion on':'Motion off';
 });
 still.style.display=motion?'none':'block';
 if(!motion){
   one('.plane').style.cssText='left:80%;top:38%;transform:translate(-35%,-50%) rotate(-8deg)';
   return;
 }
 one('.plane').removeAttribute('style');
 if(matchMedia('(pointer:fine)').matches){
   smooth=new Lenis({lerp:.105,smoothWheel:true,syncTouch:false,allowNestedScroll:true});
   smooth.on('scroll',ScrollTrigger.update);
   gsap.ticker.add(drive);
 }
 timer=setTimeout(cue,2700);
 anim=gsap.context(()=>{
   if(initial && scrollY<20 && !location.hash){
     const entry=gsap.timeline({defaults:{ease:'power3.out'}});
     entry.from('.row>span',{yPercent:26,opacity:0,scale:.96,transformOrigin:'50% 95%',stagger:.069,duration:.62,ease:'back.out(1.14)',clearProps:'transform,opacity'})
       .from('.under svg',{scaleX:0,transformOrigin:'left center',duration:.42},.43)
       .from('.burst',{scale:.52,opacity:0,transformOrigin:'90% 90%',duration:.44},.23)
       .from([one('.copy p'),one('.explore').offsetWidth?one('.explore'):one('.phone-consult')],{y:12,opacity:0,duration:.55,stagger:.08,clearProps:'opacity,transform'},.34);
   }
   // The rider crosses the seam only once. Her destination is measured from the live grid.
   const geometry=()=>{
     const h=one('.air').getBoundingClientRect(), s=slot.getBoundingClientRect();
     return {x:s.x-h.x+s.width*.47-left.offsetLeft-left.offsetWidth/2,
       y:s.y-h.y+s.height*.45-left.offsetTop-left.offsetHeight/2,
       scale:s.width*.9/left.offsetWidth};
   };
   // On small screens, let the book clear the pencil before the rider moves inward.
   const follow=()=>({trigger:hero,start:'top top',end:'bottom 13%',scrub:.28,invalidateOnRefresh:true});
   gsap.to(left,{y:()=>geometry().y,ease:'none',scrollTrigger:follow()});
   gsap.to(left,{x:()=>geometry().x,scale:()=>geometry().scale,
     ease:t=>{
       if(innerWidth>760) return t;
       const u=Math.max(0,(t-.42)/.58);
       return u*u*(3-2*u);
     },scrollTrigger:follow()});
   gsap.fromTo('.left .rider',{rotation:0},{rotation:9,yoyo:true,repeat:1,ease:'sine.inOut',
    scrollTrigger:{trigger:hero,start:'top top',end:'bottom 13%',scrub:.3}});
   gsap.to(right,{xPercent:3,yPercent:-16,rotation:2.5,ease:'none',
    scrollTrigger:{trigger:hero,start:'top top',end:'bottom 20%',scrub:.55}});
   gsap.to('.breeze',{xPercent:(i)=>i?56:-48,ease:'none',
    scrollTrigger:{trigger:hero,start:'top top',end:'bottom 40%',scrub:.4}});
   const trail=one('.trail path'),dist=trail.getTotalLength();
   gsap.fromTo(trail,{strokeDasharray:dist,strokeDashoffset:dist},{strokeDashoffset:0,
    scrollTrigger:{trigger:slot,start:'top 74%',end:'center 44%',scrub:.36}});
   all('.reveal').forEach(el=>{
     gsap.from(all('.word',el),{opacity:0,yPercent:36,rotation:2,stagger:.06,duration:.63,ease:'back.out(1.13)',
       clearProps:'transform,opacity',scrollTrigger:{trigger:el,start:'top 90%',once:true}});
   });

   all('.card').forEach((el,i)=>gsap.from(el,{y:38,opacity:0,scale:.981,duration:.74,ease:'power3.out',
     delay:innerWidth>760 && i%2 ? .105 : 0,clearProps:'transform,opacity',scrollTrigger:{trigger:el,start:'top 93%',once:true}}));
   const plane=one('.plane'), journey=one('.journey');
   const fly=t=>{
     const a=route.getPointAtLength(t*length),b=route.getPointAtLength(t*length+2);
     const degree=Math.atan2(b.y-a.y,b.x-a.x)*180/Math.PI;
     gsap.set(plane,{xPercent:-50,yPercent:-50,x:a.x*journey.clientWidth/1200,y:a.y*journey.offsetHeight/188,rotation:degree+10});
   };
   const flight={time:.02};
   fly(flight.time);
   gsap.to(flight,{time:.98,ease:'none',onUpdate:()=>fly(flight.time),
     scrollTrigger:{trigger:journey,start:'top 84%',end:'center 22%',scrub:.38,invalidateOnRefresh:true,onRefresh:()=>fly(flight.time)}});
   gsap.from(landing,{x:-80,y:-40,rotation:-22,opacity:0,ease:'power3.out',duration:.89,
    scrollTrigger:{trigger:form,start:'top 72%',once:true}});
 });
 ScrollTrigger.refresh();
}
motionControl.forEach(b=>b.addEventListener('click',()=>{closeMenu(true);setMotion(!motion)}));
scheme.addEventListener('change',e=>setMotion(!e.matches));
ScrollTrigger.create({start:24,end:'max',onToggle:self=>mast.classList.toggle('down',self.isActive)});
setMotion(motion,true);
document.fonts.ready.then(()=>ScrollTrigger.refresh());
window.addEventListener('pageshow',()=>ScrollTrigger.refresh());
