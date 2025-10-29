import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import SweetAlert2 from 'sweetalert2';
import '../dist/public/css/main.css';


const bloqueTexto = document.getElementById('bloque-texto');
const inputPalabra = document.getElementById('in_palabra');
const botonBuscar = document.getElementById('btn_buscar');
const resultado = document.getElementById('resultado');
const botonLimpiar = document.getElementById('btn_limpiar');
const contadorCoincidencias = document.getElementById('contador-coincidencias'); // <-- NUEVO
const inputReemplazo = document.getElementById('in_reemplazo');
const botonReemplazar = document.getElementById('btn_reemplazar');


botonBuscar.addEventListener('click', () => {
    const frase = bloqueTexto.value;
    const palabra = inputPalabra.value;

    if (frase === '' || palabra === '') {
        SweetAlert2.fire({
            icon: 'error',
            title: 'Error',
            text: 'Por favor, ingresa una frase y una palabra para buscar.',
        });
        return;
    }

    // Escapar caracteres especiales de la palabra para usar en RegExp
    const escapeRegExp = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const palabraEsc = escapeRegExp(palabra);
    const regex = new RegExp(`(${palabraEsc})`, 'gi');

    const matches = frase.match(new RegExp(palabraEsc, 'gi'));
    const numeroCoincidencias = matches ? matches.length : 0;

    contadorCoincidencias.textContent = numeroCoincidencias;
   

  
    const fraseRemarcada = frase.replace(regex, '<mark>$1</mark>');
    resultado.innerHTML = fraseRemarcada;
});

// Función para escapar HTML (evitar inyección cuando se muestra texto de reemplazo)
function escapeHtml(str) {
    return str.replace(/&/g, '&amp;')
              .replace(/</g, '&lt;')
              .replace(/>/g, '&gt;')
              .replace(/"/g, '&quot;')
              .replace(/'/g, '&#039;');
}

botonReemplazar.addEventListener('click', () => {
    const frase = bloqueTexto.value;
    const palabra = inputPalabra.value;
    const reemplazo = inputReemplazo.value;

    if (frase === '' || palabra === '' || reemplazo === '') {
        SweetAlert2.fire({
            icon: 'error',
            title: 'Error',
            text: 'Por favor, ingresa el texto, la palabra a buscar y el texto de reemplazo.',
        });
        return;
    }

    const escapeRegExp = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const palabraEsc = escapeRegExp(palabra);
    const regex = new RegExp(`(${palabraEsc})`, 'gi');

    const matches = frase.match(new RegExp(palabraEsc, 'gi'));
    const numeroCoincidencias = matches ? matches.length : 0;

    // Reemplazamos cada coincidencia por el texto de reemplazo (escapado) y lo marcamos
    const safeReplacement = (match) => `<mark>${escapeHtml(reemplazo)}</mark>`;
    const fraseReemplazada = frase.replace(regex, safeReplacement);

    resultado.innerHTML = fraseReemplazada;
    contadorCoincidencias.textContent = numeroCoincidencias;
});

const limpiarResultado = () => {
    resultado.innerHTML = '<p class="text-muted">Aquí aparecerá el texto con la palabra resaltada.</p>';
    contadorCoincidencias.textContent = '0'; 
    if (inputReemplazo) inputReemplazo.value = '';
};

inputPalabra.addEventListener('input', limpiarResultado);
bloqueTexto.addEventListener('input', limpiarResultado);

if (inputReemplazo) {
    inputReemplazo.addEventListener('input', () => {
        // no limpiar contador, sólo limpiar la vista hasta que se ejecute una acción
        resultado.innerHTML = '<p class="text-muted">Aquí aparecerá el texto con la palabra resaltada o reemplazada.</p>';
    });
}


botonLimpiar.addEventListener('click', () => {
    bloqueTexto.value = '';
    inputPalabra.value = '';
    limpiarResultado(); 
});


inputPalabra.addEventListener('keypress', (event) => {
    if (event.key === 'Enter') {
        event.preventDefault();
        botonBuscar.click();
    }
});


bloqueTexto.addEventListener('keypress', (event) => {
    if (event.key === 'Enter' && !event.shiftKey) {
        event.preventDefault();
        botonBuscar.click();
    }
});