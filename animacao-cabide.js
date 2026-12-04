/* Animação de conversa - Cabide Assistente */
(function () {
    const alvo = document.querySelector(".animacao-placeholder");
    if (!alvo) return;

    alvo.innerHTML = `
    <div class="demo" aria-hidden="true">
        <div class="demo-topo">
            <div class="demo-avatar">
                <svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 7.5a2.5 2.5 0 1 0-2.5-2.5"/><path d="M12 7.5v2L2.8 16.3A1.4 1.4 0 0 0 3.6 19h16.8a1.4 1.4 0 0 0 .8-2.7L12 9.5"/></svg>
            </div>
            <div>
                <div class="demo-nome">Cabide Assistente</div>
                <div class="demo-status">Online</div>
            </div>
        </div>
        <div class="demo-msgs"></div>
        <div class="demo-envio">
            <div class="demo-campo vazio">Digite uma mensagem</div>
            <div class="demo-enviar"><svg viewBox="0 0 24 24" fill="#fff"><path d="M3 20.5 21 12 3 3.5v6.7L14 12 3 13.8z"/></svg></div>
        </div>
    </div>`;

    const demo = alvo.querySelector(".demo");
    const msgs = alvo.querySelector(".demo-msgs");
    const campo = alvo.querySelector(".demo-campo");
    const botao = alvo.querySelector(".demo-enviar");
    const reduzido = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const FATOR = reduzido ? 0.4 : 1;

    let visivel = true;
    new IntersectionObserver(([e]) => (visivel = e.isIntersecting), { threshold: 0.2 }).observe(alvo);

    const esperar = (ms) => new Promise((r) => setTimeout(r, ms * FATOR));
    async function aguardaVisivel() { while (!visivel) await esperar(300); }

    let minuto = 0;
    const hora = () => {
        const m = 32 + Math.floor(minuto / 2);
        minuto++;
        return `14:${String(m).padStart(2, "0")}`;
    };

    function rolar() {
        msgs.scrollTo({ top: msgs.scrollHeight, behavior: "smooth" });
    }

    function entrar(el) {
        msgs.appendChild(el);
        requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add("entrou")));
        rolar();
        setTimeout(rolar, 400);
    }

    function balao(tipo, texto) {
        const el = document.createElement("div");
        el.className = `msg ${tipo}`;
        el.innerHTML = `${texto}<time>${hora()}</time>`;
        return el;
    }

    async function digitandoIA(ms) {
        const el = document.createElement("div");
        el.className = "msg ia digitando";
        el.innerHTML = "<i></i><i></i><i></i>";
        entrar(el);
        await esperar(ms);
        el.classList.remove("entrou");
        el.classList.add("sai");
        await esperar(220);
        el.remove();
    }

    async function ia(texto, digitar = 1400) {
        await aguardaVisivel();
        await digitandoIA(digitar);
        entrar(balao("ia", texto));
        await esperar(900);
    }

    async function cliente(texto) {
        await aguardaVisivel();
        campo.classList.remove("vazio");
        campo.textContent = "";
        for (const letra of texto) {
            campo.textContent += letra;
            await esperar(28);
        }
        await esperar(300);
        botao.classList.add("clica");
        await esperar(150);
        botao.classList.remove("clica");
        campo.classList.add("vazio");
        campo.textContent = "Digite uma mensagem";
        entrar(balao("cliente", texto));
        await esperar(900);
    }

    const camisa = (cor, detalhe) => `
        <svg viewBox="0 0 80 80" role="img">
            <path d="M26 10l8-4 6 8 6-8 8 4 16 12-8 12-6-4v42H24V30l-6 4-8-12z" fill="${cor}"/>
            <path d="M34 6l6 8-6 8-6-10zM46 6l-6 8 6 8 6-10z" fill="#fff" opacity=".92"/>
            <path d="M40 14v58" stroke="${detalhe}" stroke-width="1.5" opacity=".6"/>
            <g fill="${detalhe}" opacity=".8"><circle cx="40" cy="30" r="1.5"/><circle cx="40" cy="42" r="1.5"/><circle cx="40" cy="54" r="1.5"/></g>
        </svg>`;

    const itens = [
        { nome: "Camisa Slim Branca", preco: "R$ 129,90", cor: "#f4f1ee", det: "#9a8f88" },
        { nome: "Camisa Azul Clássica", preco: "R$ 139,90", cor: "#6b95c9", det: "#27436b" },
        { nome: "Camisa Vinho Premium", preco: "R$ 149,90", cor: "#8e1f2d", det: "#3b0a12" },
    ];

    async function produtos() {
        await aguardaVisivel();
        await digitandoIA(1200);
        const grade = document.createElement("div");
        grade.className = "produtos";
        grade.innerHTML = itens
            .map((i) => `<div class="produto"><div class="foto">${camisa(i.cor, i.det)}</div><b>${i.nome}</b><span>${i.preco}</span></div>`)
            .join("");
        msgs.appendChild(grade);
        rolar();
        for (const card of grade.children) {
            await esperar(350);
            card.classList.add("entrou");
            rolar();
        }
        setTimeout(rolar, 500);
        await esperar(1500);
    }

    async function ciclo() {
        minuto = 0;
        msgs.innerHTML = "";
        demo.classList.remove("saindo");
        await esperar(900);

        await cliente("Olá! Gostaria de conhecer os produtos disponíveis.");
        await ia("Olá! Seja muito bem-vindo à nossa loja! 😊", 1300);
        await ia("Posso ajudar você a encontrar o que procura. Está buscando alguma peça específica?", 1700);
        await esperar(700);
        await cliente("Estou procurando uma camisa social masculina.");
        await ia("Perfeito! Temos algumas opções disponíveis. Vou apresentar nossos modelos para você.", 1600);
        await produtos();
        await ia("Se precisar de ajuda para escolher, estou por aqui! 😊", 1300);

        await esperar(3500);
        demo.classList.add("saindo");
        await esperar(700);
    }

    (async function loop() {
        while (true) await ciclo();
    })();
})();