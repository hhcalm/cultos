// Guion de la reflexión "Toda la noche sin pescar": lo que ve el presentador en su panel.
window.GUIONES = window.GUIONES || {};
window.GUIONES["153"] = {
  pasos: [
    {t:"Inicio",say:"Muestre el <b>QR</b> (abajo) y espere que todos entren. Mire el contador arriba.",next:"Empezar el juego"},
    {t:"Juego de la pesca",say:"Pescan y la red sale vacía. Déjelos <b>1 o 2 minutos</b>. Luego lea en voz alta: <b>«Echen la red a la derecha de la barca»</b> y toque <b>Abrir el otro lado</b>.",
      abrir:{cerrado:"Abrir el otro lado",abierto:"Otro lado ABIERTO ✓",aviso:"Primero abra el otro lado para que pesquen."}},
    {t:"Reflexión",say:"Su pantalla queda quieta. Dé su <b>reflexión sobre Pedro</b>: la negación, la pesca y la restauración (Juan 21:15-17).",puntos:true},
    {t:"Piedras al mar",say:"Invítelos a tocar <b>lo que les pesó</b> este año y a <b>soltarlo al mar</b>. Espere que todos suelten antes de avanzar.",
      lista:{titulo:"Piedras que pueden tocar",clave:"piedras",clase:"stone",nota:"Léalas en voz alta para ayudarles a elegir. Lo que eligen es privado."}},
    {t:"Semillas",say:"Ahora miran hacia adelante: que toquen <b>lo que necesitan para avanzar</b> el próximo año.",
      lista:{titulo:"Semillas que pueden plantar",clave:"semillas",clase:"grow",nota:"Léalas y anímelos a elegir las que necesitan."}},
    {t:"Mi árbol",say:"Tocan fortalezas de sus alumnos y crece el árbol. Pida que <b>algunos lean una hoja</b> en voz alta.",
      lista:{titulo:"Fortalezas para el árbol",clave:"fortalezas",clase:"grow",nota:"Léalas y anímelos a tocar las que ven en sus alumnos."}},
    {t:"Cierre",say:"Ellos ven <b>Filipenses 3:13-14</b> en pantalla. Léalo en voz alta y termine con la <b>oración</b> por los alumnos."}
  ],
  puntos: [
    {t:"Introducción",m:2,l:["«Hace un momento lanzaron la red una y otra vez, y nada. ¿Qué sintieron?» Silencio. «Así se sentía Pedro aquella noche.»","¿Recuerdan a un profesor que creyó en ustedes cuando no les iba bien?"],v:[]},
    {t:"La negación",m:3,l:["Prometió que jamás negaría a Jesús y esa misma noche lo negó tres veces. Lloró amargamente.","Días después, ya resucitado Jesús, Pedro volvió a Galilea: «Voy a pescar». Quizás pensaba que ya no servía para el llamado."],v:["lc22","jn3"]},
    {t:"La pesca milagrosa",m:3,l:["Expertos, toda la noche sin nada. Al amanecer, Jesús desde la orilla: «Echad la red a la derecha de la barca». 153 peces y la red no se rompió.","Profesores: eran expertos y trabajaron bien toda la noche. Al escuchar la voz de Jesús, la misma red se llenó. Nuestra red también es buena: a veces solo hay que echarla en otro lado."],v:["jn6","jn11"]},
    {t:"La restauración",m:5,l:["Junto al fuego, tres veces «¿Me amas?», una por cada negación. Sin reproche ni explicaciones. Termina con una misión: «Apacienta mis ovejas».","Alumnos: Jesús miró lo que Pedro podía llegar a ser. No «¿qué le faltó?», sino «¿cuál es la red a la derecha para él?».","Nosotros: también hubo clases que no resultaron. Jesús nos vuelve a llamar y nos confía sus ovejas otro año más.","Con los alumnos, con nosotros mismos y como equipo. Conecte con la red vacía del juego."],v:["jn15"]},
    {t:"Cierre",m:2,l:["Últimas palabras de Jesús a Pedro en la escena: «Sígueme».","Pensar en silencio en un alumno y orar pidiendo la guía de Jesús para el consejo.","Filipenses 3:13-14: «olvidando ciertamente lo que queda atrás y extendiéndome a lo que está delante, prosigo a la meta». Muéstrelo en pantalla y léanlo juntos."],v:["jn19","fil3"]}
  ]
};
