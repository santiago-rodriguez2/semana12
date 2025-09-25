document.addEventListener('DOMContentLoaded', () => {

    let moviesData = [];

    fetch('https://japceibal.github.io/japflix_api/movies-data.json')
        .then(response => response.json())
        .then(data => moviesData = data)
        .catch(error => console.error('Error:', error));

    const buscador = document.getElementById('inputBuscar');
    const buttonBuscar = document.getElementById('btnBuscar');
    const listaMovies = document.getElementById('lista');

    function showStars(voteAverage) {
        const stars = Math.round(voteAverage / 2);
        let starHTML = '';
        for (let i = 0; i < 5; i++) {
            if (i < stars) {
                starHTML += '<span class="fa fa-star checked" style="color: gold;"></span>';
            } else {
                starHTML += '<span class="fa fa-star" style="color: gray;"></span>';
            }
        }
        return starHTML;
    }

    function datosMovie(movie) {
        const modalId = `movieModal-${movie.id}`;
        const existingModal = document.getElementById(modalId);

        if (existingModal) {
            new bootstrap.Offcanvas(existingModal).show();
            return;
        }

        const generos = movie.genres.map(g => g.name).join(', ');
        const añoRelease = movie.release_date ? new Date(movie.release_date).getFullYear() : 'N/A';
        const duracion = movie.runtime ? `${movie.runtime} min` : 'N/A';
        const presupuesto = movie.budget ? `$${movie.budget.toLocaleString()}` : 'N/A';
        const ganancia = movie.revenue ? `$${movie.revenue.toLocaleString()}` : 'N/A';
        const stars = showStars(movie.vote_average);

        const offcanvasHTML = `
            <div class="offcanvas offcanvas-top" tabindex="-1" id="${modalId}" aria-labelledby="offcanvasLabel-${movie.id}">
                <div class="offcanvas-header">
                    <h5 id="offcanvasLabel-${movie.id}">${movie.title}</h5>
                    <button type="button" class="btn-close text-reset" data-bs-dismiss="offcanvas"></button>
                </div>
                <div class="offcanvas-body">
                    <p>${movie.overview}</p>
                    <p><strong>Géneros:</strong> ${generos}</p>
                    <p><strong>Calificación:</strong> ${stars}</p>
                    <div class="dropdown mt-2">
                        <button class="btn btn-secondary dropdown-toggle" type="button" data-bs-toggle="dropdown">
                            Más
                        </button>
                        <ul class="dropdown-menu">
                            <li><span class="dropdown-item"><strong>Año:</strong> ${añoRelease}</span></li>
                            <li><span class="dropdown-item"><strong>Duración:</strong> ${duracion}</span></li>
                            <li><span class="dropdown-item"><strong>Presupuesto:</strong> ${presupuesto}</span></li>
                            <li><span class="dropdown-item"><strong>Ganancia:</strong> ${ganancia}</span></li>
                        </ul>
                    </div>
                </div>
            </div>
        `;
        document.body.insertAdjacentHTML('beforeend', offcanvasHTML);
        new bootstrap.Offcanvas(document.getElementById(modalId)).show();
    }

    buttonBuscar.addEventListener('click', () => {
        const query = buscador.value.toLowerCase();
        listaMovies.innerHTML = '';

        if (!query) return;

        const filteredMovies = moviesData.filter(movie => {
            const titleMatch = movie.title.toLowerCase().includes(query);
            const taglineMatch = movie.tagline.toLowerCase().includes(query);
            const overviewMatch = movie.overview.toLowerCase().includes(query);
            const genresMatch = movie.genres.some(g => g.name.toLowerCase().includes(query));
            return titleMatch || taglineMatch || overviewMatch || genresMatch;
        });

        if (filteredMovies.length === 0) {
            listaMovies.innerHTML = '<li class="list-group-item text-white bg-secondary">No se encontraron películas.</li>';
            return;
        }

        filteredMovies.forEach(movie => {
            const li = document.createElement('li');
            li.classList.add('list-group-item', 'bg-dark', 'text-white', 'd-flex', 'justify-content-between', 'align-items-center');
            li.innerHTML = `
                <div>
                    <h4>${movie.title}</h4>
                    <p class="text-muted">${movie.tagline}</p>
                </div>
                <div>
                    ${showStars(movie.vote_average)}
                </div>
            `;
            li.addEventListener('click', () => datosMovie(movie));
            listaMovies.appendChild(li);
        });
    });

});