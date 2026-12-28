// Recuerdo en PDF: junta lo que la persona respondió y lo arma en su propio celular. Nada se envía ni se guarda en internet
window.RECUERDO = (() => {
const op=(p,i)=>(p.opciones||[])[i], ya=s=>s&&s.sel&&s.sel.length>0;
// Lo que se recuerda de cada paso. Las piedras, las cadenas y la carta quedan fuera: se prometió que no se guardan
const DE={
  versiculo:p=>p.texto&&{t:p.ref,verso:p.texto},
  completar:(p,s)=>ya(s)&&{t:p.ref,verso:(p.texto||"").replace(/[\[\]]/g,"")},
  trivia:(p,s)=>ya(s)&&s.sel.includes(0)&&{t:p.titulo,r:[op(p,0)],n:p.cierre},
  ordenar:(p,s)=>ya(s)&&s.sel.length>=(p.opciones||[]).length&&{t:p.titulo,l:p.opciones.map((o,i)=>[i+1+".",o]),n:p.cierre},
  opciones:(p,s)=>ya(s)&&{t:p.titulo,r:s.sel.map(i=>op(p,i))},
  arbol:(p,s)=>ya(s)&&{t:p.titulo,r:s.sel.map(i=>op(p,i))},
  casa:(p,s)=>ya(s)&&{t:p.titulo,r:s.sel.map(i=>op(p,i)),n:p.cierre},
  votacion:(p,s)=>ya(s)&&{t:p.titulo,r:[op(p,s.sel[0])]},
  nube:(p,s)=>ya(s)&&{t:p.titulo,r:[op(p,s.sel[0])]},
  escala:(p,s)=>ya(s)&&{t:p.titulo,r:[s.sel[0]+" de 10"]},
  cruzluz:(p,s)=>ya(s)&&{t:p.titulo,r:["Encendí mi luz"],n:p.cierre},
  luces:(p,s)=>ya(s)&&{t:p.titulo,r:["Encendí mi luz"],n:p.cierre},
  linterna:(p,s)=>ya(s)&&{t:p.votar&&s.voto!==undefined?p.votar:p.titulo,r:s.voto!==undefined?[op(p,s.voto)]:s.sel.map(i=>op(p,i))},
  promesa:(p,s)=>ya(s)&&{t:p.titulo,verso:op(p,s.sel[0])},
  decision:(p,s)=>{const x=ya(s)&&(p.pares||[])[s.sel[0]];return x&&{t:p.titulo,r:[x.a],n:x.b}},
  tarjetas:(p,s)=>ya(s)&&{t:p.titulo,l:s.sel.map(i=>(p.pares||[])[i]).filter(Boolean).map(x=>[x.a,x.b])},
  senal:(p,s,a)=>(a||ya(s))&&{t:p.titulo,verso:p.texto},
  simbolos:(p,s)=>ya(s)&&{t:p.titulo,l:s.sel.map(i=>(p.cuadros||[])[i]).filter(Boolean).map(q=>[q.a,q.r?String(q.b||"").replace(/\.$/,"")+" ("+q.r+").":q.b])},
  senalar:(p,s)=>ya(s)&&{t:p.titulo,img:p.imagen,l:s.sel.map(i=>(p.partes||[])[i]).filter(Boolean).map(q=>[q.a,q.b])}
};
const partes=(P,S,A)=>P.map(p=>{const f=DE[p.tipo];return f&&f(p,S[p.k],A&&A[p.k])}).filter(Boolean);
const limpio=t=>String(t==null?"":t).replace(/[“”]/g,'"').replace(/[‘’]/g,"'").replace(/[–—]/g,"-").replace(/…/g,"...").replace(/\u00a0/g," ").replace(/[^\n\u0020-\u007e\u00a1-\u00ff]/g,"").trim();
const foto=(src,w,max)=>new Promise(ok=>{const i=new Image();i.onload=()=>{try{const r=(i.naturalHeight||500)/(i.naturalWidth||900),c=document.createElement("canvas");c.width=w;c.height=Math.round(w*(max?Math.min(max,r):r));const x=c.getContext("2d");x.fillStyle="#fff";x.fillRect(0,0,c.width,c.height);x.drawImage(i,0,-(w*r-c.height)*.12,w,w*r);ok({d:c.toDataURL("image/jpeg",.82),r:c.height/w})}catch(e){ok(null)}};i.onerror=()=>ok(null);i.src=src});
const libreria=()=>window.jspdf?Promise.resolve():new Promise((ok,no)=>{const s=document.createElement("script");s.src="jspdf.js";s.onload=ok;s.onerror=()=>no(new Error("jspdf"));document.head.appendChild(s)});
async function armar(R,L,nombre,nota){await libreria();
  const D=new window.jspdf.jsPDF({unit:"mm",format:"a4"}),M=20,W=170,F=297-18;let y=0;
  const fondo=()=>{D.setFillColor(253,249,240);D.rect(0,0,210,297,"F")},cabe=h=>{if(y+h>F){D.addPage();fondo();y=20}};
  const txt=(t,o)=>{D.setFont(o.f||"helvetica",o.e||"normal");D.setFontSize(o.s);D.setTextColor(...(o.c||[51,38,26]));const h=o.s*.3528*1.38;const Q=D.splitTextToSize(limpio(t),W-(o.x||0));if(Q.length<6)cabe(h*Q.length);Q.forEach(q=>{cabe(h);D.text(q,M+(o.x||0),y+o.s*.3);y+=h})};
  fondo();const p=await foto(N.cubierta(R.portada,"../"),1100,.5);
  if(p){const h=210*p.r;D.addImage(p.d,"JPEG",0,0,210,h);D.setFillColor(200,130,50);D.rect(0,h,210,1.4,"F");y=h+12}else y=22;
  txt(R.titulo,{f:"times",e:"bold",s:25});if(R.cita)txt(R.cita,{e:"bold",s:12,c:[168,92,24]});
  txt((limpio(nombre)?limpio(nombre)+" · ":"")+new Date().toLocaleDateString("es-CL",{day:"numeric",month:"long",year:"numeric"}),{s:11,c:[120,100,80]});y+=6;
  for(const q of L){const im=q.img?await foto(N.imagen(q.img,"../"),900):null,al=im?Math.min(78,96*im.r):0;cabe(24+al);
    D.setDrawColor(226,208,178);D.setLineWidth(.3);D.line(M,y,M+W,y);y+=6;txt(q.t||"",{f:"times",e:"bold",s:15});y+=1;
    if(im){D.addImage(im.d,"JPEG",M,y,al/im.r,al);y+=al+4}
    if(q.verso)txt(q.verso,{f:"times",e:"italic",s:14,x:4});
    (q.r||[]).forEach(r=>{cabe(8);D.setFillColor(200,130,50);D.circle(M+2,y+2.6,1,"F");txt(r,{e:"bold",s:12.5,x:6})});
    (q.l||[]).forEach(([a,b])=>{cabe(12);txt(a,{e:"bold",s:12,c:[168,92,24]});if(b)txt(b,{s:12});y+=1.6});
    if(q.n){y+=1;txt(q.n,{s:11.5,c:[100,82,64]})}y+=6}
  if(limpio(nota)){cabe(26);D.setDrawColor(226,208,178);D.line(M,y,M+W,y);y+=6;txt("Lo que quiero recordar",{f:"times",e:"bold",s:15});y+=1;txt(nota,{f:"times",e:"italic",s:14,x:4})}
  const n=D.getNumberOfPages();for(let i=1;i<=n;i++){D.setPage(i);D.setFont("helvetica","normal");D.setFontSize(9);D.setTextColor(150,130,110);D.text(i+" de "+n,190,288,{align:"right"})}
  return D.output("blob")}
// La tarjeta que aparece en la última página
function poner(caja,R,P,S,A,clave){
  if(caja.dataset.ya)return;caja.dataset.ya=1;const m={};try{Object.assign(m,JSON.parse(sessionStorage.getItem(clave)||"{}"))}catch(e){}
  caja.innerHTML=`<button type="button" class="ghost" id="rA" aria-expanded="false">Guardar un recuerdo (opcional)</button><section class="rec" hidden><h2>Lleve un recuerdo</h2><p>Si quiere, guarde en un archivo sus respuestas y lo que vimos hoy.</p><label for="rN">Su nombre (opcional)</label><input type="text" id="rN" maxlength="60" autocomplete="name"><label for="rT">Algo que quiera recordar (opcional)</label><textarea id="rT" maxlength="1200"></textarea><button type="button" id="rG">Preparar mi archivo</button><div id="rL"></div><p class="small">El archivo se crea en su teléfono. Sus respuestas no se envían a nadie.</p></section>`;
  const q=i=>caja.querySelector(i);q("#rA").onclick=()=>{q("#rA").hidden=true;q(".rec").hidden=false;q(".rec").scrollIntoView({block:"start"})};q("#rN").value=m.n||"";q("#rT").value=m.t||"";let url="";
  const nada=()=>{if(url)URL.revokeObjectURL(url);url="";q("#rL").innerHTML="";q("#rG").hidden=false};
  const g=()=>{nada();try{sessionStorage.setItem(clave,JSON.stringify({n:q("#rN").value,t:q("#rT").value}))}catch(e){}};q("#rN").oninput=q("#rT").oninput=g;caja.nada=nada;
  q("#rG").onclick=async()=>{const b=q("#rG");b.disabled=true;b.textContent="Preparando…";
    try{const f=await armar(R(),partes(P(),S(),A()),q("#rN").value,q("#rT").value),nom=(limpio(R().titulo).normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^A-Za-z0-9]+/g," ").trim().slice(0,60)||"Mi recuerdo")+".pdf";url=URL.createObjectURL(f);const x=new File([f],nom,{type:"application/pdf"}),com=!!(navigator.canShare&&navigator.canShare({files:[x]}));
      q("#rL").innerHTML=`<p role="status"><b>Su archivo está listo.</b></p><a class="boton" id="rD" href="${url}" download="${nom}">Descargar PDF</a>${com?'<button type="button" class="ghost" id="rC">Compartir o enviar por WhatsApp</button>':""}`;b.hidden=true;
      if(com)q("#rC").onclick=()=>navigator.share({files:[x],title:R().titulo}).catch(()=>{});q("#rL").scrollIntoView({block:"center"})}
    catch(e){q("#rL").innerHTML='<p role="status">No se pudo preparar el archivo. Revise su conexión e intente otra vez.</p>'}
    b.disabled=false;b.textContent="Preparar mi archivo"};
}
return {partes,armar,poner};
})();
