const movie = { title: "Inception", year: 2010, director: "Nolan" };

const { title, year } = movie;

document.getElementById("output").textContent = `The movie "${title}" was released in ${year}.`;
