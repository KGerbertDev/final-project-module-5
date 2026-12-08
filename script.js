const movieGrid = document.querySelector("#moviesGrid");
const sortSelect = document.querySelector("#sortSelect");
const searchForm = document.querySelector("#searchForm");
const searchInput = document.querySelector("#searchInput");
const resultsInfo = document.querySelector("#resultsInfo");
let movies = [];

const placeholder =
  "data:image/svg+xml," +
  encodeURIComponent(`
    <svg xmlns="http://www.w3.org/2000/svg" width="300" height="450">
      <rect width="100%" height="100%" fill="#ddd"/>
      <text x="50%" y="50%" text-anchor="middle" font-family="sans-serif"
            font-size="22" fill="#555">Image not available</text>
    </svg>
  `);


function renderMovies(list) {
  movieGrid.innerHTML = list
    .map(
      (movie) => `
        <div class="movie-card">
          <img
            class="movie-card__img"
            src="${movie.Poster !== "N/A" ? movie.Poster : placeholder}"
            alt="${movie.Title}"
          onerror="this.onerror=null; this.src='${placeholder.replace(/'/g, "%27")}';"
/>
          <h2 class="movie-card__title">${movie.Title}</h2>
          <p class="movie-card__year">${movie.Year}</p>
        </div>
      `
    )
    .join("");
}


function sortMovies() {
  const sorted = [...movies];

  if (sortSelect.value === "a-z") {
    sorted.sort((a, b) => a.Title.localeCompare(b.Title));
  } else if (sortSelect.value === "z-a") {
    sorted.sort((a, b) => b.Title.localeCompare(a.Title));
  } else if (sortSelect.value === "newest") {
    sorted.sort((a, b) => parseInt(b.Year) - parseInt(a.Year));
  } else if (sortSelect.value === "oldest") {
    sorted.sort((a, b) => parseInt(a.Year) - parseInt(b.Year));
  }

  renderMovies(sorted);
}


async function main(searchTerm = "marvel") {
  movieGrid.classList.add("movies__loading");
  movieGrid.innerHTML = `<i class="fas fa-spinner"></i>`;

  try {
    const response = await fetch(
      `https://www.omdbapi.com/?apikey=d42d320e&s=${encodeURIComponent(searchTerm)}`
    );
    const movieData = await response.json();

    if (movieData.Response === "False") {
      movieGrid.textContent = movieData.Error;
      return;
    }

    movies = movieData.Search;
    sortMovies();
  } catch (error) {
    console.error(error);
    movieGrid.textContent = "Couldn't load movies.";
  } finally {
    movieGrid.classList.remove("movies__loading");
  }
}

searchForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const term = searchInput.value.trim();
  if (!term) return;

  resultsInfo.lastChild.textContent = term;
  main(term);
});

sortSelect.addEventListener("change", sortMovies);
main();