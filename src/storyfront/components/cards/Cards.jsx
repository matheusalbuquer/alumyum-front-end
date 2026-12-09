
import { useState, useRef } from "react";
import {
    Heart,
    ArrowRight,
    Shirt,
    ChevronLeft,
    ChevronRight,
} from "lucide-react";
import { NavLink } from "react-router-dom";

const API_BASE_URL = "http://localhost:8080";

const obterUrlImagem = (imagemUrl) => {
    if (!imagemUrl) return "/images/sem-imagem.png";

    if (imagemUrl.startsWith("http")) return imagemUrl;

    return `${API_BASE_URL}${imagemUrl.startsWith("/") ? "" : "/"}${imagemUrl}`;
};

function Cards({
    produtos = [],
    carregando = false,
    slug,
    setCategoriaAtiva,
    setPaginaAtual,
    personalizacao = {},
}) {
    const [favoritos, setFavoritos] = useState([]);
    const carrosselRef = useRef(null);

    const corPrimaria = personalizacao.corPrimaria || "#873713";
    const corSecundaria = personalizacao.corSecundaria || "#F5EDE7";
    const corFundo = personalizacao.corFundo || "#FAF9F7";
    const corTexto = personalizacao.corTexto || "#321D15";

    const corTextoSecundario = `${corTexto}99`;

    const categorias = [
        "Todos",
        "Masculino",
        "Feminino",
        "Infantil",
        "Acessórios",
    ];

    const selecionarCategoria = (categoria) => {
        setCategoriaAtiva?.(categoria === "Todos" ? "" : categoria);
        setPaginaAtual?.(1);

        document.getElementById("produtos")?.scrollIntoView({
            behavior: "smooth",
            block: "start",
        });
    };

    const alternarFavorito = (id) => {
        setFavoritos((atuais) =>
            atuais.includes(id)
                ? atuais.filter((item) => item !== id)
                : [...atuais, id]
        );
    };

    const moverCarrossel = (direcao) => {
        const container = carrosselRef.current;

        if (!container) return;

        container.scrollBy({
            left: direcao * container.clientWidth * 0.8,
            behavior: "smooth",
        });
    };

    const produtosDestaque = produtos.slice(0, 8);

    return (
        <section
            className="w-full font-['Poppins']"
            style={{
                backgroundColor: corFundo,
                color: corTexto,
            }}
        >
            {/* Categorias */}
            <div className="mb-9 mt-9">
                <div className="mb-4">
                    <h2
                        className="text-lg font-semibold"
                        style={{ color: corTexto }}
                    >
                        Explore nossa loja
                    </h2>

                    <p
                        className="mt-1 text-sm"
                        style={{ color: corTextoSecundario }}
                    >
                        Encontre o que combina com você.
                    </p>
                </div>

                <div className="flex gap-2 overflow-x-auto pb-2">
                    {categorias.map((categoria) => (
                        <button
                            key={categoria}
                            type="button"
                            onClick={() => selecionarCategoria(categoria)}
                            style={{
                                backgroundColor: corSecundaria,
                                borderColor: corSecundaria,
                                color: corTexto,
                            }}
                            className="shrink-0 rounded-full border px-5 py-2.5 text-xs font-medium transition hover:brightness-95"
                        >
                            {categoria}
                        </button>
                    ))}
                </div>
            </div>

            {/* Produtos em destaque */}
            <div>
                <div className="mb-5 flex items-end justify-between">
                    <div>
                        <h2
                            className="text-xl font-bold tracking-tight sm:text-2xl"
                            style={{ color: corTexto }}
                        >
                            Em destaque
                        </h2>

                        <p
                            className="mt-1 text-xs sm:text-sm"
                            style={{ color: corTextoSecundario }}
                        >
                            Confira nossas peças selecionadas.
                        </p>
                    </div>

                    <a
                        href="#produtos"
                        style={{ color: corPrimaria }}
                        className="flex shrink-0 items-center gap-2 text-xs font-semibold transition hover:opacity-70 sm:text-sm"
                    >
                        Ver todos
                        <ArrowRight size={16} />
                    </a>
                </div>

                {carregando ? (
                    <div className="flex gap-4 overflow-hidden sm:gap-5">
                        {[1, 2, 3].map((item) => (
                            <div
                                key={item}
                                className="aspect-[4/5] w-[78%] shrink-0 animate-pulse rounded-xl sm:w-[48%] lg:w-[calc((100%-2.5rem)/3)]"
                                style={{ backgroundColor: corSecundaria }}
                            />
                        ))}
                    </div>
                ) : produtosDestaque.length === 0 ? (
                    <div
                        className="rounded-xl px-5 py-12 text-center"
                        style={{ backgroundColor: corSecundaria }}
                    >
                        <Shirt
                            size={30}
                            className="mx-auto mb-3"
                            style={{ color: corPrimaria }}
                        />

                        <p
                            className="text-sm"
                            style={{ color: corTextoSecundario }}
                        >
                            Nenhum produto disponível no momento.
                        </p>
                    </div>
                ) : (
                    <div className="relative">

                        {/* Botão anterior */}
                        {produtosDestaque.length > 3 && (
                            <button
                                type="button"
                                onClick={() => moverCarrossel(-1)}
                                aria-label="Produtos anteriores"
                                className="absolute -left-5 top-1/2 z-20 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[#EEE5E1] bg-white text-[#321D15] shadow-md transition hover:bg-[#FAF7F4] lg:flex"
                            >
                                <ChevronLeft size={22} />
                            </button>
                        )}

                        {/* Lista horizontal */}
                        <div
                            ref={carrosselRef}
                            className="flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pb-3 sm:gap-5 [&::-webkit-scrollbar]:hidden"
                            style={{ scrollbarWidth: "none" }}
                        >
                            {produtosDestaque.map((produto) => {
                                const temEstoque =
                                    Number(produto.estoque) > 0;

                                const favorito = favoritos.includes(produto.id);

                                return (
                                    <article
                                        key={produto.id}
                                        className="group w-[78%] shrink-0 snap-start sm:w-[48%] lg:w-[calc((100%-2.5rem)/3)]"
                                    >
                                        <div
                                            className="relative aspect-[4/5] overflow-hidden rounded-xl"
                                            style={{
                                                backgroundColor: corSecundaria,
                                            }}
                                        >
                                            <NavLink
                                                to={`/${slug}/product/${produto.id}`}
                                                state={{ produto }}
                                                aria-label={`Ver detalhes de ${produto.nome}`}
                                                className="block h-full w-full"
                                            >
                                                <img
                                                    src={obterUrlImagem(
                                                        produto.imagemUrl
                                                    )}
                                                    alt={produto.nome}
                                                    onError={(e) => {
                                                        e.currentTarget.onerror = null;
                                                        e.currentTarget.src =
                                                            "/images/sem-imagem.png";
                                                    }}
                                                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                                                />
                                            </NavLink>

                                            {/* Favoritos */}
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    alternarFavorito(produto.id)
                                                }
                                                aria-label={
                                                    favorito
                                                        ? "Remover dos favoritos"
                                                        : "Adicionar aos favoritos"
                                                }
                                                className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-[#49372E] shadow-sm transition hover:scale-110"
                                            >
                                                <Heart
                                                    size={18}
                                                    fill={
                                                        favorito
                                                            ? "#DC2626"
                                                            : "none"
                                                    }
                                                    className={
                                                        favorito
                                                            ? "text-red-600"
                                                            : ""
                                                    }
                                                />
                                            </button>

                                            {/* Indisponibilidade */}
                                            {!temEstoque && (
                                                <span className="absolute bottom-3 left-3 rounded-full bg-white px-3 py-1 text-[10px] font-medium text-red-600">
                                                    Indisponível
                                                </span>
                                            )}
                                        </div>
                                    </article>
                                );
                            })}
                        </div>

                        {/* Botão próximo */}
                        {produtosDestaque.length > 3 && (
                            <button
                                type="button"
                                onClick={() => moverCarrossel(1)}
                                aria-label="Próximos produtos"
                                className="absolute -right-5 top-1/2 z-20 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[#EEE5E1] bg-white text-[#321D15] shadow-md transition hover:bg-[#FAF7F4] lg:flex"
                            >
                                <ChevronRight size={22} />
                            </button>
                        )}
                    </div>
                )}
            </div>
        </section>
    );
}

export default Cards;
