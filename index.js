const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;

app.use(express.json());

app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "index.html"));
});

app.get("/canciones", (req, res) => {
    const repertorio = JSON.parse(fs.readFileSync("repertorio.json", "utf8"));
    res.json(repertorio);
});


app.post("/canciones", (req, res) => {
    const nuevaCancion = req.body; 
    const repertorio = JSON.parse(fs.readFileSync("repertorio.json", "utf8"));
    
    repertorio.push(nuevaCancion);
    
    fs.writeFileSync("repertorio.json", JSON.stringify(repertorio, null, 2));
    res.send("Canción agregada con éxito");
});

app.put("/canciones/:id", (req, res) => {
    const { id } = req.params;
    const cancionEditada = req.body;
    const repertorio = JSON.parse(fs.readFileSync("repertorio.json", "utf8"));
    
    const index = repertorio.findIndex(c => c.id == id);
    
    if (index !== -1) {
        repertorio[index] = cancionEditada;
        fs.writeFileSync("repertorio.json", JSON.stringify(repertorio, null, 2));
        res.send("Canción modificada con éxito");
    } else {
        res.status(404).send("Canción no encontrada");
    }
});

app.delete("/canciones/:id", (req, res) => {
    const { id } = req.params;
    const repertorio = JSON.parse(fs.readFileSync("repertorio.json", "utf8"));
    
    const nuevoRepertorio = repertorio.filter(c => c.id != id);
    
    fs.writeFileSync("repertorio.json", JSON.stringify(nuevoRepertorio, null, 2));
    res.send("Canción eliminada con éxito");
});

// Levantar el servidor
app.listen(PORT, () => {
    console.log(`Servidor encendido en http://localhost:${PORT}`);
});