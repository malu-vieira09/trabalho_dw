const loggedUser = JSON.parse(localStorage.getItem('loggedUser'));
if (!loggedUser) window.location.href = 'index.html';
else document.getElementById('user-welcome').innerText = `Olá, ${loggedUser.name}`;

document.getElementById('logout-btn').addEventListener('click', () => {
    localStorage.removeItem('loggedUser');
    window.location.href = 'index.html';
});

const API_KEY = '3c0b646c'; 

function saveSearchToHistory(term) {
    let history = JSON.parse(localStorage.getItem('searchHistory')) || [];
    if (!history.includes(term)) {
        history.unshift(term);
        history = history.slice(0, 5);
        localStorage.setItem('searchHistory', JSON.stringify(history));
        renderHistory();
    }
}

function renderHistory() {
    const historyList = document.getElementById('search-history-list');
    const history = JSON.parse(localStorage.getItem('searchHistory')) || [];
    if(history.length === 0) {
        historyList.innerHTML = '<em>Nenhuma busca recente.</em>';
        return;
    }
    historyList.innerHTML = history.map(term => `<span class="history-badge" data-search="${term}">${term}</span>`).join('');
    
    // Vincula evento de clique dinamicamente nas tags do histórico
    document.querySelectorAll('.history-badge').forEach(badge => {
        badge.addEventListener('click', (e) => {
            const term = e.target.getAttribute('data-search');
            document.getElementById('search-input').value = term;
            executeSearch(term);
        });
    });
}

async function executeSearch(query) {
    const container = document.getElementById('movies-container');
    container.innerHTML = '<p class="loading">Buscando na API OMDb...</p>';

    try {
        const response = await fetch(`https://www.omdbapi.com/?apikey=${API_KEY}&s=${encodeURIComponent(query)}`);
        const data = await response.json();

        if (data.Response === "True") {
            container.innerHTML = '';
            for (let item of data.Search.slice(0, 8)) {
                const poster = item.Poster !== "N/A" ? item.Poster : 'https://via.placeholder.com/300x450?text=Sem+Poster';
                
                container.innerHTML += `
                    <a href="details.html?id=${item.imdbID}" class="movie-card-link">
                        <div class="movie-card">
                            <img src="${poster}" alt="${item.Title}">
                            <div class="movie-info">
                                <h3>${item.Title}</h3>
                                <div class="movie-meta">
                                    <span class="year">${item.Year}</span>
                                    <span class="type-tag">${item.Type}</span>
                                </div>
                            </div>
                        </div>
                    </a>
                `;
            }
        } else {
            container.innerHTML = `<p class="error-msg">Nenhum resultado para "${query}".</p>`;
        }
    } catch (error) {
        container.innerHTML = '<p class="error-msg">Erro ao conectar com a API.</p>';
    }
}

document.getElementById('search-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const query = document.getElementById('search-input').value.trim();
    const errorDiv = document.getElementById('validation-error');
    
    if (query.length < 3) {
        errorDiv.innerText = "Por favor, digite pelo menos 3 caracteres para a busca.";
        errorDiv.classList.remove('hidden');
        return;
    }
    if (/[§@_!#$%^&*()<>?/\|}{~:]/.test(query)) {
        errorDiv.innerText = "A busca não deve conter caracteres especiais inválidos.";
        errorDiv.classList.remove('hidden');
        return;
    }
    
    errorDiv.classList.add('hidden');
    saveSearchToHistory(query);
    executeSearch(query);
});

// Inicialização
renderHistory();