/* One clock for the sound graphics, product, chat, clouds and timeline.
   Scroll stays native so touch, links and browser history remain intact. */
(() => {
  'use strict';
  const root=document.body, reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const stage=$('.sky'), object=$('.object'), product=$('#product'), toggle=$('#motion');
  const label={
    pause:['Приостановить анимацию','Pause motion','Oprește animația','Pausar animación'],
    start:['Включить анимацию','Play motion','Pornește animația','Activar animación'],
    rotate:['Повернуть наушники','Rotate headphones','Rotește căștile','Girar auriculares']
  };
  const tracked=[$('.art'),$('#money'),$('.homeill'),$('#day'),$('#apply'),$('.outro')];
  let flight;
  const visible=new Set();
  const clip=(v,min=0,max=1)=>Math.max(min,Math.min(v,max));
  const {sin,cos,PI}=Math;
  // Critically damped motion retains velocity when the input changes direction.
  // The analytical step gives the same settling time at 30, 60 and 120 Hz.
  function spring(value){
    let speed=0;
    return (target,rate,dt,reset=false)=>{
      if(reset){speed=0;return value=target}
      const offset=value-target, force=(speed+offset*rate)*dt, fall=Math.exp(-rate*dt);
      speed=(speed-rate*force)*fall;
      return value=target+(offset+force)*fall;
    };
  }
  const panX=spring(0), panY=spring(0), swivel=spring(0), travel=spring(window.scrollY);
  const minutes=spring(0);
  const translate=(node,x,y,extra='')=>node.style.transform='translate3d('+x.toFixed(2)+'px,'+y.toFixed(2)+'px,0) '+extra;
  const view=new IntersectionObserver(entries=>{
    for(const entry of entries){
      if(entry.isIntersecting)visible.add(entry.target);
      else visible.delete(entry.target);
      if(entry.target===tracked[5]&&entry.isIntersecting&&!flight){
        flight=window.createFlight?.($('.flight'));
        flight?.fit();
      }
      if(entry.isIntersecting&&entry.target===tracked[1])size(lines);
      if(entry.isIntersecting&&entry.target===tracked[0])size(equalizer);
      entry.target.classList.toggle('asleep',!entry.isIntersecting);
    }
    wake();
  },{rootMargin:'80px 0px'});
  [...tracked,$('.topics'),$('.actions'),$('.down')].forEach(node=>view.observe(node));

  const reveal=new IntersectionObserver(entries=>{
    for(const entry of entries) if(entry.isIntersecting) {
      entry.target.classList.add('in');
      reveal.unobserve(entry.target);
    }
  },{rootMargin:'0px 0px 10% 0px'});
  function stagger(selector,step=0){
    $$(selector).forEach((el,i)=>{
      el.style.setProperty('--delay',i*step+'s');
      el.classList.add('reveal');reveal.observe(el);
    });
  }
  function typesetStats(){
    $$('.stats b').forEach(number=>{
      const value=number.textContent;
      number.parentElement.setAttribute('role','group');
      number.parentElement.setAttribute('aria-label',value);
      number.replaceChildren(...Array.from(value,(c,index)=>{
        const glyph=el('i','',c);
        glyph.style.setProperty('--offset',index*.034+'s');
        glyph.setAttribute('aria-hidden','true');
        return glyph;
      }));
    });
  }
  typesetStats();
  stagger('.stats>div',.073);
  stagger('.pair,.sample,.pay-title,.homeill,.homebox h2,.homebox h2+p,.day-title h2,.duration,.faq h2,.faq h2+p,.questions,.apply-text,.form');
  stagger('.topic',.052);
  stagger('.cards article',.087);
  stagger('.homebox li',.072);
  function stepOrder(){
    for(const group of ['.questions details','.form label,#prepare']){
      $$(group).forEach((item,i)=>item.style.setProperty('--order',i));
    }
  }
  stepOrder();

  // The two moving highlights share the same curved path as the thin rim.
  const orbit=$('.orbit'), ring=$('.comet'), beads=$$('.bead');
  // An arc-length table keeps the two points in sync with the SVG stroke.
  const arc=[{x:667,y:320,d:0}];
  for(let i=1;i<=200;i++){
    const a=PI*i/100,x=320+347*cos(a),y=320+156*sin(a),prev=arc[i-1];
    arc.push({x,y,d:prev.d+Math.hypot(x-prev.x,y-prev.y)});
  }
  function moveOrbit(t,sx,sy,p){
    const phase=(t/17+.18 + .16*p)%1;
    orbit.style.transform='translate3d('+(-sx*11)+'px,'+(-sy*6)+'px,0) rotate('+(3.8*sin(t*.4)+p*16)+'deg)';
    ring.style.strokeDashoffset=String(5-100*phase);
    beads.forEach((bead,i)=>{
      const d=((phase+i*.5)%1)*arc[200].d;
      let j=0;
      while(j<199&&arc[j+1].d<d)j++;
      const a=arc[j],b=arc[j+1],u=(d-a.d)/(b.d-a.d);
      bead.setAttribute('cx',a.x+(b.x-a.x)*u);
      bead.setAttribute('cy',a.y+(b.y-a.y)*u);
    });
  }

  const wave=$('.wave'), sweep=$('.frequency');
  const equalizer=wave.getContext('2d'), lines=sweep.getContext('2d');
  // CSS pixels for paths. Cap the backing store on high-density phones.
  function size(ctx) {
    const node=ctx.canvas, dpr=Math.min(devicePixelRatio,ctx===lines?1.12:1.55);
    if(ctx.w===node.clientWidth&&ctx.h===node.clientHeight&&ctx.dpr===dpr)return;
    ctx.dpr=dpr;
    node.width=Math.round(node.clientWidth*dpr);node.height=Math.round(node.clientHeight*dpr);
    ctx.setTransform(dpr,0,0,dpr,0,0);ctx.w=node.clientWidth;ctx.h=node.clientHeight;
  }
  function meter(t) {
    const c=equalizer, w=c.w, h=c.h;
    c.clearRect(0,0,w,h);
    const n=96, d=w/n, amp=h*.37;
    c.lineCap='round';c.lineWidth=d*.49;
    c.strokeStyle='rgba(52,154,252,.56)';
    c.beginPath();
    for(let i=0;i<n;i++){
      const u=i/n, x=u*w+d*.5;
      const shape=clip(u*11)*clip((1-u)*7);
      const envelope=.09+.26*Math.pow(cos(u*11+t*.78),2)+.55*Math.pow(sin(u*8.6+1.1-t*.26),8);
      const beat=.35+.38*Math.pow(sin(i*.91+t*1.8),2)+.27*Math.pow(cos(i*.36-t*1.62),2);
      const v=shape*amp*envelope*beat;
      const y=h*(.57-.17*u+.045*sin(u*8-t*.65));
      c.moveTo(x,y-v);c.lineTo(x,y+v);
    }
    c.stroke();
  }
  // An oscillating bundle of perspective lines in the earnings section.
  function harmonics(t,scroll) {
    const c=lines,w=c.w,h=c.h, mobile=w<=760;
    c.clearRect(0,0,w,h);
    const end=w;
    if(c.lastEnd!==end){
      const gradient=c.createLinearGradient(0,0,end,0);
      gradient.addColorStop(0,'#349afc8a');
      gradient.addColorStop(.38,'#1474df9c');
      gradient.addColorStop(.69,'#349afc67');
      gradient.addColorStop(1,'#349afc00');
      c.gradient=gradient;c.lastEnd=end;
    }
    c.strokeStyle=c.gradient;
    const n=mobile?22:38, count=mobile?62:106;
    const phase=t*.47+scroll*1.95;
    for(let k=0;k<n;k++){
      const v=k/(n-1);
      const ripple= Math.pow(.5+.5*cos(v*8-t*1.12),6);
      c.lineWidth=(k%9===0?1.36:.78)+ripple*.55;
      c.globalAlpha=(.24+.52*v+.19*ripple)*(mobile?.33:1);
      c.beginPath();
      for(let j=0;j<=count;j++) {
        const u=j/count;
        const height=(.09+.13*(1-v))*sin(7.5*u-3.1*v+phase)+.055*cos(12*u+2*v+phase*.7);
        const y=mobile?.26+height*.31:.72+height+.07*sin(8*u-1.6*phase+v);
        c.lineTo(u*end,y*h);
      }
      c.stroke();
    }
  }
  const sky=$('.sky .air'), live=$('.live'), chat=$('.bubble'), studio=$('.homeill img'), closing=$('#apply .air');
  const timelineEl=$('#timeline'), dial=$('.dial');
  let frame=0, last=0, elapsed=0, modelTime=0, chatTime=0, paused=reduced.matches;
  let sx=0,sy=0,targetX=0,targetY=0, targetSpin=0, spin=0, velocity=0, drag=null, turn=null;
  let scroll=window.scrollY, dirty=true, initial=true, clockMoving=false;
  const currentY=()=>document.documentElement.scrollTop;
  // Only explicit section links get a timed glide. Wheel, touch and keyboard
  // scrolling remain native and immediately take control back from the link.
  let trip=null;
  function stopTrip(){trip=null}
  ['pointerdown','wheel','touchstart','keydown','popstate','hashchange'].forEach(event=>
    window.addEventListener(event,stopTrip,{passive:true}));
  document.addEventListener('click',event=>{
    const link=event.target.closest('a[href^="#"]');
    if(!link||paused||event.defaultPrevented||event.button!==0||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
    const dest=document.getElementById(link.hash.slice(1));
    if(!dest)return;
    const from=currentY();
    const to=clip(dest.getBoundingClientRect().top+from,0,document.documentElement.scrollHeight-innerHeight);
    if(Math.abs(to-from)<12)return;
    if(location.hash!==link.hash){
      try{history.pushState(null,'',link.hash)}catch{return}
    }
    event.preventDefault();
    const distance=Math.abs(to-from)/innerHeight;
    trip={dest,from,to,start:0,duration:Math.min(2020,750+distance*235),expected:from};
    wake();
  });
  function advanceTrip(now){
    if(!trip)return;
    if(Math.abs(currentY()-trip.expected)>4){stopTrip();return}
    if(!trip.start)trip.start=now;
    const v=clip((now-trip.start)/trip.duration);
    const y=trip.from+(trip.to-trip.from)*(.5-.5*cos(v*PI));
    window.scrollTo({top:y,behavior:'instant'});
    trip.expected=y;
    if(v===1){
      const {dest}=trip;
      stopTrip();
      if(!dest.hasAttribute('tabindex')){
        dest.tabIndex=-1;
        dest.addEventListener('blur',()=>dest.removeAttribute('tabindex'),{once:true});
      }
      dest.focus({preventScroll:true});
    }
  }
  const geometry={};
  function measure(){
    const y=currentY();
    for(const [key,el] of Object.entries({sky:stage,money:tracked[1],studio:tracked[2],timeline:timelineEl,apply:tracked[4]})){
      const rect=el.getBoundingClientRect();
      geometry[key]={top:rect.top+y,h:rect.height};
    }
    geometry.stops=Array.from(timelineEl.children).map(li=>li.offsetTop/geometry.timeline.h);
    geometry.mobile=innerWidth<=760;
    if(visible.has(tracked[0]))size(equalizer);
    if(visible.has(tracked[1]))size(lines);
    if(visible.has(tracked[5]))flight?.fit();
    dirty=false;
  }
  let lastProgress='', lastStep=-1;
  function playhead(progress,dt) {
    const goal=clip(progress),p=minutes(goal,9,dt,initial||paused);
    clockMoving=Math.abs(p-goal)>.00025;
    const value=p.toFixed(4);
    if(lastProgress===value)return;
    lastProgress=value;
    timelineEl.style.setProperty('--progress',value);
    let index=0;
    for(let i=1;i<geometry.stops.length;i++) if(p>=geometry.stops[i])index=i;
    if(lastStep!==index){
      lastStep=index;
      Array.from(timelineEl.children).forEach((el,i)=>{
        el.classList.toggle('upcoming',i>index);
        el.classList.toggle('current',i===index);
      });
    }
    dial.style.setProperty('--minutes',(10+540*p)+'deg');
    dial.style.setProperty('--hours',(20+165*p)+'deg');
  }
  // Keep the browser's native scrolling rate while drawing slow ambient
  // effects less often. Check sustained frame drops, not single hitches.
  let glTime=-100, waveTime=-100, lineTime=-100, flightTime=0, studioTime=-100;
  let light=false, strained=0;
  const modal=$('#privacy');
  function animate(now){
    frame=0;
    if(document.hidden||modal.open)return;
    advanceTrip(now);
    const dt=last?clip((now-last)/1000,0,.045):.016;
    last=now;
    const fixed=paused&&!drag;
    const y=currentY(), changed=dirty||initial;
    if(dirty)measure();
    const mobile=geometry.mobile;
    const target=mobile ? .036:.085;
    if(!paused)elapsed+=dt;
    const t=elapsed;
    scroll=travel(y,14,dt,initial||Math.abs(y-scroll)>innerHeight*1.4);
    const progress=g=>clip((scroll+innerHeight-g.top)/(innerHeight+g.h));
    if(visible.has(tracked[0])||drag){
      const p=clip(scroll/geometry.sky.h);
      // Start at the precise angle of the static poster, then ease into a short arc.
      if(window.drawProduct&&!paused)modelTime+=dt;
      const rise=sin(PI*clip(modelTime/3.2))**2;
      sx=panX(targetX,8.5,dt);sy=panY(targetY,8.5,dt);
      if(turn){
        const f=clip((elapsed-turn.start)/2.16);
        targetSpin=turn.angle+PI*(1-cos(f*PI));
        if(f===1)turn=null;
      }
      if(!drag&&!paused){
        targetSpin+=velocity*dt;
        velocity*=Math.exp(-4.8*dt);
      }
      spin=swivel(targetSpin,drag?35:18,dt,paused);
      const yaw=-.82+spin+sx*.15+sin(modelTime*.63)*.085+rise*.26+p*2.48;
      const roll=-.385+sin(modelTime*.76)*.037+sx*.042-.31*p+.055*rise;
      const pitch=-.08+sy*.14+sin(modelTime*.72)*.05+.19*p;
      const zoom=1.07-rise*.033-.12*p;
      const interacting=drag||turn||Math.abs(spin-targetSpin)>.002||
        Math.abs(scroll-y)>.4||Math.abs(targetX-sx)+Math.abs(targetY-sy)>.035;
      if(!light&&window.drawProduct&&t>1){
        strained=clip(strained+(dt>.029?1:-.25),0,18);
        if(strained>=18){light=true;product.dispatchEvent(new Event('lightweight'))}
      }
      if(changed||paused||now-glTime>=(interacting?12:light?48:31)){
        glTime=now;
        window.pcPose={yaw,roll,pitch,zoom,time:window.drawProduct?modelTime:t};
        window.drawProduct?.(window.pcPose);
        const x=sx*9, dy=sin(t*1.05)*7+sy*7;
        translate(object,x,dy+scroll*target);
        translate(live,-x*1.32,-dy*.86-p*59,'rotate('+(-10+sx*2.2)+'deg)');
        translate(chat,x*.52,dy*.4-p*84);
        const drift=sin(t*.19)*.75;
        translate(sky,0,p*geometry.sky.h*.21,'scale(1.025) translateX('+drift+'%)');
      }
      if(changed||paused||now-waveTime>=(light?48:31)){
        waveTime=now;
        moveOrbit(t,sx,sy,p);
        meter(t);
      }
      if(!paused&&!chat.matches(':hover')){
        chatTime+=dt;
        if(chatTime>=5.1){chatTime=0;nextMessage()}
      }
    }
    if(visible.has(tracked[1])&&(changed||paused||now-lineTime>=31)){
      lineTime=now;
      harmonics(t,progress(geometry.money));
    }
    if(visible.has(tracked[2])&&(changed||paused||now-studioTime>=(Math.abs(scroll-y)>.4?12:31))){
      studioTime=now;
      const p=progress(geometry.studio);
      studio.style.transform='translate3d(0,'+((p-.5)*12)+'%,0) scale('+(1.19-.075*p+.011*sin(t*.54))+')';
    }
    if(visible.has(tracked[3])){
      playhead(paused?1:(scroll+innerHeight*.59-geometry.timeline.top)/geometry.timeline.h,dt);
    }else clockMoving=false;
    if(visible.has(tracked[4])&&(changed||paused||Math.abs(scroll-y)>.1)){
      const p=paused?0:progress(geometry.apply);
      closing.style.transform='scale(1.11) translateY('+((p-.5)*9)+'%)';
    }
    if(visible.has(tracked[5])&&(changed||paused||now-flightTime>=(Math.abs(scroll-y)>.4?12:31))){
      flight?.draw(scroll,t,paused,clip((now-flightTime)/1000,0,.05));
      flightTime=now;
    }
    initial=false;
    const continuous=visible.has(tracked[0])||visible.has(tracked[1])||visible.has(tracked[2])||visible.has(tracked[5])||clockMoving;
    if(!fixed&&(trip||continuous||drag||Math.abs(scroll-y)>.1))wake();
    else last=0;
  }
  function wake(){
    if(!frame&&!document.hidden)frame=requestAnimationFrame(animate);
  }
  function labels(){
    const text=local(paused?label.start:label.pause);
    toggle.setAttribute('aria-pressed',String(paused));
    toggle.setAttribute('aria-label',text);toggle.title=text;
    if(window.drawProduct)product.setAttribute('aria-label',local(label.rotate));
  }
  function changeMotion(value){
    stopTrip();
    if(!initial)root.classList.add('visited');
    paused=value;
    root.classList.toggle('still',paused);
    labels();initial=true;
    if(value){velocity=0;targetSpin=spin;turn=null}
    else if(reduced.matches)elapsed=Math.max(elapsed,3.2);
    wake();
  }
  reduced.addEventListener('change',()=>changeMotion(reduced.matches));
  toggle.onclick=()=>changeMotion(!paused);
  $('#lang').addEventListener('change',()=>{typesetStats();stepOrder();labels();lastProgress='';lastStep=-1;dirty=true;wake()});
  document.addEventListener('visibilitychange',()=>{last=0;wake()});
  $('#privacy').addEventListener('close',()=>{last=0;wake()});
  window.addEventListener('scroll',()=>{if(!paused)wake()},{passive:true});
  window.addEventListener('resize',()=>{dirty=true;wake()},{passive:true});
  const ro=new ResizeObserver(()=>{dirty=true;wake()});
  [document.body,stage,timelineEl,$('.visual'),...tracked].forEach(e=>ro.observe(e));
  stage.addEventListener('pointermove',ev=>{
    if(ev.pointerType!=='mouse'||paused||drag)return;
    targetX=clip(ev.clientX/innerWidth*2-1,-1,1);
    targetY=clip(ev.clientY/innerHeight*2-1,-1,1);
    wake();
  },{passive:true});
  stage.addEventListener('pointerleave',()=>{targetX=targetY=0});
  let bound=false;
  function enableProduct(){
    labels();
    const rotate=()=>{
      velocity=0;
      if(paused)targetSpin+=PI/2;
      else turn={angle:spin,start:elapsed};
      wake();
    };
    product.removeAttribute('aria-hidden');
    product.tabIndex=0;
    product.setAttribute('role','button');
    if(bound)return;
    bound=true;
    product.addEventListener('pointerdown',ev=>{
      if(!ev.isPrimary||ev.button!==0)return;
      velocity=0;targetSpin=spin;turn=null;
      drag={x:ev.clientX,prev:ev.clientX,begin:spin,time:performance.now(),scale:5.86/product.clientWidth};
      product.setPointerCapture(ev.pointerId);
    });
    product.addEventListener('pointermove',ev=>{
      if(!drag||!ev.isPrimary)return;
      const ts=performance.now();
      const span=Math.max(7,ts-drag.time);
      const sample=clip((ev.clientX-drag.prev)*drag.scale*1000/span,-5.3,5.3);
      velocity+=(sample-velocity)*(1-Math.exp(-span/54));
      targetSpin=drag.begin+(ev.clientX-drag.x)*drag.scale;
      drag.time=ts;drag.prev=ev.clientX;wake();
    });
    const release=ev=>{
      if(!drag||!ev.isPrimary)return;
      if(ev.type==='pointerup'&&Math.abs(ev.clientX-drag.x)<4)rotate();
      if(performance.now()-drag.time>80||ev.type!=='pointerup')velocity=0;
      drag=null;wake();
    };
    ['pointerup','pointercancel','lostpointercapture'].forEach(name=>product.addEventListener(name,release));
    product.addEventListener('keydown',ev=>{
      if(!['ArrowLeft','ArrowRight','Enter',' '].includes(ev.key))return;
      ev.preventDefault();velocity=0;turn=null;
      if(ev.key==='Enter'||ev.key===' ')rotate();
      else targetSpin+=ev.key==='ArrowLeft'?-.48:.48;
      wake();
    });
  }
  if(window.drawProduct)enableProduct();
  product.addEventListener('product-ready',enableProduct);
  changeMotion(paused);
})();
