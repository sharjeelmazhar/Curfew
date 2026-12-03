(()=>{'use strict';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const root=document.documentElement,sys=matchMedia('(prefers-color-scheme: dark)'),calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),lerp=(a,b,t)=>a+(b-a)*t,ease=t=>t*t*(3-2*t),span=(p,a,b)=>clamp((p-a)/(b-a));
const dark=()=>root.dataset.theme?root.dataset.theme==='dark':sys.matches;

/* ---- theme: the system's, unless the visitor picked one ---- */
const themed=[];                                     // called whenever the theme changes
const paint=()=>{$$('.mode button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.m===(root.dataset.theme||'system')));themed.forEach(f=>f())};
$$('.mode button').forEach(b=>b.onclick=()=>{const m=b.dataset.m;if(m==='system')delete root.dataset.theme;else root.dataset.theme=m;try{m==='system'?localStorage.removeItem('curfew-theme'):localStorage.setItem('curfew-theme',m)}catch(e){}paint()});
sys.addEventListener('change',paint);

/* ---- films: loaded when near, played when seen, stopped when not ---- */
const films=new Map();
const P='<svg viewBox="0 0 16 16"><path d="M5 3v10M11 3v10"/></svg>',PL='<svg viewBox="0 0 16 16"><path d="M5 3l8 5-8 5z" fill="currentColor"/></svg>',RE='<svg viewBox="0 0 16 16"><path d="M13 8a5 5 0 1 1-1.6-3.7M13 2v3h-3"/></svg>';
const label=(s,v)=>{const b=s.btn;if(!b)return;const st=v.ended?'replay':v.paused?'play':'pause';if(b.dataset.st===st)return;b.dataset.st=st;b.innerHTML=st==='pause'?P:st==='play'?PL:RE;b.setAttribute('aria-label',st==='pause'?'Pause the film':st==='play'?'Play the film':'Play the film again')};
$$('video[data-v]').forEach(v=>{
  const s={on:false,held:calm,btn:null,theme:null};films.set(v,s);v.muted=true;v.playsInline=true;v.setAttribute('playsinline','');v.loop=v.hasAttribute('data-loop');
  const src=()=>{const t=v.dataset.one||(dark()?'dark':'light');if(s.theme===t)return;s.theme=t;const at=v.currentTime||0,was=v.ended;v.poster=`media/${v.dataset.v}-${t}.webp`;if(!s.near)return;
    v.src=`media/${v.dataset.v}-${t}.mp4`;v.load();v.addEventListener('loadedmetadata',()=>{if(at)v.currentTime=was?v.duration:at;if(s.on&&!s.held&&!was)v.play().catch(()=>{})},{once:true})};
  v.addEventListener('error',()=>{if(s.btn)s.btn.hidden=true});v.addEventListener('loadeddata',()=>{if(s.btn)s.btn.hidden=false});
  s.load=()=>{if(s.near)return;s.near=true;s.theme=null;src()};themed.push(src);s.src=src;
  const host=v.closest('[data-btn]');
  if(host){const b=document.createElement('button');b.className='round vb'+(v.dataset.one||host.dataset.btn==='dark'?' ondark':'');host.append(b);s.btn=b;b.onclick=()=>{s.load();if(v.ended){v.currentTime=0;s.held=false;v.play()}else if(v.paused){s.held=false;v.play()}else{s.held=true;v.pause()}};
    ['play','pause','ended','loadeddata'].forEach(e=>v.addEventListener(e,()=>label(s,v)));label(s,v)}
});
const near=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){films.get(e.target).load();near.unobserve(e.target)}}),{rootMargin:'900px 400px'});
const seen=new IntersectionObserver(es=>es.forEach(e=>{const v=e.target.matches('video')?e.target:$('video',e.target),s=films.get(v);s.on=e.isIntersecting;if(s.gate)return;if(s.on){s.load();if(!s.held&&!v.ended)v.play().catch(()=>{})}else v.pause()}),{threshold:.35});
films.forEach((s,v)=>{near.observe(v);seen.observe(v.closest('.zoompin')||v)});

/* ---- rise into place ---- */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -14% 0px'});
$$('.rv').forEach(e=>io.observe(e));

/* ---- the first film starts again a little after it ends ---- */
const hv=$('.hero video');if(hv&&!calm)hv.addEventListener('ended',()=>setTimeout(()=>{const s=films.get(hv);if(hv.ended&&s.on&&!s.held&&!document.hidden){hv.style.opacity=0;setTimeout(()=>{hv.currentTime=0;hv.play().catch(()=>{});hv.style.opacity=1},620)}},3500));
/* ---- the notice that comes when the keys turn red ---- */
const kb=$('#keysbox'),kv=kb&&$('video',kb);if(kv){const f=()=>kb.classList.toggle('told',kv.ended||kv.currentTime>2.7);['timeupdate','ended','seeked','play'].forEach(e=>kv.addEventListener(e,f));if(calm)kb.classList.add('told')}
/* ---- the phone beside the steps ---- */
(()=>{const li=$$('.hand li'),sp=$$('.hand .hold .ph span');if(!li.length)return;const o=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){const n=li.indexOf(e.target);li.forEach((x,k)=>x.classList.toggle('on',k===n));if(sp[n].classList.contains('on'))return;sp.forEach(x=>{x.classList.toggle('was',x.classList.contains('on'));x.classList.remove('on')});sp[n].classList.add('on')}}),{rootMargin:'-49% 0px -49% 0px'});li.forEach(x=>o.observe(x))})();

/* ---- paddles for the rows of cards ---- */
$$('.cards').forEach(c=>{const t=$('.track',c),[a,b]=$$('.paddles .round',c);const step=()=>Math.min(t.clientWidth*.8,$('.mcard',t).offsetWidth+20);const upd=()=>{a.disabled=t.scrollLeft<8;b.disabled=t.scrollLeft>t.scrollWidth-t.clientWidth-8};a.onclick=()=>t.scrollBy({left:-step(),behavior:'smooth'});b.onclick=()=>t.scrollBy({left:step(),behavior:'smooth'});t.addEventListener('scroll',upd,{passive:true});addEventListener('resize',upd);upd()});

/* ---- tabs ---- */
$$('[role=tablist]').forEach(l=>{const ts=$$('[role=tab]',l);const pick=t=>{ts.forEach(x=>{const on=x===t;x.setAttribute('aria-selected',on);x.tabIndex=on?0:-1});(l._pick||(()=>{}))(t);if(l.scrollWidth>l.clientWidth)l.scrollTo({left:t.offsetLeft-l.clientWidth/2+t.offsetWidth/2,behavior:'smooth'})};ts.forEach((t,i)=>{t.onclick=()=>{l._held=true;pick(t)};t.onkeydown=e=>{const d={ArrowRight:1,ArrowLeft:-1,Home:-i,End:ts.length-1-i}[e.key];if(d!==undefined){e.preventDefault();const n=ts[(i+d+ts.length)%ts.length];n.focus();l._held=true;pick(n)}}});l._go=n=>pick(ts[n]);l._n=ts.length});
/* class day: the class's own app opens; another one is tried, closes, and the notice says why */
(()=>{const l=$('#classtabs');if(!l)return;const fr=$('#classframe'),cap=$$('.ccap'),clk=$$('.clk',fr),set=(c,n)=>$$(c,fr).forEach(x=>x.classList.toggle('on',+x.dataset.n===n));
  let ts=[],k=0,vis=false,next=0;const at=(ms,f)=>ts.push(setTimeout(f,ms)),HOLD=7000;
  const auto=()=>{clearTimeout(next);l.classList.remove('auto');if(vis&&!l._held&&!document.hidden){void l.offsetWidth;l.classList.add('auto');next=setTimeout(()=>{k=(k+1)%l._n;l._go(k)},HOLD)}};
  l._pick=t=>{const n=k=+t.dataset.n;ts.forEach(clearTimeout);ts=[];set('.win',n);set('.try',-1);set('.dn',-1);cap.forEach((c,i)=>c.hidden=i!==n);clk.forEach((x,i)=>x.classList.toggle('on',i===n));
    if(calm)set('.dn',n);else if(vis)play();auto()};
  const play=()=>{const n=k;ts.forEach(clearTimeout);ts=[];if(n<2){at(1300,()=>set('.try',n));at(2900,()=>set('.try',-1));at(3150,()=>set('.dn',n))}else if(n===2)at(900,()=>set('.dn',n));at(6300,()=>set('.dn',-1))};
  l._held=calm;l._go(0);
  const pb=document.createElement('button');pb.className='round vb ondark';const pd=()=>{pb.innerHTML=l._held?PL:P;pb.setAttribute('aria-label',l._held?'Play the school day':'Pause the school day');auto()};
  pb.onclick=()=>{l._held=!l._held;pd();if(!l._held)l._go(k)};l.addEventListener('click',pd);l.addEventListener('focusin',e=>{if(e.target.matches(':focus-visible')){l._held=true;pd()}});fr.append(pb);pd();
  document.addEventListener('visibilitychange',auto);
  new IntersectionObserver(e=>{const v=e[0].isIntersecting;if(v===vis)return;vis=v;if(v&&!calm){set('.dn',-1);play()}auto()},{threshold:.45}).observe(fr)})();
/* real screens of the computers */
(()=>{const l=$('#ostabs');if(!l)return;l._pick=t=>{$$('#osframe .osimg').forEach(i=>i.classList.toggle('on',i.dataset.k===t.dataset.k));$$('.ocap').forEach(c=>c.hidden=c.dataset.k!==t.dataset.k)};l._go(0)})();

/* ---- copy buttons ---- */
$$('pre').forEach(p=>{const t=p.textContent,b=document.createElement('button');b.className='copyb';b.textContent='Copy';b.onclick=async()=>{try{await navigator.clipboard.writeText(t);b.textContent='Copied'}catch(e){const s=getSelection(),q=document.createRange();q.selectNodeContents(p.firstChild);s.removeAllRanges();s.addRange(q);b.textContent='Selected'}setTimeout(()=>b.textContent='Copy',1500)};p.append(b)});

/* ---- the lid: pictures drawn one by one as you scroll ---- */
const lid=$('.lidpin canvas'),LN=55;let lidSet=null,lidAt=-1;
const lidDraw=n=>{if(!lidSet||!lid)return;let k=n;while(k>=0&&!(lidSet[k]&&lidSet[k].complete&&lidSet[k].naturalWidth))k--;if(k<0)return;if(lidAt===lidSet.t+k)return;lidAt=lidSet.t+k;const g=lid.getContext('2d');g.drawImage(lidSet[k],0,0,lid.width,lid.height)};
const lidLoad=()=>{const t=dark()?'dark':'light';lidSet=[];lidSet.t=t;lidAt=-1;const order=[0,LN-1];for(const st of [16,8,4,2,1])for(let i=0;i<LN;i+=st)order.push(i);for(const i of new Set(order)){const im=new Image();im.decoding='async';im.src=`media/close-${t}/${String(i+1).padStart(4,'0')}.webp`;im.onload=()=>{dirty=true;wake()};lidSet[i]=im}};
if(lid){let near=false;new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){near=true;lidLoad();o.disconnect()}},{rootMargin:'1800px'}).observe(lid);themed.push(()=>near&&lidLoad())}

/* ---- everything that follows the scroll ---- */
let dirty=true,wake=()=>{};const zt=$('.zoomtrack'),zoom=$('.zoom'),lt=$('.lidtrack'),hs=$$('[data-h]'),dial=$('.dial'),out=$('.dial output'),gone=$('.dial .gone'),body=$('.dial .body'),bite=$('.dial .bite');
const R={x:.2068985,y:.1834854,w:.5862030,h:.5861252};   // where the screen is in front-*.webp (printed by film.py)
const prog=e=>{const r=e.getBoundingClientRect();return clamp(-r.top/Math.max(1,r.height-innerHeight))};
const vis=e=>{const r=e.getBoundingClientRect();return r.bottom>-200&&r.top<innerHeight+200};
/* the day: the hour at this place on the page, the sun or moon on its arc, and the colour of the light */
const SKY={light:[[7.5,'fdf8ee'],[9,'fcf6ea'],[13,'f3f7ff'],[16.2,'f6f4ff'],[18,'ffeede'],[19,'fbe9ea'],[21,'e6e4fa'],[21.5,'dfe0f8'],[23,'eceefb']],dark:[[7.5,'11163d'],[9,'131a48'],[13,'121a45'],[16.2,'151641'],[18,'26153b'],[19,'1c1238'],[21,'0a0d2a'],[21.5,'05071a'],[23,'080b24']]};
const rgb=h=>[0,2,4].map(i=>parseInt(h.substr(i,2),16)),mix=(st,h)=>{let i=0;while(i<st.length-2&&h>st[i+1][0])i++;const [a,x]=st[i],[b,y]=st[i+1],k=clamp((h-a)/(b-a)),X=rgb(x),Y=rgb(y);return 'rgb('+X.map((v,n)=>Math.round(lerp(v,Y[n],k))).join()+')'};
let ys=[];const measure=()=>{ys=hs.filter(e=>!calm||!e.matches('.mk')).map(e=>{const t=e.matches('.ch')?$('.time,h2',e):e;return [t.getBoundingClientRect().top+scrollY,+e.dataset.h]})};
const hourAt=y=>{let i=0;while(i<ys.length-2&&y>=ys[i+1][0])i++;return lerp(ys[i][1],ys[i+1][1],ease(span((y-ys[i][0])/Math.max(1,ys[i+1][0]-ys[i][0]),.22,1)))};
const GL=gone?gone.getTotalLength():0;if(gone)gone.style.strokeDasharray=GL;let lastBg='',lastT='';
function day(){if(!ys.length)measure();const h=hourAt(scrollY+innerHeight*.62),k=clamp((h-7.5)/(23.5-7.5)),P=gone.getPointAtLength(GL*k);gone.style.strokeDashoffset=GL*(1-k);body.setAttribute('transform',`translate(${P.x.toFixed(1)} ${P.y.toFixed(1)})`);const night=h>18.6;bite.style.transform=night?'translate(5px,-4px)':'translate(26px,-22px)';bite.style.opacity=night?1:0;
  const ex=ys.find(y=>Math.abs(y[1]-h)<.009),m=ex?Math.round(ex[1]*60):Math.round(h*60/5)*5,H=Math.floor(m/60),t=`${H%12||12}:${String(m%60).padStart(2,'0')} ${H>=12&&H<24?'pm':'am'}`;if(t!==lastT)out.textContent=lastT=t;
  const b=mix(SKY[dark()?'dark':'light'],h);if(b!==lastBg){root.style.setProperty('--bg',lastBg=b);const c=$('meta[name=theme-color]');if(c)c.content=b}}
addEventListener('load',()=>{measure();dirty=true;wake()});addEventListener('resize',measure);new ResizeObserver(()=>{measure();dirty=true;wake()}).observe(document.body);
function frame(){
  day();
  if(zt&&!calm&&vis(zt)){const p=prog(zt),vw=innerWidth,vh=innerHeight;
    const small=vw<834,w0=Math.min(vw*(small?1.45:.98),vh*1.45),h0=w0/1.6,sw=w0*R.w,sh=h0*R.h;
    const full=Math.max(vw/sw,vh/sh)*1.02,e=ease(span(p,.02,.30))*(1-ease(span(p,.76,.97))),s=Math.exp(lerp(0,Math.log(full),e));
    const fx=lerp(.5,vw<vh?.3:.5,e*(1-ease(span(p,.56,.68))));   /* on a tall screen the game's robot stays in sight */
    zoom.style.width=w0+'px';zoom.style.height=h0+'px';const cx=(R.x+R.w*fx)*w0,cy=(R.y+R.h/2)*h0;
    zoom.style.transformOrigin=cx+'px '+cy+'px';zoom.style.transform=`translate(${-cx}px,${-cy}px) scale(${s})`;
    const L=$('.late'),lo=span(p,.28,.34)*(1-span(p,.78,.84));L.style.opacity=lo;L.style.visibility=lo>0?'visible':'hidden';
    const st=$$('.steps3 p'),a=[span(p,.31,.36)*(1-span(p,.45,.49)),span(p,.50,.54)*(1-span(p,.62,.66)),span(p,.69,.73)];st.forEach((x,i)=>{x.style.opacity=a[i];x.style.transform=`translateY(${(1-ease(a[i]))*24}px)`});
    const nt=ease(span(p,.50,.55))*(1-span(p,.63,.67)),nb=$('.late .note');nb.style.opacity=nt;nb.style.scale=.92+.08*nt;$('.zoom .off').style.opacity=ease(span(p,.65,.72));zoom.style.opacity=p<1?1:1-ease(span(1-zt.getBoundingClientRect().bottom/vh,.06,.5))}
  if(lt&&calm)lidDraw(0);else if(lt&&vis(lt)){const p=prog(lt);const lq=ease(span(p,.14,.74));lidDraw(Math.round(lq*(LN-1)));lid.style.translate=innerWidth>innerHeight?`${(1-lq)*9}% 0`:'none';const f=$('.lidpin .first'),l=$('.lidpin .last');f.style.opacity=1-span(p,.16,.30);f.style.transform=`translateY(${-40*span(p,.16,.30)}px)`;const k=span(p,.72,.86);l.style.visibility=k>0?'visible':'hidden';l.style.opacity=k;l.style.transform=`translateY(${lerp(40,0,ease(k))}px)`}
}
addEventListener('scroll',()=>dirty=true,{passive:true});addEventListener('resize',()=>dirty=true);themed.push(()=>dirty=true);

/* ---- the moon ---- */
const mc=$('.orb canvas');let moon=null;
if(mc){const g=mc.getContext('webgl',{alpha:true,preserveDrawingBuffer:true,premultipliedAlpha:true});if(g){const F=`precision highp float;uniform vec2 r;uniform float t,dk;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
float fb(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*n(p);p=mat2(.8,.6,-.6,.8)*p*2.03+3.;a*=.5;}return s;}
void main(){vec2 p=(gl_FragCoord.xy*2.-r)/r.y*1.18;float d=length(p),R=.92;vec4 o=vec4(0.);
 float aa=2.6/r.y;
 if(d<R+aa){float z=sqrt(max(R*R-d*d,0.));vec3 nn=normalize(vec3(p,z));float a=1.0+.85*sin(t*.3);vec3 l=normalize(vec3(cos(a)*1.0,.30+.15*sin(a*.7),sin(a)*.95));
  vec2 uv=(nn.xy/(1.25+nn.z)*2.1+vec2(t*.02,0.))*1.6;float m=fb(uv*1.6),c=fb(uv*5.);vec3 alb=mix(vec3(.55,.52,.50),vec3(1.,.95,.86),smoothstep(.3,.65,m))*(.82+.3*c);
  float e=.02;vec2 b=vec2(fb(uv*5.+vec2(e,0))-c,fb(uv*5.+vec2(0,e))-c)/e;nn=normalize(nn-vec3(b*.05,0.));
  float lit=smoothstep(-.06,.5,dot(nn,l));vec3 col=alb*lit*.92;
  float f=pow(1.-z/R,2.2);float edge=pow(1.-z/R,5.);
  vec3 sp=.5+.5*cos(6.283*(atan(p.y,p.x)/6.283+vec3(0.,.33,.67))+t*.4);
  col+=f*vec3(.16,.22,.6)*.7+edge*mix(vec3(.6,.75,1.),sp,.55)*1.1;
  col+=vec3(.35,.6,1.)*pow(max(dot(reflect(-l,normalize(vec3(p,z))),vec3(0,0,1)),0.),14.)*.10;
  float A=smoothstep(R+aa,R-aa,d);o=vec4(col*A,A);}
 float gl=exp(-max(d-R,0.)*9.)*(.34+.06*sin(t))*step(R-aa,d);vec3 gc=mix(vec3(.35,.45,1.),vec3(1.,.72,.45),.5+.5*sin(atan(p.y,p.x)+t*.5));float fade=smoothstep(1.18,1.0,d);
 o.rgb+=gc*gl*fade*(1.-o.a)*mix(.55,1.,dk);o.a=max(o.a,gl*fade*mix(.55,1.,dk)*.9);gl_FragColor=o;}`;
  const sh=(k,s)=>{const x=g.createShader(k);g.shaderSource(x,s);g.compileShader(x);return x},pr=g.createProgram();g.attachShader(pr,sh(g.VERTEX_SHADER,'attribute vec2 a;void main(){gl_Position=vec4(a,0,1);}'));g.attachShader(pr,sh(g.FRAGMENT_SHADER,F));g.linkProgram(pr);
  if(g.getProgramParameter(pr,g.LINK_STATUS)){g.useProgram(pr);g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);g.enableVertexAttribArray(0);g.vertexAttribPointer(0,2,g.FLOAT,false,0,0);const U=k=>g.getUniformLocation(pr,k),ur=U('r'),ut=U('t'),ud=U('dk');
   moon=t=>{const s=Math.min(1040,Math.round(mc.clientWidth*Math.min(2,devicePixelRatio||1)));if(!s)return;if(mc.width!==s){mc.width=mc.height=s;g.viewport(0,0,s,s)}g.uniform2f(ur,s,s);g.uniform1f(ut,t/1000+1.6);g.uniform1f(ud,dark()?1:0);g.drawArrays(g.TRIANGLES,0,3)}}}}
let moonOn=false;if(mc)new IntersectionObserver(e=>{moonOn=e[0].isIntersecting;wake();if(calm&&moon)moon(0)},{rootMargin:'80px'}).observe(mc);

const anim=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('live',e.isIntersecting)),{rootMargin:'60px'});$$('.anim').forEach(e=>anim.observe(e));
$$('.pic.anim').forEach(p=>{const b=document.createElement('button');b.className='round vb ondark';const d=()=>{const o=p.classList.contains('paused');b.innerHTML=o?PL:P;b.setAttribute('aria-label',o?'Play':'Pause')};b.onclick=()=>{p.classList.toggle('paused');d()};d();p.append(b)});
/* one frame at a time, and only while something needs it */
let queued=false;const kick=()=>{if(!queued){queued=true;requestAnimationFrame(loop)}};
function loop(t){queued=false;if(dirty){dirty=false;frame()}if(!calm){if(moonOn&&moon){moon(t);kick()}}if(dirty)kick()}
addEventListener('scroll',kick,{passive:true});addEventListener('resize',kick);themed.push(kick);wake=kick;kick();
paint();
})();
