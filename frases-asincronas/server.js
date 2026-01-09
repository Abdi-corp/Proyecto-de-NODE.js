const express = require('express');
const fs = require('fs');

const app = express();
const PORT = 4000;

app.use(express.static('public'));

app.get('/frase', (req, res) => {
    setTimeout(() => {
        fs.readFile('./frases.json', 'utf8', (err, data) => {
            if (err) {
                res.status(500).json({ error: 'No se pudieron cargar las frases' });
            } else {
                const frases = JSON.parse(data);
                const index = Math.floor(Math.random() * frases.length);
                res.json({ frase: frases[index] });
            }
        });
    }, 2000);
});

app.listen(PORT, () => {
    console.log(`Servidor activo en http://localhost:${PORT}`);
});
