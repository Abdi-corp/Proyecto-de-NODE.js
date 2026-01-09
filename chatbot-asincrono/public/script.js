const chat = document.getElementById('chat');
const input = document.getElementById('mensaje');
const btn = document.getElementById('btnEnviar');

btn.addEventListener('click', enviarMensaje);
input.addEventListener('keypress', e => {
    if (e.key === 'Enter') enviarMensaje();
});

function crearMensaje(texto, tipo) {
    const div = document.createElement('div');
    div.classList.add('mensaje', tipo);
    div.textContent = texto;
    chat.appendChild(div);
    chat.scrollTop = chat.scrollHeight;
    return div;
}

async function enviarMensaje() {
    const mensaje = input.value.trim();
    if (!mensaje) return;

    crearMensaje(`Tú: ${mensaje}`, 'usuario');
    input.value = '';
    input.focus();

    const escribiendo = crearMensaje('Bot: escribiendo...', 'bot');

    try {
        const respuesta = await fetch('/chat', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ mensaje })
        });

        if (!respuesta.ok) {
            throw new Error('Error en el servidor');
        }

        const data = await respuesta.json();

        setTimeout(() => {
            escribiendo.textContent = `Bot: ${data.respuesta}`;
        }, 600);

    } catch (error) {
        escribiendo.textContent = 'Bot: ocurrió un error. Intenta de nuevo.';
        console.error(error);
    }
}
