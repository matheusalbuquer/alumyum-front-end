
import {
    ShoppingCart,
    Truck,
    ShieldCheck,
    RotateCcw,
    Minus,
    Plus,
    Star,
    PackageCheck,
    Ruler,
    Heart,
    Check,
} from "lucide-react";

export default function InformacoesProduto({
    produto,
    tamanhoSelecionado,
    setTamanhoSelecionado,
    quantidade,
    alterarQuantidade,
    favorito,
    setFavorito,
    adicionado,
    adicionarCarrinho,
    personalizacao = {},
}) {
    const corPrimaria = personalizacao.corPrimaria || "#873713";
    const corSecundaria = personalizacao.corSecundaria || "#F5EDE7";
    const corTexto = personalizacao.corTexto || "#321D15";

    const formatarPreco = (valor) =>
        Number(valor || 0).toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL",
        });

    const tamanhos = produto.tamanhos || [];
    const estoque = Number(produto.estoque || 0);
    const disponivel = estoque > 0;
    const preco = Number(produto.preco || 0);
    const precoAntigo = Number(produto.precoAntigo || 0);

    return (
        <div className="min-w-0">

            {/* Categoria e avaliação */}
            <div className="mb-3 flex flex-wrap items-center justify-between gap-3">

                <span
                    className="rounded-full px-3 py-1 text-xs font-semibold"
                    style={{
                        backgroundColor: corSecundaria,
                        color: corPrimaria,
                    }}
                >
                    {produto.categoria}
                </span>

                {produto.avaliacao != null && (
                    <div className="flex items-center gap-1 text-sm">

                        <Star
                            size={17}
                            fill="#F5A623"
                            className="text-[#F5A623]"
                        />

                        <strong style={{ color: corTexto }}>
                            {produto.avaliacao}
                        </strong>

                        <span className="text-gray-500">
                            ({produto.totalAvaliacoes || 0} avaliações)
                        </span>

                    </div>
                )}

            </div>

            {/* Nome */}
            <h1
                className="text-2xl font-bold leading-tight sm:text-3xl"
                style={{ color: corTexto }}
            >
                {produto.nome}
            </h1>

            <p className="mt-2 text-sm text-gray-500">
                Código do produto: {produto.codigo || produto.id}
            </p>

            {/* Preço */}
            <div className="mt-6 border-b border-[#EEE5E1] pb-6">

                <div className="flex flex-wrap items-center gap-3">

                    <span
                        className="text-3xl font-extrabold"
                        style={{ color: corPrimaria }}
                    >
                        {formatarPreco(preco)}
                    </span>

                    {precoAntigo > preco && (
                        <>
                            <span className="text-base text-gray-400 line-through">
                                {formatarPreco(precoAntigo)}
                            </span>

                            <span className="rounded-md bg-[#E4F8EB] px-2 py-1 text-xs font-bold text-[#168A46]">
                                Economize {formatarPreco(precoAntigo - preco)}
                            </span>
                        </>
                    )}

                </div>

                <p className="mt-2 text-sm text-gray-500">
                    ou em até 3x de {formatarPreco(preco / 3)} sem juros.
                </p>

            </div>

            {/* Estoque */}
            <div className="mt-5 flex items-center gap-2 text-sm">

                <PackageCheck
                    size={19}
                    className={disponivel ? "text-[#159447]" : "text-red-600"}
                />

                <span
                    className={`font-semibold ${
                        disponivel ? "text-[#159447]" : "text-red-600"
                    }`}
                >
                    {disponivel ? "Em estoque" : "Indisponível"}
                </span>

                <span className="text-gray-500">
                    ({estoque} unidades disponíveis)
                </span>

            </div>

            {/* Tamanho */}
            <div className="mt-6">

                <div className="mb-3 flex items-center justify-between">

                    <h3
                        className="text-sm font-bold"
                        style={{ color: corTexto }}
                    >
                        Selecione o tamanho
                    </h3>

                    <button
                        type="button"
                        className="flex items-center gap-1 text-xs font-semibold transition hover:opacity-70"
                        style={{ color: corPrimaria }}
                    >
                        <Ruler size={15} />
                        Guia de medidas
                    </button>

                </div>

                <div className="flex flex-wrap gap-3">

                    {tamanhos.map((tamanho) => {
                        const selecionado = tamanhoSelecionado === tamanho;

                        return (
                            <button
                                key={tamanho}
                                type="button"
                                onClick={() => setTamanhoSelecionado(tamanho)}
                                style={
                                    selecionado
                                        ? {
                                            borderColor: corPrimaria,
                                            backgroundColor: corPrimaria,
                                            color: "#FFFFFF",
                                        }
                                        : {
                                            borderColor: "#E5DAD6",
                                            backgroundColor: "#FFFFFF",
                                            color: corTexto,
                                        }
                                }
                                className="flex h-12 w-12 items-center justify-center rounded-lg border text-sm font-bold transition hover:opacity-80"
                            >
                                {tamanho}
                            </button>
                        );
                    })}

                </div>

                <p className="mt-2 text-xs text-gray-500">
                    Tamanho selecionado: {tamanhoSelecionado || "Nenhum"}
                </p>

            </div>

            {/* Quantidade */}
            <div className="mt-6">

                <h3
                    className="mb-3 text-sm font-bold"
                    style={{ color: corTexto }}
                >
                    Quantidade
                </h3>

                <div className="flex h-12 w-36 items-center justify-between rounded-lg border border-[#E5DAD6]">

                    <button
                        type="button"
                        onClick={() => alterarQuantidade(-1)}
                        disabled={quantidade <= 1}
                        className="flex h-full w-10 items-center justify-center text-gray-600 transition disabled:opacity-30"
                        onMouseEnter={(e) => {
                            e.currentTarget.style.color = corPrimaria;
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.color = "";
                        }}
                    >
                        <Minus size={17} />
                    </button>

                    <span
                        className="font-semibold"
                        style={{ color: corTexto }}
                    >
                        {quantidade}
                    </span>

                    <button
                        type="button"
                        onClick={() => alterarQuantidade(1)}
                        disabled={!disponivel || quantidade >= estoque}
                        className="flex h-full w-10 items-center justify-center text-gray-600 transition disabled:opacity-30"
                        onMouseEnter={(e) => {
                            e.currentTarget.style.color = corPrimaria;
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.color = "";
                        }}
                    >
                        <Plus size={17} />
                    </button>

                </div>

            </div>

            {/* Botões de compra */}
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">

                <button
                    type="button"
                    onClick={adicionarCarrinho}
                    disabled={!disponivel || !tamanhoSelecionado}
                    style={{
                        backgroundColor: adicionado
                            ? "#168A46"
                            : corPrimaria,
                    }}
                    className="flex min-h-14 flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-bold text-white transition hover:brightness-90 disabled:cursor-not-allowed disabled:opacity-50"
                >
                    {adicionado ? (
                        <>
                            <Check size={20} />
                            Adicionado ao carrinho
                        </>
                    ) : (
                        <>
                            <ShoppingCart size={20} />
                            Adicionar ao carrinho
                        </>
                    )}
                </button>

                <button
                    type="button"
                    onClick={() => setFavorito(!favorito)}
                    style={
                        favorito
                            ? {
                                borderColor: corPrimaria,
                                backgroundColor: corSecundaria,
                                color: corPrimaria,
                            }
                            : {
                                borderColor: "#E5DAD6",
                                backgroundColor: "#FFFFFF",
                                color: corTexto,
                            }
                    }
                    className="flex min-h-14 cursor-pointer items-center justify-center gap-2 rounded-xl border px-5 py-3 text-sm font-bold transition hover:brightness-95"
                >
                    <Heart
                        size={20}
                        fill={favorito ? corPrimaria : "none"}
                    />
                    Favoritar
                </button>

            </div>

            {/* Informações de compra */}
            <div
                className="mt-7 space-y-4 rounded-xl p-4"
                style={{ backgroundColor: corSecundaria }}
            >

                <div className="flex items-center gap-3">

                    <Truck
                        size={23}
                        className="shrink-0"
                        style={{ color: corPrimaria }}
                    />

                    <div>
                        <p
                            className="text-sm font-bold"
                            style={{ color: corTexto }}
                        >
                            Entrega para todo o Brasil
                        </p>

                        <p className="text-xs text-gray-500">
                            Consulte o prazo e o valor do frete.
                        </p>
                    </div>

                </div>

                <div className="flex items-center gap-3">

                    <ShieldCheck
                        size={23}
                        className="shrink-0"
                        style={{ color: corPrimaria }}
                    />

                    <div>
                        <p
                            className="text-sm font-bold"
                            style={{ color: corTexto }}
                        >
                            Compra segura
                        </p>

                        <p className="text-xs text-gray-500">
                            Seus dados protegidos durante a compra.
                        </p>
                    </div>

                </div>

                <div className="flex items-center gap-3">

                    <RotateCcw
                        size={23}
                        className="shrink-0"
                        style={{ color: corPrimaria }}
                    />

                    <div>
                        <p
                            className="text-sm font-bold"
                            style={{ color: corTexto }}
                        >
                            Troca e devolução
                        </p>

                        <p className="text-xs text-gray-500">
                            Consulte nossa política de devolução.
                        </p>
                    </div>

                </div>

            </div>

        </div>
    );
}
