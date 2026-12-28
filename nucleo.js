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
  FONDOS:["mar","amanecer","monte","campo","noche","anionuevo","mision","sabado","despertar","ciudad","estatua","bestias","santuario","angeles","pistas","creacion","brujula","camino","candelabros","remanente","lupa","ebenezer"],
  // Portadas propias de las 28 creencias: c01 a c28
  PORTADAS:Array.from({length:28},(_,i)=>"c"+String(i+1).padStart(2,"0")),
  // Dibujos sencillos que ya tienen su pintura: donde estén elegidos se muestra la pintura
  PINTURA:{estatua:"estatua2",bestias:"bestias",santuario:"tabernaculo",angeles:"angeles",candelabros:"candelabros",ciudad:"jerusalen",ebenezer:"ebenezer",c09:"cruz",c13:"remanente",c18:"lampara",c25:"segunda",c26:"resurreccion",c27:"milenio",c28:"tierranueva"},
  fondoValido:f=>N.FONDOS.includes(f)||N.PORTADAS.includes(f),
  // Láminas para profecía. Las .jpg vienen de "Bible Readings for the Home Circle" (dominio público), limpiadas y coloreadas
  LAMINAS:{estatua:["La estatua de Daniel 2","jpg"],daniel2:["Daniel interpreta el sueño","jpg"],bestias:["Las cuatro bestias de Daniel 7","jpg"],leon:["El león con alas","jpg"],oso:["El oso","jpg"],leopardo:["El leopardo","jpg"],cuarta:["La cuarta bestia","jpg"],cuarta2:["La cuarta bestia de cerca","jpg"],daniel:["Daniel en Babilonia","jpg"],tabernaculo:["El santuario en el desierto","jpg"],tabernaculo2:["El santuario de cerca","jpg"],patmos:["Juan en Patmos","jpg"],angeles:["Los tres ángeles","jpg"],angel1:["El primer ángel","jpg"],angel2:["El segundo ángel","jpg"],angel3:["El tercer ángel","jpg"],daniel8:["El carnero y el macho cabrío","jpg"],carnero:["El carnero de Daniel 8","jpg"],macho:["El macho cabrío","jpg"],cuernos:["Los diez cuernos y el pequeño","jpg"],apoc12:["La mujer y el dragón","jpg"],mujer:["La mujer vestida del sol","jpg"],dragon:["El dragón rojo","jpg"],mar13:["La bestia que sube del mar","jpg"],piedra:["La piedra que hiere la estatua","jpg"],tierra13:["La bestia que sube de la tierra","jpg"],cordero:["El Cordero","jpg"],cordero2:["El Cordero de cerca","jpg"],candelabros:["Los siete candelabros","jpg"],candelabro:["El candelabro del santuario","jpg"],aguas:["Las muchas aguas","jpg"],vientos:["Los cuatro vientos","jpg"],alas:["Las alas","jpg"],espada:["La espada","jpg"],sello:["El libro sellado","jpg"],sello2:["Los siete sellos de cerca","jpg"],trompetas:["Las siete trompetas","jpg"],trompetas2:["Los siete ángeles de cerca","jpg"],caballos:["Los cuatro caballos","jpg"],lampara:["La lámpara","jpg"],remanente:["El remanente","jpg"],segunda:["La segunda venida","jpg"],resurreccion:["La resurrección","jpg"],milenio:["El milenio","jpg"],jerusalen:["La Nueva Jerusalén","jpg"],tierranueva:["La Tierra Nueva","jpg"],cruz:["Jesús en la cruz","jpg"],mapa:["El mapa de las siete iglesias","jpg"],ebenezer:["Samuel y la piedra Eben-ezer","jpg"],dia:["Un día por un año","svg"]},
  lamina:v=>{const m=/^lamina:(\w+)$/.exec(v||"");return m&&Object.hasOwn(N.LAMINAS,m[1])?`laminas/${m[1]}.${N.LAMINAS[m[1]][1]}`:""},
  tieneImagen:v=>/^data:image\/jpeg;base64,/.test(v||"")||!!N.lamina(v)||(/^fondo:/.test(v||"")&&N.fondoValido(v.slice(6))),
  // Con portada=true las miniaturas son las de portada: así cada una muestra exactamente la imagen que pone
  elegirLamina:portada=>new Promise(ok=>{const d=document.createElement("dialog");d.innerHTML=`<h2>Láminas de profecía</h2><div data-mias></div><div class="laminas">${Object.entries(N.LAMINAS).map(([k,l])=>`<button type="button" data-l="lamina:${k}"><img src="laminas/${k}.${l[1]}" alt="" loading="lazy"><span>${l[0]}</span></button>`).join("")}</div><h3 style="font-size:19px;margin:18px 0 0">Otros dibujos</h3><div class="laminas">${[...N.FONDOS,...N.PORTADAS].map(k=>`<button type="button" data-l="fondo:${k}" aria-label="Dibujo ${k}"><img src="${portada?N.cubierta("fondo:"+k):N.imagen("fondo:"+k)}" alt="" loading="lazy"></button>`).join("")}</div><button type="button" class="ghost" data-x style="width:100%">Cancelar</button>`;
    document.body.appendChild(d);N.misFotos().then(M=>{if(M.length)d.querySelector("[data-mias]").innerHTML=`<h3 style="font-size:19px;margin:14px 0 0">Sus imágenes</h3><div class="laminas">${M.map(([k,q],i)=>`<button type="button" data-m="${k}" aria-label="Su imagen ${i+1}"><img src="${N.esc(q.m)}" alt=""></button>`).join("")}</div><h3 style="font-size:19px;margin:18px 0 0">Láminas</h3>`}).catch(()=>{});
    d.onclick=async e=>{const m=e.target.closest("[data-m]");if(m){try{ok(await N.traerFoto(m.dataset.m));d.close()}catch(x){N.aviso(x.message)}return}const b=e.target.closest("[data-l]");if(b)ok(b.dataset.l);if(b||e.target===d||e.target.closest("[data-x]"))d.close()};d.onclose=()=>d.remove();d.showModal()}),
  imagen:(v,base)=>/^data:image\/jpeg;base64,/.test(v||"")?v:N.lamina(v)?(base||"")+N.lamina(v):/^fondo:/.test(v||"")&&Object.hasOwn(N.PINTURA,v.slice(6))?(base||"")+"laminas/"+N.PINTURA[v.slice(6)]+".jpg":(base||"")+"fondos/"+(N.fondoValido(String(v||"").slice(6))?v.slice(6):"mar")+".svg",
  // Portadas: las 28 creencias conservan su dibujo original (c01 a c28); la pintura se usa solo dentro de los pasos
  cubierta:(v,base)=>/^fondo:c\d\d$/.test(v||"")&&N.fondoValido(v.slice(6))?(base||"")+"fondos/"+v.slice(6)+".svg":N.imagen(v,base),
  achicar:f=>new Promise((ok,mal)=>{const u=URL.createObjectURL(f),i=new Image();i.onerror=()=>{URL.revokeObjectURL(u);mal(new Error("Ese archivo no se pudo leer. Pruebe con una foto JPG o PNG."))};
    i.onload=()=>{let lado=1200,q=.82,s;do{const k=Math.min(1,lado/Math.max(i.width,i.height)),c=document.createElement("canvas");c.width=Math.round(i.width*k);c.height=Math.round(i.height*k);const x=c.getContext("2d");x.fillStyle="#fff";x.fillRect(0,0,c.width,c.height);x.drawImage(i,0,0,c.width,c.height);s=c.toDataURL("image/jpeg",q);lado*=.85;q=Math.max(.6,q-.06)}while(s.length>260000&&lado>300);URL.revokeObjectURL(u);ok(s)};i.src=u}),
  // Galería propia del administrador: cada foto subida queda guardada para reutilizarla. Vive en notas/_minis y notas/_fotos,
  // que solo él puede leer. Las reflexiones llevan su propia copia: borrar de la galería no las cambia
  _minis:null,
  async misFotos(){if(!N._minis)N._minis=(await N.db.ref("notas/_minis").once("value")).val()||{};return Object.entries(N._minis).sort((a,b)=>b[1].t-a[1].t)},
  huella:t=>{let a=5381,b=52711;for(let i=0;i<t.length;i++){const c=t.charCodeAt(i);a=(a*33^c)>>>0;b=(b*31+c)>>>0}return"f"+a.toString(36)+b.toString(36)},
  async guardarFoto(d){await N.misFotos();const k=N.huella(d);if(N._minis[k])return k;
    const i=new Image();await new Promise((ok,mal)=>{i.onload=ok;i.onerror=mal;i.src=d});const c=document.createElement("canvas"),e=Math.min(1,300/Math.max(i.width,i.height));c.width=Math.round(i.width*e);c.height=Math.round(i.height*e);c.getContext("2d").drawImage(i,0,0,c.width,c.height);
    const m={m:c.toDataURL("image/jpeg",.72),t:Date.now()};await N.db.ref().update({["notas/_fotos/"+k]:d,["notas/_minis/"+k]:m});N._minis[k]=m;return k},
  async traerFoto(k){const d=(await N.db.ref("notas/_fotos/"+k).once("value")).val();if(!d)throw new Error("Esa imagen ya no está");return d},
  async borrarFoto(k){await N.db.ref().update({["notas/_fotos/"+k]:null,["notas/_minis/"+k]:null});if(N._minis)delete N._minis[k]},
  elegirArchivos:varios=>new Promise(ok=>{const i=document.createElement("input");i.type="file";i.accept="image/*";i.multiple=!!varios;i.onchange=()=>{if(i.files.length)ok([...i.files])};i.click()}),
  // Una sola foto: la devuelve y además la deja en la galería
  elegirFoto:()=>new Promise(async ok=>{const [f]=await N.elegirArchivos();try{const d=await N.achicar(f);ok(d);N.guardarFoto(d).catch(()=>N.aviso("La foto se puso, pero no se pudo guardar en su galería"))}catch(e){N.aviso(e.message)}}),
  // Selector de portada: dibujos incluidos + la galería propia
  selector(caja,valor,cambia,lista){const L0=lista||N.FONDOS;let mias=[],quitar=false,ocupado="";caja.className="";
    const pinta=()=>{const data=/^data:/.test(valor||""),foto=data||!!N.lamina(valor),act=String(valor||"fondo:mar").slice(6),L=foto||L0.includes(act)||!N.fondoValido(act)?L0:[act,...L0],h=data?N.huella(valor):"",esta=mias.some(([k])=>k===h);
      caja.innerHTML=`<p class="tit-g">Sus imágenes</p>${quitar?'<p class="small">Toque la que quiera borrar de su galería. Las reflexiones que ya la usan no cambian.</p>':mias.length?"":'<p class="small">Las que suba quedan guardadas aquí para usarlas cuando quiera.</p>'}<div class="fondos">${mias.map(([k,q],i)=>`<button type="button" class="fondo${quitar?" quita":""}" data-mia="${k}" aria-label="${quitar?"Borrar su imagen":"Su imagen"} ${i+1}" aria-pressed="${!quitar&&k===h}"><img src="${N.esc(q.m)}" alt=""></button>`).join("")}${quitar?"":`<button type="button" class="chico" data-foto ${ocupado?"disabled":""}>${ocupado||"+ Subir imágenes"}</button>`}${mias.length?`<button type="button" class="ghost chico" data-quitar>${quitar?"Listo":"Borrar alguna"}</button>`:""}</div><p class="tit-g">Dibujos incluidos</p><div class="fondos">${L.map(f=>`<button type="button" class="fondo" data-f="fondo:${f}" aria-label="Fondo ${f}" aria-pressed="${!foto&&(valor||"fondo:mar")==="fondo:"+f}"><img src="${N.cubierta("fondo:"+f)}" alt=""></button>`).join("")}${foto&&!esta?`<button type="button" class="fondo" aria-label="Imagen elegida" aria-pressed="true"><img src="${N.cubierta(valor)}" alt=""></button>`:""}<button type="button" class="ghost chico" data-lam>Láminas de profecía</button></div>`};
    const recarga=async()=>{try{mias=await N.misFotos()}catch(e){}if(caja.isConnected)pinta()};
    // Antes de cambiarla por otra, la foto que estaba puesta queda en la galería
    const pone=async v=>{const antes=valor;valor=v;pinta();cambia(v);if(/^data:/.test(antes||"")&&antes!==v)try{await N.guardarFoto(antes);await recarga()}catch(e){N.aviso("No se pudo guardar la foto anterior en su galería")}};
    pinta();recarga();
    caja.onclick=async e=>{const b=e.target.closest("button");if(!b||b.disabled)return;try{
      if(b.dataset.f)return pone(b.dataset.f);
      if("lam" in b.dataset)return pone(await N.elegirLamina(true));
      if("quitar" in b.dataset){quitar=!quitar;return pinta()}
      if(b.dataset.mia){const k=b.dataset.mia;if(!quitar)return pone(await N.traerFoto(k));if(!b.dataset.si){caja.querySelectorAll("[data-si]").forEach(x=>{delete x.dataset.si});b.dataset.si=1;return N.aviso("Tóquela otra vez para borrarla")}await N.borrarFoto(k);await recarga();if(!mias.length){quitar=false;pinta()}return N.aviso("Imagen borrada de su galería")}
      if("foto" in b.dataset){const F=await N.elegirArchivos(true);let bien=0,una;for(const f of F){ocupado=F.length>1?`Guardando ${bien+1} de ${F.length}…`:"Guardando…";pinta();try{const d=await N.achicar(f);if(F.length===1)una=d;await N.guardarFoto(d);bien++}catch(x){N.aviso(/leer/.test(x.message)?x.message:"No se pudo guardar una imagen. Revise su conexión.")}}
        ocupado="";await recarga();if(una)await pone(una);else if(bien)N.aviso(`Se guardaron ${bien} imágenes. Toque la que quiera usar.`)}
    }catch(x){ocupado="";pinta();N.aviso(x.message||"No se pudo. Revise su conexión.")}}},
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
