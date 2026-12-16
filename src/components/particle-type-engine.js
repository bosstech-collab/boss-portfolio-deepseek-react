// Particle Type — Canvas 2D engine (Ember look), types stripped, constants kept.
const TONES=12, HEAT_RANGE=36, HEAT_DEADZONE=3, TAU=Math.PI*2;
const BURST_SPRING=18, BURST_DAMPING=7.5;
const clamp=(v,a,b)=>Math.min(Math.max(v,a),b);
const easeOutCubic=t=>1-Math.pow(1-t,3);
function hexRgb(h){const n=parseInt(h.slice(1),16);return{r:n>>16&255,g:n>>8&255,b:n&255};}
export function createParticleType(container,canvas,initial){
  const s={...initial}; const ctx=canvas.getContext('2d');
  const layer=document.createElement('canvas'); const lctx=layer.getContext('2d');
  const reduced=window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  let particles=[],raf=0,width=0,height=0,dpr=1,last=0,alive=true,visible=true;
  let gathering=false,gatherStart=0,bursting=false;
  const pointer={active:false,x:0,y:0,sx:0,sy:0};
  const from=hexRgb(s.color), accent=hexRgb(s.highlightColor);
  const palette=Array.from({length:TONES},(_,i)=>{const t=i/(TONES-1);
    return `rgb(${Math.round(from.r+(accent.r-from.r)*t)},${Math.round(from.g+(accent.g-from.g)*t)},${Math.round(from.b+(accent.b-from.b)*t)})`;});
  const glowColor=`rgb(${accent.r},${accent.g},${accent.b})`;
  function resolveSize(){
    const probe=document.createElement('span');probe.textContent='M';
    probe.style.cssText=`position:absolute;visibility:hidden;font-size:${s.fontSize};font-weight:${s.fontWeight};font-family:"General Sans",system-ui,sans-serif`;
    container.appendChild(probe);const size=parseFloat(getComputedStyle(probe).fontSize)||96;probe.remove();return size;
  }
  async function sample(intro){
    const rect=container.getBoundingClientRect();
    width=Math.floor(rect.width);height=Math.floor(rect.height);
    if(width<=0||height<=0)return;
    dpr=Math.min(window.devicePixelRatio||1,2);
    let size=resolveSize();
    const fam='"General Sans", system-ui, sans-serif';
    try{await document.fonts.load(`${s.fontWeight} ${size}px "General Sans"`);await document.fonts.ready;}catch(e){}
    if(!alive)return;
    const off=document.createElement('canvas');const octx=off.getContext('2d',{willReadFrequently:true});
    let font=`${s.fontWeight} ${size}px ${fam}`;octx.font=font;
    let m=octx.measureText(s.text);const maxW=width*0.92;
    if(m.width>maxW){size=Math.max(18,size*maxW/m.width);font=`${s.fontWeight} ${size}px ${fam}`;octx.font=font;m=octx.measureText(s.text);}
    const left=Math.ceil(m.actualBoundingBoxLeft||0),right=Math.ceil(m.actualBoundingBoxRight||m.width);
    const asc=Math.ceil(m.actualBoundingBoxAscent||size*0.78),desc=Math.ceil(m.actualBoundingBoxDescent||size*0.22);
    const pad=Math.max(12,Math.ceil(size*0.08));
    off.width=left+right+pad*2;off.height=asc+desc+pad*2;
    octx.font=font;octx.textAlign='left';octx.textBaseline='alphabetic';octx.fillStyle='#fff';
    octx.fillText(s.text,pad-left,pad+asc);
    const img=octx.getImageData(0,0,off.width,off.height);const targets=[];const step=Math.max(2,Math.floor(s.density));
    for(let y=0;y<off.height;y+=step)for(let x=0;x<off.width;x+=step){
      const a=img.data[(y*off.width+x)*4+3];
      if(a>40)targets.push({x:width/2-off.width/2+x,y:height/2-off.height/2+y,alpha:a/255});
    }
    const maxP=clamp(Math.floor(width*height/90),900,5200);
    const stride=Math.max(1,Math.ceil(targets.length/maxP));
    const selected=targets.filter((_,i)=>i%stride===0);
    canvas.width=Math.floor(width*dpr);canvas.height=Math.floor(height*dpr);
    layer.width=canvas.width;layer.height=canvas.height;
    particles=selected.map((t,i)=>{
      const seed=((i*9301+49297)%233280)/233280;
      const depth=0.45+(((i*233+97)%1000)/1000)*0.9;
      const angle=seed*TAU,dist=(reduced?0:s.scatter)*(0.35+depth*0.75);
      return{x:t.x,y:t.y,tx:t.x,ty:t.y,
        startX:t.x+Math.cos(angle)*dist+(seed-0.5)*s.scatter*0.45,
        startY:t.y+Math.sin(angle)*dist+(depth-0.9)*s.scatter*0.45,
        weight:t.alpha,seed,depth,delay:reduced?0:seed*s.stagger,ox:0,oy:0,vx:0,vy:0};
    });
    if(intro&&!reduced){for(const p of particles){p.x=p.startX;p.y=p.startY;}
      gathering=true;gatherStart=performance.now();}
    wake();
  }
  function burst(x,y){
    const radius=90+70*Math.sqrt(s.burstStrength)+s.repelRadius*0.25;
    for(const p of particles){const dx=p.x-x,dy=p.y-y,d=Math.hypot(dx,dy);
      if(d>radius)continue;const f=1-d/radius;
      const power=950*s.burstStrength*(0.2+0.8*f*f)*(0.65+p.depth*0.45);
      const a=Math.atan2(dy,dx)+(p.seed-0.5)*0.9;
      p.vx+=Math.cos(a)*power;p.vy+=Math.sin(a)*power;}
    bursting=true;wake();
  }
  function drawGroup(c,group){
    c.beginPath();
    for(const p of group){const size=Math.max(0.6,s.particleSize*(0.75+p.weight*0.45));
      if(size<=2.1)c.rect(p.x-size/2,p.y-size/2,size,size);
      else{c.moveTo(p.x+size/2,p.y);c.arc(p.x,p.y,size/2,0,TAU);}}
    c.fill();
  }
  function step(now){
    const dt=last?Math.min(0.05,(now-last)/1000):1/60;last=now;
    const frames=Math.max(dt*60,0.001);
    const follow=reduced?1:1-Math.pow(0.78,frames);
    const chase=1-Math.pow(0.82,frames);
    pointer.sx+=(pointer.x-pointer.sx)*chase;pointer.sy+=(pointer.y-pointer.sy)*chase;
    const repel=pointer.active&&!reduced&&s.pointerRepel>0;
    const drift=!reduced&&s.idleDrift>0;const time=now*0.001;
    const buckets=Array.from({length:TONES},()=>[]);
    let complete=true,moving=false,settling=false;
    for(const p of particles){
      let bx=p.tx,by=p.ty;
      if(gathering){const prog=clamp((now-gatherStart-p.delay)/s.gatherDuration,0,1);
        const e=easeOutCubic(prog);bx=p.startX+(p.tx-p.startX)*e;by=p.startY+(p.ty-p.startY)*e;
        if(prog<1)complete=false;}
      else if(drift){bx+=Math.sin(time*0.9+p.seed*10)*s.idleDrift*p.depth;
        by+=Math.cos(time*0.75+p.depth*10)*s.idleDrift*p.depth;}
      if(bursting){p.vx+=(-BURST_SPRING*p.ox-BURST_DAMPING*p.vx)*dt;
        p.vy+=(-BURST_SPRING*p.oy-BURST_DAMPING*p.vy)*dt;
        p.ox+=p.vx*dt;p.oy+=p.vy*dt;
        if(Math.abs(p.ox)+Math.abs(p.oy)>0.05||Math.abs(p.vx)+Math.abs(p.vy)>1)settling=true;
        else{p.ox=p.oy=p.vx=p.vy=0;}
        bx+=p.ox;by+=p.oy;}
      if(repel){const dx=bx-pointer.sx,dy=by-pointer.sy,d=Math.hypot(dx,dy);
        if(d>0&&d<s.repelRadius){const f=Math.pow(1-d/s.repelRadius,2)*s.pointerRepel;
          bx+=dx/d*f;by+=dy/d*f;}}
      const mx=(bx-p.x)*follow,my=(by-p.y)*follow;p.x+=mx;p.y+=my;
      if(Math.abs(mx)+Math.abs(my)>0.02)moving=true;
      const heat=clamp((Math.hypot(p.x-p.tx,p.y-p.ty)-HEAT_DEADZONE)/HEAT_RANGE,0,1);
      buckets[Math.round(heat*(TONES-1))].push(p);
    }
    if(gathering&&complete)gathering=false;
    if(bursting&&!settling)bursting=false;
    ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,canvas.width,canvas.height);
    ctx.setTransform(dpr,0,0,dpr,0,0);
    if(s.glow){lctx.setTransform(1,0,0,1,0,0);lctx.clearRect(0,0,layer.width,layer.height);
      lctx.setTransform(dpr,0,0,dpr,0,0);lctx.fillStyle=glowColor;let lit=false;
      for(let t=1;t<TONES;t++){if(!buckets[t].length)continue;
        lctx.globalAlpha=t/(TONES-1);drawGroup(lctx,buckets[t]);lit=true;}
      lctx.globalAlpha=1;
      if(lit){ctx.shadowColor=glowColor;ctx.shadowBlur=(3+s.particleSize*1.5)*dpr;
        ctx.drawImage(layer,0,0,width,height);ctx.shadowBlur=0;ctx.shadowColor='transparent';}}
    for(let t=0;t<TONES;t++){if(!buckets[t].length)continue;ctx.fillStyle=palette[t];drawGroup(ctx,buckets[t]);}
    return gathering||moving||repel||drift||bursting;
  }
  function frame(now){raf=0;if(!alive)return;if(step(now)&&visible)raf=requestAnimationFrame(frame);}
  function wake(){if(raf||!visible||!alive)return;last=0;raf=requestAnimationFrame(frame);}
  const locate=e=>{const r=canvas.getBoundingClientRect();pointer.x=e.clientX-r.left;pointer.y=e.clientY-r.top;};
  const onMove=e=>{locate(e);if(!pointer.active){pointer.sx=pointer.x;pointer.sy=pointer.y;}pointer.active=true;wake();};
  const onLeave=()=>{pointer.active=false;wake();};
  const onDown=e=>{if(!s.clickBurst||reduced)return;const r=canvas.getBoundingClientRect();burst(e.clientX-r.left,e.clientY-r.top);};
  canvas.addEventListener('pointermove',onMove);
  canvas.addEventListener('pointerleave',onLeave);
  canvas.addEventListener('pointerdown',onDown);
  const ro=new ResizeObserver(()=>sample(false));ro.observe(container);
  const io=new IntersectionObserver(([e])=>{visible=e.isIntersecting;wake();});io.observe(container);
  sample(true);
  return{destroy(){alive=false;ro.disconnect();io.disconnect();cancelAnimationFrame(raf);
    canvas.removeEventListener('pointermove',onMove);
    canvas.removeEventListener('pointerleave',onLeave);
    canvas.removeEventListener('pointerdown',onDown);},
    stats:()=>({particles:particles.length,gathering})};
}
