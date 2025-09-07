const url = 'https://rickandmortyapi.com/api/character';


const obtenerPersonajes = async () => {
  try {
    const respuesta = await fetch(url);
    const data = await respuesta.json();  
    return data.results;  
  } catch (error) {
    console.error('Error al obtener los personajes:', error);
  }
}

async function MostrarPersonajes() {
  const personajes = await obtenerPersonajes(); 
  const section = document.querySelector(".contenedor");
  
  let html = "";
  personajes.forEach(personaje => {
    html += `
      <div class="card" id="${personaje.name}">
        <img src="${personaje.image}" alt="${personaje.name}">
        <h2>${personaje.name}</h2>
        <p>Estado: ${personaje.status} </p>
        <p>Especie: ${personaje.species}</p>
        <p>???</p>
      </div>
    `;
  });
  
  section.innerHTML = html;  
}

MostrarPersonajes();
