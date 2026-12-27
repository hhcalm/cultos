// Funciones comunes de la plataforma (inicio y panel del presentador).
(function(){
const DUENO=window.PRESENTADOR, BASE=new URL("./",location.href).href;
const ID=/^[a-z0-9-]{1,30}$/;
const N=window.N={
  DUENO, BASE,
  $:i=>document.getElementById(i),
  esc:t=>String(t==null?"":t).replace(/[&<>"']/g,c=>"&#"+c.charCodeAt(0)+";"),
  clave:e=>String(e||"").toLowerCase().replace(/\./g,","),
  valido:x=>ID.test(x||""),
  slug:t=>t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"").slice(0,20).replace(/-$/,""),
  refl:id=>window.REFLEXIONES.find(r=>r.id===id),
  estado:(r,s)=>`refl/${r}/salas/${s}`, con:(r,s)=>`refl/${r}/conectados/${s}`, info:r=>`refl/${r}/info`,
  urlP:(r,s)=>`${BASE}${r}/?sala=${s}`,
  urlA:(r,s)=>`${BASE}presentador.html?r=${r}&sala=${s}`,
  cargar:src=>new Promise((ok,mal)=>{const s=document.createElement("script");s.src=src+"?v=1";s.onload=ok;s.onerror=()=>mal(new Error("No se pudo cargar "+src));document.head.appendChild(s)}),
  // ¿Puede guiar este grupo? a = {todas, salas}
  puede:(a,s)=>!!a&&(a.todas===true||!!(a.salas&&a.salas[s]===true)),
  iniciar(){firebase.initializeApp(window.FIREBASE_CONFIG);N.auth=firebase.auth();N.db=firebase.database();return N},
  entrar(aviso){const p=new firebase.auth.GoogleAuthProvider();p.setCustomParameters({prompt:"select_account"});
    N.auth.signInWithPopup(p).catch(e=>{if(!/popup-closed|cancelled-popup/.test(e.code||""))aviso("No se pudo entrar. Si abrió este link desde WhatsApp u otra app, ábralo en Chrome o Safari. ("+(e.code||e.message)+")")})},
  async copiar(t){try{await navigator.clipboard.writeText(t);N.aviso("Link copiado")}catch(e){prompt("Copie el link:",t)}},
  async enviar(titulo,url){if(navigator.share){try{await navigator.share({title:titulo,text:titulo,url});return}catch(e){if(e.name==="AbortError")return}}N.copiar(url)},
  aviso(t){let a=N.$("aviso");if(!a){a=document.createElement("div");a.id="aviso";a.setAttribute("role","status")}
    const d=document.querySelector("dialog[open]");(d||document.body).appendChild(a);a.textContent=t;a.classList.add("on");clearTimeout(N._t);N._t=setTimeout(()=>a.classList.remove("on"),3500)},
  // Dibuja un QR con sus botones de compartir, copiar y descargar
  qr(caja,url,titulo){
    caja.textContent="";const q=document.createElement("div");q.className="qrimg";caja.appendChild(q);
    try{new QRCode(q,{text:url,width:440,height:440,correctLevel:QRCode.CorrectLevel.M})}catch(e){q.textContent="No se pudo dibujar el QR"}
    const u=document.createElement("p");u.className="qrurl";u.textContent=url;caja.appendChild(u);
    const imagen=()=>new Promise(res=>{const src=q.querySelector("canvas");if(!src)return res(null);
      const c=document.createElement("canvas"),x=c.getContext("2d");c.width=520;c.height=570;x.fillStyle="#fff";x.fillRect(0,0,520,570);
      x.drawImage(src,40,40,440,440);x.fillStyle="#222";x.font="600 20px sans-serif";x.textAlign="center";x.fillText(titulo,260,525,480);c.toBlob(res,"image/png")});
    const nombre="QR "+titulo.replace(/[^\p{L}\p{N} _-]/gu,"").replace(/ +/g," ")+".png";
    const w=document.createElement("div");w.className="fila centro";
    const bot=(t,f)=>{const b=document.createElement("button");b.className="chico osc";b.textContent=t;b.onclick=f;w.appendChild(b)};
    const falla=()=>N.aviso("Su navegador no lo permite. Use Descargar o mantenga presionado el QR.");
    bot("Compartir imagen",async()=>{try{const f=new File([await imagen()],nombre,{type:"image/png"});if(!navigator.canShare||!navigator.canShare({files:[f]}))throw 0;await navigator.share({files:[f],title:titulo,text:url})}catch(e){if(e.name!=="AbortError")falla()}});
    bot("Copiar imagen",async()=>{try{await navigator.clipboard.write([new ClipboardItem({"image/png":await imagen()})]);N.aviso("Imagen copiada")}catch(e){falla()}});
    bot("Descargar",async()=>{const b=await imagen();if(!b)return falla();const a=document.createElement("a");a.href=URL.createObjectURL(b);a.download=nombre;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),4000)});
    caja.appendChild(w);
  }
};
})();
