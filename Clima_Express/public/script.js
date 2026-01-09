const btnBuscar = document.getElementById('btnBuscar');
const resultado = document.getElementById('resultado');
const inputCiudad = document.getElementById('ciudad');

const API_KEY = '12fe0582aa40410b9b920058251612';

btnBuscar.addEventListener('click', buscarClima);
inputCiudad.addEventListener('keypress', e => {
    if (e.key === 'Enter') buscarClima();
});

function buscarClima() {
    const ciudad = inputCiudad.value.trim();
    if (!ciudad) {
        mostrarError('Debes escribir una ciudad');
        return;
    }
    obtenerClima(ciudad);
}

async function obtenerClima(ciudadInput) {
    try {
        mostrarCargando();

        const query = normalizarCiudad(ciudadInput);

        const response = await fetch(
            `https://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${query}&lang=es`
        );

        if (!response.ok) {
            throw new Error('No se pudo obtener información climática');
        }

        const data = await response.json();
        if (data.error) throw new Error(data.error.message);

        mostrarClima(data);

    } catch (error) {
        mostrarError(error.message);
    }
}

function normalizarCiudad(ciudad) {
    const nombre = ciudad.toLowerCase().trim();
    const ciudadesRD = {
        'constanza': '18.9092,-70.7449',
        'jarabacoa': '19.1167,-70.6333',
        'santiago': 'Santiago de los Caballeros,DO',
        'santo domingo': 'Santo Domingo,DO'
    };
    return ciudadesRD[nombre] || ciudad;
}

function mostrarCargando() {
    resultado.innerHTML = `<p class="cargando">Cargando clima...</p>`;
}

function mostrarError(mensaje) {
    resultado.innerHTML = `<p class="error">${mensaje}</p>`;
}

function mostrarClima(data) {
    resultado.innerHTML = `
        <div class="clima-card">

            <header class="clima-header">
                <h2>${data.location.name}, ${data.location.country}</h2>
                <p>${data.location.localtime}</p>
            </header>

            <div class="clima-principal">
                <img src="https:${data.current.condition.icon}" alt="Icono del clima">
                <div>
                    <p class="temperatura">${Math.round(data.current.temp_c)}°C</p>
                    <p class="estado">${data.current.condition.text}</p>
                </div>
            </div>

            <div class="clima-secundario">
                <div><strong>Sensación</strong><span>${Math.round(data.current.feelslike_c)}°C</span></div>
                <div><strong>Humedad</strong><span>${data.current.humidity}%</span></div>
                <div><strong>Presión</strong><span>${data.current.pressure_mb} mb</span></div>
                <div><strong>Viento</strong><span>${data.current.wind_kph} km/h</span></div>
                <div><strong>Dirección</strong><span>${data.current.wind_dir}</span></div>
                <div><strong>Ráfagas</strong><span>${data.current.gust_kph} km/h</span></div>
                <div><strong>UV</strong><span>${data.current.uv}</span></div>
                <div><strong>Visibilidad</strong><span>${data.current.vis_km} km</span></div>
                <div><strong>Nubosidad</strong><span>${data.current.cloud}%</span></div>
                <div><strong>Precipitación</strong><span>${data.current.precip_mm} mm</span></div>
                <div><strong>Día / Noche</strong><span>${data.current.is_day ? 'Día' : 'Noche'}</span></div>
                <div><strong>Lat / Lon</strong><span>${data.location.lat}, ${data.location.lon}</span></div>
            </div>

        </div>
    `;
}
