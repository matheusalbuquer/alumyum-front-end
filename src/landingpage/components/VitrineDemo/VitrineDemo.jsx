
import { useEffect, useRef, useState } from "react";

import { produtos, notas, slides } from "../../data/VitrineData";

function ArteProduto({ tipo, cor, detalhe }) {
    const caminhos = {
        camisa: (
            <>
                <path d="M26 12l9-5 5 8 5-8 9 5 17 13-8 12-7-5v43H24V32l-7 5-8-12z" fill={cor} />
                <path d="M35 7l5 8-5 8-7-11zM45 7l-5 8 5 8 7-11z" fill="#fff" opacity=".92" />
                <path d="M40 15v60" stroke={detalhe} strokeWidth="1.5" />
            </>
        ),
        jaqueta: (
            <>
                <path d="M27 12l13 7 13-7 19 13-4 40-9-1V40H21v24l-9 1-4-40z" fill={cor} />
                <path d="M40 19v54" stroke={detalhe} strokeWidth="2" />
                <path d="M27 12l13 14 13-14" fill="none" stroke={detalhe} strokeWidth="2" />
            </>
        ),
        cinto: (
            <>
                <rect x="6" y="33" width="68" height="14" rx="7" fill={cor} />
                <rect x="30" y="27" width="20" height="26" rx="4" fill="none" stroke={detalhe} strokeWidth="3.5" />
            </>
        ),
        gravata: (
            <>
                <path d="M34 8h12l-2 11 7 46-11 9-11-9 7-46z" fill={cor} />
                <path d="M34 8h12l-2 11h-8z" fill={detalhe} />
            </>
        ),
    };

    return (
        <svg viewBox="0 0 80 80" className="w-full">
            {caminhos[tipo]}
        </svg>
    );
}

export default function VitrineDemo() {
    const rootRef = useRef(null);

    const [categoria, setCategoria] = useState("todos");
    const [busca, setBusca] = useState("");
    const [slideAtivo, setSlideAtivo] = useState(0);
    const [carrinho, setCarrinho] = useState(0);
    const [produtoAtivo, setProdutoAtivo] = useState(null);
    const [tamanho, setTamanho] = useState("");
    const [etapa, setEtapa] = useState(0);
    const [notificacao, setNotificacao] = useState("");

    const [compacto, setCompacto] = useState(false);

    const produtosFiltrados = produtos.filter((produto) => {
        const correspondeCategoria =
            categoria === "todos" || produto.categoria === categoria;

        const correspondeBusca = produto.nome
            .toLowerCase()
            .includes(busca.toLowerCase());

        return correspondeCategoria && correspondeBusca;
    });

    // Responsividade
    useEffect(() => {
        const elemento = rootRef.current;
        if (!elemento) return;

        const observer = new ResizeObserver(([entry]) => {
            setCompacto(entry.contentRect.width < 500);
        });

        observer.observe(elemento);

        return () => observer.disconnect();
    }, []);

    // Carrossel
    useEffect(() => {
        const intervalo = setInterval(() => {
            setSlideAtivo((atual) => (atual + 1) % slides.length);
        }, 3200);

        return () => clearInterval(intervalo);
    }, []);

    // Roteiro da demonstração
    useEffect(() => {
        let cancelado = false;
        const timers = [];

        const esperar = (ms) => new Promise((resolve) => {
            const timer = setTimeout(resolve, ms);
            timers.push(timer);
        });

        async function ciclo() {
            while (!cancelado) {
                setEtapa(0);
                setCategoria("todos");
                setBusca("");
                setCarrinho(0);
                setProdutoAtivo(null);
                setTamanho("");
                setNotificacao("");

                await esperar(1000);
                if (cancelado) break;

                // Interface aparece
                setEtapa(1);

                await esperar(1400);
                if (cancelado) break;

                // Digitação na busca
                setEtapa(2);

                const texto = "Camisa masculina";

                for (const letra of texto) {
                    if (cancelado) return;

                    setBusca((atual) => atual + letra);
                    await esperar(85);
                }

                await esperar(500);
                if (cancelado) break;

                // Produtos aparecem
                setEtapa(3);
                setBusca("");

                await esperar(1800);
                if (cancelado) break;

                // Seleciona categoria
                setCategoria("camisas");
                setEtapa(4);

                await esperar(1700);
                if (cancelado) break;

                // Seleciona produto
                const selecionado = produtos[3];

                setProdutoAtivo(selecionado);
                setEtapa(5);

                await esperar(1300);
                if (cancelado) break;

                // Seleciona tamanho
                setTamanho("M");
                setEtapa(6);

                await esperar(500);
                if (cancelado) break;

                // Adiciona ao carrinho
                setCarrinho(1);
                setEtapa(7);
                setNotificacao(`${selecionado.nome} (M) no carrinho`);

                await esperar(2600);
                if (cancelado) break;

                setNotificacao("");
                setProdutoAtivo(null);
                setEtapa(8);

                await esperar(900);
            }
        }

        ciclo();

        return () => {
            cancelado = true;
            timers.forEach(clearTimeout);
        };
    }, []);

    const produtosDoBanner = slides[slideAtivo].produtos;

    return (
        <div ref={rootRef} className="vitrine-demo w-full min-w-0">

            <div className={`vd-stage ${compacto ? "vd-compacto" : ""} ${etapa > 0 ? "vd-on" : ""} ${produtoAtivo ? "vd-detalhe" : ""}`}>

                {/* TOPO */}
                <div className="vd-top">

                    <div className="vd-logo">Cabide.</div>

                    <div className="vd-nav">
                        <span>Início</span>
                        <span>Ajuda</span>
                        <span>Sobre</span>
                    </div>

                    <div className={`vd-busca ${etapa === 2 ? "vd-foco" : ""}`}>

                        <span className="vd-ico">
                            <svg viewBox="0 0 24 24">
                                <circle cx="11" cy="11" r="6" />
                                <path d="M20 20l-4.5-4.5" />
                            </svg>
                        </span>

                        <span className="vd-busca-txt">
                            {busca || "Buscar produtos"}
                        </span>

                        <i className="vd-caret" />

                    </div>

                    <div className="vd-zap">
                        Atendimento
                    </div>

                    <div className="vd-carrinho">
                        <span>🛒</span>
                        <b className={`vd-badge ${carrinho ? "vd-ativo" : ""}`}>
                            {carrinho}
                        </b>
                    </div>

                </div>

                {/* MENU */}
                <div className="vd-side">

                    <div
                        className={`vd-item ${categoria === "todos" ? "vd-ativo" : ""}`}
                        onClick={() => setCategoria("todos")}
                    >
                        Início
                    </div>

                    <div className="vd-rotulo">Categorias</div>

                    {[
                        ["camisas", "Camisas"],
                        ["jaquetas", "Jaquetas"],
                        ["acessorios", "Acessórios"],
                    ].map(([id, nome]) => (
                        <div
                            key={id}
                            className={`vd-item vd-sub ${categoria === id ? "vd-ativo" : ""}`}
                            onClick={() => setCategoria(id)}
                        >
                            {nome}
                        </div>
                    ))}

                    <div className="vd-item vd-fim">Meus pedidos</div>
                    <div className="vd-item">Fale conosco</div>

                </div>

                {/* CONTEÚDO */}
                <div className="vd-main">

                    {/* BANNER */}
                    <div className="vd-banner">

                        {slides.map((slide, index) => (
                            <div
                                key={slide.titulo}
                                className={`vd-slide ${slideAtivo === index ? "vd-ativo" : ""}`}
                                style={{ background: slide.fundo }}
                            >

                                <div>
                                    <h3>{slide.titulo}</h3>
                                    <p>{slide.descricao}</p>
                                    <span className="vd-cta">Ver coleção</span>
                                </div>

                                <div className="vd-arte">
                                    {produtosDoBanner.map((item, i) => (
                                        <ArteProduto
                                            key={i}
                                            tipo={item[0]}
                                            cor={item[1]}
                                            detalhe={item[2]}
                                        />
                                    ))}
                                </div>

                            </div>
                        ))}

                        <div className="vd-pontos">
                            {slides.map((slide, index) => (
                                <i
                                    key={slide.titulo}
                                    className={slideAtivo === index ? "vd-ativo" : ""}
                                />
                            ))}
                        </div>

                    </div>

                    {/* BENEFÍCIOS */}
                    <div className="vd-beneficios">

                        <div className="vd-ben">🚚 Entrega rápida</div>
                        <div className="vd-ben">🛡️ Compra segura</div>
                        <div className="vd-ben">💳 Pagamento facilitado</div>
                        <div className="vd-ben">🏅 Qualidade garantida</div>

                    </div>

                    {/* TÍTULO */}
                    <div className="vd-titulo">
                        <div className="vd-h">Destaques</div>
                        <div className="vd-desc">
                            Peças selecionadas para a sua semana
                        </div>
                    </div>

                    {/* CATEGORIAS MOBILE */}
                    <div className="vd-chips">
                        {[
                            ["todos", "Todos"],
                            ["camisas", "Camisas"],
                            ["jaquetas", "Jaquetas"],
                            ["acessorios", "Acessórios"],
                        ].map(([id, nome]) => (
                            <span
                                key={id}
                                className={`vd-chip ${categoria === id ? "vd-ativo" : ""}`}
                                onClick={() => setCategoria(id)}
                            >
                                {nome}
                            </span>
                        ))}
                    </div>

                    {/* PRODUTOS */}
                    <div className="vd-grade">

                        {produtosFiltrados.map((produto) => {
                            const indice = produtos.indexOf(produto);

                            return (
                                <div
                                    key={produto.nome}
                                    className={`vd-card ${produtoAtivo === produto ? "vd-hover" : ""}`}
                                    onClick={() => {
                                        setProdutoAtivo(produto);
                                        setTamanho("");
                                    }}
                                >

                                    <div className="vd-img">
                                        <ArteProduto
                                            tipo={produto.tipo}
                                            cor={produto.cor}
                                            detalhe={produto.detalhe}
                                        />
                                    </div>

                                    <div className="vd-nome">
                                        {produto.nome}
                                    </div>

                                    <div className="vd-aval">
                                        {"★".repeat(produto.avaliacao)}
                                        {"☆".repeat(5 - produto.avaliacao)}
                                        <small>{notas[indice]}</small>
                                    </div>

                                    <div className="vd-linha">
                                        <span className="vd-preco">
                                            {produto.preco}
                                        </span>

                                        <span className="vd-comprar">
                                            Comprar
                                        </span>
                                    </div>

                                </div>
                            );
                        })}

                    </div>

                </div>

                {/* FUNDO DO PAINEL */}
                <div className="vd-veu" />

                {/* DETALHES DO PRODUTO */}
                {produtoAtivo && (
                    <div className="vd-painel">

                        <div className="vd-pimg">
                            <ArteProduto
                                tipo={produtoAtivo.tipo}
                                cor={produtoAtivo.cor}
                                detalhe={produtoAtivo.detalhe}
                            />
                        </div>

                        <div className="vd-pnome">
                            {produtoAtivo.nome}
                        </div>

                        <div className="vd-aval">
                            {"★".repeat(produtoAtivo.avaliacao)}
                            {"☆".repeat(5 - produtoAtivo.avaliacao)}
                        </div>

                        <div className="vd-ppreco">
                            {produtoAtivo.preco}
                        </div>

                        <p className="vd-pdesc">
                            Algodão premium, caimento slim e acabamento reforçado.
                            Pronta para o trabalho e para o fim de semana.
                        </p>

                        <div className="vd-rotulo">Tamanho</div>

                        <div className="vd-tam">
                            {["P", "M", "G", "GG"].map((item) => (
                                <span
                                    key={item}
                                    className={tamanho === item ? "vd-ativo" : ""}
                                    onClick={() => setTamanho(item)}
                                >
                                    {item}
                                </span>
                            ))}
                        </div>

                        <div
                            className={`vd-add ${etapa === 7 ? "vd-ok" : ""}`}
                        >
                            {etapa === 7 ? "Adicionado ✓" : "Adicionar ao carrinho"}
                        </div>

                    </div>
                )}

                {/* NOTIFICAÇÃO */}
                <div className={`vd-toast ${notificacao ? "vd-mostra" : ""}`}>
                    {notificacao}
                </div>

                {/* CURSOR */}
                <div className="vd-cursor">
                    <svg width="20" height="20" viewBox="0 0 24 24">
                        <path
                            d="M4 2l16 9-7 2 4 8-3 1-4-8-6 5z"
                            fill="#1a0508"
                            stroke="#fff"
                            strokeWidth="1.5"
                        />
                    </svg>
                </div>

            </div>
        </div>
    );
}
