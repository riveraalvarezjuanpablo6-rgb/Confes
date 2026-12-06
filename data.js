/* Datos ficticios de demostración. n = nombre, t = texto, l = me gusta, m = minutos desde su publicación. */
window.VOCES = window.VOCES || {};
VOCES.seed = [
  {n:'Luciérnaga',t:'Nadie te dice que a los 30 todavía no tienes idea de lo que haces, y que está bien. Todos improvisamos con mucha seguridad.',l:482,m:95},
  {n:'Café con Lluvia',t:'Me encantan los días lluviosos en los que no tengo que ir a ningún lado. Es el único momento en que el mundo me da permiso de bajar el ritmo.',l:356,m:340},
  {n:'Nómada 404',t:'Pregunta seria: ¿por qué las mejores ideas llegan en la ducha y desaparecen cuando encuentro una libreta?',l:301,m:28},
  {n:'Eco',t:'Hoy le dije a alguien que lo extrañaba, sin esperar nada a cambio. Qué liberador es ser sincero.',l:274,m:1500},
  {n:'Mapache Sabio',t:'Opinión impopular: el silencio incómodo en una conversación no es un fracaso. A veces es lo más honesto que se dice.',l:233,m:610},
  {n:'Domingo',t:'Lo más valiente que hice este año fue pedir ayuda. Lo segundo, aceptarla.',l:219,m:3100},
  {n:'Marea Baja',t:'Cocinar para alguien es una forma de decir "me importas" sin usar palabras. Hoy hice sopa para mi vecina.',l:187,m:180},
  {n:'Pixel Sin Pila',t:'Confieso que llevo tres semanas fingiendo que entiendo la reunión de los lunes.',l:164,m:55},
  {n:'La del Fondo',t:'Si alguien te escucha de verdad, sin mirar el celular, ya tienes más de lo que mucha gente tiene.',l:142,m:1200},
  {n:'Cometa',t:'Aprendí a tocar la guitarra a los 41. Suena horrible. Soy muy feliz.',l:128,m:12},
  {n:'Té Frío',t:'¿Alguien más siente que la nostalgia por épocas que ni siquiera vivió? Extraño cosas que nunca tuve.',l:96,m:420},
  {n:'Sombra Amable',t:'Recordatorio: no tienes que responder al mensaje hoy. Mañana también existe.',l:88,m:8},
  {n:'Bruma',t:'Caminé sin audífonos por primera vez en años. Había pájaros. ¿Siempre estuvieron ahí?',l:61,m:2400},
  {n:'Chispa',t:'La mejor decisión del año fue dejar de comparar mi capítulo 3 con el capítulo 20 de otras personas.',l:34,m:4},
  {n:'Faro',t:'Nunca he visto el mar. Este año voy a verlo. Lo escribo aquí para que cuente.',l:19,m:2}
];
VOCES.names=[['Luciérnaga','Faro','Nube','Cometa','Eco','Brisa','Marea','Chispa','Búho','Niebla'],['Curiosa','Tranquilo','Nocturna','Errante','Soñador','Valiente','Distraída','Callado']];
VOCES.randomName=()=>{const[a,b]=VOCES.names,r=x=>x[Math.floor(Math.random()*x.length)];return r(a)+' '+r(b)};
