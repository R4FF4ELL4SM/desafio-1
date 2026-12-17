// ======================================
// ELEMENTOS DO HTML
// ======================================

const musica = document.getElementById("musica");
const botaoMusica = document.getElementById("botao-musica");
const avisoMusica = document.getElementById("aviso-musica");

const permitirMusica = document.getElementById("permitir-musica");
const negarMusica = document.getElementById("negar-musica");

musica.volume = 0.02; // Define o volume da música 

// ======================================
// ATUALIZAR TEXTO DO BOTÃO DE MÚSICA
// ======================================

function atualizarBotaoMusica() {
    if (musica.paused) {
        botaoMusica.textContent = "▶ Tocar Música";
    } else {
        botaoMusica.textContent = "⏸ Pausar Música";
    }
}

// ======================================
// FECHAR AVISO DA MÚSICA
// ======================================

function fecharAviso() {
    avisoMusica.classList.add("escondido");
}

// ======================================
// PERMITIR MÚSICA
// ======================================

permitirMusica.addEventListener("click", async () => {
    fecharAviso();

    try {
        await musica.play();
    } catch (erro) {
        console.error("Não foi possível reproduzir a música:", erro);
    }

    atualizarBotaoMusica();
});

// ======================================
// NEGAR MÚSICA
// ======================================

negarMusica.addEventListener("click", () => {
    fecharAviso();
});

// ======================================
// BOTÃO TOCAR / PAUSAR
// ======================================

botaoMusica.addEventListener("click", async () => {
    if (musica.paused) {
        try {
            await musica.play();
        } catch (erro) {
            console.error("Erro ao tocar música:", erro);
        }
    } else {
        musica.pause();
    }

    atualizarBotaoMusica();
});

// ======================================
// ATUALIZAR BOTÃO QUANDO A MÚSICA MUDAR
// ======================================

musica.addEventListener("play", atualizarBotaoMusica);
musica.addEventListener("pause", atualizarBotaoMusica);


// ======================================
// NAVEGAÇÃO SEM RECARREGAR A PÁGINA
// ======================================

// Área onde o conteúdo das páginas será atualizado
const conteudo = document.getElementById("conteudo");

// Função que carrega outra página
async function carregarPagina(url, adicionarHistorico = true) {

    try {
        const destino = new URL(url, location.href);

        // Impede navegação para outros sites
        if (destino.origin !== location.origin) {
            return;
        }

        // Busca o HTML da página desejada
        const resposta = await fetch(destino.href);

        if (!resposta.ok) {
            throw new Error("Página não encontrada");
        }

        const html = await resposta.text();

        // Transforma o HTML recebido em um documento
        const documento = new DOMParser().parseFromString(html, "text/html");

        // Encontra o conteúdo da nova página
        const novoConteudo = documento.querySelector("#conteudo");

        if (!novoConteudo) {
            throw new Error("Não foi encontrado o elemento #conteudo");
        }

        // Troca somente o conteúdo, mantendo a música tocando
        conteudo.innerHTML = novoConteudo.innerHTML;

        // Atualiza o título da página
        document.title = documento.title;

        // Atualiza o endereço e o histórico do navegador
        if (adicionarHistorico) {
            history.pushState(
                {},
                "",
                destino.pathname + destino.search + destino.hash
            );
        }

        // Volta a página para o topo
        window.scrollTo(0, 0);

    } catch (erro) {
        console.error("Erro ao carregar página:", erro);

        // Se a navegação não funcionar, abre a página normalmente
        window.location.href = url;
    }
}


// ======================================
// IDENTIFICAR CLIQUES NOS LINKS
// ======================================

document.addEventListener("click", (evento) => {

    const link = evento.target.closest("a[data-page]");

    // Se não clicou em um link com data-page, não faz nada
    if (!link) {
        return;
    }

    // Permite abrir links em novas abas ou janelas
    if (
        evento.button !== 0 ||
        evento.ctrlKey ||
        evento.metaKey ||
        evento.shiftKey ||
        evento.altKey
    ) {
        return;
    }

    evento.preventDefault();

    carregarPagina(link.href);
});


// ======================================
// BOTÕES VOLTAR E AVANÇAR DO NAVEGADOR
// ======================================

window.addEventListener("popstate", () => {
    carregarPagina(location.href, false);
});

// ======================================
// SOM AO PASSAR O MOUSE NOS BOTÕES
// ======================================

const somHover = document.getElementById("som-hover");

somHover.volume = 0.01; // Define o volume do som (0.0 a 1.0)  

// Pré-carrega o áudio
somHover.load();

document.addEventListener("mouseover", (evento) => {

    const botao = evento.target.closest(".botao, .botao-voltar");

    if (!botao) return;

    // Evita tocar novamente ao passar por elementos internos
    if (evento.relatedTarget && botao.contains(evento.relatedTarget)) {
        return;
    }

    // Pula os primeiros 0,25 segundos do áudio
    somHover.currentTime = 0.95;

    somHover.play().catch(erro => {
        console.log("Erro ao reproduzir o som:", erro);
    });

});