const versiculos = [
    { texto: "Porque yo sé los planes que tengo para ustedes, planes de bien y no de mal, para darles un futuro y una esperanza.", referencia: "Jeremías 29:11" },
    { texto: "Todo lo puedo en Cristo que me fortalece.", referencia: "Filipenses 4:13" },
    { texto: "No temas, porque yo estoy contigo; no te desalientes, porque yo soy tu Dios.", referencia: "Isaías 41:10" },
    { texto: "Dios es nuestro amparo y fortaleza, nuestro pronto auxilio en las tribulaciones.", referencia: "Salmos 46:1" },
    { texto: "El amor nunca deja de ser.", referencia: "1 Corintios 13:8" },
    { texto: "Busca primero el reino de Dios y su justicia, y todo lo demás se te dará por añadidura.", referencia: "Mateo 6:33" },
    { texto: "Venid a mí todos los que estáis cansados y cargados, y yo os haré descansar.", referencia: "Mateo 11:28" },
    { texto: "El Señor es mi pastor; nada me faltará.", referencia: "Salmos 23:1" },
    { texto: "Confía en el Señor con todo tu corazón y no te apoyes en tu propia prudencia.", referencia: "Proverbios 3:5" },
    { texto: "En el principio creó Dios los cielos y la tierra.", referencia: "Génesis 1:1" },
    { texto: "Dios nos amó de tal manera que dio a su Hijo unigénito, para que todo el que cree en él no se pierda, sino que tenga vida eterna.", referencia: "Juan 3:16" },
    { texto: "La paz os dejo, mi paz os doy; yo no os la doy como el mundo la da.", referencia: "Juan 14:27" },
    { texto: "Ama al Señor tu Dios con todo tu corazón, con toda tu alma y con toda tu mente.", referencia: "Mateo 22:37" },
    { texto: "El que habita al abrigo del Altísimo morará bajo la sombra del Omnipotente.", referencia: "Salmos 91:1" },
    { texto: "Todo lo que hagáis, hacedlo con amor.", referencia: "1 Corintios 16:14" },
    { texto: "Bienaventurados los de limpio corazón, porque ellos verán a Dios.", referencia: "Mateo 5:8" },
    { texto: "Este es el día que hizo Jehová; nos gozaremos y alegraremos en él.", referencia: "Salmos 118:24" },
    { texto: "Vosotros sois la luz del mundo; una ciudad asentada sobre un monte no se puede esconder.", referencia: "Mateo 5:14" },
    { texto: "Cercano está Jehová a los quebrantados de corazón; y salva a los contritos de espíritu.", referencia: "Salmos 34:18" },
    { texto: "Porque por fe andamos, no por vista.", referencia: "2 Corintios 5:7" },
    { texto: "En el día que temo, yo en ti confío.", referencia: "Salmos 56:3" },
    { texto: "Dad gracias en todo; porque esta es la voluntad de Dios para con vosotros en Cristo Jesús.", referencia: "1 Tesalonicenses 5:18" },
    { texto: "Estad quietos, y conoced que yo soy Dios.", referencia: "Salmos 46:10" },
    { texto: "Porque ninguna cosa es imposible para Dios.", referencia: "Lucas 1:37" },
    { texto: "El que no ama, no conoce a Dios; porque Dios es amor.", referencia: "1 Juan 4:8" },
    { texto: "Orad sin cesar.", referencia: "1 Tesalonicenses 5:17" },
    { texto: "Bienaventurados los pacificadores, porque ellos serán llamados hijos de Dios.", referencia: "Mateo 5:9" },
    { texto: "Y no os conforméis a este siglo, sino transformaos por medio de la renovación de vuestro entendimiento.", referencia: "Romanos 12:2" },
    { texto: "Reconócelo en todos tus caminos, y él enderezará tus veredas.", referencia: "Proverbios 3:6" },
    { texto: "Alabad a Jehová, porque es bueno; porque para siempre es su misericordia.", referencia: "Salmos 136:1" }
];

function obtenerVersiculoDelDia() {
    const hoy = new Date();
    const diaDelAno = Math.floor((hoy - new Date(hoy.getFullYear(), 0, 0)) / (1000 * 60 * 60 * 24));
    const indice = diaDelAno % versiculos.length;
    return versiculos[indice];
}

function mostrarVersiculo() {
    const v = obtenerVersiculoDelDia();
    document.getElementById("versiculo").textContent = v.texto;
    document.getElementById("referencia").textContent = "— " + v.referencia;
}

function compartir() {
    const v = obtenerVersiculoDelDia();
    const texto = v.texto + "\n\n— " + v.referencia + "\n\nPrimera Luz ✨";
    
    if (navigator.share) {
        navigator.share({ title: "Primera Luz", text: texto });
    } else {
        navigator.clipboard.writeText(texto);
        alert("¡Versículo copiado! 🤍");
    }
}

function guardarFavorito() {
    const v = obtenerVersiculoDelDia();
    let favoritos = JSON.parse(localStorage.getItem('favoritos') || '[]');
    const yaExiste = favoritos.some(f => f.texto === v.texto);
    
    if (!yaExiste) {
        favoritos.push(v);
        localStorage.setItem('favoritos', JSON.stringify(favoritos));
        alert("¡Versículo guardado como favorito! ❤️");
    } else {
        alert("Este versículo ya está en tus favoritos 🤍");
    }
}

function verFavoritos() {
    document.getElementById("pantallaFavoritos").style.display = "block";
    const favoritos = JSON.parse(localStorage.getItem('favoritos') || '[]');
    const lista = document.getElementById("listaFavoritos");
    lista.innerHTML = "";
    
    if (favoritos.length === 0) {
        lista.innerHTML = "<p style='text-align:center;'>Todavía no tienes favoritos 🤍</p>";
    } else {
        favoritos.forEach(f => {
            lista.innerHTML += `
                <div class="favorito-item">
                    <p>${f.texto}</p>
                    <p style="margin-top:10px;">— ${f.referencia}</p>
                </div>
            `;
        });
    }
}

function cerrarFavoritos() {
    document.getElementById("pantallaFavoritos").style.display = "none";
}

// === FUNCIONES PARA CAMBIAR EL FONDO DE IMAGEN ===
function cambiarFondo(event) {
    const archivo = event.target.files[0];
    if (archivo) {
        const lector = new FileReader();
        lector.onload = function(e) {
            const imagenUrl = e.target.result;
            document.body.style.backgroundImage = `url(${imagenUrl})`;
            localStorage.setItem('fondoPersonalizado', imagenUrl);
            alert("¡Fondo cambiado! 🖼️✨");
        };
        lector.readAsDataURL(archivo);
    }
}

function quitarFondo() {
    localStorage.removeItem('fondoPersonalizado');
    document.body.style.backgroundImage = '';
    alert("Fondo restaurado al original 🤍");
}

function cargarFondoGuardado() {
    const fondoGuardado = localStorage.getItem('fondoPersonalizado');
    if (fondoGuardado) {
        document.body.style.backgroundImage = `url(${fondoGuardado})`;
    }
}

// Inicializar todo
mostrarVersiculo();
cargarFondoGuardado();