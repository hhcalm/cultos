// Herramientas interactivas disponibles en "Crear reflexión".
// c: grupo del menú · campos: [clave, etiqueta, tipo, ejemplo gris, obligatorio] · ej: contenido con que parte
// vivo: se ven los resultados de todos · abre: el presentador lo abre desde su panel
{
const T=(l,e)=>["titulo",l||"Título","linea",e||"",1],X=(l)=>["texto",l||"Indicación","parrafo",""],C=l=>["cierre",l||"Mensaje al terminar","parrafo",""],O=(l)=>["opciones",l,"lista","",1];
const A="Leer y pensar",J="Juegos",M="Momento personal",U="Todos juntos";
window.GRUPOS=[J,U,M,A];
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
