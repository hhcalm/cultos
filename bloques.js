// Bloques interactivos disponibles en "Crear reflexión".
// campos: [clave, etiqueta, tipo, ejemplo, obligatorio]
window.BLOQUES = {
  texto:{n:"Texto",d:"Un título, un mensaje y, si quiere, una foto.",guia:"Lea o explique este mensaje.",
    campos:[["titulo","Título","linea","Ej.: Una noche difícil",1],["texto","Mensaje","parrafo",""],["imagen","Foto (opcional)","foto"]]},
  versiculo:{n:"Versículo",d:"Un pasaje en grande, con una frase destacada.",guia:"Lea el versículo en voz alta.",
    campos:[["ref","Cita","linea","Ej.: Salmos 23:1",1],["texto","Texto del versículo","parrafo","",1],["resaltar","Frase que quiere destacar (cópiela igual)","linea",""],["version","Versión","linea","Ej.: Reina-Valera 1995"]]},
  pregunta:{n:"Pregunta para pensar",d:"Una pregunta grande para responder en silencio.",guia:"Dé un momento de silencio para pensar.",
    campos:[["titulo","Pregunta","parrafo","Ej.: ¿Qué le quita la paz?",1],["texto","Texto de apoyo","parrafo",""]]},
  opciones:{n:"Tocar opciones",d:"Cada uno marca en privado lo que le identifica.",guia:"Lea las opciones e invítelos a elegir. Lo que marcan es privado.",
    campos:[["titulo","Título","linea","Ej.: ¿Qué necesita hoy?",1],["texto","Indicación","parrafo",""],["opciones","Opciones, una por línea","lista","Descanso\nPerdón\nÁnimo",1]]},
  votacion:{n:"Votación en vivo",d:"Votan sin dar su nombre y todos ven el resultado.",guia:"Invítelos a votar y comente el resultado.",
    campos:[["titulo","Pregunta","linea","Ej.: ¿Cómo llega hoy?",1],["texto","Indicación","parrafo",""],["opciones","Alternativas, una por línea","lista","Con ánimo\nCon cansancio",1]]},
  piedras:{n:"Soltar piedras",d:"Lo que tocan se vuelve piedra en una barca, y luego lo sueltan al mar.",guia:"Invítelos a tocar lo que les pesa y a soltarlo al mar.",
    campos:[["titulo","Título","linea","Ej.: Lo que queda atrás",1],["texto","Indicación","parrafo",""],["opciones","Cargas, una por línea","lista","Preocupación\nCansancio\nCulpa",1],["cierre","Mensaje al soltarlas","parrafo",""]]},
  arbol:{n:"Hacer crecer el árbol",d:"Cada opción que tocan se convierte en una hoja.",guia:"Pida que algunos lean una de sus hojas en voz alta.",
    campos:[["titulo","Título","linea","Ej.: Mi árbol de gratitud",1],["texto","Indicación","parrafo",""],["opciones","Hojas, una por línea","lista","Mi familia\nLa salud\nUn amigo",1]]},
  tarjetas:{n:"Tarjetas para descubrir",d:"Tocan cada tarjeta para ver lo que tiene detrás.",guia:"Invítelos a descubrir las tarjetas una por una.",
    campos:[["titulo","Título","linea","Ej.: Promesas para hoy",1],["texto","Indicación","parrafo",""],["pares","Tarjetas","pares","",1]]},
  senal:{n:"Mensaje sorpresa",d:"Queda oculto hasta que el presentador lo abre en todos los celulares a la vez.",guia:"Cree expectativa y, cuando llegue el momento, abra el mensaje.",
    campos:[["titulo","Título","linea","Ej.: Hay algo para usted",1],["antes","Lo que leen mientras esperan","parrafo",""],["texto","Mensaje que se revela","parrafo","",1]]}
};
window.TEMAS = {noche:"Azul noche",campo:"Verde campo",amanecer:"Amanecer",claro:"Claro"};
// Pasos completos de una reflexión creada: el primero siempre es la portada
window.pasosDe = r => [{tipo:"inicio",titulo:"Inicio"},...(r.pasos||[])];
window.nombrePaso = p => p.titulo||p.ref||(window.BLOQUES[p.tipo]||{}).n||"Paso";
