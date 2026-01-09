const express = require('express');
const fs = require('fs');

const app = express();
const PORT = 5000;

app.use(express.static('public'));
app.use(express.json());

app.post('/chat', (req, res) => {
    const mensajeUsuario = req.body.mensaje.toLowerCase();

    setTimeout(() => {
        fs.readFile('./respuestas.json', 'utf8', (err, data) => {
            if (err) {
                res.json({ respuesta: 'Error del bot' });
                return;
            }

            const respuestas = JSON.parse(data);
            const respuestaBot =
                respuestas[mensajeUsuario] || respuestas.default;

            res.json({ respuesta: respuestaBot });
        });
    }, 2000); 
});

app.listen(PORT, () => {
    console.log(`ChatBot activo en http://localhost:${PORT}`);
});
