const API_KEY = "b55ba798";
const mediacontainer = document.getElementById("mediaContainer");
const mediaimg = document.getElementById("mediaImg");

const datosPelicula = JSON.parse(localStorage.getItem("pelicula"))

let img = document.createElement("img");
img.src = datosPelicula.Poster
mediaimg.append(img)

let h1Titulo = document.createElement("h1");
h1Titulo.innerHTML = `${datosPelicula.Title} `;
mediacontainer.append(h1Titulo)

let pRuntime = document.createElement("p");
pRuntime.innerHTML = `Tiempo: ${datosPelicula.Runtime} `;
mediacontainer.append(pRuntime)

let pYear = document.createElement("p");
pYear.innerHTML = `Año: ${datosPelicula.Year} `;
mediacontainer.append(pYear)

let pGenre = document.createElement("p");
pGenre.innerHTML = `Genero: ${datosPelicula.Genre} `;
mediacontainer.append(pGenre)

let pCountry = document.createElement("p");
pCountry.innerHTML = `Genero: ${datosPelicula.Country} `;
mediacontainer.append(pCountry)

let pRating = document.createElement("p");
pRating.innerHTML = `Calificación: ${datosPelicula.imdbRating} `;
mediacontainer.append(pRating)

let pActors = document.createElement("p");
pActors.innerHTML = `Actores: ${datosPelicula.Actors} `;
mediacontainer.append(pActors)

let pSinposis = document.createElement("p");
pSinposis.innerHTML = `Sinposis: ${datosPelicula.Plot} `;
mediacontainer.append(pSinposis)


let btn = document.createElement('button');
btn.innerHTML = `<img src="${datosPelicula.Poster}">`;

let a = document.createElement('a');
a.href = "index.html";
a.appendChild(img)
mediaimg.appendChild(a)

const body = document.querySelector("body")


body.style.backgroundImage = `linear-gradient(rgba(0, 0, 0, 0.8), rgba(0, 0, 0, 0.8)), url("${datosPelicula.Poster}")`
