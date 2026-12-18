/*
 * ✏️ TODO EL CONTENIDO DEL REGALO ESTÁ AQUÍ.
 * Puedes cambiar textos, planes, opciones de regalo y fotos sin tocar el resto del código.
 * Guarda el archivo, sube el cambio a GitHub y la página se actualiza sola en 1-2 minutos.
 */
window.CONTENIDO = {
  nombre: "Mariiii",

  // Número de WhatsApp al que le llegan sus respuestas, con indicativo y sin "+" ni espacios
  // (ejemplo: "573001234567"). Si lo dejas vacío, WhatsApp le deja elegir tu chat:
  // así tu número no queda publicado en la página.
  whatsapp: "",

  // Los 7 cambios de humor diarios (científicamente comprobados)
  humores: [
    { emoji: "🥰", nombre: "Tierna", texto: "Modo peluche activado: abrazos gratis e ilimitados." },
    { emoji: "😤", nombre: "Hambrienta", texto: "Nadie le habla hasta que aparezca un yogurt griego de Pecana." },
    { emoji: "⚡", nombre: "Ataque de energía", texto: "Salió corriendo sin razón aparente. Fuentes confiables dicen que va para un cerro." },
    { emoji: "🤪", nombre: "Modo recocha", texto: "Peligro: alta probabilidad de ataques sorpresa. Tú sabes cuáles 👀" },
    { emoji: "💃", nombre: "Modo rumba", texto: "Sonó Feid y ya no hay quien la pare." },
    { emoji: "🎬", nombre: "Modo spoiler", texto: "Te va a contar el final de la película. Corre mientras puedas." },
    { emoji: "😴", nombre: "Dormida", texto: "Recargando batería para el próximo ataque de energía." }
  ],

  // Nuestra historia (en orden)
  historia: [
    { emoji: "💼", lugar: "La empresa", texto: "Ahí te conocí en agosto. Después a ti te echaron… jajaja. Lo siento. No lo siento: me quedé con lo mejor de esa empresa." },
    { emoji: "🏃‍♀️", lugar: "Pance", texto: "Primera cita: salir a correr en el parque natural. Nada dice “me gustas” como sudar juntos." },
    { emoji: "⛰️", lugar: "Cerro de las Tres Cruces", texto: "Subimos juntos. Tú con energía de sobra, yo fingiendo que no estaba muerto." },
    { emoji: "🌴", lugar: "Salento", texto: "Palmas de cera, Willys y tú sacando la lengua en todas las fotos." },
    { emoji: "🍽️", lugar: "Dapa", texto: "Comida rica, vista bonita y la mejor compañía." },
    { emoji: "🛁", lugar: "El Cerrito", texto: "Cabaña con jacuzzi. Sin comentarios. 😏" },
    { emoji: "🎤", lugar: "Concierto de Nicky Jam", texto: "Gritamos, bailamos y nos quedamos sin voz." },
    { emoji: "🎄", lugar: "El Pesebre", texto: "Ya ensayamos de Virgen y San José. Este año el pesebre somos nosotros." }
  ],

  // Álbum de fotos (archivos dentro de la carpeta img/)
  fotos: [
    { archivo: "img/pesebre.jpg", texto: "San José y la Virgen más guapos de todo Belén" },
    { archivo: "img/pesebre-selfie.jpg", texto: "La Virgen María más linda que he visto" },
    { archivo: "img/salento-jeep.jpg", texto: "Salento: Willys, palmas y nosotros 🇨🇴" },
    { archivo: "img/salento-selfie.jpg", texto: "Lengua afuera, como siempre 😛" },
    { archivo: "img/girasoles.jpg", texto: "Tú + girasoles = mi foto favorita 🌻" },
    { archivo: "img/pintura.jpg", texto: "Noche de pintar, velitas y vino 🎨" },
    { archivo: "img/ferxxo.jpg", texto: "Modo Ferxxo activado 💚" },
    { archivo: "img/probador-beso.jpg", texto: "Probador 10/10, beso 10/10" },
    { archivo: "img/piscina-perritos.jpg", texto: "Tú, una piscina y perritos: felicidad máxima 🐶" },
    { archivo: "img/vestido-blanco.jpg", texto: "Desfile privado ✨" },
    { archivo: "img/pesebre-juntos.jpg", texto: "Listos para la novena 🎶" },
    { archivo: "img/probador.jpg", texto: "Pose oficial de pareja" },
    { archivo: "img/vestido-blanco-2.jpg", texto: "Paz y amor ✌️" }
  ],

  video: {
    archivo: "video/carro.mp4",
    poster: "video/carro-poster.jpg",
    texto: "Mi conductora favorita (antes de prender el aire del carro 😅)"
  },

  // Cartas que se voltean: cosas que solo nosotros entendemos
  chistes: [
    { frente: "👵👵👵", titulo: "Las tías", reverso: "Cualquier grupo de señoras en combo. Si ves tres juntas: “mira, las tías”." },
    { frente: "😏", titulo: "That's what she said", reverso: "Gracias, Michael Scott, por darnos el chiste que nunca muere." },
    { frente: "🚗❄️", titulo: "El aire del carro", reverso: "Prendimos el aire y nos quedamos varados. Lección: el calor es bueno." },
    { frente: "🦆🦆", titulo: "Los patos", reverso: "Nos persiguieron unos patos. Hasta hoy no sabemos qué les hicimos." },
    { frente: "👻", titulo: "La casa del terror", reverso: "No asustó a nadie. Daba más miedo tu humor cuando tienes hambre." },
    { frente: "🎬", titulo: "Spoiler alert", reverso: "Ir a cine contigo = saberse el final antes de la mitad de la película." },
    { frente: "🧊", titulo: "Los resbalones", reverso: "Tienes un talento natural para resbalarte en cualquier superficie." },
    { frente: "👉👀", titulo: "Ataques sorpresa", reverso: "Nunca bajes la guardia. Nunca. Tú sabes de qué hablo." }
  ],

  // Planes para 2027 (ella elige todos los que quiera y puede añadir los suyos)
  planes: [
    { emoji: "✈️", texto: "Viajar juntos a otro país" },
    { emoji: "🪂", texto: "Tirarnos en parapente" },
    { emoji: "🖼️", texto: "Ir a un museo importante" },
    { emoji: "🏡", texto: "Vivir juntos" },
    { emoji: "💜", texto: "Una pregunta muy especial en un lugar muy especial" },
    { emoji: "💚", texto: "Ir a un concierto de Feid vestidos de verde" },
    { emoji: "🎶", texto: "Cantar todo Morat a todo pulmón en su concierto" },
    { emoji: "🌅", texto: "Ver el amanecer desde la cima de un cerro" },
    { emoji: "⛰️", texto: "Subir un cerro nuevo cada mes" },
    { emoji: "🌻", texto: "Ir a un campo de girasoles o de lavanda" },
    { emoji: "📺", texto: "Maratón completo de The Office (las 9 temporadas)" },
    { emoji: "👩‍🍳", texto: "Que esta vez yo cocine para ti (sin quemar nada)" },
    { emoji: "⛺", texto: "Acampar bajo las estrellas" },
    { emoji: "🏖️", texto: "Irnos a la playa" },
    { emoji: "👻", texto: "Encontrar una casa del terror que SÍ asuste" },
    { emoji: "🦆", texto: "Reencuentro con los patos (a distancia segura)" }
  ],

  // Opciones de regalo: ella elige una. ⚠️ Pon solo las que de verdad puedas dar.
  regalos: [
    { emoji: "🌻", titulo: "Girasoles, lavanda y cita sorpresa", texto: "Un ramo con tus flores favoritas y un plan que no te voy a contar." },
    { emoji: "⛰️", titulo: "Día de cerro y picnic", texto: "Caminata a un cerro nuevo y picnic arriba, con yogurt griego de Pecana incluido." },
    { emoji: "🛁", titulo: "Cabaña con jacuzzi 2.0", texto: "Otra escapada, ahora con más experiencia." },
    { emoji: "👩‍🍳", titulo: "Clase de cocina para dos", texto: "Tú siempre cocinas con amor; esta vez aprendemos juntos." },
    { emoji: "🎧", titulo: "Sorpresa musical", texto: "Algo de Feid o de Morat. No digo más. 👀" }
  ]
};
