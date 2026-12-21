// Menú lateral
const menu = document.querySelector('.menu-lateral');
const btn = document.getElementById('btnMenu');

btn.addEventListener('click', () => {
    menu.classList.toggle('abierto');
});

menu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => menu.classList.remove('abierto'));
});

// Pausa video (solo en la página principal)
const video = document.getElementById('miVideo');
const btnPause = document.getElementById('btnPause');

if (video && btnPause) {
    const iconoPause = btnPause.querySelector('img');

    btnPause.addEventListener('click', () => {
        if (video.paused) {
            video.play();
            iconoPause.src = 'assets/icons/btnPause.svg';
        } else {
            video.pause();
            iconoPause.src = 'assets/icons/btnPlay.svg';
        }
    });
}

// Mostrar más alojamientos (solo en la página principal)
const btnMas = document.getElementById('btnMas');
const tarjetasExtra = document.querySelectorAll('.tarjeta-alojamiento.oculto');

if (btnMas) {
    btnMas.addEventListener('click', () => {
        tarjetasExtra.forEach((tarjeta) => tarjeta.classList.toggle('oculto'));
        btnMas.textContent = btnMas.textContent === 'Más' ? 'Menos' : 'Más';
    });
}

// Buscador (solo en la página principal)
const buscador = document.getElementById('buscador');
const sinResultados = document.getElementById('sinResultados');

if (buscador && sinResultados) {
    buscador.addEventListener('input', () => {
        const texto = buscador.value.toLowerCase().trim();
        const tarjetas = document.querySelectorAll('.tarjeta-alojamiento');
        let encontradas = 0;

        tarjetas.forEach((tarjeta) => {
            const nombre = tarjeta.querySelector('.nombre-villa').textContent.toLowerCase();

            if (texto === '') {
                tarjeta.classList.remove('filtrada');
            } else {
                tarjeta.classList.remove('oculto');
                const coincide = nombre.includes(texto);
                tarjeta.classList.toggle('filtrada', !coincide);
                if (coincide) encontradas++;
            }
        });

        sinResultados.hidden = !(texto !== '' && encontradas === 0);

        if (texto === '') {
            tarjetasExtra.forEach((tarjeta) => tarjeta.classList.add('oculto'));
            btnMas.textContent = 'Más';
            btnMas.style.display = '';
        } else {
            btnMas.style.display = 'none';
        }
    });

    buscador.addEventListener('keydown', (evento) => {
        if (evento.key === 'Enter') {
            document.getElementById('catalogo').scrollIntoView();
        }
    });
}

function vincularFechas(idEntrada, idSalida) {
    const entrada = document.getElementById(idEntrada);
    const salida = document.getElementById(idSalida);

    if (!entrada || !salida) return;

    const hoy = new Date().toLocaleDateString('en-CA');
    entrada.min = hoy;
    salida.min = hoy;

    entrada.addEventListener('change', () => {
        salida.min = entrada.value || hoy;

        if (salida.value && salida.value < salida.min) {
            salida.value = '';
        }
    });
}

vincularFechas('header-entrada', 'header-salida');
vincularFechas('llegada', 'salida');