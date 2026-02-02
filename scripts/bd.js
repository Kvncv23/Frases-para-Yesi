// scripts/bd.js

const historialMensajes = {
    triste: [],
    ansiosa: [],
    enojada: [],
    agradecida: [],
    sola: [],
    cansada: [],
    enamorada: [],
    feliz: []
};

const mensajes = {
    triste: [
        { texto: "Yesi, el Señor está cerca de ti que tienes quebrantado el corazón.", cita: "Salmo 34:18" },
        { texto: "Incluso tu noche más oscura terminará, Yechi, y el sol saldrá para ti.", cita: "Victor Hugo" },
        { texto: "No llores porque terminó, sonríe porque sucedió, mi Yesenia.", cita: "Dr. Seuss" },
        { texto: "Aunque ande en valle de sombra de muerte, no temas mal alguno, Yechi.", cita: "Salmo 23:4" },
        { texto: "Bienaventurada tú, Yesi, que hoy lloras, porque recibirás consolación.", cita: "Mateo 5:4" },
        { texto: "El dolor es inevitable, Yechi, pero el sufrimiento es opcional.", cita: "Buda" },
        { texto: "Tus lágrimas, Yesenia, son palabras que tu corazón no puede decir.", cita: "Kevin" },
        { texto: "Él sana tu corazón quebrantado, Yesi, y venda tus heridas.", cita: "Salmo 147:3" },
        { texto: "La tristeza es solo un muro entre dos jardines, Yechi.", cita: "Kahlil Gibran" },
        { texto: "Nunca olvides, Yesi, que tu situación actual no es tu destino final.", cita: "Kevin" },
        { texto: "Si el mundo se te viene abajo, Yechi, quédate en mis brazos; aquí siempre estarás a salvo.", cita: "Tu Kevin" },
        { texto: "Permítete estar triste hoy, Yesenia, pero nunca olvides la mujer increíble que eres.", cita: "Kevin" }
    ],
    ansiosa: [
        { texto: "Yesi, no te inquietes por nada; más bien, presenta tus peticiones a Dios.", cita: "Filipenses 4:6" },
        { texto: "La preocupación es como una mecedora, Yechi: te mantiene ocupada pero no te lleva a ningún lado.", cita: "Proverbio Chino" },
        { texto: "Tú que te preocupas, mi Yesi, ¿has ganado algo con angustiarte?", cita: "Kevin" },
        { texto: "Si tiene solución, ¿por qué te preocupas, Yechi? Si no la tiene, ¿para qué preocuparse?", cita: "Proverbio Tibetano" },
        { texto: "Yesi, echa toda tu ansiedad sobre Él, porque Él tiene cuidado de ti.", cita: "1 Pedro 5:7" },
        { texto: "No dejes que el ayer ocupe demasiado de tu hoy, Yechi.", cita: "Cherokee" },
        { texto: "Yesenia, la ansiedad deprime tu corazón, pero una buena palabra lo alegra.", cita: "Proverbios 12:25" },
        { texto: "Tú tienes poder sobre tu mente, Yechi, no sobre los eventos externos.", cita: "Marco Aurelio" },
        { texto: "Respira, Yesi, cierra los ojos y escucha mi voz: todo va a estar bien, estoy contigo.", cita: "Tu Kevin" },
        { texto: "No intentes controlar el futuro, Yesenia, solo confía en que yo no te soltaré la mano.", cita: "Kevin" },
        { texto: "Nada te tortura tanto, Yechi, como tu propia mente. ¡Suéltalo!", cita: "Kevin" }
    ],
    enojada: [
        { texto: "Yesi, tu blanda respuesta quita la ira; mas la palabra áspera hace subir el furor.", cita: "Proverbios 15:1" },
        { texto: "Recuerda, Yechi, que el que te enfada, te domina.", cita: "Elizabeth Kenny" },
        { texto: "Aferrarte a la ira, Yesi, es como beber veneno esperando que el otro muera.", cita: "Buda" },
        { texto: "Si te enojas, Yechi, no peques; no dejen que el sol se ponga estando aún enojada.", cita: "Efesios 4:26" },
        { texto: "La mujer paciente calma las contiendas, Yechi.", cita: "Proverbios 15:18" },
        { texto: "Por cada minuto que estás enfadada, Yesi, pierdes sesenta segundos de felicidad.", cita: "Ralph Waldo Emerson" },
        { texto: "La ira es un ácido, Yechi, que te hace más daño a ti que a lo que sea que se lo lances.", cita: "Mark Twain" },
        { texto: "No te dejes llevar por el enojo, Yesenia, porque el enojo solo habita en los necios.", cita: "Eclesiastés 7:9" },
        { texto: "Sé que estás molesta, Yechi, pero no olvides que te amo más que a mis propios días.", cita: "Tu Kevin" },
        { texto: "Yesi, prefiero mil veces pedirte perdón que perder un minuto de tu sonrisa.", cita: "Kevin" }
    ],
    agradecida: [
        { texto: "Da gracias a Dios en toda situación, Yesi, porque esta es su voluntad para ti.", cita: "1 Tesalonicenses 5:18" },
        { texto: "La gratitud, Yechi, es la memoria de tu corazón.", cita: "Lao Tsé" },
        { texto: "Agradece por lo que tienes, Yesenia; terminarás teniendo más.", cita: "Oprah Winfrey" },
        { texto: "No son las mujeres felices las que son agradecidas, Yechi, son las agradecidas las que son felices.", cita: "Kevin" },
        { texto: "¡Cuán bueno es que des gracias al Señor, Yesi!", cita: "Salmo 92:1" },
        { texto: "La gratitud es la madre de todas las virtudes, mi Yechi.", cita: "Cicerón" },
        { texto: "La gratitud transforma lo que tienes en suficiente, Yesi.", cita: "Melody Beattie" },
        { texto: "Yesenia, cada vez que agradeces, tu alma brilla un poco más.", cita: "Kevin" },
        { texto: "Vivir con gratitud, Yechi, es vivir en el paraíso.", cita: "Kevin" },
        { texto: "Gracias a Dios por ponerte en mi vida, Yesi, eres mi mayor bendición.", cita: "Tu Kevin" }
    ],
    sola: [
        { texto: "No temas, Yesi, porque Él está contigo; no desmayes, Yechi, porque Él es tu Dios.", cita: "Isaías 41:10" },
        { texto: "La soledad es el lugar donde encontrarás paz, Yesenia, si sabes escucharte.", cita: "Poesía Moderna" },
        { texto: "Nunca estás sola, Yechi, si te gusta la persona con la que estás a solas.", cita: "Wayne Dyer" },
        { texto: "Él te asegura que estará contigo siempre, Yesi, hasta el fin del mundo.", cita: "Mateo 28:20" },
        { texto: "Aunque otros te dejaran, Yechi, con todo, el Señor te recogerá.", cita: "Salmo 27:10" },
        { texto: "Aunque no me veas, Yesi, mi corazón está latiendo justo al lado del tuyo.", cita: "Tu Kevin" },
        { texto: "No te desamparará, ni te dejará sola, mi Yechi.", cita: "Hebreos 13:5" },
        { texto: "La soledad, Yesenia, es la oportunidad de recordarte cuánto te amo yo.", cita: "Kevin" },
        { texto: "Nunca digas que estás sola, Yechi, porque yo cruzaría cualquier océano por ti.", cita: "Tu Kevin" }
    ],
    cansada: [
        { texto: "Ven a Él, Yesi, si estás cansada y agobiada, y Él te dará descanso.", cita: "Mateo 11:28" },
        { texto: "Si te cansas, Yechi, aprende a descansar, no a rendirte.", cita: "Banksy" },
        { texto: "Incluso el roble más fuerte necesita una pausa para crecer, mi Yesenia.", cita: "Proverbio" },
        { texto: "Pero si confías en el Señor, Yesi, renovarás tus fuerzas.", cita: "Isaías 40:31" },
        { texto: "Él te da esfuerzo si estás cansada, Yechi, y multiplica tus fuerzas.", cita: "Isaías 40:29" },
        { texto: "Yesi, descansa en mis brazos, yo cuidaré de tus sueños hoy.", cita: "Tu Kevin" },
        { texto: "Tu esfuerzo vale la pena, Yechi, pero tu paz vale mucho más.", cita: "Kevin" },
        { texto: "Estoy tan orgulloso de todo lo que haces, Yesenia, pero ahora solo descansa.", cita: "Tu Kevin" },
        { texto: "Incluso el sol se pone cada noche para descansar y volver a brillar por ti, Yesi.", cita: "Kevin" },
        { texto: "A veces, la cosa más valiente que puedes hacer, Yechi, es admitir que necesitas un respiro.", cita: "Kevin" }
    ],
    enamorada: [
        { texto: "Yesi, mi amor por ti es un regalo que agradezco cada día.", cita: "Tu Kevin" },
        { texto: "Yechi, eres la respuesta a mis oraciones y el sueño del que no quiero despertar.", cita: "Kevin" },
        { texto: "Donde esté tu tesoro, allí estará tu corazón; y el mío está contigo, Yesenia.", cita: "Mateo 6:21" },
        { texto: "El amor es paciente y bondadoso, como lo eres tú conmigo, mi Yesi.", cita: "1 Corintios 13:4" },
        { texto: "Yechi, si me dieran a elegir otra vida, te volvería a buscar a ti.", cita: "Tu Kevin" },
        { texto: "Yesenia, eres la parte más bonita de mi realidad.", cita: "Kevin" },
        { texto: "Mi lugar favorito en el mundo es cualquiera, siempre y cuando sea a tu lado, Yesi.", cita: "Tu Kevin" }
    ],
    feliz: [
        { texto: "¡Tu alegría es mi motor, Yesi! Que tu corazón siempre rebose de gozo.", cita: "Kevin" },
        { texto: "El corazón alegre hermosea el rostro, y el tuyo brilla hoy, mi Yechi.", cita: "Proverbios 15:13" },
        { texto: "Yesenia, verte feliz es lo único que necesito para que mi día sea perfecto.", cita: "Tu Kevin" },
        { texto: "Grandes cosas ha hecho el Señor por nosotros, y por eso estamos alegres, Yesi.", cita: "Salmo 126:3" },
        { texto: "Tu sonrisa es la luz que ilumina mis días, Yechi.", cita: "Tu Kevin" },
        { texto: "Guarda este sentimiento en tu pecho, Yesenia, te mereces toda la alegría del mundo.", cita: "Kevin" }
    ]
};

const tarjetas = [
    { nombre: 'Triste', color: '#ffeb3b', clave: 'triste', icono: 'sentiment_very_dissatisfied' },
    { nombre: 'Ansiosa', color: '#ff9800', clave: 'ansiosa', icono: 'psychology_alt' },
    { nombre: 'Enojada', color: '#f44336', clave: 'enojada', icono: 'mood_bad' },
    { nombre: 'Agradecida', color: '#4caf50', clave: 'agradecida', icono: 'favorite' },
    { nombre: 'Sola', color: '#2196f3', clave: 'sola', icono: 'person_off' },
    { nombre: 'Cansada', color: '#9c27b0', clave: 'cansada', icono: 'bedtime' },
    { nombre: 'Enamorada', color: '#ff4081', clave: 'enamorada', icono: 'volunteer_activism' },
    { nombre: 'Feliz', color: '#00bcd4', clave: 'feliz', icono: 'sentiment_very_satisfied' }
];

function inicializarTarjetas() {
    const contenedor = document.getElementById('contenedor-tarjetas');
    contenedor.innerHTML = '';

    tarjetas.forEach(t => {
        const div = document.createElement('div');
        div.className = 'tarjeta';
        div.style.setProperty('--color', t.color);
        div.innerHTML = `
            <span class="material-symbols-outlined">${t.icono}</span>
            <p>${t.nombre}</p>
        `;
        div.onclick = () => mostrarMensaje(t.clave);
        contenedor.appendChild(div);
    });
}

/**
 * Función mejorada para evitar repeticiones
 */
function mostrarMensaje(clave) {
    const listaTotal = mensajes[clave];
    const historial = historialMensajes[clave];

    // Si ya mostramos todas las frases de esta categoría, reiniciamos el historial
    if (historial.length === listaTotal.length) {
        historial.length = 0;
    }

    // Filtramos las frases que NO están en el historial
    const opcionesDisponibles = listaTotal.filter((_, index) => !historial.includes(index));

    // Elegimos una al azar de las disponibles
    const indiceAleatorioEnDisponibles = Math.floor(Math.random() * opcionesDisponibles.length);
    const mensajeSeleccionado = opcionesDisponibles[indiceAleatorioEnDisponibles];

    // Encontramos el índice real del mensaje en la lista original para guardarlo en el historial
    const indiceReal = listaTotal.indexOf(mensajeSeleccionado);
    historial.push(indiceReal);

    // Mostramos en el modal
    document.getElementById('textoVersiculo').innerText = `"${mensajeSeleccionado.texto}"`;
    document.getElementById('citaBiblica').innerText = mensajeSeleccionado.cita;
    document.getElementById('modalVersiculo').style.display = "block";
}

function cerrarModal() {
    document.getElementById('modalVersiculo').style.display = "none";
}

window.onclick = function(event) {
    let modal = document.getElementById('modalVersiculo');
    if (event.target == modal) cerrarModal();
}

window.onload = inicializarTarjetas;
