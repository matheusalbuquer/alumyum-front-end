
import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

import {
    ArrowLeft,
    Truck,
    CreditCard,
    Store,
    MapPin,
    Check,
    Circle,
    Info,
    Lock,
    ShoppingCart,
    LoaderCircle,
    PackageCheck,
} from "lucide-react";

import { useCarrinho } from "../../context/CardContext";
import Navbar from "../../components/navbar/Navbar";
import { api } from "../../../services/api";
import { buscarPersonalizacaoPublica } from "../../../services/personalizacaoService";

const API_URL = "http://localhost:8080";

const enderecoInicial = {
    cep: "",
    estado: "",
    cidade: "",
    bairro: "",
    logradouro: "",
    numero: "",
    complemento: "",
    pontoReferencia: "",
};

const personalizacaoPadrao = {
    logoUrl: "",
    corPrimaria: "#873713",
    corSecundaria: "#F5EDE7",
    corFundo: "#FAF9F7",
    corTexto: "#321D15",
};

function normalizarUrl(url) {
    if (!url) return "";

    if (url.startsWith("http://") || url.startsWith("https://")) {
        return url;
    }

    return `${API_URL}${url.startsWith("/") ? "" : "/"}${url}`;
}

const Finalizar = () => {
    const { slug } = useParams();

    const {
        itens,
        total,
        quantidadeTotal,
        limparCarrinho,
    } = useCarrinho();

    const [personalizacao, setPersonalizacao] = useState(personalizacaoPadrao);

    const [tipoEntrega, setTipoEntrega] = useState("entrega");

    const [cliente, setCliente] = useState({
        nome: "",
        telefone: "",
    });

    const [endereco, setEndereco] = useState(enderecoInicial);
    const [freteCalculado, setFreteCalculado] = useState(null);
    const [calculandoFrete, setCalculandoFrete] = useState(false);
    const [erroFrete, setErroFrete] = useState("");

    const [lojaId, setLojaId] = useState(null);
    const [carregandoLoja, setCarregandoLoja] = useState(true);
    const [enviando, setEnviando] = useState(false);
    const [erro, setErro] = useState("");
    const [pedidoCriado, setPedidoCriado] = useState(null);

    const [observacoes, setObservacoes] = useState("");

    // Carrega a identidade visual da loja.
    useEffect(() => {
        async function carregarPersonalizacao() {
            try {
                const dados = await buscarPersonalizacaoPublica(slug);

                setPersonalizacao({
                    ...personalizacaoPadrao,
                    ...dados,
                    logoUrl: normalizarUrl(dados.logoUrl),
                });
            } catch (error) {
                console.error("Erro ao carregar personalização:", error);
                setPersonalizacao(personalizacaoPadrao);
            }
        }

        if (slug) {
            carregarPersonalizacao();
        }
    }, [slug]);

    // Variáveis CSS utilizadas em toda a tela.
    const estilosVitrine = {
        "--cor-primaria": personalizacao.corPrimaria || "#873713",
        "--cor-secundaria": personalizacao.corSecundaria || "#F5EDE7",
        "--cor-fundo": personalizacao.corFundo || "#FAF9F7",
        "--cor-texto": personalizacao.corTexto || "#321D15",
    };

    // Busca o ID da loja pelo slug da vitrine.
    useEffect(() => {
        async function buscarLoja() {
            try {
                setCarregandoLoja(true);
                setErro("");

                const resposta = await api(
                    `/api/publico/lojas/${slug}`
                );

                if (!resposta.ok) {
                    throw new Error("Não foi possível localizar a loja.");
                }

                const loja = await resposta.json();
                setLojaId(loja.id);
            } catch (error) {
                setErro(error.message || "Erro ao buscar a loja.");
            } finally {
                setCarregandoLoja(false);
            }
        }

        if (slug) {
            buscarLoja();
        }
    }, [slug]);

    function formatarPreco(valor) {
        return Number(valor || 0).toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL",
        });
    }

    function alterarCliente(campo, valor) {
        setCliente((atual) => ({
            ...atual,
            [campo]: valor,
        }));
    }

    function alterarEndereco(campo, valor) {
        setEndereco((atual) => ({
            ...atual,
            [campo]: valor,
        }));

        setFreteCalculado(null);
        setErroFrete("");
    }

    // Calcula o frete automaticamente quando os campos obrigatórios estiverem preenchidos.
    useEffect(() => {
        if (tipoEntrega !== "entrega" || !slug) {
            setFreteCalculado(null);
            setCalculandoFrete(false);
            setErroFrete("");
            return;
        }

        const camposObrigatorios = [
            "cep",
            "estado",
            "cidade",
            "bairro",
            "logradouro",
            "numero",
        ];

        const enderecoCompleto = camposObrigatorios.every(
            (campo) => String(endereco[campo] || "").trim()
        );

        setFreteCalculado(null);
        setErroFrete("");

        if (!enderecoCompleto) {
            setCalculandoFrete(false);
            return;
        }

        let cancelado = false;
        setCalculandoFrete(true);

        const timeout = setTimeout(async () => {
            try {
                const resposta = await api(`/api/publico/lojas/${slug}/frete`, {
                    method: "POST",
                    body: JSON.stringify(endereco),
                });

                const dados = await resposta.json().catch(() => null);

                if (!resposta.ok) {
                    throw new Error(
                        dados?.message ||
                        dados?.mensagem ||
                        dados?.detail ||
                        "Não foi possível calcular o frete para este endereço."
                    );
                }

                if (!cancelado) {
                    setFreteCalculado(dados);
                }
            } catch (error) {
                if (!cancelado) {
                    setErroFrete(error.message || "Erro ao calcular o frete.");
                }
            } finally {
                if (!cancelado) {
                    setCalculandoFrete(false);
                }
            }
        }, 600);

        return () => {
            cancelado = true;
            clearTimeout(timeout);
        };
    }, [tipoEntrega, slug, endereco]);

    async function confirmarPedido() {
        setErro("");

        if (itens.length === 0) {
            setErro("Seu carrinho está vazio.");
            return;
        }

        if (!cliente.nome.trim() || !cliente.telefone.trim()) {
            setErro("Informe seu nome e telefone.");
            return;
        }

        if (!lojaId) {
            setErro("Não foi possível identificar a loja.");
            return;
        }

        if (tipoEntrega === "entrega") {
            const camposObrigatorios = [
                "cep",
                "estado",
                "cidade",
                "bairro",
                "logradouro",
                "numero",
            ];

            const enderecoIncompleto = camposObrigatorios.some(
                (campo) => !String(endereco[campo] || "").trim()
            );

            if (enderecoIncompleto) {
                setErro("Preencha todos os campos obrigatórios do endereço.");
                return;
            }

            if (calculandoFrete || !freteCalculado) {
                setErro("Aguarde o cálculo do frete antes de finalizar o pedido.");
                return;
            }
        }

        const payload = {
            nomeCliente: cliente.nome.trim(),
            telefoneCliente: cliente.telefone.trim(),

            modalidade:
                tipoEntrega === "entrega"
                    ? "ENTREGA"
                    : "RETIRADA",

            endereco:
                tipoEntrega === "entrega"
                    ? endereco
                    : null,

            observacoes: observacoes.trim(),

            itens: itens.map((item) => ({
                variacaoProdutoId: Number(item.variacaoProdutoId),
                quantidade: Number(item.quantidade),
            })),
        };

        try {
            setEnviando(true);

            const resposta = await api(
                `/api/lojas/${lojaId}/pedidos/vitrine`,
                {
                    method: "POST",
                    publico: true,
                    body: JSON.stringify(payload),
                }
            );

            const dados = await resposta.json().catch(() => null);

            if (!resposta.ok) {
                throw new Error(
                    dados?.message ||
                    dados?.mensagem ||
                    dados?.detail ||
                    "Não foi possível finalizar seu pedido."
                );
            }

            setPedidoCriado(dados);
            limparCarrinho();
        } catch (error) {
            setErro(error.message || "Erro ao criar pedido.");
        } finally {
            setEnviando(false);
        }
    }

    const valorFrete =
        tipoEntrega === "retirada"
            ? 0
            : Number(freteCalculado?.valorFrete ?? 0);

    const valorTotal = Number(total || 0) + valorFrete;

    // Tela de confirmação do pedido.
    if (pedidoCriado) {
        return (
            <div
                style={estilosVitrine}
                className="min-h-screen bg-[var(--cor-fundo)] px-4 pt-10 font-['Poppins']"
            >
                <Navbar personalizacao={personalizacao} />

                <main className="mx-auto max-w-2xl pb-10 pt-20">
                    <section className="rounded-2xl border border-gray-200 bg-white p-8 text-center shadow-sm">
                        <div
                            className="mx-auto mb-5 flex size-20 items-center justify-center rounded-full"
                            style={{ backgroundColor: "var(--cor-secundaria)" }}
                        >
                            <PackageCheck
                                size={42}
                                style={{ color: "var(--cor-primaria)" }}
                            />
                        </div>

                        <h1 className="text-2xl font-bold text-gray-900">
                            Pedido realizado!
                        </h1>

                        <p className="mt-2 text-gray-500">
                            Seu pedido foi enviado para a loja com sucesso.
                        </p>

                        <div
                            className="my-7 rounded-xl p-5"
                            style={{ backgroundColor: "var(--cor-secundaria)" }}
                        >
                            <p className="text-sm text-gray-500">
                                Número do pedido
                            </p>

                            <p
                                className="mt-1 text-xl font-bold"
                                style={{ color: "var(--cor-primaria)" }}
                            >
                                {pedidoCriado.numeroPedido}
                            </p>

                            <div className="my-4 border-t border-gray-200" />

                            <div className="flex justify-between text-sm">
                                <span className="text-gray-500">Subtotal</span>
                                <strong>
                                    {formatarPreco(pedidoCriado.valorSubtotal)}
                                </strong>
                            </div>

                            <div className="mt-3 flex justify-between text-sm">
                                <span className="text-gray-500">Frete</span>
                                <strong>
                                    {formatarPreco(pedidoCriado.valorFrete)}
                                </strong>
                            </div>

                            <div className="mt-4 flex justify-between text-lg">
                                <span className="font-bold">Total</span>
                                <strong style={{ color: "var(--cor-primaria)" }}>
                                    {formatarPreco(pedidoCriado.valorTotal)}
                                </strong>
                            </div>
                        </div>

                        <p className="mb-6 text-sm text-gray-500">
                            Status: {pedidoCriado.status}
                        </p>

                        <Link
                            to={`/${slug}`}
                            className="inline-flex items-center justify-center rounded-xl px-6 py-3 font-bold text-white transition hover:brightness-90"
                            style={{ backgroundColor: "var(--cor-primaria)" }}
                        >
                            Voltar para a loja
                        </Link>
                    </section>
                </main>
            </div>
        );
    }

    return (
        <div
            style={estilosVitrine}
            className="min-h-screen bg-[var(--cor-fundo)] px-4 pt-10 font-['Poppins']"
        >
            <Navbar personalizacao={personalizacao} />

            <main className="pb-10 pt-15">
                <div className="mx-auto max-w-6xl">

                    {/* Cabeçalho */}
                    <div className="mb-6">
                        <Link
                            to={`/${slug}/cart`}
                            className="mb-4 inline-flex items-center gap-2 text-sm text-gray-600 transition hover:opacity-70"
                            style={{ color: "var(--cor-primaria)" }}
                        >
                            <ArrowLeft size={18} />
                            Voltar ao carrinho
                        </Link>

                        <h1
                            className="text-3xl font-bold"
                            style={{ color: "var(--cor-primaria)" }}
                        >
                            Finalizar Pedido
                        </h1>

                        <p className="mt-1 text-sm text-gray-500">
                            Informe seus dados e escolha a forma de recebimento.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[1.6fr_1fr]">

                        {/* Coluna esquerda */}
                        <div className="flex flex-col gap-5">

                            {/* Dados do cliente */}
                            <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
                                <h2 className="mb-5 text-lg font-bold text-gray-900">
                                    Dados do cliente
                                </h2>

                                <div className="flex flex-col gap-4">
                                    <div>
                                        <label className="mb-2 block text-sm font-medium text-gray-700">
                                            Nome completo *
                                        </label>

                                        <input
                                            type="text"
                                            value={cliente.nome}
                                            onChange={(e) =>
                                                alterarCliente("nome", e.target.value)
                                            }
                                            placeholder="Digite seu nome"
                                            className="w-full rounded-xl border border-gray-200 p-3 text-sm outline-none focus:border-[var(--cor-primaria)]"
                                        />
                                    </div>

                                    <div>
                                        <label className="mb-2 block text-sm font-medium text-gray-700">
                                            Telefone / WhatsApp *
                                        </label>

                                        <input
                                            type="tel"
                                            value={cliente.telefone}
                                            onChange={(e) =>
                                                alterarCliente("telefone", e.target.value)
                                            }
                                            placeholder="(81) 99999-9999"
                                            className="w-full rounded-xl border border-gray-200 p-3 text-sm outline-none focus:border-[var(--cor-primaria)]"
                                        />
                                    </div>
                                </div>
                            </section>

                            {/* Entrega ou retirada */}
                            <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
                                <div className="mb-5 flex items-center gap-2">
                                    <Truck
                                        size={25}
                                        style={{ color: "var(--cor-primaria)" }}
                                    />

                                    <h2 className="text-lg font-bold text-gray-900">
                                        Entrega ou Retirada
                                    </h2>
                                </div>

                                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                                    <button
                                        type="button"
                                        onClick={() => setTipoEntrega("entrega")}
                                        className="flex cursor-pointer items-center justify-between rounded-xl border-2 p-4 text-left transition"
                                        style={
                                            tipoEntrega === "entrega"
                                                ? {
                                                    borderColor: "var(--cor-primaria)",
                                                    backgroundColor: "var(--cor-secundaria)",
                                                }
                                                : {}
                                        }
                                    >
                                        <div className="flex items-center gap-3">
                                            <Truck
                                                size={25}
                                                className="shrink-0"
                                                style={{ color: "var(--cor-primaria)" }}
                                            />

                                            <div>
                                                <h3 className="font-bold text-gray-900">
                                                    Entrega
                                                </h3>

                                                <p className="text-xs text-gray-500">
                                                    Receba no seu endereço
                                                </p>
                                            </div>
                                        </div>

                                        {tipoEntrega === "entrega" ? (
                                            <span
                                                className="flex size-6 items-center justify-center rounded-full text-white"
                                                style={{ backgroundColor: "var(--cor-primaria)" }}
                                            >
                                                <Check size={15} />
                                            </span>
                                        ) : (
                                            <Circle size={23} className="text-gray-300" />
                                        )}
                                    </button>

                                    <button
                                        type="button"
                                        onClick={() => setTipoEntrega("retirada")}
                                        className="flex cursor-pointer items-center justify-between rounded-xl border-2 p-4 text-left transition"
                                        style={
                                            tipoEntrega === "retirada"
                                                ? {
                                                    borderColor: "var(--cor-primaria)",
                                                    backgroundColor: "var(--cor-secundaria)",
                                                }
                                                : {}
                                        }
                                    >
                                        <div className="flex items-center gap-3">
                                            <Store
                                                size={25}
                                                className="shrink-0"
                                                style={{ color: "var(--cor-primaria)" }}
                                            />

                                            <div>
                                                <h3 className="font-bold text-gray-900">
                                                    Retirada na loja
                                                </h3>

                                                <p className="text-xs text-gray-500">
                                                    Retire em nosso ponto físico
                                                </p>
                                            </div>
                                        </div>

                                        {tipoEntrega === "retirada" ? (
                                            <span
                                                className="flex size-6 items-center justify-center rounded-full text-white"
                                                style={{ backgroundColor: "var(--cor-primaria)" }}
                                            >
                                                <Check size={15} />
                                            </span>
                                        ) : (
                                            <Circle size={23} className="text-gray-300" />
                                        )}
                                    </button>
                                </div>

                                {/* Endereço estruturado */}
                                {tipoEntrega === "entrega" && (
                                    <div className="mt-6">
                                        <div className="mb-4 flex items-center gap-2">
                                            <MapPin
                                                size={20}
                                                style={{ color: "var(--cor-primaria)" }}
                                            />

                                            <h3 className="font-bold text-gray-900">
                                                Endereço de entrega
                                            </h3>
                                        </div>

                                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                                            {[
                                                { campo: "cep", label: "CEP *", placeholder: "00000-000" },
                                                { campo: "estado", label: "Estado *", placeholder: "PE" },
                                                { campo: "cidade", label: "Cidade *", placeholder: "Recife" },
                                                { campo: "bairro", label: "Bairro *", placeholder: "Boa Viagem" },
                                                { campo: "logradouro", label: "Rua / Logradouro *", placeholder: "Nome da rua" },
                                                { campo: "numero", label: "Número *", placeholder: "123" },
                                                { campo: "complemento", label: "Complemento", placeholder: "Apartamento, bloco..." },
                                                { campo: "pontoReferencia", label: "Ponto de referência", placeholder: "Próximo a..." },
                                            ].map((campo) => (
                                                <div key={campo.campo}>
                                                    <label className="mb-1 block text-sm font-medium text-gray-700">
                                                        {campo.label}
                                                    </label>

                                                    <input
                                                        type="text"
                                                        value={endereco[campo.campo]}
                                                        onChange={(e) =>
                                                            alterarEndereco(campo.campo, e.target.value)
                                                        }
                                                        placeholder={campo.placeholder}
                                                        className="w-full rounded-xl border border-gray-200 p-3 text-sm outline-none focus:border-[var(--cor-primaria)]"
                                                    />
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                {tipoEntrega === "retirada" && (
                                    <div className="mt-5 rounded-xl border border-gray-200 p-4">
                                        <div className="flex items-center gap-3">
                                            <Store
                                                className="shrink-0"
                                                size={22}
                                                style={{ color: "var(--cor-primaria)" }}
                                            />

                                            <div>
                                                <h3 className="font-bold text-gray-900">
                                                    Retirada na loja
                                                </h3>

                                                <p className="text-sm text-gray-500">
                                                    O endereço e o horário de retirada serão informados pela loja.
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </section>

                            {/* Pagamento */}
                            <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
                                <div className="mb-4 flex items-center gap-2">
                                    <CreditCard
                                        size={25}
                                        style={{ color: "var(--cor-primaria)" }}
                                    />

                                    <h2 className="text-lg font-bold text-gray-900">
                                        Forma de pagamento
                                    </h2>
                                </div>

                                <div
                                    className="rounded-xl border-2 p-4"
                                    style={{
                                        borderColor: "var(--cor-primaria)",
                                        backgroundColor: "var(--cor-secundaria)",
                                    }}
                                >
                                    <div className="flex items-center gap-3">
                                        {tipoEntrega === "entrega" ? (
                                            <Truck
                                                size={25}
                                                style={{ color: "var(--cor-primaria)" }}
                                            />
                                        ) : (
                                            <Store
                                                size={25}
                                                style={{ color: "var(--cor-primaria)" }}
                                            />
                                        )}

                                        <div>
                                            <h3 className="font-bold text-gray-900">
                                                {tipoEntrega === "entrega"
                                                    ? "Pagamento na entrega"
                                                    : "Pagamento na retirada"}
                                            </h3>

                                            <p className="text-xs text-gray-500">
                                                {tipoEntrega === "entrega"
                                                    ? "Pague ao receber seu pedido."
                                                    : "Pague no momento da retirada na loja."}
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                <p className="mt-3 text-xs text-gray-500">
                                    A modalidade de pagamento será definida conforme a forma de recebimento escolhida.
                                </p>
                            </section>

                            {/* Observações */}
                            <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
                                <h2 className="mb-3 font-bold text-gray-900">
                                    Observações do pedido
                                </h2>

                                <textarea
                                    value={observacoes}
                                    onChange={(e) => setObservacoes(e.target.value)}
                                    rows={3}
                                    placeholder="Alguma informação adicional para a loja?"
                                    className="w-full resize-none rounded-xl border border-gray-200 p-3 text-sm outline-none focus:border-[var(--cor-primaria)]"
                                />
                            </section>
                        </div>

                        {/* Coluna direita */}
                        <aside className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm lg:sticky lg:top-6">
                            <div className="flex items-center gap-3 border-b border-gray-200 p-5">
                                <ShoppingCart
                                    size={25}
                                    style={{ color: "var(--cor-primaria)" }}
                                />

                                <h2 className="text-xl font-bold text-gray-900">
                                    Resumo do Pedido
                                </h2>
                            </div>

                            <div className="p-5">
                                <div className="flex flex-col gap-5">
                                    {itens.map((produto) => (
                                        <div
                                            key={produto.variacaoProdutoId}
                                            className="flex gap-4"
                                        >
                                            <img
                                                src={normalizarUrl(
                                                    produto.imagem ||
                                                    produto.img ||
                                                    "/images/sem-imagem.png"
                                                )}
                                                alt={produto.nome}
                                                className="size-20 shrink-0 rounded-xl bg-gray-100 object-cover"
                                            />

                                            <div className="min-w-0 flex-1">
                                                <h3 className="font-bold text-gray-900">
                                                    {produto.nome}
                                                </h3>

                                                {produto.tamanho && (
                                                    <p className="mt-1 text-sm text-gray-500">
                                                        Tamanho: {produto.tamanho}
                                                    </p>
                                                )}

                                                {produto.cor && (
                                                    <p className="text-sm text-gray-500">
                                                        Cor: {produto.cor}
                                                    </p>
                                                )}

                                                <p className="mt-2 text-sm text-gray-500">
                                                    Quantidade: {produto.quantidade}
                                                </p>
                                            </div>

                                            <span className="shrink-0 text-sm font-bold text-gray-900">
                                                {formatarPreco(
                                                    Number(produto.preco) *
                                                    Number(produto.quantidade)
                                                )}
                                            </span>
                                        </div>
                                    ))}

                                    {itens.length === 0 && (
                                        <p className="py-4 text-center text-sm text-gray-500">
                                            Seu carrinho está vazio.
                                        </p>
                                    )}
                                </div>

                                <div className="my-5 border-t border-gray-200" />

                                <div className="flex flex-col gap-4">
                                    <div className="flex items-center justify-between text-sm">
                                        <span className="text-gray-700">
                                            Subtotal ({quantidadeTotal} itens)
                                        </span>

                                        <span className="font-bold text-gray-900">
                                            {formatarPreco(total)}
                                        </span>
                                    </div>

                                    <div className="flex items-center justify-between text-sm">
                                        <div className="flex items-center gap-2">
                                            <span className="font-medium text-gray-700">
                                                Frete
                                            </span>
                                            <Info size={16} className="text-gray-500" />
                                        </div>

                                        <span className="font-bold text-gray-900">
                                            {tipoEntrega === "retirada"
                                                ? "Grátis"
                                                : calculandoFrete
                                                    ? "Calculando..."
                                                    : freteCalculado
                                                        ? formatarPreco(freteCalculado.valorFrete)
                                                        : "Informe o endereço"}
                                        </span>
                                    </div>

                                    {tipoEntrega === "entrega" && freteCalculado && (
                                        <div className="rounded-lg bg-green-50 p-3 text-sm text-green-700">
                                            <p className="font-semibold">
                                                Frete calculado com sucesso
                                            </p>

                                            <p>
                                                Prazo estimado: {freteCalculado.prazoMinimoDias} a {freteCalculado.prazoMaximoDias} dias
                                            </p>

                                            {freteCalculado.distanciaKm != null && (
                                                <p>
                                                    Distância: {Number(freteCalculado.distanciaKm).toLocaleString("pt-BR")} km
                                                </p>
                                            )}
                                        </div>
                                    )}

                                    {tipoEntrega === "entrega" && erroFrete && (
                                        <p className="text-sm text-red-600">
                                            {erroFrete}
                                        </p>
                                    )}
                                </div>

                                <div className="my-5 border-t border-gray-200" />

                                <div className="flex items-center justify-between">
                                    <span className="text-xl font-bold text-gray-900">
                                        Total
                                    </span>

                                    <span
                                        className="text-2xl font-bold"
                                        style={{ color: "var(--cor-primaria)" }}
                                    >
                                        {formatarPreco(valorTotal)}
                                    </span>
                                </div>

                                {erro && (
                                    <div className="mt-5 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700">
                                        {erro}
                                    </div>
                                )}

                                <button
                                    type="button"
                                    onClick={confirmarPedido}
                                    disabled={
                                        itens.length === 0 ||
                                        enviando ||
                                        carregandoLoja ||
                                        !lojaId ||
                                        (tipoEntrega === "entrega" &&
                                            (!freteCalculado || calculandoFrete))
                                    }
                                    className="mt-7 flex w-full cursor-pointer items-center justify-center gap-3 rounded-xl px-5 py-4 font-bold text-white transition hover:brightness-90 disabled:cursor-not-allowed disabled:opacity-50"
                                    style={{ backgroundColor: "var(--cor-primaria)" }}
                                >
                                    {enviando ? (
                                        <>
                                            <LoaderCircle
                                                size={22}
                                                className="animate-spin"
                                            />
                                            Enviando pedido...
                                        </>
                                    ) : carregandoLoja ? (
                                        "Carregando loja..."
                                    ) : (
                                        <>
                                            <Check size={22} />
                                            Confirmar Pedido
                                        </>
                                    )}
                                </button>

                                <div className="mt-6 flex flex-col items-center text-center">
                                    <div className="flex items-center gap-2 font-bold text-gray-800">
                                        <Lock
                                            size={19}
                                            style={{ color: "var(--cor-primaria)" }}
                                        />
                                        <span>Compra segura</span>
                                    </div>

                                    <p className="mt-1 text-xs text-gray-500">
                                        Seus dados estão protegidos.
                                    </p>
                                </div>
                            </div>
                        </aside>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default Finalizar;
