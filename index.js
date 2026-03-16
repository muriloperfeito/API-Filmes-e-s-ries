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
    {
        id: 2,
        title: "Monster High",
        genre: "Animação",
        description: "As aventuras dos filhos dos monstros mais famosos do mundo.",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTcBffyvpqZeBv5YhyEgxspNcLqXHH8grBwbQ&s",
        releaseYear: 2010
    },
    {
        id: 3,
        title: "Barbie",
        genre: "Comédia",
        description: "Barbie parte para o mundo real em busca da verdadeira felicidade.",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTcBffyvpqZeBv5YhyEgxspNcLqXHH8grBwbQ&s",
        releaseYear: 2023
    },
    {
        id: 4,
        title: "Interestelar",
        genre: "Ficção Científica",
        description: "Uma equipe de exploradores viaja através de um buraco de minhoca no espaço para garantir a sobrevivência da humanidade.",
        image: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlSbp9D.jpg",
        releaseYear: 2014
    }
];

// Listar todos os filmes (e filtrar por gênero se houver quero)
app.get("/filmes", (req, res) => {
    const { genre } = req.query;
    
    if (genre) {
        const filtrados = filmes.filter(f => f.genre.toLowerCase() === genre.toLowerCase());
        return res.json(filtrados);
    }

    return res.json(filmes);
});

app.listen(3000, () => {
    console.log("🚀 Servidor rodando em http://localhost:3000");
});