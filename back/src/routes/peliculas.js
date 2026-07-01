const express = require('express');
const router = express.Router();

let peliculas = [
    {
        id: 1,
        titulo: 'Interstellar',
        anio: 2014,
        genero: 'Ciencia ficción',
        estrellas: 5,
        descripcion: 'Un grupo de astronautas viaja a través de un agujero de gusano en busca de un nuevo hogar para la humanidad.',
        imagen: 'Interestelar.jpg',
        etiquetas: ['espacio', 'drama'],
        duracion: '2 Horas'
    },
    {
        id: 2,
        titulo: 'Coco',
        anio: 2017,
        genero: 'Animación',
        estrellas: 5,
        descripcion: 'Un niño mexicano viaja a la Tierra de los Muertos para descubrir la verdad sobre su familia y la música.',
        imagen: 'coco.jpeg',
        etiquetas: ['familiar', 'musical'],
        duracion: '2 Horas'
    },
    {
        id: 3,
        titulo: 'Mad Max: Fury Road',
        anio: 2015,
        genero: 'Acción',
        estrellas: 4,
        descripcion: 'En un desierto post-apocalíptico, Furiosa y Max luchan por escapar de un tirano y sus seguidores.',
        imagen: 'madmax.jpg',
        etiquetas: ['accion', 'distopia'],
        duracion: '1.5 Horas'
    },
    {
        id: 4,
        titulo: 'Your Name',
        anio: 2016,
        genero: 'Anime',
        estrellas: 5,
        descripcion: 'Dos adolescentes descubren que están intercambiando cuerpos misteriosamente y deben encontrarse.',
        imagen: 'your name.jpg',
        etiquetas: ['romance', 'fantasia'],
        duracion: 'nose cuantas Horas'
    },
    {
        id: 5,
        titulo: 'Ghostbusters: Frozen Empire',
        anio: 2021,
        genero: 'Ciencia Ficcion',
        estrellas: 5,
        descripcion: 'GhostBusters En esta pele, despiertan a un demonio que congela toda nueva york, y hay un tipo que maneja el fuego.',
        imagen: 'Ghostbusters frozen empire poster.jpg',
        etiquetas: ['Aventura', 'Fantasia'],
        duracion: '2 Horas'
    },
    {
        id: 6,
        titulo: 'Codigo Enigma',
        anio: 2014,
        genero: 'Historia',
        estrellas: 5,
        descripcion: 'No me acuerdo de la descripcion, solo se que se trata de allan Turing y crea una maquina en la guerra',
        imagen: 'codigo enigma poster.jpg',
        etiquetas: ['Biografia', 'Historia'],
        duracion: '1 y algo de Horas'
    },
];

// GET /peliculas
router.get('/', (req, res) => {
    res.json(peliculas);
});

// GET /peliculas/:id
router.get('/:id', (req, res) => {
    const pelicula = peliculas.find(p => p.id === parseInt(req.params.id));
    if (!pelicula) return res.status(404).json({ error: 'Película no encontrada' });
    res.json(pelicula);
});

// POST /peliculas
router.post('/', (req, res) => {
    const { titulo, anio, genero, estrellas, descripcion, imagen, etiquetas, duracion } = req.body;
    const nuevoId = peliculas.length > 0
        ? peliculas[peliculas.length - 1].id + 1
        : 1;
    const nuevaPelicula = {
        id: nuevoId,
        titulo,
        anio,
        genero,
        estrellas: estrellas || 0,
        descripcion: descripcion || '',
        imagen: imagen || '',
        etiquetas: etiquetas || [],
        duracion,
    };
    peliculas.push(nuevaPelicula);
    res.status(201).json(nuevaPelicula);
});

// PUT /peliculas/:id
router.put('/:id', (req, res) => {
    const pelicula = peliculas.find(p => p.id === parseInt(req.params.id));
    if (!pelicula) return res.status(404).json({ error: 'Película no encontrada' });
    const { titulo, anio, genero, estrellas, descripcion, imagen, etiquetas, duracion } = req.body;
    if (titulo !== undefined) pelicula.titulo = titulo;
    if (anio !== undefined) pelicula.anio = anio;
    if (genero !== undefined) pelicula.genero = genero;
    if (estrellas !== undefined) pelicula.estrellas = estrellas;
    if (descripcion !== undefined) pelicula.descripcion = descripcion;
    if (imagen !== undefined) pelicula.imagen = imagen;
    if (etiquetas !== undefined) pelicula.etiquetas = etiquetas;
    if (duracion !== undefined) pelicula.duracion = duracion;
    res.json(pelicula);
});

// DELETE /peliculas/:id
router.delete('/:id', (req, res) => {
    const index = peliculas.findIndex(p => p.id === parseInt(req.params.id));
    if (index === -1) return res.status(404).json({ error: 'Película no encontrada' });
    const eliminada = peliculas.splice(index, 1)[0];
    res.json({ mensaje: 'Película eliminada', pelicula: eliminada });
});

module.exports = router;