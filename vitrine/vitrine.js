/* Vitrine virtual Cabide - demonstração automática (JS puro) */
(function () {
    const root = document.querySelector(".vitrine-demo");
    if (!root) return;
    const stage = root.querySelector(".vd-stage");
    const $ = (s, r = stage) => r.querySelector(s);
    const $$ = (s, r = stage) => [...r.querySelectorAll(s)];

    /* ---------- ícones ---------- */
    const P = {
        busca: '<circle cx="11" cy="11" r="6"/><path d="M20 20l-4.5-4.5"/>',
        zap: '<path d="M4 20l1.3-4.2A8 8 0 1 1 8.4 18.8z"/>',
        cart: '<path d="M3 4h2.5l2 11h10l2-8H7"/><circle cx="9" cy="19" r="1.3"/><circle cx="17" cy="19" r="1.3"/>',
        home: '<path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z"/>',
        shirt: '<path d="M8 4l4 2 4-2 5 4-3 3-2-1v10H8V10L6 11 3 8z"/>',
        jacket: '<path d="M8 4l4 3 4-3 5 4-2 12h-3v-8H8v8H5L3 8z"/><path d="M12 7v13"/>',
        bag: '<path d="M5 8h14l-1 12H6z"/><path d="M9 8a3 3 0 0 1 6 0"/>',
        dots: '<circle cx="6" cy="12" r="1.3"/><circle cx="12" cy="12" r="1.3"/><circle cx="18" cy="12" r="1.3"/>',
        box: '<path d="M4 8l8-4 8 4v8l-8 4-8-4z"/><path d="M4 8l8 4 8-4M12 12v8"/>',
        chat: '<path d="M4 5h16v11H9l-5 4z"/>',
        truck: '<path d="M3 7h11v9H3zM14 10h4l3 3v3h-7"/><circle cx="7" cy="17" r="1.5"/><circle cx="17" cy="17" r="1.5"/>',
        shield: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',
        card: '<rect x="3" y="6" width="18" height="12" rx="2"/><path d="M3 10h18"/>',
        medal: '<circle cx="12" cy="9" r="5"/><path d="M9 13l-2 7 5-3 5 3-2-7"/>',
    };
    $$("[data-i]").forEach((el) => (el.innerHTML = `<svg viewBox="0 0 24 24">${P[el.dataset.i]}</svg>`));

    /* ---------- ilustrações dos produtos ---------- */
    const art = (t, c, d) => {
        const f = {
            camisa: `<path d="M26 12l9-5 5 8 5-8 9 5 17 13-8 12-7-5v43H24V32l-7 5-8-12z" fill="${c}"/><path d="M35 7l5 8-5 8-7-11zM45 7l-5 8 5 8 7-11z" fill="#fff" opacity=".92"/><path d="M40 15v60" stroke="${d}" opacity=".5"/><g fill="${d}"><circle cx="40" cy="32" r="1.6"/><circle cx="40" cy="46" r="1.6"/><circle cx="40" cy="60" r="1.6"/></g>`,
            jaqueta: `<path d="M27 12l13 7 13-7 19 13-4 40-9-1V40H21v24l-9 1-4-40z" fill="${c}"/><path d="M40 19v54" stroke="${d}" stroke-width="2"/><path d="M27 12l13 14 13-14" fill="none" stroke="${d}" stroke-width="2"/>`,
            cinto: `<rect x="6" y="33" width="68" height="14" rx="7" fill="${c}"/><rect x="30" y="27" width="20" height="26" rx="4" fill="none" stroke="${d}" stroke-width="3.5"/><circle cx="16" cy="40" r="1.5" fill="${d}"/><circle cx="24" cy="40" r="1.5" fill="${d}"/>`,
            gravata: `<path d="M34 8h12l-2 11 7 46-11 9-11-9 7-46z" fill="${c}"/><path d="M34 8h12l-2 11h-8z" fill="${d}"/>`,
        };
        return `<svg viewBox="0 0 80 80">${f[t]}</svg>`;
    };

    const produtos = [
        { n: "Jaqueta Jeans Clássica", p: "R$ 249,90", cat: "jaquetas", t: "jaqueta", c: "#4f78a8", d: "#1f3a5f", a: 4 },
        { n: "Camisa Social Branca", p: "R$ 129,90", cat: "camisas", t: "camisa", c: "#f4f1ee", d: "#9a8f88", a: 5 },
        { n: "Cinto de Couro", p: "R$ 89,90", cat: "acessorios", t: "cinto", c: "#7a3b1d", d: "#d9a441", a: 4 },
        { n: "Camisa Oxford Azul", p: "R$ 139,90", cat: "camisas", t: "camisa", c: "#6b95c9", d: "#27436b", a: 5 },
        { n: "Jaqueta Bomber Preta", p: "R$ 279,90", cat: "jaquetas", t: "jaqueta", c: "#2b2326", d: "#e8301f", a: 5 },
        { n: "Gravata de Seda", p: "R$ 79,90", cat: "acessorios", t: "gravata", c: "#8e1f2d", d: "#3b0a12", a: 4 },
        { n: "Camisa Linho Areia", p: "R$ 159,90", cat: "camisas", t: "camisa", c: "#d8c3a0", d: "#8a7550", a: 4 },
        { n: "Camisa Vinho Slim", p: "R$ 149,90", cat: "camisas", t: "camisa", c: "#8e1f2d", d: "#3b0a12", a: 5 },
    ];
    const notas = ["4,8 (126)", "4,9 (203)", "4,7 (88)", "4,8 (154)", "4,9 (97)", "4,6 (61)", "4,7 (73)", "4,9 (112)"];
    const estrelas = (n) => "★".repeat(n) + "☆".repeat(5 - n);

    /* ---------- banner (carrossel) ---------- */
    const slides = [
        { t: "Coleção Outono", d: "Peças atemporais com até 30% off.", bg: "linear-gradient(120deg,#1a0508,#6b0f1a 55%,#e8301f)", i: [["jaqueta", "#2b2326", "#e8301f"], ["camisa", "#f4f1ee", "#9a8f88"], ["gravata", "#8e1f2d", "#3b0a12"]] },
        { t: "Alfaiataria Casual", d: "Camisas sociais para toda a semana.", bg: "linear-gradient(120deg,#3b0a12,#b3121f 60%,#ff6a4d)", i: [["camisa", "#6b95c9", "#27436b"], ["camisa", "#d8c3a0", "#8a7550"], ["cinto", "#7a3b1d", "#d9a441"]] },
        { t: "Frete grátis", d: "Em compras acima de R$ 199.", bg: "linear-gradient(120deg,#1a0508,#8e0d1b 55%,#ff7a1a)", i: [["jaqueta", "#4f78a8", "#1f3a5f"], ["gravata", "#e8301f", "#3b0a12"], ["camisa", "#8e1f2d", "#3b0a12"]] },
    ];
    const banner = $(".vd-banner");
    banner.innerHTML =
        slides.map((s) => `<div class="vd-slide" style="background:${s.bg}"><div><h3>${s.t}</h3><p>${s.d}</p><span class="vd-cta">Ver coleção</span></div><div class="vd-arte">${s.i.map((x) => art(...x)).join("")}</div></div>`).join("") +
        `<div class="vd-pontos">${slides.map(() => "<i></i>").join("")}</div>`;
    const sl = $$(".vd-slide"), pt = $$(".vd-pontos i");
    let si = 0;
    const mostraSlide = (n) => { si = n; sl.forEach((e, k) => e.classList.toggle("vd-ativo", k === n)); pt.forEach((e, k) => e.classList.toggle("vd-ativo", k === n)); };
    mostraSlide(0);
    setInterval(() => visivel && mostraSlide((si + 1) % slides.length), 3200);

    /* ---------- escala responsiva ---------- */
    let escala = 1;
    function ajusta() {
        const w = root.clientWidth;
        const compacto = w < 500;
        const W = compacto ? 440 : 720, H = compacto ? 600 : 520;
        stage.classList.toggle("vd-compacto", compacto);
        stage.style.width = W + "px";
        stage.style.height = H + "px";
        escala = w / W;
        stage.style.transform = `scale(${escala})`;
        root.style.height = Math.round(H * escala) + "px";
    }
    new ResizeObserver(ajusta).observe(root);
    ajusta();

    /* ---------- utilidades ---------- */
    let visivel = true;
    new IntersectionObserver(([e]) => (visivel = e.isIntersecting), { threshold: 0.15 }).observe(root);
    const reduzido = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const w = (ms) => new Promise((r) => setTimeout(r, ms * (reduzido ? 0.5 : 1)));
    const espera = async () => { while (!visivel) await w(300); };

    const grade = $(".vd-grade"), cursor = $(".vd-cursor"), badge = $(".vd-badge"), carrinho = $(".vd-carrinho");
    const busca = $(".vd-busca"), buscaTxt = $(".vd-busca-txt"), toast = $(".vd-toast");

    function mover(el, dx = 0, dy = 0) {
        const r = el.getBoundingClientRect(), s = stage.getBoundingClientRect();
        const x = (r.left + r.width / 2 - s.left) / escala + dx;
        const y = (r.top + r.height / 2 - s.top) / escala + dy;
        cursor.style.transform = `translate(${x}px, ${y}px)`;
        return w(1050);
    }
    async function clica() {
        cursor.classList.remove("vd-clica");
        void cursor.offsetWidth;
        cursor.classList.add("vd-clica");
        await w(350);
    }

    async function desenha(lista) {
        $$(".vd-card").forEach((c) => c.classList.add("vd-out"));
        if (grade.children.length) await w(320);
        grade.innerHTML = lista.map((p, i) => {
            const k = produtos.indexOf(p);
            return `<div class="vd-card vd-in" style="--i:${i}"><div class="vd-img">${art(p.t, p.c, p.d)}</div><div class="vd-nome">${p.n}</div><div class="vd-aval">${estrelas(p.a)}<small>${notas[k]}</small></div><div class="vd-linha"><span class="vd-preco">${p.p}</span><span class="vd-comprar">Comprar</span></div></div>`;
        }).join("");
    }

    function categoria(cat) {
        $$("[data-cat]").forEach((e) => e.classList.toggle("vd-ativo", e.dataset.cat === cat));
    }

    /* ---------- roteiro ---------- */
    async function ciclo() {
        // reinicia
        stage.classList.remove("vd-on", "vd-detalhe");
        cursor.style.opacity = 0;
        cursor.style.transform = `translate(${stage.offsetWidth - 60}px, ${stage.offsetHeight - 40}px)`;
        buscaTxt.textContent = "Buscar produtos";
        busca.classList.remove("vd-foco");
        badge.classList.remove("vd-ativo");
        badge.textContent = "0";
        $$(".vd-tam span").forEach((e, k) => e.classList.toggle("vd-ativo", false));
        $(".vd-add").classList.remove("vd-ok");
        $(".vd-add").textContent = "Adicionar ao carrinho";
        grade.innerHTML = "";
        categoria("todos");
        await w(500);

        // 1. interface surge
        stage.classList.add("vd-on");
        await w(1400);

        // 2. digitação na busca
        await espera();
        busca.classList.add("vd-foco");
        buscaTxt.textContent = "";
        for (const l of "Camisa masculina") { buscaTxt.textContent += l; await w(85); }
        await w(500);

        // 3. produtos surgem
        await desenha(produtos);
        await w(1800);
        busca.classList.remove("vd-foco");

        // 4. cursor seleciona "Camisas"
        await espera();
        cursor.style.opacity = 1;
        const alvo = stage.classList.contains("vd-compacto") ? $(".vd-chip[data-cat=camisas]") : $(".vd-side [data-cat=camisas]");
        await mover(alvo, -8, 2);
        await clica();
        categoria("camisas");

        // 5. produtos atualizam
        await desenha(produtos.filter((p) => p.cat === "camisas"));
        await w(1700);

        // 6. cursor escolhe um produto
        await espera();
        const card = $$(".vd-card")[1];
        await mover($(".vd-img", card));
        card.classList.add("vd-hover");
        await w(500);
        await clica();

        // 7. detalhes do produto
        const p = produtos[3];
        $(".vd-pimg").innerHTML = art(p.t, p.c, p.d);
        $(".vd-pnome").textContent = p.n;
        $(".vd-painel .vd-aval").innerHTML = `${estrelas(p.a)}<small>${notas[3]}</small>`;
        $(".vd-ppreco").textContent = p.p;
        stage.classList.add("vd-detalhe");
        await w(1300);

        // tamanho M
        const tam = $$(".vd-tam span")[1];
        await mover(tam);
        await clica();
        tam.classList.add("vd-ativo");
        await w(500);

        // 8. adiciona ao carrinho
        const add = $(".vd-add");
        await mover(add);
        await clica();
        add.classList.add("vd-ok");
        add.textContent = "Adicionado ✓";
        await w(700);
        stage.classList.remove("vd-detalhe");
        card.classList.remove("vd-hover");

        // 9. carrinho atualiza
        await mover(carrinho);
        badge.textContent = "1";
        badge.classList.add("vd-ativo");
        carrinho.classList.remove("vd-pop");
        void carrinho.offsetWidth;
        carrinho.classList.add("vd-pop");
        toast.textContent = `${p.n} (M) no carrinho`;
        toast.classList.add("vd-mostra");
        await w(2600);
        toast.classList.remove("vd-mostra");
        await w(400);

        // saída suave e reinício
        cursor.style.opacity = 0;
        stage.classList.remove("vd-on");
        await w(900);
    }

    (async () => { while (true) await ciclo(); })();
})();