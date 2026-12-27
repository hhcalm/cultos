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
  idNuevo:t=>{const b=N.slug(t||"")||"reflexion";let s=b,i=2;while(N.refl(s)||["r","fondos"].includes(s))s=b+"-"+i++;return s},
  slug:t=>t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"").slice(0,20).replace(/-$/,""),
  refl:id=>window.REFLEXIONES.find(r=>r.id===id),
  estado:(r,s)=>`refl/${r}/salas/${s}`, con:(r,s)=>`refl/${r}/conectados/${s}`, info:r=>`refl/${r}/info`,
  urlP:(r,s)=>(N.refl(r)||{}).creada?`${BASE}r/?id=${r}&sala=${s}`:`${BASE}${r}/?sala=${s}`,
  urlA:(r,s)=>`${BASE}presentador.html?r=${r}&sala=${s}`,
  cargar:src=>new Promise((ok,mal)=>{const s=document.createElement("script");s.src=src+"?v=2";s.onload=ok;s.onerror=()=>mal(new Error("No se pudo cargar "+src));document.head.appendChild(s)}),
  // ¿Puede guiar este grupo? a = {todas, salas}
  puede:(a,s)=>!!a&&(a.todas===true||!!(a.salas&&a.salas[s]===true)),
  iniciar(){firebase.initializeApp(window.FIREBASE_CONFIG);N.auth=firebase.auth();N.db=firebase.database();return N},
  entrar(aviso){const p=new firebase.auth.GoogleAuthProvider();p.setCustomParameters({prompt:"select_account"});
    N.auth.signInWithPopup(p).catch(e=>{if(!/popup-closed|cancelled-popup/.test(e.code||""))aviso("No se pudo entrar. Si abrió este link desde WhatsApp u otra app, ábralo en Chrome o Safari. ("+(e.code||e.message)+")")})},
  // Imágenes: un fondo incluido ("fondo:mar") o una foto subida (data:image/jpeg)
  FONDOS:["mar","amanecer","monte","campo","noche","anionuevo","mision","sabado","despertar","ciudad","estatua","bestias","santuario","angeles","pistas","creacion","brujula","camino","candelabros","remanente","lupa"],
  // Portadas propias de las 28 creencias: c01 a c28
  PORTADAS:Array.from({length:28},(_,i)=>"c"+String(i+1).padStart(2,"0")),
  fondoValido:f=>N.FONDOS.includes(f)||N.PORTADAS.includes(f),
  imagen:(v,base)=>/^data:image\/jpeg;base64,/.test(v||"")?v:(base||"")+"fondos/"+(N.fondoValido(String(v||"").slice(6))?v.slice(6):"mar")+".svg",
  achicar:f=>new Promise((ok,mal)=>{const u=URL.createObjectURL(f),i=new Image();i.onerror=()=>{URL.revokeObjectURL(u);mal(new Error("Ese archivo no se pudo leer. Pruebe con una foto JPG o PNG."))};
    i.onload=()=>{let lado=1200,q=.82,s;do{const k=Math.min(1,lado/Math.max(i.width,i.height)),c=document.createElement("canvas");c.width=Math.round(i.width*k);c.height=Math.round(i.height*k);const x=c.getContext("2d");x.fillStyle="#fff";x.fillRect(0,0,c.width,c.height);x.drawImage(i,0,0,c.width,c.height);s=c.toDataURL("image/jpeg",q);lado*=.85;q=Math.max(.6,q-.06)}while(s.length>260000&&lado>300);URL.revokeObjectURL(u);ok(s)};i.src=u}),
  elegirFoto:()=>new Promise(ok=>{const i=document.createElement("input");i.type="file";i.accept="image/*";i.onchange=async()=>{if(!i.files[0])return;try{ok(await N.achicar(i.files[0]))}catch(e){N.aviso(e.message)}};i.click()}),
  // Selector de imagen: fondos incluidos + foto propia
  selector(caja,valor,cambia,lista){const L0=lista||N.FONDOS;caja.className="fondos";const pinta=()=>{const foto=/^data:/.test(valor||"");const act=String(valor||"fondo:mar").slice(6),L=foto||L0.includes(act)||!N.fondoValido(act)?L0:[act,...L0];caja.innerHTML=L.map(f=>`<button type="button" class="fondo" data-f="fondo:${f}" aria-label="Fondo ${f}" aria-pressed="${!foto&&(valor||"fondo:mar")==="fondo:"+f}"><img src="fondos/${f}.svg" alt=""></button>`).join("")+(foto?`<button type="button" class="fondo" aria-label="Su foto" aria-pressed="true"><img src="${valor}" alt=""></button>`:"")+`<button type="button" class="ghost chico" data-foto>${foto?"Cambiar foto":"Subir una foto"}</button>`};
    pinta();caja.onclick=async e=>{const b=e.target.closest("button");if(!b)return;if(b.dataset.f)valor=b.dataset.f;else if("foto" in b.dataset)valor=await N.elegirFoto();else return;pinta();cambia(valor)}},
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
