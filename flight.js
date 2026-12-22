/* A folded paper plane approaches the Telegram handoff. The SVG curve is
   sampled in its own coordinates, so the flight can run in either direction. */
window.createFlight = function createFlight(host) {
  const foil=host.querySelector('canvas'), ctx=foil.getContext('2d');
  const path=host.querySelector('path');
  const {sin,cos,min,max,abs,atan2}=Math;
  const clamp=x=>max(0,min(1,x));
  const smooth=x=>clamp(x)**2*(3-2*clamp(x));
  const lerp=(a,b,t)=>a+(b-a)*t;
  // Sample the cubic segments once in JS. Repeated getPointAtLength() calls
  // forced the browser to flatten the same path hundreds of times at startup.
  const n=300;
  const coords=path.getAttribute('d').match(/-?[\d.]+/g).map(Number);
  const samples=Array.from({length:n+1},(_,i)=>{
    const part=min(2,Math.floor(i*3/n)),t=i*3/n-part,u=1-t;
    const cubic=j=>u*u*u*coords[j]+3*u*u*t*coords[j+2]+3*u*t*t*coords[j+4]+t*t*t*coords[j+6];
    return {x:cubic(part*6),y:cubic(part*6+1)};
  });
  // Independent strokes can fade across the crossing without exposing the other arm.
  const dashes=Array.from({length:63},()=>{
    const dash=path.cloneNode(false);
    dash.removeAttribute('pathLength');
    dash.style.strokeDasharray='none';
    dash.style.opacity='0';
    path.parentNode.append(dash);
    return dash;
  });
  path.style.visibility='hidden';
  let route, start, span, size, room, progress, velocity=0, previousWake=-1;
  function point(t) {
    const v=clamp(t)*n, i=min(n-1,Math.floor(v)), a=route[i], b=route[i+1];
    return {x:lerp(a.x,b.x,v-i),y:lerp(a.y,b.y,v-i),turn:lerp(a.turn,b.turn,v-i)};
  }
  function fit() {
    const apply=document.querySelector('#apply'), copy=apply.querySelector('.apply-text');
    const phone=innerWidth<=760;
    host.style.display='block';
    const width=phone?min(innerWidth*.81,435):min(innerWidth*.388,650);
    size=foil.clientWidth;
    const available=copy.offsetTop;
    const height=phone?min(239,width*.7):min(500,available+110);
    const top=phone?-26:available-.44*size-height*.65;
    const startY=apply.offsetTop+top;
    host.style.width=width+'px';
    host.style.height=height+'px';
    host.style.top=startY+'px';
    start=host.parentElement.getBoundingClientRect().top+scrollY+startY-innerHeight*.89;
    span=max(1,min(innerHeight*.6+height*.24,document.documentElement.scrollHeight-innerHeight-start));

    // Lift just the loop above the copy. Keep the landing point and heading fixed.
    room=available-top;
    const lift=max(0,height*.805+size*.35+15-room);
    route=samples.map(({x,y},i)=>({
      x:x*width/640, y:y*height/360-lift*(1-smooth((i/n-.62)/.38))
    }));
    let distance=0;
    for(let i=0;i<=n;i++){
      const p=route[i], last=route[i-1];
      const radius=min(11,i+1,n-i+1);
      const a=route[max(0,i-radius)], b=route[min(n,i+radius)];
      const angle=atan2(a.y-b.y,b.x-a.x);
      // Unwrap the tangent and give tight bends more of the scroll distance.
      const delta=last?angle-last.turn:0;
      const bend=atan2(sin(delta),cos(delta));
      p.turn=last?last.turn+bend:angle;
      if(last)distance+=Math.hypot(p.x-last.x,p.y-last.y)+width*.18*abs(bend);
      p.distance=distance;
    }
    const xy=t=>{const p=point(t);return (p.x*640/width)+' '+(p.y*360/height)};
    dashes.forEach((dash,i)=>dash.setAttribute('d','M'+xy(i*.015)+'L'+xy(i*.015+.006)));
  }
  function along(u) {
    const d=u*route[n].distance;
    let lo=0,hi=n;
    while(hi-lo>1){
      const mid=(lo+hi)>>1;
      if(route[mid].distance<d)lo=mid;else hi=mid;
    }
    return (lo+(d-route[lo].distance)/(route[hi].distance-route[lo].distance))/n;
  }
  function wake(t) {
    if(t===previousWake)return;
    // The last three strokes cross-fade. Leave the settled part untouched.
    const tail=3, count=dashes.length+tail-1;
    const first=max(0,Math.floor(count*min(t,previousWake))-tail);
    const end=min(dashes.length,Math.ceil(count*max(t,previousWake)));
    if(Math.floor(t*dashes.length)!==Math.floor(previousWake*dashes.length)){
      path.dataset.n=String(Math.floor(t*dashes.length));
    }
    for(let i=first;i<end;i++){
      dashes[i].style.opacity=smooth((t*count-i)/tail).toFixed(3);
    }
    previousWake=t;
  }
  function draw(scroll,time,paused,dt=1/60) {
    if(!size)return;
    const goal=paused?1:smooth((scroll-start)/span);
    // Critical damping keeps the turn continuous through flicks and reversals.
    // A long anchor jump limits flight speed without delaying the page itself.
    if(paused||progress===undefined||scroll<start-innerHeight*.35){
      progress=goal;velocity=0;
    }else{
      const rate=21, decay=Math.exp(-rate*dt);
      const error=max(-.1,min(.1,progress-goal)), push=rate*error+velocity;
      progress=clamp(progress+error*(decay-1)+push*dt*decay);
      velocity=(velocity-push*rate*dt)*decay;
      if(abs(progress-goal)<.0001&&abs(velocity)<.001){progress=goal;velocity=0}
    }
    const t=along(progress), p=point(t);
    const scale=.45+.53*(.64*t+.36*t*t*t);
    const s=min(scale,max(0,2*(room-p.y-13)/size)), k=size*s;
    const bob=paused?0:3.6*sin(time*1.03)+.85*sin(time*.56);
    foil.style.transform='translate3d('+(p.x-k*.5)+'px,'+(p.y-k*.5+bob)+'px,0) scale('+s+')';
    wake(t);
    const drift=velocity*sin(Math.PI*t);
    const bank=.56+.2*cos(t*9)+.067*sin(time*.84)+.105*drift;
    const tilt=-.28-.56*sin(6.28*t)+.13*cos(time*.54)-.065*drift;
    const angle=p.turn+.024*sin(time*1.07);
    const project=([x,y,z])=>{
      const Y=y*cos(bank)-z*sin(bank), Z=y*sin(bank)+z*cos(bank);
      const X=x*cos(tilt)+Z*sin(tilt), depth=-x*sin(tilt)+Z*cos(tilt);
      const extent=234/(1-depth*.094);
      return [310+extent*(X*cos(angle)-Y*sin(angle)),310-extent*(Y*cos(angle)+X*sin(angle)),depth];
    };
    const nose=[1.17,.03,0],far=[-.93,.22,-.98],near=[-.93,.22,.98];
    const center=[-.625,-.53,0],left=[-.524,.012,-.11],right=[-.524,.012,.11];
    const surfaces=[
      [far,left,'#72c2ff','#0b63bd','#1474df'],
      [left,center,'#0d539e','#0f447a','#1375df'],
      [center,right,'#0e57a6','#1474df','#5cb6ff'],
      [right,near,'#318df5','#1066cd','#73bfff']
    ].map(face=>{
      const a=project(face[0]),b=project(face[1]);
      return {a,b,z:a[2]+b[2],colors:face.slice(2)};
    }).sort((a,b)=>a.z-b.z);
    ctx.clearRect(0,0,620,620);
    const tip=project(nose);
    for(const {a,b,colors} of surfaces){
      const g=ctx.createLinearGradient(a[0],a[1],(tip[0]+b[0])*.5,(tip[1]+b[1])*.5);
      g.addColorStop(0,colors[0]);g.addColorStop(.55+.14*cos(time*.63),colors[1]);g.addColorStop(1,colors[2]);
      ctx.fillStyle=g;ctx.lineJoin='round';ctx.beginPath();
      ctx.moveTo(tip[0],tip[1]);ctx.lineTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);
      ctx.closePath();ctx.fill();
      const shine=ctx.createLinearGradient(a[0],a[1],tip[0],tip[1]);
      const glint=.5+.3*sin(time*.56+t*4+a[2]*.65);
      shine.addColorStop(glint-.19,'#ffffff00');
      shine.addColorStop(glint,'#ffffff1d');
      shine.addColorStop(glint+.19,'#ffffff00');
      ctx.fillStyle=shine;ctx.fill();
      ctx.lineWidth=1.6;ctx.strokeStyle='#c9edffb8';ctx.stroke();
    }
  }
  return {fit,draw};
};
