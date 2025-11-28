document.getElementById('btnBusca').addEventListener('click', function() {
    const searchQuery = document.getElementById('iBusca').value;
    if (searchQuery) {
        fetchMovies(searchQuery);
    } else {
        alert('Por favor, digite um título de filme.');
    }
});

function fetchMovies(query) {
    const apiKey = '4a3b711b'; // Chave da API OMDB
    const url = `http://www.omdbapi.com/?s=${query}&apikey=${apiKey}`;

    fetch(url)
        .then(response => response.json())
        .then(data => {
            if (data.Response === 'True') {
                displayMovies(data.Search);
            } else {
                alert('Nenhum filme encontrado.');
            }
        })
        .catch(error => console.error('Erro ao buscar filmes:', error));
}

function displayMovies(movies) {
    const movieList = document.getElementById('movieList');
    movieList.innerHTML = ''; // Limpar a lista antes de adicionar novos filmes

    movies.forEach(movie => {
        const movieElement = document.createElement('div');
        movieElement.className = 'movie';

        // Estrutura HTML com título em cima e pôster embaixo
        movieElement.innerHTML = `
            <div class="movie-details">
                <div class="movie-title">${movie.Title}</div>
                <div class="movie-year">${movie.Year}</div>
            </div>
            <img src="${movie.Poster !== 'N/A' ? movie.Poster : 'placeholder.jpg'}" alt="Poster do filme">
        `;

        movieList.appendChild(movieElement);
    });
}






