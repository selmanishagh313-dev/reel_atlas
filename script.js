const themeToggle = document.getElementById("theme-toggle");

themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("light");

    const isLight = document.body.classList.contains("light");

    themeToggle.textContent = isLight ? "☾" : "☀";
});

const searchForm = document.getElementById("search-form");
const searchInput = document.getElementById("search-input");
const searchResults = document.getElementById("search-results");

searchForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const query = searchInput.value.trim().toLowerCase();

    searchResults.replaceChildren();

    if (!query) return;

    const results = movies.filter((item) =>
        item.title.toLowerCase().includes(query) ||
        item.titleAr.includes(query) ||
        item.genre.toLowerCase().includes(query)
    );

    if (results.length === 0) {
        searchResults.textContent = "لم نعثر على نتائج.";
        return;
    }

    results.forEach((item) => {
        const card = document.createElement("article");
        const title = document.createElement("h3");
        const info = document.createElement("p");
        const description = document.createElement("p");

        card.className = "movie-card";

        title.textContent = `${item.titleAr} — ${item.title}`;
        info.textContent = `${item.year} | ${item.genre} | ⭐ ${item.rating}`;
        description.textContent = item.description;

        card.append(title, info, description);
        searchResults.appendChild(card);
    });
});
