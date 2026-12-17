
console.log("JavaScript is connected!");

const decades = [
    { Show: "The Bugs Bunny Show", Type: "Original Series", Year: "1970s" },
    { Show: "The Bugs Bunny/Road Runner Show", Type: "Coappearance", Year: "1980s" },
    { Show: "Bugs Bunny and Tweety Show", Type: "Anniversary Show", Year: "1990s" },
    { Show: "Merrie Melodies", Type: "Long-running syndicate", Year: "2000s" },
];

function findTitleMatches(searchTitle) {
    const results = [];
    const normalizedSearch = searchTitle.trim().toLowerCase();

    for (const decade of decades) {
        const normalizedTitle = decade.Show.trim().toLowerCase();

        if (normalizedSearch === "" || normalizedTitle.includes(normalizedSearch)) {
            results.push(decade);
        }
    }

    return results;
}

function renderDecades(results) {
    const list = document.getElementById("decade-list");
    list.replaceChildren();

    for (const decade of results) {
        const li = document.createElement("li");
        li.textContent = `${decade.Show}, ${decade.Type}, ${decade.Year}`;
        list.appendChild(li);
    }
}

const form = document.getElementById("decade-search-form");
const searchInput = document.getElementById("decade-search");
const resultsStatus = document.getElementById("results-status");

function handleSubmit(event) {
    event.preventDefault();

    const results = findTitleMatches(searchInput.value);
    renderDecades(results);

    if (results.length === 0) {
        resultsStatus.textContent = "No results found.";
    } else {
        resultsStatus.textContent = `${results.length} show(s) found.`;
    }

    searchInput.focus();
}

form.addEventListener("submit", handleSubmit);

// Display all shows when the page first loads.
const initialResults = findTitleMatches("");
renderDecades(initialResults);
resultsStatus.textContent = `${initialResults.length} shows found.`;
