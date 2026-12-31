const $=s=>document.querySelector(s),calm=matchMedia('(prefers-reduced-motion:reduce)').matches,INK='#1c1e23',PUR='#4f28d9',TAU=Math.PI*2;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),lerp=(a,b,k)=>a+(b-a)*k,ease=k=>k<.5?2*k*k:1-(2-2*k)**2/2,seg=(t,a,b)=>clamp((t-a)/(b-a),0,1);
const N=WEDDING.one+' & '+WEDDING.two;$('#h1').textContent=`${N} ${WEDDING.married}. ${WEDDING.day}, ${WEDDING.date}, ${WEDDING.place}.`;$('#lead').textContent=WEDDING.lead;
const DPR=Math.min(devicePixelRatio||1,2);let seed=7;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};
/* ---- a crayon ---- */
function dab(c,x0,y0,x1,y1,w,col){const d=Math.hypot(x1-x0,y1-y0),n=Math.max(1,Math.round(d/(w*.16)));c.fillStyle=col;
  for(let i=0;i<n;i++){const k=i/n,x=lerp(x0,x1,k),y=lerp(y0,y1,k),r=w*.4*(.86+.2*Math.sin((x+y)*.09)+rnd()*.12);c.beginPath();c.arc(x+(rnd()-.5)*w*.09,y+(rnd()-.5)*w*.09,r,0,TAU);c.fill();
    for(let j=0;j<3;j++){const a=rnd()*TAU,q=w*(.36+rnd()*.1),z=Math.max(.4,w*(.04+rnd()*.06));c.beginPath();c.arc(x+Math.cos(a)*q,y+Math.sin(a)*q,z,0,TAU);c.fill()}}
  c.globalCompositeOperation='destination-out';for(let i=0;i<n*1.5;i++){const k=rnd(),a=rnd()*TAU,q=w*.46*Math.sqrt(rnd());c.beginPath();c.arc(lerp(x0,x1,k)+Math.cos(a)*q,lerp(y0,y1,k)+Math.sin(a)*q,w*(.018+rnd()*.036),0,TAU);c.fill()}c.globalCompositeOperation='source-over'}
/* A line that knows how to draw itself. paths: [[x,y],...] lists in page pixels */
class Line{constructor(paths,w,col){let a=1e9,b=1e9,c=-1e9,d=-1e9;for(const p of paths)for(const[x,y]of p){a=Math.min(a,x);b=Math.min(b,y);c=Math.max(c,x);d=Math.max(d,y)}
    this.x=a-w*2;this.y=b-w*2;this.cv=document.createElement('canvas');this.cv.width=Math.min(8000,(c-a+w*4)*DPR);this.cv.height=(d-b+w*4)*DPR;this.g=this.cv.getContext('2d');this.g.scale(DPR,DPR);this.w=w;this.col=col;
    this.q=[];let L=0;for(const p of paths){for(let i=1;i<p.length;i++){const l=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]);this.q.push([L,l,p[i-1],p[i]]);L+=l}L+=w*1.5}this.L=L;this.at=0;this.i=0;this.tip=paths[0][0]}
  to(k){const T=k*this.L;while(this.i<this.q.length){const[s,l,p,q]=this.q[this.i];if(T<=s)break;const a=clamp((this.at-s)/(l||1),0,1),b=clamp((T-s)/(l||1),0,1);if(b>a){const A=[lerp(p[0],q[0],a),lerp(p[1],q[1],a)],B=[lerp(p[0],q[0],b),lerp(p[1],q[1],b)];dab(this.g,A[0]-this.x,A[1]-this.y,B[0]-this.x,B[1]-this.y,this.w,this.col);this.tip=B}if(b<1)break;this.i++}this.at=Math.max(this.at,T);return this}
  draw(c,dx=0,dy=0,a=1){if(a<=0)return;c.globalAlpha=a;c.drawImage(this.cv,this.x+dx,this.y+dy,this.cv.width/DPR,this.cv.height/DPR);c.globalAlpha=1}}
const smooth=(p,m=4)=>{if(p.length<3)return p;const o=[p[0]];for(let i=0;i<p.length-1;i++){const a=p[i-1]||p[i],b=p[i],c=p[i+1],d=p[i+2]||c;for(let k=1;k<=m;k++){const t=k/m,t2=t*t,t3=t2*t,f=j=>.5*(2*b[j]+(c[j]-a[j])*t+(2*a[j]-5*b[j]+4*c[j]-d[j])*t2+(3*b[j]-a[j]-3*c[j]+d[j])*t3);o.push([f(0),f(1)])}}return o};
const plain=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[\u2019]/g,"'");
function wide(s,z){let x=0;for(const ch of plain(s)){const g=HAND.s[ch]||HAND.s[' '];x+=g[1]-g[0]}return x*z/21}
function write(s,cx,y,z,left){const k=z/21;let x=left?cx:cx-wide(s,z)/2;const out=[];for(const ch of plain(s)){const g=HAND.s[ch]||HAND.s[' '],up=(rnd()-.5)*z*.05,big=1+(rnd()-.5)*.06;for(const p of g[2])out.push(smooth(p.map(([a,b])=>[x+(a-g[0])*k,y+(b*SIGN*big)*k+up])));x+=(g[1]-g[0])*k}return out}
let SIGN=1;{const h=HAND.s.h[2].flat().map(p=>p[1]),n=HAND.s.g[2].flat().map(p=>p[1]);if(Math.min(...h)>Math.min(...n))SIGN=-1;let base=Math[SIGN<0?'min':'max'](...HAND.s.n[2].flat().map(p=>p[1]));for(const f of Object.values(HAND.s))for(const p of f[2])for(const q of p)q[1]-=base}
/* ---- cast ---- */
const load=s=>new Promise(r=>{const i=new Image;i.onload=()=>r(i);i.onerror=()=>r(null);i.src=s});
let Q,P,MT,DOG,W,H,fh,G,V,cv=$('#cv'),c=cv.getContext('2d'),t=0,S={},END=99;
function walk(g,im,n,cw,x,time,flip){const i=Math.floor(time*12)%n,s=fh/440*1.0;g.drawImage(im,(i%7)*cw,Math.floor(i/7)*440,cw,440,x-cw*s/2,G-fh+4,cw*s,fh)}
/* Noor walks: 8 drawings, one and a half steps a second, x is where her body is */
const NV=()=>fh*.6;function noor(x){const s=fh/440,i=Math.floor(t*12)%8;c.drawImage(Q,(i%4)*445,Math.floor(i/4)*440,445,440,x-95*s,G-fh+4,445*s,fh)}
/* the meeting: 36 drawings, held on the first until she notices */
function meet(g,v,sq){const i=v<T.look-T.stop?0:Math.min(35,1+Math.floor((v-(T.look-T.stop))*12)),j=i<35?i:34+Math.floor(v*3)%2,s=fh/440,w=445*s*(1+sq*.08),h=fh*(1-sq*.08);g.drawImage(MT,(j%6)*445,Math.floor(j/6)*440,445,440,W/2-w*.4494,G-h+4,w,h)}
const DY=()=>Math.min(H-84,G+fh*.17),LW=()=>clamp(fh*.031,7,12);
/* ---- lay out the whole story for this screen ---- */
const EMB=new URLSearchParams(location.search).has('e');document.documentElement.classList.toggle('emb',EMB);
function plan(){seed=7;const b=$('#stage').getBoundingClientRect();W=b.width;H=b.height;cv.width=W*DPR;cv.height=H*DPR;fh=Math.min(H*(EMB?.31:.42),W*.74,430);G=H-(EMB?212:Math.max(104,H*.135));V=fh*.74;const w=LW(),top=G-fh;S={};
  const cap=(s,y)=>{const z=Math.min((W-56)/wide(s,1),fh*.15);return new Line(write(s,W/2,y,z),clamp(z*.17,4.5,8),INK)};
  const cy=Math.max(H*.19,top*.52);S.c1=cap(WEDDING.says[0],cy);S.c2=cap(WEDDING.says[1],cy);S.c3=new Line(write(WEDDING.says[2],W/2,top*.72,Math.min(fh*.3,W*.2)),w*.95,INK);
  // her line bounces
  const len=V*5.4+W;let p=[],hop=fh*.44;for(let x=0;x<=len;x+=5){const k=(x%hop)/hop,n=Math.floor(x/hop),h=fh*[.34,.26,.38,.22][n%4];p.push([x,-Math.sin(k*Math.PI)*h])}S.b1=new Line([p],w,INK);S.len=len;
  // hers goes round in circles
  p=[];for(let u=0;u<len*1.0;u+=4){const a=u/(fh*.5)*TAU;p.push([-(u+Math.sin(a)*fh*.17),-(1-Math.cos(a))*fh*.13])}S.b2=new Line([p],w,INK);
  // the short versions for when they meet
  S.xq=W/2-fh*.235;S.xp=W/2+fh*.2;
  const e1=S.xq-fh*.24,e2=S.xp+fh*.34;p=[];for(let x=-20;x<=e1;x+=5){const k=((x+20)%hop)/hop;p.push([x,G-Math.sin(k*Math.PI)*fh*.2])}S.m1=new Line([p.length>1?p:[[-20,G],[0,G]]],w,INK);
  p=[];const span=W+20-e2;for(let u=0;u<=span;u+=4){const a=u/(fh*.42)*TAU;p.push([W+20-u-Math.sin(a)*fh*.12,G-(1-Math.cos(a))*fh*.1])}S.m2=new Line([p.length>1?p:[[W+20,G],[W,G]]],w,INK);
  S.notes=[0,1,2].map(i=>{const x=W/2+fh*(.17+i*.045),y=G-fh*(.86+i*.05),q=fh*.032,h=[];for(let k=0;k<=12;k++)h.push([x+Math.cos(k/12*TAU)*q*.8,y+Math.sin(k/12*TAU)*q*.6]);return new Line([h,[[x+q*.8,y],[x+q*.8,y-q*3.2],[x+q*2,y-q*2.3]]],Math.max(4,w*.6),PUR)});
  // sparks
  const hy=top+fh*.14;S.sp=new Line([-.62,-.2,.2,.62].map(a=>[[W/2+Math.sin(a)*fh*.05,hy-fh*.13-Math.cos(a)*fh*.03],[W/2+Math.sin(a)*fh*.2,hy-fh*.15-Math.cos(a)*fh*.13]]),w*.8,PUR);
  // heart, then the same line climbs up and writes everything
  const h=[],hs=fh*.0062,hx=W/2-fh*.005,hyy=top-fh*.035;for(let i=0;i<=40;i++){const a=i/40*TAU;h.push([hx+16*Math.sin(a)**3*hs*.9,hyy-(13*Math.cos(a)-5*Math.cos(2*a)-2*Math.cos(3*a)-Math.cos(4*a))*hs])}
  const y0=Math.max(H*.075,56),area=top-fh*.13-y0-fh*.02,big=x=>(W-48)/wide(x,1);let zn=Math.min(big(N),area*.3,150),zs=Math.min(big(WEDDING.married),zn*.5),zd=Math.min(big(WEDDING.date),zn*.95),zp=Math.min(big(WEDDING.day+', '+WEDDING.place),zn*.6);
  let tot=zn+zs*1.95+zd*1.7+zp*2.1;const q=Math.min(1,area/tot);zn*=q;zs*=q;zd*=q;zp*=q;tot*=q;let y=y0+(area-tot)*.45+zn;const nm=write(N,W/2,y,zn),s0=nm[0][0],e=h[h.length-1];
  S.heart=new Line([h],w,PUR);S.up=new Line([smooth([e,[hx+fh*.02,hyy-fh*.13],[Math.min(W*.8,hx+fh*.75),top-fh*.13-area*.1],[Math.min(W*.92,hx+fh*.95),top-fh*.13-area*.38],[Math.min(W*.68,hx+fh*.5),y+zn*.5],[Math.max(W*.24,hx-fh*.5),y+zn*.55],[Math.max(W*.07,s0[0]-zn*.9),y+zn*.1],[Math.max(12,s0[0]-zn*.3),y-zn*.5],s0],14)],w,PUR);
  S.nm=new Line(nm,clamp(zn*.15,6,15),PUR);y+=zs*1.95;S.ma=new Line(write(WEDDING.married,W/2,y,zs),clamp(zs*.16,3.4,8),INK);y+=zd*1.7;S.da=new Line(write(WEDDING.date,W/2,y,zd),clamp(zd*.16,4.5,11),INK);y+=zp*1.75;S.pl=new Line(write(WEDDING.day+', '+WEDDING.place,W/2,y,zp),clamp(zp*.16,3.4,8),INK);
  const dw=Math.min(fh*.6,W*.46);S.dw=dw;S.dh=dw*247/640;S.dx=clamp(S.xp+fh*.62,0,W-dw*.62);if(W<700)S.dx=W/2}
const T={a:0,b:5,m:10,stop:12.1,oh:12.4,look:13.3,heart:16,up:16.8,nm:17.7,ma:20.2,da:21.5,pl:22.8,dog:23.3,end:24.2};
function frame(){c.setTransform(DPR,0,0,DPR,0,0);c.clearRect(0,0,W,H);
  if(t<T.b){ // one
    const hold=W*.5,x0=-fh*.4,f=1-seg(t,4.6,5),v=NV(),wx=x0+v*t,cam=Math.max(0,Math.min(wx,x0+v*3.6)-hold),x=wx-cam;S.b1.to(clamp((wx-fh*.2)/S.len,0,1)).draw(c,-cam,G,f);c.globalAlpha=f;noor(x);c.globalAlpha=1;
    S.notes.forEach((n,i)=>{const k=t-.9-i*.8;if(k>0)n.to(seg(k,0,.3)).draw(c,x-W/2+k*fh*.03,-k*fh*.07,(1-seg(k,1.1,1.7))*f)});S.c1.to(seg(t,1.3,3)).draw(c,0,0,1-seg(t,4.4,4.9))}
  else if(t<T.m){const u=t-T.b,hold=W*.5,x0=W+fh*.4,wx=x0-V*u,s0=x0-V*3.6,cam=Math.min(0,(u<3.6?wx:s0)-hold),x=wx-cam;S.b2.to(clamp((W-wx-fh*.24)/S.len,0,1));S.b2.draw(c,W-cam,G,1-seg(u,4.6,5));c.globalAlpha=1-seg(u,4.6,5);walk(c,P,33,340,x,t);c.globalAlpha=1;S.c2.to(seg(u,1.3,3)).draw(c,0,0,1-seg(u,4.4,4.9))}
  else{const u=t-T.m,d=T.stop-T.m,k=clamp(u/d,0,1),r=V*d,xq=S.xq-NV()*d*(1-k),xp=S.xp+r*(1-k);const fq=(xq-fh*.24+20)/(S.xq-fh*.24+20),fp=(W+20-xp-fh*.34)/(W+20-S.xp-fh*.34);
    S.m1.to(clamp(fq,0,1)).draw(c);S.m2.to(clamp(fp,0,1)).draw(c);const f3=1-seg(t,T.up,T.up+.4);
    if(k<1){c.globalAlpha=seg(u,0,.3);noor(xq);walk(c,P,33,340,xp,t);c.globalAlpha=1}
    else{const v=t-T.stop,sq=v<.5?Math.sin(v/.5*Math.PI*2)*(1-v/.5):0;meet(c,v,sq)}
    S.sp.to(seg(t,T.stop+.1,T.stop+.4)).draw(c,0,0,1-seg(t,T.heart-.3,T.heart));S.c3.to(seg(t,T.oh,T.oh+.8)).draw(c,0,0,f3);
    if(t>T.heart)S.heart.to(seg(t,T.heart,T.heart+.8)).draw(c,0,Math.sin(t*3)*1.5);
    if(t>T.up)S.up.to(ease(seg(t,T.up,T.nm))).draw(c,0,0,1-seg(t,T.ma,T.ma+.7));
    if(t>T.nm)S.nm.to(seg(t,T.nm,T.ma-.1)).draw(c);if(t>T.ma)S.ma.to(seg(t,T.ma,T.da-.1)).draw(c);if(t>T.da)S.da.to(seg(t,T.da,T.pl-.1)).draw(c);if(t>T.pl)S.pl.to(seg(t,T.pl,T.pl+1.3)).draw(c);
    if(t>T.dog&&DOG){const q=ease(seg(t,T.dog,T.dog+1.9)),x=lerp(-S.dw,S.dx,q),mv=q<1,y=DY(),i=mv?Math.floor((t-T.dog)*14)%20:3;c.drawImage(DOG,(i%6)*640,Math.floor(i/6)*247,640,247,x-S.dw/2,y-S.dh,S.dw,S.dh);
      const b=$('#dog');if(q>=1&&!b.classList.contains('on')){b.classList.add('on');b.style.cssText=`left:${x-S.dw/2}px;top:${DY()-S.dh}px;width:${S.dw}px;height:${S.dh}px`}}
    if(t>T.end){if(!S.told){S.told=1;if(parent!==self)parent.postMessage('story-end',location.origin)}$('#end').classList.add('on');$('#skip').hidden=true}}}
let last=0;function tick(n){requestAnimationFrame(tick);const dt=Math.min(n-last,60)/1000;if(n-last<15)return;last=n;if(calm||document.hidden||scrollY>innerHeight*.8)return;t+=dt;frame()}
function restart(at=0){plan();t=at;$('#end').classList.remove('on');$('#skip').hidden=false;$('#dog').classList.remove('on');frame()}
$('#again').onclick=()=>restart(0);$('#dog').onclick=()=>$('#details').scrollIntoView();
/* ---- handwriting in the details ---- */
const el=(g,x)=>{const e=document.createElement(g);e.textContent=x;return e};for(const[h,p]of WEDDING.know){const d=document.createElement('div'),a=document.createElement('h3');a.className='hw';a.dataset.t=h;a.dataset.s=40;d.append(a,el('p',p));$('#know').append(d)}
function heads(){document.querySelectorAll('.hw').forEach(e=>{const s=e.dataset.t,z=Math.min(+e.dataset.s*(innerWidth<700?.86:1.15),(e.clientWidth-20)/wide(s,1)),w=wide(s,z)+30,h=z*1.95;e.innerHTML='';const k=document.createElement('canvas');k.width=w*DPR;k.height=h*DPR;k.style.cssText=`width:${w}px;height:${h}px;margin-left:-8px`;k.setAttribute('aria-hidden','true');const sr=el('span',s);sr.className='sr';e.append(sr,k);
  const L=new Line(write(s,10,z*1.3,z,1),clamp(z*.15,4.5,10),+e.dataset.s>50?PUR:INK),g=k.getContext('2d');g.scale(DPR,DPR);const show=f=>{g.clearRect(0,0,w,h);L.to(f).draw(g)};if(calm)return show(1);
  new IntersectionObserver((x,o)=>{if(!x[0].isIntersecting)return;o.disconnect();const a=performance.now(),d=300+L.L*1.1,go=n=>{const f=clamp((n-a)/d,0,1);show(f);if(f<1)requestAnimationFrame(go)};requestAnimationFrame(go)},{threshold:.4}).observe(e)})}
{const T2='Save the date: '+N;$('#gcal').href='https://calendar.google.com/calendar/render?action=TEMPLATE&text='+encodeURIComponent(T2)+`&dates=${WEDDING.start}/${WEDDING.end}&location=`+encodeURIComponent(WEDDING.place);
 const txt=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//No Envelopes//EN','BEGIN:VEVENT','UID:'+WEDDING.start+'-story@noenvelopes','DTSTAMP:20261229T000000Z','DTSTART;VALUE=DATE:'+WEDDING.start,'DTEND;VALUE=DATE:'+WEDDING.end,'SUMMARY:'+T2,'LOCATION:'+WEDDING.place,'END:VEVENT','END:VCALENDAR',''].join('\r\n'),ib=$('#ics'),file=()=>new Blob([txt],{type:'text/calendar'});
 if(window.claude&&claude.use)claude.use('downloads').then(d=>{if(!d)return;ib.hidden=false;ib.onclick=async()=>{try{await d.save({filename:'save-the-date.ics',data:file()})}catch(e){}}}).catch(()=>{});
 else{ib.hidden=false;ib.onclick=()=>{const a=document.createElement('a');a.href=URL.createObjectURL(file());a.download='save-the-date.ics';a.click()}}}
let rw,rs;addEventListener('resize',()=>{clearTimeout(rs);rs=setTimeout(()=>{const b=$('#stage').getBoundingClientRect();if(Math.abs(b.width-W)<1&&Math.abs(b.height-H)<2)return;restart(t>T.stop?30:0);heads()},200)});
Promise.all(['nwalk.webp','p.webp','meet.webp','dog.webp'].map(load)).then(a=>{[Q,P,MT,DOG]=a;heads();restart(calm?30:0);requestAnimationFrame(n=>{last=n;tick(n+16)})});
