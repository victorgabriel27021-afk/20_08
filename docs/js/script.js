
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

        if (elemento.classList.contains("opening")) {
            return;
        }

        elemento.classList.add("opening");

        const reduzirMovimento = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        setTimeout(() => {

            abrirCarta(carta);

            elemento.classList.remove("opening");

        }, reduzirMovimento ? 0 : 1100);
    });


    
// VERIFICAR BLOQUEIO

if (carta.bloqueada) {

    elemento.classList.add("locked");

    const botao = elemento.querySelector(".letter-button");

    botao.disabled = true;
    botao.textContent = "Carta bloqueada";

    const selo = elemento.querySelector(".envelope-seal");

    selo.innerHTML = `
        <svg width="20" height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.5"
            stroke-linecap="round"
            stroke-linejoin="round">

            <rect x="5" y="10"
                width="14" height="11" rx="2"/>

            <path d="M8 10V7a4 4 0 0 1 8 0v3"/>

            <path d="M12 14v3"/>

        </svg>
    `;
}

container.appendChild(elemento);

}

// ABRIR CARTA


function abrirCarta(carta) {

    if (carta.bloqueada) {
        return;
    }

    const modal = document.createElement("div");

    modal.classList.add("letter-modal");

    modal.innerHTML = `
        <div class="letter-paper">

            <button class="close-letter"
                aria-label="Fechar carta">✕</button>

            <span class="paper-number">
                ENTRE NÓS. / ${String(carta.id).padStart(3, "0")}
            </span>

            <span class="paper-star">✦</span>

            <h2 class="paper-title"></h2>

            <span class="paper-date"></span>

            <div class="paper-content"></div>

            <p class="paper-signature"></p>

            <div class="paper-footer">
                Existem coisas que só nós entendemos.
            </div>

        </div>
    `;

    modal.querySelector(".paper-title").textContent =
        carta.titulo;

    modal.querySelector(".paper-date").textContent =
        carta.data || carta.categoria;

    modal.querySelector(".paper-signature").textContent =
        carta.assinatura;

    const conteudo = modal.querySelector(".paper-content");

    carta.conteudo.forEach(paragrafo => {

        const p = document.createElement("p");

        p.textContent = paragrafo;

        conteudo.appendChild(p);
    });

    document.body.appendChild(modal);

    document.body.style.overflow = "hidden";

    function fecharCarta() {
        modal.remove();
        document.body.style.overflow = "";
        document.removeEventListener("keydown", fecharComEsc);
    }

    function fecharComEsc(evento) {
        if (evento.key === "Escape") {
            fecharCarta();
        }
    }

    modal.querySelector(".close-letter")
        .addEventListener("click", fecharCarta);

    modal.addEventListener("click", evento => {
        if (evento.target === modal) {
            fecharCarta();
        }
    });

    document.addEventListener("keydown", fecharComEsc);
}


// INICIAR

carregarCartas();


// CONTADOR DO NOSSO TEMPO

const inicioRelacionamento = new Date(
    "2022-08-23T00:00:00-03:00"
);

function atualizarContador() {

    const agora = new Date();

    const diferenca = agora - inicioRelacionamento;

    const dias = Math.floor(
        diferenca / (1000 * 60 * 60 * 24)
    );

    const horas = Math.floor(
        diferenca / (1000 * 60 * 60)
    ) % 24;

    const minutos = Math.floor(
        diferenca / (1000 * 60)
    ) % 60;

    const segundos = Math.floor(
        diferenca / 1000
    ) % 60;

    document.getElementById("days").textContent =
        dias;

    document.getElementById("hours").textContent =
        String(horas).padStart(2, "0");

    document.getElementById("minutes").textContent =
        String(minutos).padStart(2, "0");

    document.getElementById("seconds").textContent =
        String(segundos).padStart(2, "0");
}

atualizarContador();

setInterval(atualizarContador, 1000);

