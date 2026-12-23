
// CONTAINER DAS CARTAS

const container = document.getElementById("letters-container");

// CARREGAR CARTAS

async function carregarCartas() {
    try {
        const resposta = await fetch("data/cartas.json");

        if (!resposta.ok) {
            throw new Error("Erro ao carregar as cartas.");
        }

        const cartas = await resposta.json();

        cartas.forEach(carta => {
            criarCarta(carta);
        });

    } catch (erro) {
        console.error(erro);
        container.textContent = "Não foi possível carregar as cartas.";
    }
}

// CRIAR CARTA NA GALERIA

function criarCarta(carta) {

    const elemento = document.createElement("article");

    elemento.classList.add("letter-card");

    elemento.innerHTML = `
        <div class="letter-visual">

            <div class="envelope">
                <div class="envelope-back"></div>
                <div class="envelope-front"></div>
                <div class="envelope-flap"></div>
                <div class="envelope-seal">V</div>
            </div>

        </div>

        <div class="letter-info">

            <span class="letter-number">
                CARTA Nº ${String(carta.id).padStart(3, "0")}
            </span>

            <h3 class="letter-title"></h3>

            <span class="letter-date"></span>

            <p class="letter-description"></p>

            <button class="letter-button">
                Abrir carta ↗
            </button>

        </div>
    `;

    elemento.querySelector(".letter-title").textContent =
        carta.titulo;

    elemento.querySelector(".letter-date").textContent =
        carta.data || carta.categoria;

    elemento.querySelector(".letter-description").textContent =
        carta.descricao;

    elemento.querySelector(".letter-button")
        .addEventListener("click", () => {
            abrirCarta(carta);
        });

    container.appendChild(elemento);
}

// ABRIR CARTA

function abrirCarta(carta) {
    console.log("Carta selecionada:", carta.titulo);
}

// INICIAR

carregarCartas();
