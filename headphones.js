/* ProfitCast • built from parametric sections. Distances are in scene units. */
(() => {
  'use strict';
  const canvas=document.querySelector('#product');
  if(!canvas)return;
  // Only one frame may be in flight. Drop superseded poses if the GPU is busy.
  let scale=1, size=0, worker, local, busy=false, latest=null;
  function fit(){
    const next=Math.round(Math.min(864,canvas.clientWidth*Math.min(1.65,devicePixelRatio))*scale);
    if(!next||next===size)return;
    size=next;
    if(worker)worker.postMessage({size});
    else local?.resize(size);
  }
  function draw(pose){
    if(!worker){local?.draw(pose);return}
    if(busy){latest=pose;return}
    busy=true;
    worker.postMessage({pose});
  }
  function notify(message){
    if(message==='drawn'){
      busy=false;
      if(latest){const next=latest;latest=null;draw(next)}
    }else if(message==='ready'){
      window.drawProduct=draw;
      if(window.pcPose)draw(window.pcPose);
      canvas.classList.add('rendered');
      canvas.dispatchEvent(new Event('product-ready'));
    }else{
      busy=false;latest=null;
      window.drawProduct=null;
      canvas.classList.remove('rendered');
      canvas.tabIndex=-1;
      canvas.setAttribute('aria-hidden','true');
      if(message==='unavailable')worker?.terminate();
    }
  }
  function runWorker(createRenderer){
    let scene;
    self.onmessage=({data})=>{
      if(data.canvas){
        scene=createRenderer(data.canvas,data.size,data.pose,message=>self.postMessage(message));
      }else if(data.size){
        scene.resize(data.size);
      }else if(data.pose){
        scene.draw(data.pose);
        self.postMessage('drawn');
      }
    };
  }
  function start(){
    fit();
    // Bundle the same renderer for file://, the offline HTML and static hosting.
    if(window.Worker&&window.OffscreenCanvas&&canvas.transferControlToOffscreen){
      let url,transferred=false;
      try{
        const code='('+runWorker.toString()+')('+createRenderer.toString()+');';
        url=URL.createObjectURL(new Blob([code],{type:'text/javascript'}));
        worker=new Worker(url,{name:'ProfitCast 3D'});
        worker.onmessage=event=>notify(event.data);
        worker.onerror=()=>notify('unavailable');
        const offscreen=canvas.transferControlToOffscreen();
        transferred=true;
        worker.postMessage({canvas:offscreen,size,pose:window.pcPose},[offscreen]);
        return;
      }catch{
        worker?.terminate();worker=null;
        if(transferred)return;
      }finally{if(url)URL.revokeObjectURL(url)}
    }
    local=createRenderer(canvas,size,window.pcPose,notify);
  }
  canvas.addEventListener('lightweight',()=>{scale=.74;fit()},{once:true});
  new ResizeObserver(fit).observe(canvas);
  const onScreen=new IntersectionObserver(entries=>{
    if(!entries.some(entry=>entry.isIntersecting))return;
    onScreen.disconnect();
    if(window.requestIdleCallback)requestIdleCallback(start,{timeout:350});
    else setTimeout(start,32);
  },{rootMargin:'160px'});
  onScreen.observe(canvas);

  function createRenderer(canvas,size,pose,notify){
    'use strict';
    const {sin,cos,abs,PI,pow,sign} = Math, TAU=2*PI;
    const curve = (x,k) => sign(x)*pow(abs(x),k);

    // Reflect a photographic studio with broad windows, flags and a strip light.
    // Shading is evaluated in display space, with no external environment maps.
    const vertexShader=`#version 300 es
      layout(location=0) in vec3 position;
      layout(location=1) in vec3 normal;
      layout(location=2) in vec3 cloth;
      layout(location=3) in vec3 point;
      layout(location=4) in vec4 paint;
      uniform mat3 rotation;
      uniform vec3 shift;
      uniform float lens;
      out vec3 vNormal, vView, vPoint;
      out vec2 vUv;
      out float shade;
      flat out vec4 surface;
      void main() {
        vec3 mv=position*rotation+shift;
        vNormal=normal*rotation;
        vView=-mv; vPoint=point;
        vUv=cloth.xy; shade=cloth.z;
        surface=paint;
        gl_Position=vec4(mv.xy*lens,-1.054054*mv.z-2.054054,-mv.z);
      }`;
    const fragmentShader=`#version 300 es
      precision highp float;
      in vec3 vNormal, vView, vPoint;
      in vec2 vUv;
      in float shade;
      flat in vec4 surface;
      out vec4 pixel;
      float hash(vec2 p) {
        vec3 q = fract(vec3(p.xyx)*.1031);
        q += dot(q,q.yzx+33.33);
        return fract((q.x+q.y)*q.z);
      }
      vec3 studio(vec3 r,float blur) {
        float y=r.y+r.x*.23;
        float b=.016+blur;
        vec3 col=mix(vec3(.39,.49,.67),vec3(.99,1.,1.),smoothstep(-1.,-.16,y));
        col=mix(col,vec3(.08,.11,.21),smoothstep(-.30-b,-.30+b,y));
        col=mix(col,vec3(.74,.82,.95),smoothstep(-.06-b,-.06+b,y));
        col=mix(col,vec3(1.,.98,.965),smoothstep(.24-b,.54+b,y));
        col=mix(col,vec3(.27,.40,.65),smoothstep(.53-b,.82+b,y));
        float side=r.x-r.z*.32+r.y*.12;
        col*=1.-.86*(1.-smoothstep(.11,.11+b,abs(side-.72)));
        col+=vec3(.92,.9,.85)*(1.-smoothstep(.14,.14+b,abs(side+.54)));
        col+=.56*(1.-smoothstep(.034,.034+b,abs(side-.94)));
        col+=.42*(1.-smoothstep(.08,.08+b,abs(r.z+.49)));
        return col;
      }
      void main() {
        vec3 tint=surface.xyz;
        float finish=surface.w;
        vec3 n=normalize(vNormal), v=normalize(vView);
        if(dot(n,v)<0.)n=-n;
        vec3 r=reflect(-v,n);
        float rim=1.-clamp(dot(n,v),0.,1.);
        vec3 light=normalize(vec3(-.6,.79,.53));
        float lum=dot(n,light);
        float grain=hash(gl_FragCoord.xy)-.5;
        float l=.76+.29*lum;
        float h=max(0.,dot(r,light)), h2=h*h, h4=h2*h2;
        float shine=h4*h4*h;
        vec3 col=tint*l;
        if(finish==1.) { // satin aluminium
          vec3 soft=studio(r,.31);
          col=tint*(.441+.17*lum+.124*n.y)+soft*.39+shine*.095;
          col+=vec3(.065,.098,.195)*max(0.,-n.y);
          col+=.17*(rim*rim)+.075*grain;
          // Occlusion beneath the raised emblem.
          if(vPoint.x>.42 && abs(vPoint.y)<.38 && abs(vPoint.z)<.38){
            vec2 letter=mat2(.97,.243,-.243,.97)*vPoint.yz+vec2(.015,.006);
            float i=clamp(floor(letter.y/.103+.5),-2.,2.);
            float len=.171-.076*abs(i);
            float dist=length(vec2(max(0.,abs(letter.x)-len),letter.y-.103*i));
            col*=.55+.45*smoothstep(.022,.064,dist);
          }
        } else if (finish==2.) { // mirror chrome
          col=tint*studio(r,.015)+.045+grain*.015;
        } else if (finish==7.) { // polished gold, with warm shadows under the highlights
          vec3 env=studio(r,.036);
          float exposure=dot(env,vec3(.25,.62,.13));
          col=mix(vec3(.75,.39,.038),tint,smoothstep(.04,.87,exposure));
          col=mix(col,vec3(1.,.995,.93),smoothstep(.87,1.36,exposure));
          col+=.047*shine+.07*rim*rim+.017*grain;
        } else if (finish==3. || finish==4.) { // woven microfibre
          vec2 st=vUv;
          float grid=sin(6.283*(st.x+st.y))*cos(6.283*(st.x-st.y));
          float w=length(fwidth(st));
          float knit=mix(grid,0.,smoothstep(.1,1.3,w));
          float side=1.-abs(lum);
          float velvet=rim*rim*.5+side*side*side*.06;
          col=tint*clamp(.842+.33*lum+.087*n.y,.43,1.21);
          col+=vec3(.48,.68,.83)*velvet+.042*shine;
          col*=1.+knit*.245+grain*.13;
          col+=vec3(.18,.22,.28)*grain*.12;
          if(finish==4.)col*=.3;
        } else {
          col=tint*(.84+.3*lum)+.5*shine+.22*(rim*rim)+.018*grain;
          if (finish==5.)col+=studio(r,.07)*(.09+(rim*rim)*.55);
          if (finish==6.)col=tint;
        }
        pixel=vec4(col*shade,1.);
      }`;
    function material(finish,r=1,g=1,b=1) {
      return [r,g,b,finish];
    }
    const silver=material(1,.93,.966,1), chrome=material(2), dark=material(0,.045,.072,.15),
          cushion=material(3,.569,.729,.827), weave=material(4,.34,.50,.66),
          blue=material(5,.078,.455,.875), rubber=material(0,.21,.36,.48),
          led=material(6,.25,.93,1), gold=material(7,1,.831,.329);

    // Bake child transforms into the mesh once. Only the main model and its
    // two floating reflections need independent rotations at runtime.
    function rotation(x,y,z,order='ZXY',out=new Float32Array(9)){
      const a=cos(x),b=sin(x),c=cos(y),d=sin(y),e=cos(z),f=sin(z);
      if(order==='ZXY'){
        out[0]=e*c-f*b*d; out[1]=-f*a; out[2]=e*d+f*b*c;
        out[3]=f*c+e*b*d; out[4]=e*a; out[5]=f*d-e*b*c;
        out[6]=-a*d; out[7]=b; out[8]=a*c;
      }else{
        out[0]=c*e; out[1]=-c*f; out[2]=d;
        out[3]=a*f+b*d*e; out[4]=a*e-b*d*f; out[5]=-b*c;
        out[6]=b*f-a*d*e; out[7]=b*e+a*d*f; out[8]=a*c;
      }
      return out;
    }
    function build(){
      const stride=16, vertices=new Float32Array(30000*stride),indices=new Uint16Array(165000);
      let count=0,end=0;
      const set={basis:rotation(0,0,0),x:0,y:0,z:0};
      function mount(parent,x,y,z,angle=0,flip=false,tilt=0){
        const p=parent.basis, r=rotation(angle,flip?PI:0,tilt),basis=new Float32Array(9);
        for(let i=0;i<9;i++){
          const a=i-i%3,b=i%3;
          basis[i]=p[a]*r[b]+p[a+1]*r[b+3]+p[a+2]*r[b+6];
        }
        return {basis,x:parent.x+p[0]*x+p[1]*y+p[2]*z,
          y:parent.y+p[3]*x+p[4]*y+p[5]*z,z:parent.z+p[6]*x+p[7]*y+p[8]*z};
      }
      function triangle(i,j,k){
        indices[end++]=i;indices[end++]=j;indices[end++]=k;
        const q=vertices,a=i*stride,b=j*stride,c=k*stride;
        const x=q[b]-q[a],y=q[b+1]-q[a+1],z=q[b+2]-q[a+2];
        const X=q[c]-q[a],Y=q[c+1]-q[a+1],Z=q[c+2]-q[a+2];
        const nx=y*Z-z*Y, ny=z*X-x*Z, nz=x*Y-y*X;
        q[a+3]+=nx; q[a+4]+=ny; q[a+5]+=nz;
        q[b+3]+=nx; q[b+4]+=ny; q[b+5]+=nz;
        q[c+3]+=nx; q[c+4]+=ny; q[c+5]+=nz;
      }
      function grid(parent,m,nu,nv,fn){
        const first=count,q=vertices,r=parent.basis;
        for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){
          const u=i/nu,v=j/nv, [x,y,z,ao=1,a=u,b=v]=fn(u,v,i,j);
          const s=count++*stride;
          q[s]=parent.x+r[0]*x+r[1]*y+r[2]*z;
          q[s+1]=parent.y+r[3]*x+r[4]*y+r[5]*z;
          q[s+2]=parent.z+r[6]*x+r[7]*y+r[8]*z;
          q[s+6]=a;q[s+7]=b;q[s+8]=ao;q[s+9]=x;q[s+10]=y;q[s+11]=z;
          q.set(m,s+12);
          if(i&&j){
            const k=count-1;
            triangle(k-nu-2,k-nu-1,k-1);triangle(k-1,k-nu-1,k);
          }
        }
        for(let j=0;j<=nv;j++){
          const a=(first+j*(nu+1))*stride,b=a+nu*stride;
          for(let k=3;k<=5;k++)q[a+k]=q[b+k]=q[a+k]+q[b+k];
        }
        for(let i=first*stride+3;i<count*stride;i+=stride){
          const scale=1/(Math.sqrt(q[i]**2+q[i+1]**2+q[i+2]**2)||1);
          q[i]*=scale;q[i+1]*=scale;q[i+2]*=scale;
        }
      }
      // U-shaped padded crown with rolled piping on both sides.
      const archAngle=1.365, arcRadius=1.685;
      function crown(theta,r,z) {
        return [(arcRadius+r)*sin(theta),.19+(arcRadius+r)*cos(theta),z];
      }
      function crownSkin(mat,t0,t1,offset,thick,width,k) {
        return grid(set,mat,30,62,(u,v)=>{
          const a=TAU*u,t=t0+(t1-t0)*v, x=curve(cos(a),k), z=curve(sin(a),k);
          const taper=1-.39*pow(abs(t)/archAngle,3);
          return [...crown(t,offset+thick*x,width*z*taper),(.89+.1*x)*(1-.32*pow(abs(t)/archAngle,11)),u*54,v*191];
        });
      }
      crownSkin(cushion,-archAngle,archAngle,-.016,.134,.338,.63);
      for (const side of [-1,1]) {
        const t=side*archAngle;
        // Edge binding and the metal end-cap.
        grid(set,rubber,6,56,(u,v)=>{
          const a=u*TAU,q=(2*v-1)*archAngle;
          return crown(q,.006+.009*cos(a),side*(.338*(1-.39*pow(abs(q)/archAngle,3))+.009*sin(a)));
        });
        grid(set,silver,30,6,(u,v,i,j)=>{
          const q=t-side*.042+side*v*.092, a=TAU*u;
          const s=[.94,1,1.015,1.01,1,.95,.005][j];
          return [...crown(q,-.016+.14*s*curve(cos(a),.62),.223*s*curve(sin(a),.62)),.87+v*.13];
        });
        grid(set,chrome,20,10,(u,v)=>{
          const a=u*TAU,q=t+side*v*.39;
          return [...crown(q,-.015+.072*cos(a),.089*sin(a)),.52+.48*sin(v*PI)];
        });
      }

      function capsule(parent,mat,r,len,x,y,z,az=0) {
        const ring=mount(parent,x,y,z,az);
        const small=r<.03;
        grid(ring,mat,small?8:12,7,(u,v,i,j)=>{
          const t=(j<4?j:j-1)*PI/6-PI/2;
          const radius=r*cos(t);
          return [cos(u*TAU)*radius,(j<4?-1:1)*len*.5+sin(t)*r,sin(u*TAU)*radius];
        });
      }
      function cylinder(parent,mat,r,h,x,y,z,segments=22){
        const ring=mount(parent,x,y,z);
        grid(ring,mat,segments,1,(u,v)=>[cos(u*TAU)*r,(v-.5)*h,sin(u*TAU)*r]);
        for(const side of [-.5,.5]){
          grid(ring,mat,segments,1,(u,v)=>[cos(u*TAU)*r*v,side*h,sin(u*TAU)*r*v]);
        }
      }
      // The cup is a rounded rectangle in yz, with separate machined edges,
      // soft ear seals and an inset acoustic baffle.
      function shell(g,m,profile,k=.84,nu=64) {
        return grid(g,m,nu,profile.length-1, (u,v,i,j)=>{
          const [x,r,ao=1]=profile[j],a=TAU*u;
          return [x,curve(cos(a),k)*r,curve(sin(a),k)*r*.817,ao,u*201,v*36];
        });
      }
      for(const s of [-1,1]) {
        const ear=mount(set,s*1.361,-.908,0,0,s<0,-s*.142);
        shell(ear,weave,[[.01,.001,.34],[.02,.37,.45],[.03,.62,.23],[.04,.84,.15]]);
        // Cloth bunching around the inner lip of each cushion.
        grid(ear,cushion,156,24,(u,v)=>{
          const a=TAU*u, b=TAU*v;
          const radial=curve(cos(b),.71);
          const gather=(sin(53*a+1.1*sin(4*b)+sin(12*a))+.56*sin(69*a-2*b)+.37*sin(31*a+4*b));
          const folds=(.012-.007*radial)*gather;
          const r=.737+.234*radial+folds*.57;
          const x=-.229+.268*curve(sin(b),.72)+folds*.46;
          const ao=.87+.13*radial-.32*pow(Math.max(sin(b),0),3);
          return [x,curve(cos(a),.87)*r,curve(sin(a),.87)*r*.816,ao,u*198,v*55];
        });
        shell(ear,rubber,[[.019,.88,.4],[.029,.938,.75],[.061,.942,.67],[.078,.924,.52]]);
        shell(ear,dark,[[.052,.916,.5],[.064,.958,.6],[.093,.964,.85]]);
        shell(ear,chrome,[[.069,.96],[.075,.979],[.092,.98],[.097,.961]]);
        shell(ear,silver,[
          [.092,.956,.72],[.098,.979,.87],[.113,.992],[.14,1],[.21,1.005],
          [.252,1.001],[.299,.987],[.353,.96],[.398,.922],[.441,.867],
          [.476,.799],[.503,.708],[.521,.59],[.534,.457],[.546,.30],[.553,.14],[.555,.001]
        ]);
        // Ceramic blue waveform emblem in relief.
        const logo=mount(ear,0,0,0,-.245);
        [.124,.275,.429,.276,.124].forEach((size,i)=>{
          const z=(i-2)*.103;
          capsule(logo,blue,.035,size-.07,.543-.07*z*z,0,z);
        });
        // Crown, microphone ports, hardware and status light.
        cylinder(ear,dark,.082,.038,.153,.99,0);
        cylinder(ear,chrome,.091,.042,.153,1.02,0);
        const knob=mount(ear,.224,.899,.364,.446);
        cylinder(knob,dark,.105,.05,0,.005,0);
        cylinder(knob,chrome,.122,.061,0,.041,0);
        cylinder(knob,silver,.116,.008,0,.075,0);
        grid(knob,chrome,136,1,(u,v,i)=>{
          const R=.12+(i%2)*.004;
          return [cos(u*TAU)*R,.013+v*.053,sin(u*TAU)*R];
        });
        for(const sign of [-1,1]){
          capsule(ear,dark,.016,.115,.32,sign*.711,.596,sign*2.477);
        }
        for(let i=0;i<5;i++){
          const z=(i-2)*.052;
          capsule(ear,dark,.014,.006,.192,-.996,z);
        }
        capsule(ear,led,.018,.016,.309,-.965,.116);
        // Exposed hinge stems meet the headband under its metal sleeve.
        grid(set,chrome,16,6,(u,v)=>[s*(1.662+.02*v)+.065*cos(u*TAU),.202-.165*v,.065*sin(u*TAU)]);
      }
      // Two polished light catches, lit by the same studio as the headphones.
      function spark(r,metal) {
        grid(set,metal,48,16,(u,v)=>{
          const a=TAU*u,t=(v-.5)*PI,f=cos(t);
          const l=.48+.52*pow(cos(2*a),6.);
          return [cos(a)*l*f*r,1.18*sin(a)*l*f*r,.42*sin(t)*r];
        });
      }
      const main=end;
      spark(.26,gold);
      const mid=end;
      spark(.13,chrome);
      return {vertices:vertices.subarray(0,count*stride),indices:indices.subarray(0,end),main,mid,end};
    }

    let gl,lost=false,redraw=null;
    function resize(px){
      size=px;
      if(!gl||!px||lost)return;
      if(px!==canvas.width||px!==canvas.height)canvas.width=canvas.height=px;
      gl.viewport(0,0,px,px);
      if(redraw)redraw(pose);
    }
    function prepare(){
      gl=canvas.getContext('webgl2',{alpha:true,antialias:true,powerPreference:'low-power',stencil:false});
      if(!gl){notify('unavailable');return}
      if(lost)return;
      resize(size);
      const program=gl.createProgram();
      function attach(type,source){
        const shader=gl.createShader(type);
        gl.shaderSource(shader,source);
        gl.compileShader(shader);
        gl.attachShader(program,shader);
        gl.deleteShader(shader);
      }
      const parallel=gl.getExtension('KHR_parallel_shader_compile');
      attach(gl.VERTEX_SHADER,vertexShader);
      attach(gl.FRAGMENT_SHADER,fragmentShader);
      gl.linkProgram(program);
      const complete=()=>{
        if(lost)return;
        if(parallel&&!gl.getProgramParameter(program,parallel.COMPLETION_STATUS_KHR)){
          setTimeout(complete,24);
          return;
        }
        if(!gl.getProgramParameter(program,gl.LINK_STATUS)){
          console.warn(gl.getProgramInfoLog(program));notify('unavailable');
          return;
        }
        connect(program,build());
      };
      setTimeout(complete,0);
    }
    function connect(program,{vertices,indices,main,mid,end}){
      if(lost)return;
      gl.useProgram(program);
      gl.enable(gl.DEPTH_TEST);
      gl.depthFunc(gl.LEQUAL);
      gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());
      gl.bufferData(gl.ARRAY_BUFFER,vertices,gl.STATIC_DRAW);
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());
      gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,indices,gl.STATIC_DRAW);
      for(let i=0;i<5;i++){
        gl.enableVertexAttribArray(i);
        gl.vertexAttribPointer(i,i===4?4:3,gl.FLOAT,false,64,i*12);
      }
      const orientation=gl.getUniformLocation(program,'rotation');
      const shift=gl.getUniformLocation(program,'shift');
      const lens=gl.getUniformLocation(program,'lens');
      const temp=new Float32Array(9);
      const focal=1/Math.tan(13*PI/180);
      function drawBatch(first,limit,x,y,z,rx,ry,rz,order){
        gl.uniformMatrix3fv(orientation,false,rotation(rx,ry,rz,order,temp));
        gl.uniform3f(shift,x,y,z-11.6);
        gl.drawElements(gl.TRIANGLES,limit-first,gl.UNSIGNED_SHORT,first*2);
      }
      redraw=({yaw=-.82,roll=-.385,pitch=-.08,zoom=1.07,time=0}={})=>{
        if(lost)return;
        gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
        gl.uniform1f(lens,zoom*focal);
        drawBatch(0,main,.13,.18,0,pitch,yaw,roll,'ZXY');
        drawBatch(main,mid,1.97+.052*sin(time*.8),1.62+.115*sin(time*.95),.2,
          .01+pitch*.42+.21*sin(time*.68),.45+yaw*.14+.34*sin(time*.56),-.46-roll*.5+.32*sin(time*.8),'XYZ');
        drawBatch(mid,end,-2.01-.054*sin(time*.66),-.63+.136*sin(time*.78),0,
          -.15+.23*sin(time),-yaw*.17+.31*sin(time*.82),.47+roll*.65-.36*sin(time*.74),'XYZ');
      };
      redraw(pose);
      notify('ready');
    }
    canvas.addEventListener('webglcontextlost',event=>{
      event.preventDefault();lost=true;redraw=null;notify('lost');
    });
    canvas.addEventListener('webglcontextrestored',()=>{
      lost=false;setTimeout(prepare,0);
    });
    prepare();
    return {resize,draw(next){pose=next;redraw?.(pose)}};
  }
})();
