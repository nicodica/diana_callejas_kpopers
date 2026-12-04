const listaFanclubs = document.querySelector(".lista_fanclubs");

async function cargarFanclubs() {
    const respuesta = await fetch("./data/fanclubs.json");
    if(!respuesta.ok) {
        throw new Error(`No se puede cargar la lista de fanclubs. Código ${respuesta.status}`);
    }
    const listaE = await respuesta.json();
    for(const categoria of listaE.categorias) {
        for(const subcategoria of categoria.subcategorias) {
            const fanclub = subcategoria.fanclubs;
            const card = document.createElement("article");
            card.className = "card-evento";
            card.id = fanclub.id;
            
            card.innerHTML = `
                    <p class ="categoria-fanclub">
                    ${categoria.ubicacion} - ${subcategoria.grupo}
                    </p>
                    <h3>${fanclub.nombre}</h3>
                    <a href="./pages/fanclub-detalle.html?id=${encodeURIComponent(fanclub.id)}">Ver detalles del evento</a>
                `;
                listaFanclubs.append(card);
            }
        }
    }

cargarFanclubs().catch(error => {
        listaFanclubs.textContent = error.message;
    })