const btn = document.getElementById('btnFrase');
const resultado = document.getElementById('resultado');

function obtenerFraseCallback(callback, errorCallback) {
    setTimeout(() => {
        fetch('/frase')
            .then(res => res.json())
            .then(data => callback(data.frase))
            .catch(error => errorCallback(error));
    }, 2000); 
}

function obtenerFrase() {
    return new Promise((resolve, reject) => {
        obtenerFraseCallback(resolve, reject);
    });
}

btn.addEventListener('click', () => {
    resultado.textContent = 'Cargando frase...';

    obtenerFrase()
        .then(frase => {
            resultado.textContent = frase;
        })
        .catch(() => {
            resultado.textContent = 'Error al cargar la frase';
        });
})
