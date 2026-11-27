const API_KEY = "b55ba798";
const container = document.getElementById("container");

const peliculas = [
    "Cars",
    "Jujutsu Kaisen",
    "Spongebob Squarepants",
    "Vinland Saga",
    "Attack on Titan",
    "Death Note",
    "Fullmetal Alchemist: Brotherhood",
    "Demon Slayer: Kimetsu no Yaiba",
    "One Punch Man",
    "Cowboy Bebop",
    "Naruto",
    "Toy Story",
    "Finding Nemo",
    "Shrek",
    "Spirited Away",
    "Coco",
    "Up",
    "Inside Out",
    "Avatar: The Last Airbender",
    "Rick and Morty",
    "Gravity Falls",
    "Adventure Time",
    "The Simpsons",
    "Your Name.",
    "Spider-Man: Into the Spider-Verse",
]

for (let index = 0; index < peliculas.length; index++) {
    obtenerDatos(API_KEY, peliculas[index])
}

async function obtenerDatos(API_KEY, peliculas) {
    let res = await fetch(`https://www.omdbapi.com/?apikey=${API_KEY}&t=${peliculas}`);
    let data = await res.json();
    console.log(data.Title)

    let btn = document.createElement('button');
    let a = document.createElement('a');
    let img = document.createElement("img");
    img.src = data.Poster
    container.append(img)

    btn.innerHTML = `<img src="${data.Poster}">`;

    a.href = "media.html";
    a.appendChild(img)
    container.appendChild(a)

    container.append(a)

    btn.addEventListener('click', function name(params) {
        localStorage.setItem("pelicula", JSON.stringify(data))
    })

    return data;
}
