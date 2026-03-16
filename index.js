const express = require("express");
const app = express();

app.use(express.json());

const filmes = [
    {
        id: 1,
        title: "Oppenheimer",
        genre: "Drama",
        description: "A história do físico J. Robert Oppenheimer e o desenvolvimento da bomba atômica.",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTcBffyvpqZeBv5YhyEgxspNcLqXHH8grBwbQ&s",
        releaseYear: 2023
    },
]

const series = [
    {
        id: 1,
        title: "Breaking Bad",
        genre: "Drama",
        description: "Walter White é um modesto professor de química do ensino médio. Quando descobre que tem câncer terminal, ele precisa encontrar uma maneira de garantir o bem-estar da família e toma uma decisão drástica: produzir e comercializar metanfetamina.",
        image: "https://m.media-amazon.com/images/M/MV5BMzU5ZGYzNmQtMTdhYy00OGRiLTg0NmQtYjVjNzliZTg1ZGE4XkEyXkFqcGc@._V1_.jpg",
        releaseYear: 2008
    }
]

// Listar todos os filmes (e filtrar por gênero se houver quero)
app.get("/filmes", function (req, res) {

    const genre = req.query.genre

    if (!genre) {
        return res.json(filmes)
    }

    const filmesComFiltro = filmes.filter(f =>
        f.genre.toLowerCase().includes(genre.toLowerCase())
    )

    res.json(filmesComFiltro)

})



// criar novo filme
app.post("/filmes", function (req, res) {

    const tituloNovo = req.body.title
    const descricaoNovo = req.body.description
    const imagemNovo = req.body.image
    const generoNovo = req.body.genre
    const anoNovo = req.body.releaseYear

    if (!tituloNovo || !descricaoNovo || !imagemNovo || !generoNovo || !anoNovo) {
        return res.status(400).json("todos os campos são obrigatórios")
    }

    if (tituloNovo.length <= 1) {
        return res.status(400).json(" título deve ter mais de 1 caractere")
    }

    const filmeNovo = {
        id: 2,
        title: tituloNovo,
        description: descricaoNovo,
        image: imagemNovo,
        genre: generoNovo,
        releaseYear: anoNovo
    }

    filmes.push(filmeNovo)

    return res.status(201).json(filmeNovo)
})



// buscar filme por id
app.get("/filmes/:id", function (req, res) {

    const id = parseInt(req.params.id)

    const filme = filmes.find(f => f.id == id)

    if (!filme) {
        return res.status(404).json("filme não encontrado")
    }

    return res.json(filme)
})



// listar series (com filtro por gênero)
app.get("/series", function (req, res) {

    const genre = req.query.genre

    if (!genre) {
        return res.json(series)
    }

    const serieComFiltro = series.filter(s =>
        s.genre.toLowerCase().includes(genre.toLowerCase())
    )

    return res.json(serieComFiltro)
})



// criar nova série
app.post("/series", function (req, res) {


    const tituloNovo = req.body.title
    const descricaoNovo = req.body.description
    const imagemNovo = req.body.image
    const generoNovo = req.body.genre
    const anoNovo = req.body.releaseYear

    if (!tituloNovo || !descricaoNovo || !imagemNovo || !generoNovo || !anoNovo) {
        return res.status(400).json("todos os campos são obrigatórios")
    }

    if (tituloNovo.length <= 1) {
        return res.status(400).json(" título deve ter mais de 1 caractere")
    }


    const novaSerie = {
        id: 2,
        title: tituloNovo,
        description: descricaoNovo,
        image: imagemNovo,
        genre: generoNovo,
        releaseYear: anoNovo
    }

    series.push(novaSerie)

    return res.status(201).json(novaSerie)
})




// buscar serie por id
app.get("/series/:id", function (req, res) {

    const id = parseInt(req.params.id)

    const serie = series.find(s => s.id == id)

    if (!serie) {
        return res.status(404).json("série não encontrada")
    }

    return res.json(serie)
})


 
app.listen(3000, () => {
    console.log("Servidor rodando em http://localhost:3000")
})