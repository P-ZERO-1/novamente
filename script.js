document.querySelectorAll(".card").forEach(card => {
    card.addEventListener("click", () => {
        const jogo = card.dataset.jogo;

        // garante que só abre se existir
        if (jogo) {
            window.location.href = `jogo.html?game=${jogo}`;
        }
    });
});
