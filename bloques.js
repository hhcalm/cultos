// Herramientas interactivas disponibles en "Crear reflexión".
// c: grupo del menú · campos: [clave, etiqueta, tipo, ejemplo gris, obligatorio] · ej: contenido con que parte
// vivo: se ven los resultados de todos · abre: el presentador lo abre desde su panel
{
const T=(l,e)=>["titulo",l||"Título","linea",e||"",1],X=(l)=>["texto",l||"Indicación","parrafo",""],C=l=>["cierre",l||"Mensaje al terminar","parrafo",""],O=(l)=>["opciones",l,"lista","",1];
const A="Leer y pensar",J="Juegos",M="Momento personal",U="Todos juntos";
const Pr="Profecías";
window.GRUPOS=[J,Pr,U,M,A];
window.BLOQUES = {
  trivia:{c:J,n:"Trivia",d:"Una pregunta con alternativas; al acertar aparece la explicación.",guia:"Lea la pregunta, deje que respondan y comente la explicación.",
    campos:[T("Pregunta"),O("Alternativas, una por línea. La correcta va PRIMERO (en el celular salen mezcladas)"),C("Explicación al acertar")],
    ej:{titulo:"¿Quién caminó sobre el agua hacia Jesús?",opciones:["Pedro","Juan","Andrés"],cierre:"Pedro caminó mientras miró a Jesús."}},
  completar:{c:J,n:"Completar el versículo",d:"Faltan palabras y las van poniendo en su lugar.",guia:"Que completen el versículo y luego léanlo todos juntos.",
    campos:[["ref","Cita","linea","",1],["texto","Versículo, con las palabras que faltarán entre [corchetes]","parrafo","",1],["opciones","Palabras extra para confundir, una por línea (opcional)","lista",""],C()],
    ej:{ref:"Salmos 23:1",texto:"Jehová es mi [pastor]; nada me [faltará].",opciones:["amigo"],cierre:"¡Muy bien! Ahora léanlo juntos."}},
  ordenar:{c:J,n:"Ordenar la historia",d:"Tocan los hechos en el orden en que ocurrieron.",guia:"Deje que ordenen los hechos y luego cuente la historia con sus palabras.",
    campos:[T(),X(),O("Hechos en el orden CORRECTO, uno por línea"),C()],
    ej:{titulo:"Ponga la historia en orden",texto:"Toque primero lo que ocurrió primero.",opciones:["El hijo se va de casa","Gasta todo lo que tenía","Decide volver","Su padre corre a abrazarlo"],cierre:"El padre lo esperaba desde el principio."}},
  memoria:{c:J,n:"Juego de memoria",d:"Dan vuelta tarjetas y buscan las parejas.",guia:"Dé un par de minutos para encontrar las parejas.",
    campos:[T(),X(),["pares","Parejas (de 2 a 6), con textos cortos","pares","Una tarjeta|Su pareja",1],C()],
    ej:{titulo:"Encuentre las parejas",pares:[{a:"David",b:"Goliat"},{a:"Noé",b:"El arca"},{a:"Daniel",b:"Los leones"}],cierre:"Dios estuvo con cada uno de ellos."}},
  rompecabezas:{c:J,n:"Rompecabezas",d:"Arman una imagen desordenada; al final aparece un mensaje.",guia:"Mientras arman la imagen, introduzca el tema.",
    campos:[T(),X(),["imagen","Imagen (si no pone una, usa la portada)","foto"],C()],
    ej:{titulo:"Arme la imagen",texto:"Toque dos piezas para cambiarlas de lugar.",cierre:"Dios ve la imagen completa, aunque nosotros solo veamos piezas."}},
  linterna:{c:J,n:"Buscar en la oscuridad",d:"Mueven una luz con el dedo para encontrar palabras escondidas.",guia:"Invítelos a mover la luz con el dedo hasta encontrar todo.",
    campos:[T(),X(),O("Palabras escondidas (de 2 a 6), una por línea"),C(),["votar","Pregunta para votar entre esas palabras al terminar; todos ven el gráfico (opcional)","linea","Ej.: ¿Cuál fue la suya?"]],
    ej:{titulo:"Una luz en la oscuridad",texto:"Mueva el dedo para alumbrar.",opciones:["Paz","Perdón","Esperanza"],cierre:"Con luz, lo que buscábamos siempre estuvo ahí."}},
  pesca:{c:J,n:"Echar la red",d:"Lanzan la red y sale vacía, hasta que el presentador abre el otro lado.",guia:"Déjelos intentar un minuto. Luego abra el otro lado y pídales lanzar de nuevo.",abre:["Abrir el otro lado","Otro lado ABIERTO ✓","Primero abra el otro lado para que pesquen."],
    campos:[T(),X(),C("Mensaje cuando la red sale llena")],
    ej:{titulo:"Lance la red",texto:"Toque el botón para echar la red.",cierre:"La red era buena. Solo faltaba escuchar su voz."}},
  simbolos:{c:Pr,n:"Símbolos y su significado",d:"Tocan cada imagen, la ven en grande y descubren qué significa según la Biblia.",guia:"Que abran cada símbolo. Pida a alguien leer en su Biblia el texto que lo explica.",
    campos:[T(),X(),["cuadros","Símbolos","cuadros","",1],C()],
    ej:{titulo:"La Biblia explica sus símbolos",texto:"Toque cada imagen para saber qué significa.",cuadros:["bestia","aguas","cuernos","dia"],cierre:"La Biblia se explica a sí misma."}},
  senalar:{c:Pr,n:"Tocar partes de una imagen",d:"Con cualquier imagen: usted marca los puntos y ellos buscan qué es cada uno.",guia:"Deje que busquen cada parte. Después explíquelas una por una.",
    campos:[T(),X(),["imagen","Imagen","foto"],["partes","Partes de la imagen","puntos","",1],C()],
    ej:{titulo:"¿Qué es cada parte?",texto:"Elija un nombre y toque su lugar en la imagen.",imagen:"lamina:tabernaculo",partes:[{a:"Atrio",b:"El patio que rodeaba el santuario.",x:47,y:91},{a:"Altar del holocausto",b:"Allí se ofrecían los sacrificios.",x:26,y:81},{a:"Santuario",b:"El Lugar Santo y el Lugar Santísimo.",x:61,y:70}]}},
  votacion:{c:U,vivo:1,n:"Votación en vivo",d:"Votan sin dar su nombre y todos ven el resultado.",guia:"Invítelos a votar y comente el resultado.",
    campos:[T("Pregunta"),X(),O("Alternativas, una por línea")],ej:{titulo:"¿Cómo llega hoy?",opciones:["Con ánimo","Con cansancio","Con preocupación"]}},
  nube:{c:U,vivo:1,n:"Nube de palabras",d:"Cada uno elige una palabra y las más elegidas crecen en la pantalla de todos.",guia:"Pida que elijan una palabra y comente las que más crecieron.",
    campos:[T(),X(),O("Palabras para elegir, una por línea")],ej:{titulo:"¿Qué palabra le deja este año?",opciones:["Gratitud","Aprendizaje","Paciencia","Fe","Amistad","Esfuerzo"]}},
  escala:{c:U,vivo:1,n:"Termómetro",d:"Marcan de 0 a 10 y todos ven el promedio del grupo.",guia:"Que cada uno marque su número. Comente el promedio sin juzgar.",
    campos:[T("Pregunta"),X(),["antes","Qué significa el 0","linea",""],["despues","Qué significa el 10","linea",""]],ej:{titulo:"¿Cuánta paz tiene hoy?",antes:"Nada",despues:"Muchísima"}},
  luces:{c:U,vivo:1,n:"Encender luces",d:"Cada persona enciende una luz y el cielo se ilumina entre todos.",guia:"Invítelos a encender su luz. Espere a que el cielo se llene.",
    campos:[T(),X(),["boton","Texto del botón","linea",""],C("Mensaje cuando ya encendió su luz")],ej:{titulo:"Ustedes son la luz",texto:"Una luz sola alumbra poco. Encienda la suya.",boton:"Encender mi luz",cierre:"Mire el cielo: así se ve cuando brillamos juntos."}},
  senal:{c:U,n:"Mensaje sorpresa",d:"Queda oculto hasta que el presentador lo abre en todos los celulares a la vez.",guia:"Cree expectativa y, cuando llegue el momento, abra el mensaje.",abre:["Abrir el mensaje en todos","Mensaje ABIERTO ✓","Primero abra el mensaje para que lo vean."],
    campos:[T(),["antes","Lo que leen mientras esperan","parrafo",""],["texto","Mensaje que se revela","parrafo","",1]],ej:{titulo:"Hay algo para usted",antes:"Espere la indicación…",texto:"Usted es importante para Dios."}},
  calma:{c:M,n:"Calmar la tormenta",d:"Mantienen el dedo en la pantalla hasta que el mar se calma.",guia:"Pídales mantener el dedo sin soltar, en silencio, hasta que llegue la calma.",
    campos:[T(),X(),C()],ej:{titulo:"Calle, enmudezca",texto:"Mantenga el dedo sobre el botón y respire.",cierre:"Y se hizo grande bonanza."}},
  carta:{c:M,n:"Carta a Dios",d:"Escriben algo privado y lo entregan; el sobre se va y no se guarda.",guia:"Dé un momento de silencio para escribir. Recuérdeles que nadie más lo leerá.",
    campos:[T(),X(),["boton","Texto del botón","linea",""],C("Mensaje al entregarla")],ej:{titulo:"Escríbale a Dios",texto:"Cuéntele lo que lleva dentro.",boton:"Entregar mi carta",cierre:"Él ya la recibió."}},
  cadenas:{c:M,n:"Romper cadenas",d:"Tocan varias veces cada cadena hasta romperla.",guia:"Invítelos a romper aquello que los ata.",
    campos:[T(),X(),O("Lo que dice cada cadena, una por línea"),C()],ej:{titulo:"Rompa las cadenas",texto:"Toque cada una hasta romperla.",opciones:["Miedo","Culpa","Rencor"],cierre:"Usted es libre."}},
  piedras:{c:M,n:"Soltar piedras",d:"Lo que tocan se vuelve piedra en una barca, y luego lo sueltan al mar.",guia:"Invítelos a tocar lo que les pesa y a soltarlo al mar.",
    campos:[T(),X(),O("Cargas, una por línea"),C("Mensaje al soltarlas")],ej:{titulo:"Lo que queda atrás",texto:"Toque lo que le pesa.",opciones:["Preocupación","Cansancio","Culpa"],cierre:"Ya no tiene que cargarlo."}},
  casa:{c:M,n:"Construir sobre la roca",d:"Cada opción que tocan es un ladrillo; después llega la tormenta.",guia:"Que construyan su casa y luego la prueben con la tormenta.",
    campos:[T(),X(),O("Ladrillos, uno por línea"),C("Mensaje después de la tormenta")],ej:{titulo:"¿Con qué construye su casa?",texto:"Toque los ladrillos que quiere poner.",opciones:["Oración","Perdón","Paciencia","Tiempo juntos","Verdad","Gratitud"],cierre:"Vino la tormenta y la casa no cayó, porque estaba sobre la roca."}},
  arbol:{c:M,n:"Hacer crecer el árbol",d:"Cada opción que tocan se convierte en una hoja.",guia:"Pida que algunos lean una de sus hojas en voz alta.",
    campos:[T(),X(),O("Hojas, una por línea")],ej:{titulo:"Mi árbol de gratitud",texto:"Toque aquello por lo que da gracias.",opciones:["Mi familia","La salud","Un amigo","Mi trabajo","Un nuevo día"]}},
  promesa:{c:M,n:"Promesa sorpresa",d:"A cada celular le toca una frase distinta, al azar.",guia:"Que cada uno saque su promesa. Invite a algunos a leer la suya.",
    campos:[T(),X(),["boton","Texto del botón","linea",""],O("Frases, una por línea")],ej:{titulo:"Una promesa para usted",boton:"Sacar mi promesa",opciones:["No temas, porque yo estoy contigo. (Isaías 41:10)","Mi paz os doy. (Juan 14:27)","Jehová peleará por vosotros. (Éxodo 14:14)"]}},
  raspar:{c:M,n:"Raspar y descubrir",d:"Raspan la pantalla con el dedo y aparece el mensaje.",guia:"Invítelos a raspar con el dedo para descubrir el mensaje.",
    campos:[T(),X(),["cierre","Mensaje escondido","parrafo","",1]],ej:{titulo:"Hay algo debajo",texto:"Raspe con el dedo.",cierre:"Dios ve lo que hay en usted, aunque otros no lo vean."}},
  pausa:{c:M,n:"Pausa para orar",d:"Un círculo que guía la respiración, con cuenta regresiva.",guia:"Acompañe la pausa en silencio o con una oración breve.",
    campos:[T(),X(),["segundos","Duración en segundos","linea","60"],C()],ej:{titulo:"Un momento con Dios",texto:"Respire lento y háblele en silencio.",segundos:"60",cierre:"Amén."}},
  decision:{c:M,n:"Tomar una decisión",d:"Eligen un camino y ven a dónde lleva.",guia:"Lea la situación. Después comente qué pasa en cada camino.",
    campos:[T(),X("Situación"),["pares","Caminos","pares","Lo que se puede elegir|Lo que pasa si lo elige",1]],ej:{titulo:"¿Qué haría usted?",texto:"Un amigo lo ofendió y hoy le pide ayuda.",pares:[{a:"Ayudarlo",b:"Cuesta, pero abre una puerta para sanar la amistad."},{a:"Ignorarlo",b:"Por un rato alivia, pero la herida sigue ahí."}]}},
  opciones:{c:M,n:"Tocar opciones",d:"Cada uno marca en privado lo que le identifica.",guia:"Lea las opciones e invítelos a elegir. Lo que marcan es privado.",
    campos:[T(),X(),O("Opciones, una por línea")],ej:{titulo:"¿Qué necesita hoy?",opciones:["Descanso","Perdón","Ánimo","Compañía"]}},
  texto:{c:A,n:"Texto",d:"Un título, un mensaje y, si quiere, una foto.",guia:"Lea o explique este mensaje.",campos:[T(),X("Mensaje"),["imagen","Foto (opcional)","foto"]]},
  versiculo:{c:A,n:"Versículo",d:"Un pasaje en grande, con una frase destacada.",guia:"Lea el versículo en voz alta.",
    campos:[["ref","Cita","linea","Ej.: Salmos 23:1",1],["texto","Texto del versículo","parrafo","",1],["resaltar","Frase que quiere destacar (cópiela igual)","linea",""],["version","Versión","linea","Ej.: Reina-Valera 1995"]]},
  pregunta:{c:A,n:"Pregunta para pensar",d:"Una pregunta grande para responder en silencio.",guia:"Dé un momento de silencio para pensar.",campos:[["titulo","Pregunta","parrafo","Ej.: ¿Qué le quita la paz?",1],X("Texto de apoyo")]},
  tarjetas:{c:A,n:"Tarjetas para descubrir",d:"Tocan cada tarjeta para ver lo que tiene detrás.",guia:"Invítelos a descubrir las tarjetas una por una.",
    campos:[T(),X(),["pares","Tarjetas","pares","Lo que se ve al frente|Lo que aparece al tocarla",1]],ej:{titulo:"Descubra cada una",pares:[{a:"El anillo",b:"Sigue siendo hijo."},{a:"Las sandalias",b:"Ya no es un esclavo."}]}}
};
}
// ¿Este paso muestra las respuestas de todos? "Buscar en la oscuridad" solo si tiene pregunta para votar
window.esVivo = p => !!((window.BLOQUES[p.tipo]||{}).vivo||(p.tipo==="linterna"&&p.votar));
// Símbolos con su imagen, lo que significan y el pasaje donde la Biblia lo explica. rx: cómo se reconocen en una reflexión
window.SIMBOLOS = {
  estatua:{a:"La estatua",img:"lamina:estatua",b:"Los reinos del mundo, uno después de otro, hasta que Dios establece el suyo.",r:"Daniel 2:37-44",rx:/\bestatua\b/},
  piedra:{a:"La piedra que hiere la estatua",img:"lamina:piedra",b:"El Reino de Dios, que no será jamás destruido.",r:"Daniel 2:44, 45",rx:/piedra.{0,60}(estatua|no.{0,12}mano|cortada)|cortada, no con mano/},
  bestia:{a:"Bestia",img:"lamina:bestias",b:"Un rey o un reino.",r:"Daniel 7:17, 23",rx:/\bbestias?\b/},
  leon:{a:"León con alas de águila",img:"lamina:leon",b:"Babilonia, el primer reino. Es la misma nación que la cabeza de oro.",r:"Daniel 7:4; 2:37, 38; Jeremías 4:7",rx:/leon.{0,40}(alas|babilonia)|\boso\b.{0,200}leopardo/},
  oso:{a:"Oso con tres costillas",img:"lamina:oso",b:"Medo-Persia, el reino que siguió a Babilonia.",r:"Daniel 7:5; 5:28",rx:/\boso\b/},
  leopardo:{a:"Leopardo de cuatro alas y cuatro cabezas",img:"lamina:leopardo",b:"Grecia, que conquistó con rapidez y se dividió en cuatro.",r:"Daniel 7:6; 8:21, 22",rx:/leopardo/},
  cuarta:{a:"La cuarta bestia",img:"lamina:cuarta",b:"El cuarto reino de la tierra: Roma.",r:"Daniel 7:7, 23",rx:/cuarta bestia|bestia (terrible|espantosa)|diez cuernos/},
  cuernos:{a:"Cuernos",img:"lamina:cuernos",b:"Reyes o poderes que surgen de un reino.",r:"Daniel 7:24; 8:20-22",rx:/\bcuernos?\b/},
  carnero:{a:"Carnero de dos cuernos",img:"lamina:carnero",b:"Los reyes de Media y de Persia.",r:"Daniel 8:20",rx:/\bcarnero\b/},
  macho:{a:"Macho cabrío",img:"lamina:macho",b:"El rey de Grecia; su cuerno grande es el primer rey.",r:"Daniel 8:21",rx:/macho cabrio/},
  aguas:{a:"Mar o muchas aguas",img:"lamina:aguas",b:"Pueblos, muchedumbres, naciones y lenguas.",r:"Apocalipsis 17:15",rx:/muchas aguas|(sube|suben|subia|subian|subio|salen|surge).{0,14}del mar|gran mar/},
  vientos:{a:"Vientos",img:"lamina:vientos",b:"Guerras y conflictos entre las naciones.",r:"Jeremías 49:36, 37; Zacarías 7:14",rx:/cuatro vientos/},
  alas:{a:"Alas",img:"lamina:alas",b:"Rapidez para avanzar o conquistar.",r:"Habacuc 1:6-8; Jeremías 4:13",rx:/alas de aguila|(cuatro|dos) alas/},
  dia:{a:"Un día profético",img:"lamina:dia",b:"Un día representa un año.",r:"Ezequiel 4:6; Números 14:34",rx:/1[. ]?260|2[. ]?300|dia por ano|tiempo, y tiempos|setenta semanas|42 meses|cuarenta y dos meses/},
  santuario:{a:"El santuario",img:"lamina:tabernaculo",b:"Figura del santuario del cielo, donde Cristo ministra por nosotros.",r:"Hebreos 8:1, 2, 5; 9:24",rx:/santuario|tabernaculo/},
  mujer:{a:"Mujer vestida del sol",img:"lamina:mujer",b:"El pueblo de Dios, su iglesia fiel.",r:"2 Corintios 11:2; Efesios 5:25-27; Jeremías 6:2",rx:/mujer.{0,40}(sol|dragon|desierto|corona)|apocalipsis 12/},
  dragon:{a:"El dragón",img:"lamina:dragon",b:"La serpiente antigua, que se llama diablo y Satanás.",r:"Apocalipsis 12:9",rx:/\bdragon\b/},
  mar13:{a:"Bestia que sube del mar",img:"lamina:mar13",b:"Un poder que surge entre pueblos y naciones; reúne rasgos de las bestias de Daniel 7.",r:"Apocalipsis 13:1, 2; 17:15; Daniel 7:3-7",rx:/siete cabezas y diez cuernos|apocalipsis 13/},
  tierra13:{a:"Bestia de dos cuernos como de cordero",img:"lamina:tierra13",b:"Un poder que surge de la tierra; parece cordero, pero habla como dragón.",r:"Apocalipsis 13:11",rx:/dos cuernos (semejantes|como)|apocalipsis 13/},
  cordero:{a:"El Cordero",img:"lamina:cordero",b:"Jesús, que quita el pecado del mundo.",r:"Juan 1:29; Apocalipsis 5:6-9",rx:/\bel cordero\b|cordero de dios|cordero inmolado/},
  candelabros:{a:"Candelabros de oro",img:"lamina:candelabros",b:"Las siete iglesias.",r:"Apocalipsis 1:20",rx:/candelabro|candelero|siete iglesias/},
  angel1:{a:"El primer ángel",img:"lamina:angel1",b:"«Teman a Dios y denle gloria»: ha llegado la hora de su juicio.",r:"Apocalipsis 14:6, 7",rx:/primer angel|tres angeles|apocalipsis 14/},
  angel2:{a:"El segundo ángel",img:"lamina:angel2",b:"Anuncia que Babilonia ha caído.",r:"Apocalipsis 14:8",rx:/segundo angel|tres angeles|apocalipsis 14/},
  angel3:{a:"El tercer ángel",img:"lamina:angel3",b:"Advierte contra la adoración falsa y muestra a los que guardan los mandamientos y tienen la fe de Jesús.",r:"Apocalipsis 14:9-12",rx:/tercer angel|tres angeles|apocalipsis 14/},
  patmos:{a:"Juan en Patmos",img:"lamina:patmos",b:"No es un símbolo: ahí recibió Juan la revelación de Jesucristo.",r:"Apocalipsis 1:1, 9",rx:/\bpatmos\b/},
  espada:{a:"La espada",img:"lamina:espada",b:"La Palabra de Dios.",r:"Efesios 6:17; Hebreos 4:12",rx:/\bespada\b/},
  sello:{a:"El libro sellado",img:"lamina:sello",b:"Solo el Cordero es digno de abrirlo.",r:"Apocalipsis 5:1-9",rx:/siete sellos|libro sellado/},
  caballos:{a:"Los cuatro caballos",img:"lamina:caballos",b:"Aparecen al abrirse los primeros cuatro sellos.",r:"Apocalipsis 6:1-8",rx:/cuatro caballos|cuatro jinetes|caballo (blanco|rojo|negro|amarillo)/},
  trompetas:{a:"Las siete trompetas",img:"lamina:trompetas",b:"La trompeta da aviso y advertencia.",r:"Apocalipsis 8:2; Ezequiel 33:3-6",rx:/siete trompetas/},
  remanente:{a:"El remanente",img:"fondo:remanente",b:"Los que guardan los mandamientos de Dios y tienen el testimonio de Jesucristo.",r:"Apocalipsis 12:17",rx:/\bremanente\b/},
  milenio:{a:"El milenio",img:"fondo:c27",b:"Mil años en que Satanás está atado y los redimidos reinan con Cristo.",r:"Apocalipsis 20:1-6",rx:/milenio|mil anos/},
  ciudad:{a:"La Nueva Jerusalén",img:"fondo:ciudad",b:"La ciudad santa, el tabernáculo de Dios con los hombres.",r:"Apocalipsis 21:2, 3",rx:/nueva jerusalen|santa ciudad|ciudad santa/},
  tierranueva:{a:"La Tierra Nueva",img:"fondo:c28",b:"Ya no habrá muerte, ni llanto, ni dolor.",r:"Apocalipsis 21:1, 4; Isaías 65:25",rx:/tierra nueva/},
  ebenezer:{a:"Eben-ezer",img:"fondo:ebenezer",b:"«Piedra de ayuda»: hasta aquí nos ayudó Jehová.",r:"1 Samuel 7:12",rx:/eben ?-?ezer/},
  sabado:{a:"El sábado",img:"fondo:sabado",b:"Señal entre Dios y su pueblo, y memorial de la creación.",r:"Ezequiel 20:12, 20; Éxodo 20:8-11",rx:/\bsabado\b/},
  lampara:{a:"La lámpara",img:"fondo:c18",b:"La Palabra de Dios, que alumbra el camino.",r:"Salmos 119:105; 2 Pedro 1:19",rx:/\blamparas?\b/},
  segunda:{a:"La nube de su venida",img:"fondo:c25",b:"Jesús volverá y todo ojo lo verá.",r:"Apocalipsis 1:7; Hechos 1:9-11",rx:/segunda venida|todo ojo le vera|(cristo|jesus) (viene|volvera|regresa)/},
  resurreccion:{a:"La resurrección",img:"fondo:c26",b:"Los que duermen en el polvo serán despertados.",r:"Daniel 12:2; 1 Tesalonicenses 4:16",rx:/resurreccion|duermen en el polvo/},
  cruz:{a:"La cruz",img:"fondo:c09",b:"Cristo murió por nosotros y resucitó.",r:"1 Corintios 15:3, 4",rx:/\bla cruz\b/}
};
const sinTildes=t=>String(t||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/\s+/g," ");
window.cuadroDe = k => {const s=window.SIMBOLOS[k];return s&&{img:s.img,a:s.a,b:s.b,r:s.r}};
// Busca qué símbolos aparecen en los textos de una reflexión
window.simbolosEn = (r,notas) => {const t=[],ver=v=>{if(typeof v==="string"){if(!/^(data|lamina|fondo):/.test(v))t.push(v)}else if(v&&typeof v==="object")Object.values(v).forEach(ver)};ver([r.titulo,r.cita,r.descripcion,(r.pasos||[]).filter(p=>p.tipo!=="simbolos"&&!(p.tipo==="senalar"&&/^lamina:/.test(p.imagen||""))),notas]);const s=sinTildes(t.join(" · "));return Object.keys(window.SIMBOLOS).filter(k=>window.SIMBOLOS[k].rx.test(s))};
window.cuadrosDe = v => (Array.isArray(v)?v:[]).map(q=>typeof q==="string"?window.cuadroDe(q):q).filter(q=>q&&q.a).map(q=>({img:String(q.img||"").slice(0,400000),a:String(q.a).slice(0,60),b:String(q.b||"").slice(0,300),r:String(q.r||"").slice(0,120)})).slice(0,12);
// Puntos de partida listos: usan la herramienta "senalar" con su imagen y sus partes
window.PLANTILLAS = {
  estatua:{tipo:"senalar",c:"Profecías",n:"La estatua de Daniel 2",d:"Eligen un reino y tocan la parte de la estatua que lo representa.",ej:{titulo:"¿Qué parte es cada reino?",texto:"Elija un reino y toque su parte en la estatua.",imagen:"lamina:estatua",cierre:"Los reinos pasan. El Reino de Dios permanece para siempre.",partes:[
    {a:"Babilonia",b:"La cabeza de oro (Daniel 2:37, 38).",x:50,y:11},{a:"Medo-Persia",b:"El pecho y los brazos de plata (Daniel 2:39; 5:28).",x:50,y:29,mas:[[35,32],[65,32],[32,44],[68,44],[33,53],[67,53]]},{a:"Grecia",b:"El vientre y los muslos de bronce (Daniel 2:39; 8:21).",x:50,y:51,mas:[[50,40],[43,63],[57,63]]},{a:"Roma",b:"Las piernas de hierro, el cuarto reino (Daniel 2:40).",x:43,y:79,mas:[[56,79],[43,71],[56,71]]},{a:"Reinos divididos",b:"Los pies, en parte de hierro y en parte de barro (Daniel 2:41-43).",x:50,y:91,mas:[[42,92],[57,92]]},{a:"Reino de Dios",b:"La piedra que hiere la estatua y permanece para siempre (Daniel 2:44, 45).",x:78,y:77}]}},
  bestias7:{tipo:"senalar",c:"Profecías",n:"Las cuatro bestias de Daniel 7",d:"Eligen un reino y tocan la bestia que lo representa.",ej:{titulo:"¿Qué reino es cada bestia?",texto:"Elija un reino y toque su bestia.",imagen:"lamina:bestias",cierre:"Después de las bestias, el reino es dado a los santos del Altísimo (Daniel 7:27).",partes:[
    {a:"Babilonia",b:"El león con alas de águila (Daniel 7:4).",x:21,y:28},{a:"Medo-Persia",b:"El oso con tres costillas en la boca (Daniel 7:5).",x:71,y:28},{a:"Grecia",b:"El leopardo de cuatro alas y cuatro cabezas (Daniel 7:6).",x:21,y:78},{a:"Roma",b:"La bestia terrible de diez cuernos (Daniel 7:7).",x:71,y:78}]}},
  daniel8:{tipo:"senalar",c:"Profecías",n:"El carnero y el macho cabrío de Daniel 8",d:"Tocan cada animal y sus cuernos para saber qué reino es.",ej:{titulo:"¿Quiénes son en Daniel 8?",texto:"Elija un nombre y tóquelo en la imagen.",imagen:"lamina:daniel8",cierre:"El ángel Gabriel le explicó la visión a Daniel (Daniel 8:16-21).",partes:[
    {a:"Carnero",b:"Los reyes de Media y de Persia (Daniel 8:20).",x:59,y:29,mas:[[31,9],[34,15],[37,20],[48,40],[78,40]]},{a:"Cuerno más alto",b:"Era más alto que el otro y creció después (Daniel 8:3).",x:52,y:6,mas:[[43,13],[62,7]]},{a:"Macho cabrío",b:"El rey de Grecia (Daniel 8:21).",x:58,y:77,mas:[[30,71],[35,82],[80,85]]},{a:"Cuerno grande",b:"El primer rey de Grecia (Daniel 8:21).",x:42,y:56,mas:[[33,63],[53,57]]}]}},
  apoc12:{tipo:"senalar",c:"Profecías",n:"La mujer y el dragón de Apocalipsis 12",d:"Tocan la mujer, su corona, la luna, el dragón y su cola.",ej:{titulo:"La mujer y el dragón",texto:"Elija un nombre y tóquelo en la imagen.",imagen:"lamina:apoc12",cierre:"Ellos lo vencieron por la sangre del Cordero y por la palabra de su testimonio (Apocalipsis 12:11).",partes:[
    {a:"Mujer",b:"El pueblo de Dios, su iglesia fiel (Apocalipsis 12:1; Jeremías 6:2; 2 Corintios 11:2).",x:52,y:25,mas:[[50,11],[52,35],[40,23],[61,23]]},{a:"Doce estrellas",b:"Forman la corona que la mujer lleva sobre su cabeza (Apocalipsis 12:1).",x:50,y:5},{a:"Luna",b:"Está debajo de los pies de la mujer (Apocalipsis 12:1).",x:50,y:43},{a:"Dragón",b:"La serpiente antigua, que se llama diablo y Satanás (Apocalipsis 12:9).",x:50,y:77,mas:[[50,61],[36,64],[64,64],[26,71],[74,71],[25,80],[75,80],[10,63],[90,63]]},{a:"Cola",b:"Arrastró la tercera parte de las estrellas del cielo y las arrojó a la tierra (Apocalipsis 12:4).",x:40,y:95,mas:[[22,87],[23,93],[59,96]]}]}},
  mar13:{tipo:"senalar",c:"Profecías",n:"La bestia que sube del mar",d:"Tocan cada rasgo y descubren de qué bestia de Daniel 7 viene.",ej:{titulo:"La bestia que sube del mar",texto:"Elija un nombre y tóquelo en la imagen.",imagen:"lamina:mar13",cierre:"Aquí está la paciencia y la fe de los santos (Apocalipsis 13:10).",partes:[
    {a:"Diez cuernos",b:"En sus cuernos lleva diez diademas (Apocalipsis 13:1). La cuarta bestia de Daniel también tenía diez cuernos (Daniel 7:7).",x:50,y:9,mas:[[14,27],[22,20],[28,19],[35,15],[45,12],[55,12],[64,15],[72,20],[78,21],[87,29]]},{a:"Siete cabezas",b:"Sobre sus cabezas hay un nombre blasfemo (Apocalipsis 13:1).",x:15,y:49,mas:[[14,42],[24,33],[75,34],[85,42],[14,46],[86,46]]},{a:"Boca de león",b:"Un rasgo de la primera bestia de Daniel 7 (Apocalipsis 13:2; Daniel 7:4).",x:36,y:36,mas:[[50,34],[50,25]]},{a:"Herida sanada",b:"Una de sus cabezas fue herida de muerte, pero su herida fue sanada (Apocalipsis 13:3).",x:66,y:24,mas:[[63,29]]},{a:"Cuerpo de leopardo",b:"Un rasgo de la tercera bestia de Daniel 7 (Apocalipsis 13:2; Daniel 7:6).",x:37,y:66,mas:[[50,65],[27,75],[15,70],[60,62]]},{a:"Pies de oso",b:"Un rasgo de la segunda bestia de Daniel 7 (Apocalipsis 13:2; Daniel 7:5).",x:58,y:87,mas:[[51,88],[67,86]]}]}},
  tierra13:{tipo:"senalar",c:"Profecías",n:"La bestia que sube de la tierra",d:"Tocan los cuernos, la boca y la tierra de donde sube.",ej:{titulo:"La bestia que sube de la tierra",texto:"Elija un nombre y tóquelo en la imagen.",imagen:"lamina:tierra13",cierre:"Parece un cordero, pero su voz la delata (Apocalipsis 13:11). Las ovejas de Jesús conocen su voz (Juan 10:27).",partes:[
    {a:"Dos cuernos",b:"Semejantes a los de un cordero (Apocalipsis 13:11).",x:46,y:16,mas:[[40,20],[54,18],[60,19],[67,16]]},{a:"Voz de dragón",b:"Habla como dragón (Apocalipsis 13:11). El dragón es Satanás (Apocalipsis 12:9).",x:58,y:44,mas:[[67,43]]},{a:"Sube de la tierra",b:"La otra bestia subió del mar; esta sube de la tierra (Apocalipsis 13:1, 11).",x:57,y:88,mas:[[20,85],[35,85],[80,80],[85,70],[15,70]]}]}},
  angeles14:{tipo:"senalar",c:"Profecías",n:"El mensaje de los tres ángeles",d:"Tocan cada ángel y descubren su mensaje.",ej:{titulo:"Los tres ángeles",texto:"El primero va adelante. Elija un ángel y tóquelo.",imagen:"lamina:angeles",cierre:"Aquí están los que guardan los mandamientos de Dios y la fe de Jesús (Apocalipsis 14:12).",partes:[
    {a:"Primer ángel",b:"Lleva el evangelio eterno a toda nación. Llama a temer a Dios, darle gloria y adorar al Creador, porque ha llegado la hora de su juicio (Apocalipsis 14:6, 7).",x:77,y:45,mas:[[76,32],[77,52],[88,45],[65,22],[88,28],[68,65]]},{a:"Segundo ángel",b:"Anuncia que Babilonia ha caído (Apocalipsis 14:8).",x:46,y:58,mas:[[49,37],[52,50],[37,32],[57,36],[38,65]]},{a:"Tercer ángel",b:"Advierte contra adorar a la bestia y a su imagen, y recibir su marca (Apocalipsis 14:9-11).",x:18,y:72,mas:[[23,41],[18,65],[27,52],[12,38],[31,40],[18,58]]}]}},
  cordero5:{tipo:"senalar",c:"Profecías",n:"El Cordero de Apocalipsis 5",d:"Tocan los cuernos, los ojos y la herida del Cordero.",ej:{titulo:"El Cordero que fue inmolado",texto:"Elija un nombre y tóquelo en la imagen.",imagen:"lamina:cordero2",cierre:"El Cordero que fue inmolado es digno de recibir la honra, la gloria y la alabanza (Apocalipsis 5:12).",partes:[
    {a:"Siete cuernos",b:"El Cordero tenía siete cuernos (Apocalipsis 5:6).",x:50,y:9,mas:[[25,18],[31,14],[39,11],[62,11],[72,14],[79,19]]},{a:"Siete ojos",b:"Son los siete espíritus de Dios enviados por toda la tierra (Apocalipsis 5:6).",x:51,y:28,mas:[[37,34],[37,39],[39,43],[67,34],[66,39],[64,43]]},{a:"Herida",b:"Está como inmolado: con su sangre nos redimió para Dios (Apocalipsis 5:6, 9).",x:60,y:68},{a:"Cordero",b:"Jesús, el Cordero de Dios, que quita el pecado del mundo (Juan 1:29).",x:33,y:86,mas:[[25,70],[60,88],[15,85],[40,72]]}]}},
  iglesias7:{tipo:"senalar",c:"Profecías",n:"Las siete iglesias de Apocalipsis",d:"Tocan los siete candelabros en el orden de las siete iglesias.",ej:{titulo:"Los siete candelabros son las siete iglesias",texto:"Van de izquierda a derecha, en el orden de Apocalipsis 1:11. Elija una iglesia y toque su candelabro.",imagen:"lamina:candelabros",cierre:"El que tiene oído, oiga lo que el Espíritu dice a las iglesias (Apocalipsis 3:22).",partes:[{a:"Éfeso",b:"Había dejado su primer amor. Jesús la llama a arrepentirse (Apocalipsis 2:4, 5).",x:11.2,y:50,mas:[[11.2,38],[11.2,46],[11.2,54],[11.2,62],[11.2,70],[11.2,78],[11.2,88]]},{a:"Esmirna",b:"Sufría tribulación. Jesús le promete la corona de la vida si es fiel (Apocalipsis 2:9, 10).",x:24.2,y:64,mas:[[24.2,38],[24.2,46],[24.2,54],[24.2,62],[24.2,70],[24.2,78],[24.2,88]]},{a:"Pérgamo",b:"Retuvo el nombre de Jesús, pero toleraba enseñanzas falsas (Apocalipsis 2:13-15).",x:37.1,y:78,mas:[[37.1,38],[37.1,46],[37.1,54],[37.1,62],[37.1,70],[37.1,78],[37.1,88]]},{a:"Tiatira",b:"Tenía amor, fe y servicio, pero toleraba a Jezabel (Apocalipsis 2:19, 20).",x:50.0,y:50,mas:[[50.0,38],[50.0,46],[50.0,54],[50.0,62],[50.0,70],[50.0,78],[50.0,88]]},{a:"Sardis",b:"Tenía nombre de estar viva, pero estaba muerta. Jesús la llama a velar (Apocalipsis 3:1, 2).",x:62.9,y:64,mas:[[62.9,38],[62.9,46],[62.9,54],[62.9,62],[62.9,70],[62.9,78],[62.9,88]]},{a:"Filadelfia",b:"Guardó su palabra. Jesús le puso delante una puerta abierta (Apocalipsis 3:8).",x:75.8,y:78,mas:[[75.8,38],[75.8,46],[75.8,54],[75.8,62],[75.8,70],[75.8,78],[75.8,88]]},{a:"Laodicea",b:"No era fría ni caliente. Jesús está a la puerta y llama (Apocalipsis 3:15, 20).",x:88.8,y:50,mas:[[88.8,38],[88.8,46],[88.8,54],[88.8,62],[88.8,70],[88.8,78],[88.8,88]]}]}},
  caballos6:{tipo:"senalar",c:"Profecías",n:"Los cuatro caballos de Apocalipsis 6",d:"Tocan qué caballo aparece al abrirse cada sello.",ej:{titulo:"Los cuatro caballos",texto:"¿Qué caballo aparece con cada sello? Elija un sello y toque su caballo.",imagen:"lamina:caballos",cierre:"El Cordero es digno de abrir los sellos (Apocalipsis 5:9).",partes:[
    {a:"Primer sello",b:"El caballo blanco. Su jinete tenía un arco, recibió una corona y salió venciendo (Apocalipsis 6:2).",x:17,y:50,mas:[[22,38],[12,53],[24,68],[13,75]]},{a:"Segundo sello",b:"El caballo rojo. Su jinete recibió una gran espada y poder para quitar la paz de la tierra (Apocalipsis 6:4).",x:39,y:64,mas:[[42,42],[32,50],[37,25],[36,82],[45,75]]},{a:"Tercer sello",b:"El caballo negro. Su jinete tenía una balanza en la mano (Apocalipsis 6:5).",x:63,y:50,mas:[[61,38],[70,50],[56,46],[66,66],[60,80]]},{a:"Cuarto sello",b:"El caballo amarillo. Su jinete se llamaba Muerte (Apocalipsis 6:8).",x:84,y:64,mas:[[82,45],[90,50],[86,75],[78,65]]}]}},
  trompetas7:{tipo:"senalar",c:"Profecías",n:"Las siete trompetas de Apocalipsis",d:"Tocan cada ángel y leen qué ocurre al sonar su trompeta.",ej:{titulo:"Las siete trompetas",texto:"Van de izquierda a derecha, de la primera a la séptima. Elija una trompeta y toque su ángel.",imagen:"lamina:trompetas2",cierre:"Él reinará por los siglos de los siglos (Apocalipsis 11:15).",partes:[{a:"Primera",b:"Granizo y fuego mezclados con sangre caen sobre la tierra (Apocalipsis 8:7).",x:12.4,y:36,mas:[[12.4,25],[12.4,33],[12.4,42],[12.4,50],[12.4,58],[12.4,66],[12.4,75]]},{a:"Segunda",b:"Algo como un gran monte ardiendo es arrojado al mar (Apocalipsis 8:8).",x:25.3,y:54,mas:[[25.3,25],[25.3,33],[25.3,42],[25.3,50],[25.3,58],[25.3,66],[25.3,75]]},{a:"Tercera",b:"Una gran estrella, llamada Ajenjo, cae sobre los ríos y las fuentes de las aguas (Apocalipsis 8:10, 11).",x:37.9,y:72,mas:[[37.9,25],[37.9,33],[37.9,42],[37.9,50],[37.9,58],[37.9,66],[37.9,75]]},{a:"Cuarta",b:"Se oscurece la tercera parte del sol, de la luna y de las estrellas (Apocalipsis 8:12).",x:50.1,y:36,mas:[[50.1,25],[50.1,33],[50.1,42],[50.1,50],[50.1,58],[50.1,66],[50.1,75]]},{a:"Quinta",b:"Se abre el pozo del abismo y salen langostas (Apocalipsis 9:1-3).",x:62.4,y:54,mas:[[62.4,25],[62.4,33],[62.4,42],[62.4,50],[62.4,58],[62.4,66],[62.4,75]]},{a:"Sexta",b:"Son desatados los cuatro ángeles que estaban junto al río Éufrates (Apocalipsis 9:13-15).",x:74.7,y:72,mas:[[74.7,25],[74.7,33],[74.7,42],[74.7,50],[74.7,58],[74.7,66],[74.7,75]]},{a:"Séptima",b:"Los reinos del mundo pasan a ser de nuestro Señor y de su Cristo (Apocalipsis 11:15).",x:87.2,y:36,mas:[[87.2,25],[87.2,33],[87.2,42],[87.2,50],[87.2,58],[87.2,66],[87.2,75]]}]}},
  cuarta4:{tipo:"senalar",c:"Profecías",n:"La cuarta bestia de Daniel 7",d:"Tocan los dientes, las garras, los diez cuernos y el cuerno pequeño.",ej:{titulo:"La cuarta bestia",texto:"Elija una parte y tóquela en la imagen.",imagen:"lamina:cuarta2",cierre:"El Juez se sentará, y el reino será dado al pueblo de los santos del Altísimo (Daniel 7:26, 27).",partes:[
    {a:"Dientes de hierro",b:"Devora y desmenuza: es el cuarto reino de la tierra (Daniel 7:7, 23).",x:56,y:53},{a:"Garras de bronce",b:"Pisotea lo que queda (Daniel 7:19).",x:33,y:90,mas:[[77,90],[45,88],[70,85]]},{a:"Diez cuernos",b:"Diez reyes que se levantarán de ese reino (Daniel 7:24).",x:72,y:8,mas:[[20,20],[29,14],[42,9],[47,18],[66,17],[80,19],[88,24],[16,28],[94,32]]},{a:"Cuerno pequeño",b:"Otro rey que se levanta después de ellos. Tiene ojos como de hombre y una boca que habla contra el Altísimo (Daniel 7:8, 24, 25).",x:58,y:24,mas:[[59,30]]}]}}
};
// Ordena los puntos recibidos de un archivo o de Claude
window.puntosDe = v => (Array.isArray(v)?v:[]).map(q=>({a:String(q&&q.a||"").trim().slice(0,60),b:String(q&&q.b||"").trim().slice(0,300),x:Math.max(2,Math.min(98,+(q&&q.x)||50)),y:Math.max(2,Math.min(98,+(q&&q.y)||50)),...(Array.isArray(q&&q.mas)?{mas:q.mas.filter(m=>Array.isArray(m)&&m.length===2).slice(0,10).map(m=>m.map(Number))}:{})})).filter(q=>q.a).slice(0,10);
// Convierte una plantilla ("estatua") en su herramienta, conservando los textos que se hayan escrito
// Juegos que le corresponden a una reflexión por los símbolos que menciona y que todavía no tiene
const JUEGO_DE={estatua:["estatua"],bestias7:["leon","oso","leopardo"],cuarta4:["cuarta"],daniel8:["carnero","macho"],apoc12:["mujer","dragon"],mar13:["mar13"],tierra13:["tierra13"],angeles14:["angel1","angel3"],cordero5:["cordero"],iglesias7:["candelabros"],caballos6:["caballos"],trompetas7:["trompetas"]};
window.juegosPara = (r,notas) => {const K=window.simbolosEn(r,notas),t=sinTildes(JSON.stringify([r.titulo,r.cita,r.descripcion,(r.pasos||[]).filter(p=>p.tipo!=="simbolos"&&p.tipo!=="senalar"),notas]));return Object.keys(JUEGO_DE).filter(j=>JUEGO_DE[j].every(k=>K.includes(k))&&(j!=="cordero5"||/apocalipsis 5\b|siete ojos|inmolado/.test(t))&&!(r.sinJuegos||{})[j]&&!(r.pasos||[]).some(p=>p.tipo==="senalar"&&p.imagen===window.PLANTILLAS[j].ej.imagen))};
window.desdePlantilla = q => {if(!q||!Object.hasOwn(window.PLANTILLAS,q.tipo))return q;const P=window.PLANTILLAS[q.tipo],o={...JSON.parse(JSON.stringify(P.ej)),tipo:P.tipo,guia:q.guia};["titulo","texto","cierre"].forEach(c=>{if(q[c])o[c]=q[c]});return o};
window.TEMAS = {noche:"Azul noche",campo:"Verde campo",amanecer:"Amanecer",claro:"Claro",trigo:"Trigo (claro)",bronce:"Bronce",oceano:"Océano",purpura:"Púrpura",cielo:"Cielo (claro)",rosa:"Rosa (claro)",vino:"Vino",terracota:"Terracota"};
// Pestañas del panel central. Una reflexión sin sección va en la primera
window.SECCIONES = {refl:"Reflexiones",creencias:"28 creencias"};
window.seccionDe = r => r.seccion==="creencias"?"creencias":"refl";
// Pasos completos de una reflexión creada: el primero siempre es la portada
window.pasosDe = r => [{tipo:"inicio",titulo:"Inicio"},...(r.pasos||[])];
window.nombrePaso = p => p.titulo||p.ref||(window.BLOQUES[p.tipo]||{}).n||"Paso";
// Nombres de las 28 creencias fundamentales según la Iglesia Adventista (institucional.adventistas.org/es)
// y las palabras con que se reconocen en un título distinto
window.CREENCIAS = [
  ["1. Las Sagradas Escrituras", /escritura|biblia|palabra de dios/],
  ["2. La Trinidad", /trinidad/],
  ["3. El Padre", /\bpadre\b/],
  ["4. El Hijo", /\bhijo\b/],
  ["5. El Espíritu Santo", /espiritu santo/],
  ["6. La creación", /creacion|creador/],
  ["7. La naturaleza de la humanidad", /naturaleza d|humanidad|imagen de dios/],
  ["8. El gran conflicto", /conflicto/],
  ["9. Vida, muerte y resurrección de Cristo", /vida, muerte|la cruz/],
  ["10. La experiencia de la salvación", /salvacion/],
  ["11. El crecimiento en Cristo", /crecimiento|crecer/],
  ["12. La iglesia", /^la iglesia/],
  ["13. El remanente y su misión", /remanente/],
  ["14. La unidad en el cuerpo de Cristo", /unidad|cuerpo de cristo/],
  ["15. El bautismo", /bautismo/],
  ["16. La Cena del Señor", /cena/],
  ["17. Los dones y los ministerios espirituales", /dones/],
  ["18. El don de profecía", /profecia/],
  ["19. La ley de Dios", /\bley\b|mandamientos/],
  ["20. El sábado", /sabado/],
  ["21. La mayordomía", /mayordomia/],
  ["22. La conducta cristiana", /conducta/],
  ["23. El matrimonio y la familia", /matrimonio|familia/],
  ["24. El ministerio de Cristo en el santuario celestial", /santuario/],
  ["25. La segunda venida de Cristo", /segunda venida|cristo viene|volvera/],
  ["26. La muerte y la resurrección", /muerte y (la )?resurreccion$|la muerte/],
  ["27. El milenio y el fin del pecado", /milenio|fin del pecado/],
  ["28. La Tierra Nueva", /tierra nueva|nueva tierra/]
];
// Posición (0 a 27) de la creencia a la que corresponde un título, o -1. Con "seguro" solo acepta el número o el nombre
window.creenciaDe = (t,seguro) => {
  const f=x=>String(x||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[.:]+$/,"").trim(), s=f(t), m=s.match(/^(?:creencia )?(?:n[°º.]? ?)?(\d{1,2})\b/), solo=s.replace(/^\d+[.):\- ]*/,"");
  if(m&&+m[1]>=1&&+m[1]<=28)return +m[1]-1;
  const i=window.CREENCIAS.findIndex(c=>f(c[0]).replace(/^\d+\. /,"")===solo);
  return i>=0||seguro?i:window.CREENCIAS.findIndex(c=>c[1].test(solo));
};
