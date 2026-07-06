const jogos = {
    eldenring: {
        titulo: "Elden Ring",
        capa: "images.jpg",
        historia: "Um mundo aberto sombrio criado por Miyazaki e George R. R. Martin.",
        opiniao: "Um dos melhores jogos já feitos."
    },

    crimsondesert: {
        titulo: "Crimson Desert",
        capa: "crimsom.jpg",
        historia: "RPG medieval com guerras e exploração.",
        opiniao: "Muito promissor."
    },

    wukong: {
        titulo: "Wukong",
        capa: "wukong.jpg",
        historia: "Aventura baseada na lenda chinesa do Rei Macaco.",
        opiniao: "Gráficos impressionantes e jogabilidade divertida."
    },

    bloodborne: {
        titulo: "Bloodborne",
        capa: "blood.jpg",
        historia: "Jogo de ação em um mundo sombrio e gótico.",
        opiniao: "Uma experiência de jogo intensa e envolvente."
    },

    darksouls: {
        titulo: "Dark Souls",
        capa: "ds1.jpg",
        historia: "Jogo de ação em um mundo sombrio e gótico.",
        opiniao: "Uma experiência de jogo intensa e envolvente."
    },

    liesofp: {
        titulo: "Lies of P",
        capa: "liesofpi.jpg",
        historia: "Jogo de ação em um mundo sombrio e gótico.",
        opiniao: "Uma experiência de jogo intensa e envolvente."
    },

    godofwar2018: {
        titulo: "God of War (2018)",
        capa: "gow2018.jpg",
        historia: "A jornada de Kratos e seu filho Atreus em um mundo inspirado na mitologia nórdica.",
        opiniao: "Uma narrativa envolvente e combates épicos."
    },

    cyberpunk2077: {
        titulo: "Cyberpunk 2077",
        capa: "cyberpunk.jpg", 
        historia: "Um RPG futurista em um mundo distópico cheio de tecnologia e conspirações.",
        opiniao: "Apesar de um lançamento conturbado, o jogo oferece uma experiência imersiva e visualmente impressionante."
    },

    codevein: {
        titulo: "Code Vein",
        capa: "codevein.jpg",
        historia: "Um RPG de ação com temática de vampiros em um mundo pós-apocalíptico.",
        opiniao: "Combates desafiadores e uma história envolvente fazem deste jogo uma experiência única."
    },

    dmc5: {
        titulo: "Devil May Cry 5",
        capa: "devilmaycry5.jpg",
        historia: "A continuação da famosa série de ação, com combates rápidos e estilizados.",
        opiniao: "Uma experiência de jogo emocionante com personagens carismáticos e uma jogabilidade fluida."
    },

    gow3: {
        titulo: "God of War III",
        capa: "gow3.jpg",
        historia: "A jornada de Kratos e seu filho Atreus em um mundo inspirado na mitologia nórdica.",
        opiniao: "Uma narrativa envolvente e combates épicos."
    },

    titanfall2: {
        titulo: "Titanfall 2",
        capa: "titanfall2.jpg",
        historia: "Um jogo de ação em primeira pessoa com mecânica de pilotagem de mechas.",
        opiniao: "Uma experiência de jogo envolvente e com gráficos impressionantes."
    },

    metalgearrising: {
        titulo: "Metal Gear Rising",
        capa: "metalgearrising.jpg",
        historia: "Um jogo de ação com mecânica de combate baseada em armas e técnicas de luta.",
        opiniao: "Uma experiência de jogo desafiadora e visualmente impressionante."
    },

    diablo3: {
        titulo: "Diablo 3",
        capa: "diablo3.jpg",
        historia: "Um jogo de RPG de ação em um mundo sombrio e gótico.",
        opiniao: "Uma experiência de jogo envolvente com uma jogabilidade fluida."
    }
};

document.addEventListener("DOMContentLoaded", () => {

    const params = new URLSearchParams(window.location.search);
    const game = params.get("game");

    const dados = jogos[game];

    console.log("GAME:", game);
    console.log("DADOS:", dados);

    if (dados) {
        const capa = document.getElementById("capa");
        const historia = document.getElementById("historia");
        const opiniao = document.getElementById("opiniao");
        const titulo = document.getElementById("titulo");

        if (titulo) titulo.textContent = dados.titulo;
        if (capa) capa.src = dados.capa;
        if (historia) historia.textContent = dados.historia;
        if (opiniao) opiniao.textContent = dados.opiniao;
    }
});