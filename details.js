const loggedUser = JSON.parse(localStorage.getItem('loggedUser'));
if (!loggedUser) window.location.href = 'index.html';
else document.getElementById('user-welcome').innerText = `Olá, ${loggedUser.name}`;

document.getElementById('logout-btn').addEventListener('click', () => {
    localStorage.removeItem('loggedUser');
    window.location.href = 'index.html';
});

const API_KEY = '3c0b646c'; 
const urlParams = new URLSearchParams(window.location.search);
const movieId = urlParams.get('id');

async function fetchMovieDetails() {
    const container = document.getElementById('details-container');
    if (!movieId) {
        container.innerHTML = '<p class="error-msg">Filme inválido.</p>';
        return;
    }

    try {
        const response = await fetch(`https://www.omdbapi.com/?apikey=${API_KEY}&i=${movieId}&plot=full`);
        const movie = await response.json();

        if (movie.Response === "True") {
            const poster = movie.Poster !== "N/A" ? movie.Poster : 'https://via.placeholder.com/400x600?text=Sem+Poster';
            
            container.innerHTML = `
                <div class="details-wrapper">
                    <div class="details-poster">
                        <img src="${poster}" alt="${movie.Title}">
                    </div>
                    <div class="details-info">
                        <span class="details-type">${movie.Type.toUpperCase()}</span>
                        <h2>${movie.Title}</h2>
                        
                        <div class="details-meta-tags">
                            <span class="tag-meta">📅 Ano: ${movie.Year}</span>
                            <span class="tag-meta">⏱️ Duração: ${movie.Runtime}</span>
                            <span class="tag-rating">⭐ Nota IMDb: ${movie.imdbRating} / 10</span>
                        </div>

                        <div class="details-genres">
                            ${movie.Genre.split(',').map(g => `<span class="genre-badge">${g.trim()}</span>`).join('')}
                        </div>

                        <div class="details-block">
                            <h3>Sinopse Completa</h3>
                            <p class="full-plot">${movie.Plot !== "N/A" ? movie.Plot : 'Sinopse indisponível.'}</p>
                        </div>

                        <div class="details-grid-specs">
                            <div class="spec-item"><strong>Direção:</strong> ${movie.Director}</div>
                            <div class="spec-item"><strong>Atores:</strong> ${movie.Actors}</div>
                            <div class="spec-item"><strong>Prêmios:</strong> ${movie.Awards}</div>
                            <div class="spec-item"><strong>País:</strong> ${movie.Country}</div>
                            <div class="spec-item"><strong>Lançamento:</strong> ${movie.Released}</div>
                        </div>
                    </div>
                </div>
            `;
        } else {
            container.innerHTML = '<p class="error-msg">Filme não encontrado.</p>';
        }
    } catch (error) {
        container.innerHTML = '<p class="error-msg">Erro de conexão.</p>';
    }
}

fetchMovieDetails();