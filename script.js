const apiKey = "b11e8eb264c60250c9f93db47880dde0";

const searchBtn = document.getElementById("search-btn");
const movieInput = document.getElementById("movie-input");

searchBtn.addEventListener("click", searchMovie);

movieInput.addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
        searchMovie();
    }
});

async function searchMovie() {

    const movieName = movieInput.value.trim();

    if (movieName === "") {
        alert("Please enter a movie name");
        return;
    }

    const url = `https://api.themoviedb.org/3/search/movie?api_key=${apiKey}&query=${encodeURIComponent(movieName)}`;

    try {
        document.getElementById("title").innerText = "Loading...";
        document.getElementById("result").style.display = "block";
        const response = await fetch(url);
        const data = await response.json();

        if (data.results.length === 0) {
            document.getElementById("title").innerText = "Movie not found";
            document.getElementById("rating").innerText = "--";
            document.getElementById("release-date").innerText = "";
            document.getElementById("overview").innerText =
            "Please search another movie.";
            return;
        }

        const movie = data.results[0];

        document.getElementById("title").innerText = movie.title;

        document.getElementById("rating").innerText =
            movie.vote_average.toFixed(1);

        document.getElementById("release-date").innerText =
            "Release: " + movie.release_date;

        document.getElementById("overview").innerText =
            movie.overview || "No description available.";

        document.getElementById("poster").src =
            movie.poster_path
                ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
                : "https://via.placeholder.com/300x450?text=No+Image";

    } catch (error) {

        console.log(error);
        alert("Something went wrong.");

    }

}