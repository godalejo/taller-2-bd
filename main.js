function getMovies() {
    console.log("Searching for movies...");
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log("Movies obtained");
            const movies = [ 
                { id: 1, title: "InceptiOn", genre: "Sci-Fi", watched: false, releaseYear: 2010 }, 
                { id: 2, title: "The WhAle", genre: "Drama", watched: true, releaseYear: 2022 }, 
                { id: 3, title: "ThE Shinning", genre: "Terror", watched: false, releaseYear: 1980 }, 
                { id: 4, title: "AmAdeUs", genre: "Drama", watched: false, releaseYear: 1984 }, 
                { id: 5, title: "ThEre WilL Be blooD", genre: "Drama", watched: true, releaseYear: 2007 } 
            ];
            resolve(movies);
        }, 1500);
    });
}

function formatTitle(title) {
    const lowerCaseTitle = title.toLowerCase();
    return lowerCaseTitle.charAt(0).toUpperCase() + lowerCaseTitle.slice(1);
}

function buildMovieCard(movie) {
    const cardReference = document.createElement('div');
    cardReference.className = 'movie-card';
    
    if (movie.watched) {
        cardReference.classList.add('watched-card');
    }

    const titleElement = document.createElement('h2');
    titleElement.textContent = `${movie.title} (${movie.type})`;

    const infoElement = document.createElement('p');
    infoElement.textContent = `Genre: ${movie.genre} | Year: ${movie.releaseYear}`;

    const statusElement = document.createElement('p');
    statusElement.textContent = movie.watched ? "Status: Watched" : "Status: Pending";

    const buttonReference = document.createElement('button');
    buttonReference.textContent = "Mark as watched";
    buttonReference.disabled = movie.watched;

    buttonReference.addEventListener("click", () => {
        movie.watched = true;
        cardReference.classList.add('watched-card');
        statusElement.textContent = "Status: Watched";
        buttonReference.disabled = true;
        console.log("Movie updated", movie);
    });

    cardReference.appendChild(titleElement);
    cardReference.appendChild(infoElement);
    cardReference.appendChild(statusElement);
    cardReference.appendChild(buttonReference);

    return cardReference;
}

async function initApp() {
    console.log("Process started");
    const containerReference = document.getElementById('movie-container');

    try {
        const rawMovies = await getMovies();

        const movieElements = rawMovies.map((movie) => {
            movie.title = formatTitle(movie.title);
            movie.type = movie.releaseYear < 2000 ? "Classic" : "Modern";
            
            return buildMovieCard(movie);
        });

        movieElements.forEach((htmlElement) => {
            containerReference.appendChild(htmlElement);
        });

    } catch (error) {
        console.error("An error occurred: ", error);
    } finally {
        console.log("Process finished");
    }
}

initApp();