// Finales que se forman entre todos: "tela" (la corona de doce estrellas) "piedra" (la palabra GRACIAS) y "cruzluz" (la cruz y la tumba vacía)
// Los primeros 12 participantes completan el dibujo; los siguientes lo enriquecen. Funciona con los mismos votos que "luces"
window.FINALES = X => {
const {esc,cab}=X,M=12,quieto=()=>matchMedia("(prefers-reduced-motion: reduce)").matches,sua=t=>t*t*(3-2*t),tau=Math.PI*2;
const rn=i=>{const s=Math.sin(i*127.1+3)*43758.5;return s-Math.floor(s)},mz=(a,b,t)=>"rgb("+a.map((v,i)=>Math.round(v+(b[i]-v)*t)).join()+")";
const E={}; // avance de cada dibujo mientras la página está abierta

// ---- Tela ----
const AZ=["#1f4a7c","#23538a","#1b4270","#28598f"],T=50,ES=[];
for(let i=0;i<7;i++){const d=(i-3)*66,u=d/220;ES.push([354+d,374+40*(1-u*u),28])}
[[96,186],[225,126],[354,92],[483,126],[612,186]].forEach(q=>ES.push([...q,42]));
const corona=(o,luz)=>{const p=o.getContext("2d"),banda=(y,h,c)=>{p.fillStyle=c;p.beginPath();p.moveTo(130,y);p.quadraticCurveTo(354,y+80,578,y);p.lineTo(578,y+h);p.quadraticCurveTo(354,y+h+80,130,y+h);p.closePath();p.fill()};
  p.clearRect(0,0,708,500);p.fillStyle="#e0a935";p.beginPath();p.moveTo(130,340);[[96,186],[176,290],[225,126],[290,290],[354,92],[418,290],[483,126],[532,290],[612,186],[578,340]].forEach(q=>p.lineTo(...q));p.quadraticCurveTo(354,420,130,340);p.closePath();p.fill();
  banda(326,96,"#f3cf74");banda(338,72,"#a92b26");
  ES.forEach(([cx,cy,r],i)=>{p.beginPath();for(let j=0;j<10;j++){const a=-Math.PI/2+j*Math.PI/5,q=j%2?r*.45:r;p.lineTo(cx+q*Math.cos(a),cy+q*Math.sin(a))}p.closePath();p.lineJoin="round";p.lineWidth=5;p.strokeStyle="#7a4a08";p.stroke();p.fillStyle=i<luz?"#ffe27a":"#b4c1d3";p.fill()})};
const tela={W:708,H:500,
  alto:e=>500/Math.max(M,Math.min(e.n,T)),
  avanza(e,dt){const h=this.alto(e),lista=e.n>M||(e.n===M&&e.av===1);if(e.alto===undefined)e.alto=h;e.alto+=(h-e.alto)*.18;if(Math.abs(h-e.alto)<.05)e.alto=h;
    e.luz=e.luz||0;if(!lista&&e.luz)e.luz=0;if(lista&&e.luz<M){e.tl=(e.tl||0)+dt;if(e.tl>150){e.tl=0;e.luz++}}return e.alto!==h||(lista&&e.luz<M)},
  ya(e){e.alto=this.alto(e);e.luz=e.n>=M?M:0},
  dibuja(x,e){const W=708,H=500;if(!e.o){e.o=document.createElement("canvas");e.o.width=W;e.o.height=H}if(e.pl!==(e.luz||0))corona(e.o,e.pl=e.luz||0);
    const hilo=(i,y,h,q)=>{const l=W*q;x.save();x.beginPath();x.rect(0,y,l,h);x.clip();x.fillStyle=i===e.mio?"#6fdfee":AZ[i%4];x.fillRect(0,y,W,h);x.drawImage(e.o,0,0);
      x.fillStyle="rgba(0,0,0,.14)";const s=Math.max(1,Math.round(h/11)),g=h/s;for(let j=0;j<s;j++)for(let k=(i+j)%2;k<60;k+=2)x.fillRect(k*12,y+j*g,12,g);
      x.fillStyle="rgba(0,0,0,.34)";x.fillRect(0,y+h-2,W,2);x.restore();
      if(q<1){x.strokeStyle="#f4fbfc";x.lineWidth=7;x.lineCap="round";x.beginPath();x.moveTo(l,y+h/2);x.lineTo(l+36,y+h/2-6);x.stroke()}};
    x.fillStyle="#0b2027";x.fillRect(0,0,W,H);x.fillStyle="#4d6470";for(let k=0;k<20;k++)x.fillRect(14+k*36,0,4,H);
    const f=Math.min(e.n,T),mio=e.mio;if(mio>=T)e.mio=mio%T;for(let r=0;r<f;r++)hilo(r,H-(r+1)*e.alto,e.alto,r===f-1&&e.n<=T?e.av:1);e.mio=mio},
  cuenta:n=>n===1?"1 hilo en la tela":n+" hilos en la tela",mia:"El suyo es el hilo celeste.",boton:"Agregar mi hilo",cierre:"Juntos somos la tela.",
  voz:(n,ok)=>ok?"Tela tejida entre todos, con una corona de doce estrellas":n?"Tela a medio tejer":"Telar vacío"};

// ---- Piedra ----
const LE={G:["01110","10001","10000","10111","10001","10001","01110"],R:["11110","10001","10001","11110","10100","10010","10001"],A:["01110","10001","10001","11111","10001","10001","10001"],C:["01110","10001","10000","10000","10000","10001","01110"],I:["111","010","010","010","010","010","111"],S:["01111","10000","10000","01110","00001","00001","11110"]};
const D=[];{let c=0;for(const l of "GRACIAS"){const w=LE[l][0].length;for(let k=0;k<w;k++)for(let r=0;r<7;r++)if(LE[l][r][k]==="1")D.push([c+k,r]);c+=w+1}D.forEach(d=>{d[0]=354+(d[0]-(c-2)/2)*11.4;d[1]=262+d[1]*14})}
const lugar=i=>{const k=i-M+1;return[20+(k*.7548777)%1*668,512+(k*.5698403)%1*76]};
const piedra={W:708,H:600,
  avanza(e,dt){const l=e.n>M||(e.n===M&&e.av===1),o=l?1:Math.min(e.n,M)/M*.42;e.al=e.al||0;e.ver=l?e.ver||0:0;e.al+=Math.max(-dt/1800,Math.min(dt/1800,o-e.al));if(l&&e.al>.75)e.ver=Math.min(1,e.ver+dt/1200);return Math.abs(o-e.al)>.001||(l&&e.ver<1)},
  ya(e){const l=e.n>=M;e.al=l?1:e.n/M*.42;e.ver=l?1:0},
  dibuja(x,e){const W=708,H=600,t=sua(e.al||0),pol=(c,...q)=>{x.fillStyle=c;x.beginPath();q.forEach(v=>x.lineTo(...v));x.fill()},cir=(a,b,r,c)=>{x.fillStyle=c;x.beginPath();x.arc(a,b,r,0,tau);x.fill()};
    const lu=(a,b,r,m)=>{cir(a,b,r*2,m?"rgba(170,240,255,.35)":"rgba(255,214,120,.3)");cir(a,b,r,m?"#c9f6ff":"#ffe9a8")};
    [[0,[24,24,56],[247,178,103]],[170,[32,28,64],[250,200,128]],[330,[44,34,72],[253,221,158]]].forEach(([y,a,b])=>{x.fillStyle=mz(a,b,t);x.fillRect(0,y,W,H)});
    if(t<.9)for(let i=0;i<34;i++)cir(rn(i)*W,rn(i+50)*230,1.4+rn(i+9)*1.6,`rgba(255,255,255,${.75*(1-t/.9)})`);
    const sy=430-t*318;cir(354,sy,128,`rgba(255,241,200,${.35*t})`);cir(354,sy,88,`rgba(255,244,205,${t})`);
    pol(mz([28,26,52],[196,128,92],t),[0,430],[120,350],[230,420],[480,400],[600,330],[708,410],[708,H],[0,H]);
    x.beginPath();x.moveTo(82,520);x.bezierCurveTo(60,420,74,300,112,222);x.bezierCurveTo(140,160,210,128,292,112);x.bezierCurveTo(380,96,486,112,552,164);x.bezierCurveTo(612,214,640,330,634,520);x.closePath();x.fillStyle=mz([62,58,84],[142,108,92],t);x.fill();x.save();x.clip();
    pol(mz([74,70,98],[168,130,108],t),[112,222],[292,108],[552,164],[430,196],[230,206]);pol(mz([50,47,72],[118,88,78],t),[560,160],[596,330],[574,530],[660,530],[660,200]);x.restore();
    D.forEach(d=>cir(d[0],d[1],4,"rgba(20,14,26,.45)"));
    x.fillStyle=mz([26,34,44],[94,116,62],t);x.beginPath();x.moveTo(0,508);x.quadraticCurveTo(354,470,708,508);x.lineTo(708,H);x.lineTo(0,H);x.fill();
    const K=D.length;for(let i=0;i<Math.min(e.n,M);i++){const a=Math.floor(i*K/M),b=Math.floor((i+1)*K/M),q=i===e.n-1?e.av:1;if(q>0)for(let j=a;j<b;j++){const v=sua(Math.max(0,Math.min(1,q*1.5-(j-a)/(b-a)*.5))),d=D[j];lu(354+(d[0]-354)*v,H+20+(d[1]-H-20)*v,5,i===e.mio)}}
    for(let i=M;i<Math.min(e.n,150);i++){const g=lugar(i),q=i===e.n-1?sua(e.av):1;lu(g[0],H+20+(g[1]-H-20)*q,6,i===e.mio)}
    if(e.ver>0){x.globalAlpha=e.ver;x.fillStyle="#fff1cf";x.textAlign="center";x.font='500 32px "Nunito Sans",sans-serif';x.fillText("Hasta aquí nos ayudó",354,418);x.fillText("Jehová",354,458);x.globalAlpha=1}},
  cuenta:n=>n===1?"1 luz encendida":n+" luces encendidas",mia:"Las suyas son las luces celestes.",boton:"Encender mi gracias",cierre:"Hasta aquí nos ayudó Jehová.",
  voz:(n,ok)=>ok?"Amanece sobre la piedra. Las luces forman la palabra gracias. Hasta aquí nos ayudó Jehová":n?"La palabra gracias a medio encender sobre la piedra":"Una piedra de noche, sin luces"};

// ---- Cruz: las luces forman la cruz; al completarse amanece y la tumba queda abierta (Mateo 28:6) ----
const DC=[];for(let y=338;y>=64;y-=17)[-9,9].forEach(k=>DC.push([354+k,y]));
for(let k=1;k<=6;k++)[-1,1].forEach(l=>[139,157].forEach(y=>DC.push([354+l*(9+k*17),y])));
const cielo=i=>{const l=i%2?1:-1,f=(i>>1)+1;return[354+l*(146+(f*.7548777+(l>0?.31:0))%1*190),24+(f*.5698403)%1*230]};
const cruzluz={W:708,H:660,
  avanza(e,dt){const l=e.n>M||(e.n===M&&e.av===1),o=l?1:Math.min(e.n,M)/M*.3;e.al=e.al||0;e.ver=l?e.ver||0:0;e.al+=Math.max(-dt/1800,Math.min(dt/1800,o-e.al));if(l&&e.al>.6)e.ver=Math.min(1,e.ver+dt/2200);return Math.abs(o-e.al)>.001||(l&&e.ver<1)},
  ya(e){const l=e.n>=M;e.al=l?1:e.n/M*.3;e.ver=l?1:0},
  dibuja(x,e){const W=708,H=660,t=sua(e.al||0),v=sua(e.ver||0),cir=(a,b,r,c)=>{x.fillStyle=c;x.beginPath();x.arc(a,b,r,0,tau);x.fill()};
    const halo=(a,b,r,c,o)=>{const g=x.createRadialGradient(a,b,0,a,b,r);g.addColorStop(0,`rgba(${c},${o})`);g.addColorStop(1,`rgba(${c},0)`);x.fillStyle=g;x.fillRect(a-r,b-r,r*2,r*2)};
    const lu=(a,b,r,m)=>{cir(a,b,r*2,m?"rgba(150,235,255,.4)":"rgba(255,205,100,.34)");cir(a,b,r,m?"#c9f6ff":"#fff0bd")};
    const g=x.createLinearGradient(0,0,0,430);g.addColorStop(0,mz([12,12,36],[92,112,168],t));g.addColorStop(.55,mz([28,22,54],[236,158,120],t));g.addColorStop(1,mz([50,32,66],[255,220,150],t));x.fillStyle=g;x.fillRect(0,0,W,H);
    if(t<.95)for(let i=0;i<40;i++)cir(rn(i)*W,rn(i+50)*300,1.2+rn(i+9)*1.5,`rgba(255,255,255,${.7*(1-t)})`);
    // Rayos del amanecer detrás de la cruz
    if(t>.35){const o=(t-.35)/.65;x.fillStyle=`rgba(255,240,196,${.13*o})`;for(let i=0;i<13;i++){const a=Math.PI+(i+.25)*Math.PI/13;x.beginPath();x.moveTo(354,350);x.lineTo(354+800*Math.cos(a),350+800*Math.sin(a));x.lineTo(354+800*Math.cos(a+.12),350+800*Math.sin(a+.12));x.fill()}halo(354,340,330,"255,240,190",.85*o)}
    const loma=(c,...q)=>{x.fillStyle=c;x.beginPath();x.moveTo(...q[0]);for(let i=1;i<q.length;i+=2)x.quadraticCurveTo(...q[i],...q[i+1]);x.lineTo(W,H);x.lineTo(0,H);x.fill()};
    loma(mz([26,22,48],[176,122,110],t),[0,400],[110,340],[240,392],[480,420],[708,366]);
    // La cruz de madera
    x.fillStyle=mz([44,34,50],[92,56,40],t);x.fillRect(334,48,40,330);x.fillRect(232,128,244,40);
    loma(mz([38,32,52],[132,104,78],t),[0,480],[150,452],[250,378],[354,326],[458,378],[558,452],[708,480]);
    loma(mz([30,26,44],[112,88,68],t),[0,520],[120,470],[222,440],[354,392],[486,440],[588,470],[708,520]);
    // La tumba y su piedra
    const tx=354,ty=520,r=66,arco=(q,c)=>{x.fillStyle=c;x.beginPath();x.arc(tx,ty-8,q,Math.PI,0);x.lineTo(tx+q,ty+62);x.lineTo(tx-q,ty+62);x.fill()};
    arco(r+18,mz([58,52,72],[178,148,116],t));arco(r,"#120d18");
    if(v>0){x.save();x.beginPath();x.arc(tx,ty-8,r,Math.PI,0);x.lineTo(tx+r,ty+62);x.lineTo(tx-r,ty+62);x.clip();x.fillStyle=`rgba(255,226,150,${.75*v})`;x.fillRect(tx-r,ty-80,r*2,150);halo(tx,ty+10,90,"255,255,240",v);
      x.fillStyle=`rgba(214,184,140,${v})`;x.fillRect(tx-46,ty+36,78,10);x.fillStyle=`rgba(255,255,255,${v})`;x.beginPath();x.moveTo(tx-38,ty+36);x.quadraticCurveTo(tx-20,ty+18,tx-4,ty+28);x.quadraticCurveTo(tx+12,ty+20,tx+22,ty+36);x.fill();x.restore()}
    loma(mz([24,32,40],[104,122,66],t),[0,584],[354,566],[708,584]);
    if(v>0){x.fillStyle=`rgba(255,236,176,${.4*v})`;x.beginPath();x.moveTo(tx-r,ty+58);x.lineTo(tx+r,ty+58);x.lineTo(tx+150,H);x.lineTo(tx-150,H);x.fill()}
    x.save();x.translate(tx+v*156,ty+v*4);x.rotate(v*156/76);cir(0,0,76,mz([70,64,86],[150,124,102],t));cir(-4,-4,66,mz([84,78,102],[178,150,122],t));x.strokeStyle=mz([58,52,74],[136,110,90],t);x.lineWidth=4;x.lineCap="round";[[-38,-22,-8,-34],[12,10,38,-4],[-30,30,-6,38],[18,-40,34,-28]].forEach(([a,b,c,d])=>{x.beginPath();x.moveTo(a,b);x.lineTo(c,d);x.stroke()});x.restore();
    if(t>.5)for(let i=0;i<16;i++){const a=i%2?rn(i+7)*170+10:530+rn(i+7)*165,b=606+rn(i+31)*44;x.globalAlpha=(t-.5)*2;for(let j=0;j<5;j++)cir(a+5*Math.cos(j*tau/5),b+5*Math.sin(j*tau/5),3.4,i%3?"#fff6ea":"#ffd0c4");cir(a,b,2.6,"#f0b03c");x.globalAlpha=1}
    DC.forEach(d=>cir(d[0],d[1],3.4,"rgba(10,6,16,.4)"));
    const K=DC.length;for(let i=0;i<Math.min(e.n,M);i++){const a=Math.floor(i*K/M),b=Math.floor((i+1)*K/M),q=i===e.n-1?e.av:1;if(q>0)for(let j=a;j<b;j++){const w=sua(Math.max(0,Math.min(1,q*1.5-(j-a)/(b-a)*.5))),d=DC[j];lu(354+(d[0]-354)*w,H+20+(d[1]-H-20)*w,5.6,i===e.mio)}}
    for(let i=M;i<Math.min(e.n,150);i++){const c=cielo(i),q=i===e.n-1?sua(e.av):1;lu(c[0],H+20+(c[1]-H-20)*q,5,i===e.mio)}
    if(v>.5){x.globalAlpha=(v-.5)*2;x.textAlign="center";x.lineJoin="round";x.fillStyle="#fffaf0";x.strokeStyle="rgba(50,26,16,.75)";x.lineWidth=7;x.font='600 38px Lora,Georgia,serif';x.strokeText("¡Ha resucitado!",354,630);x.fillText("¡Ha resucitado!",354,630);x.globalAlpha=1}},
  cuenta:n=>n===1?"1 luz encendida":n+" luces encendidas",mia:"Las suyas son las luces celestes.",boton:"Encender mi luz",cierre:"Jesús murió por usted, y vive.",
  voz:(n,ok)=>ok?"Una cruz de luces al amanecer y, debajo, la tumba abierta y vacía. Jesús ha resucitado":n?"Una cruz a medio encender en la noche, sobre una tumba cerrada":"Una cruz en la noche, sobre una tumba cerrada"};

const total=s=>{const n=Object.keys(X.votos()).length;return X.abierto()||(!X.vivo()&&s.sel.length)?Math.max(n,M):n};
const hacer=J=>({
  h:(p,s)=>{const n=Object.keys(X.votos()).length;return cab(p)+`<div class="escena"><canvas width="${J.W}" height="${J.H}" role="img" aria-label="${J.voz(n,total(s)>=M)}" style="display:block;width:100%;height:auto"></canvas></div><p class="small" role="status" style="text-align:center">${J.cuenta(n)}${s.sel.length?". "+J.mia:""}</p>${s.sel.length?`<p class="fin entra">${esc(p.cierre||J.cierre)}</p>`:`<button data-a="sumar">${esc(p.boton||J.boton)}</button>`}`},
  a:(p,s)=>{s.sel=[0];X.votar(0);X.pintar()},
  l:(p,s,m)=>{const e=E[p.k]=E[p.k]||{ord:[],n:0,av:1},v=X.votos(),t=total(s);
    e.ord=e.ord.filter(k=>k in v);Object.keys(v).sort().forEach(k=>{if(!e.ord.includes(k))e.ord.push(k)});e.mio=s.sel.length?e.ord.indexOf(X.yo()):-1;
    e.c=m.querySelector("canvas");const x=e.c.getContext("2d");e.meta=t;if(e.n>t){e.n=t;e.av=1}
    if(quieto()){e.n=t;e.av=1;J.ya(e);return J.dibuja(x,e)}
    J.avanza(e,0);J.dibuja(x,e);if(e.on)return;e.on=true;let ult=0;
    const paso=q=>{if(!e.c.isConnected){e.on=false;return}const dt=Math.min(50,q-(ult||q)),f=e.meta-e.n;ult=q;
      if(e.av<1)e.av=Math.min(1,e.av+dt/(f>12?60:f>2?320:900));else if(e.n<e.meta){e.n+=f>30?Math.ceil(f/20):1;e.av=0}
      const sigue=J.avanza(e,dt);J.dibuja(e.c.getContext("2d"),e);if(sigue||e.n<e.meta||e.av<1)requestAnimationFrame(paso);else e.on=false};requestAnimationFrame(paso)}});
return {tela:hacer(tela),piedra:hacer(piedra),cruzluz:hacer(cruzluz)};
};
