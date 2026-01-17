const express = require('express');
const app = express();

const PORT = 3000;

app.use(express.json());

// GET para simular respuesta con retraso aleatorio
app.get('/api/hello', (req, res) => {
    setTimeout(() => {
        res.json({ message: 'Hello, World' });
    }, Math.random() * 500)
})

//POST para recibir datos y responder con lo recibido
app.post('/api/data', (req, res) => {
    const data = req.body;
    setTimeout(() => {
        res.status(201).json({ recived: data })
    }, Math.random() * 800)
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
})