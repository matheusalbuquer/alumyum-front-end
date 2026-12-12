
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
    Copy,
    CheckCircle2,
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
    const [opcoesFrete, setOpcoesFrete] = useState([]);
    const [freteSelecionado, setFreteSelecionado] = useState(null);
    const [calculandoFrete, setCalculandoFrete] = useState(false);
    const [erroFrete, setErroFrete] = useState("");

    const [lojaId, setLojaId] = useState(null);
    const [carregandoLoja, setCarregandoLoja] = useState(true);
    const [enviando, setEnviando] = useState(false);
    const [erro, setErro] = useState("");
    const [pedidoCriado, setPedidoCriado] = useState(null);

    const [configuracoesPagamento, setConfiguracoesPagamento] = useState(null);
    const [carregandoPagamento, setCarregandoPagamento] = useState(false);
    const [formaPagamento, setFormaPagamento] = useState("");
    const [pagamentoPix, setPagamentoPix] = useState(null);
    const [carregandoPix, setCarregandoPix] = useState(false);
    const [erroPix, setErroPix] = useState("");
    const [pixCopiado, setPixCopiado] = useState(false);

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

    useEffect(() => {
    async function buscarFormasPagamento() {
        if (!lojaId) return;

        try {
            setCarregandoPagamento(true);

            const resposta = await api(
                `/api/publico/lojas/${lojaId}/pagamentos`
            );

            if (!resposta.ok) {
                throw new Error("Não foi possível carregar as formas de pagamento.");
            }

            const dados = await resposta.json();

            setConfiguracoesPagamento(dados);
        } catch (error) {
            console.error("Erro ao buscar pagamentos:", error);
            setErro(error.message);
        } finally {
            setCarregandoPagamento(false);
        }
    }

    buscarFormasPagamento();
}, [lojaId]);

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

        if (campo === "cep") {
            setOpcoesFrete([]);
            setFreteSelecionado(null);
            setErroFrete("");
        }
    }

    // Consulta simultaneamente o frete regional da loja e as modalidades da SuperFrete.
    useEffect(() => {
        if (tipoEntrega !== "entrega" || !lojaId) {
            setOpcoesFrete([]);
            setFreteSelecionado(null);
            setCalculandoFrete(false);
            setErroFrete("");
            return;
        }

        const cep = String(endereco.cep || "").replace(/\D/g, "");

        if (
            cep.length !== 8 ||
            !String(endereco.bairro || "").trim() ||
            !String(endereco.cidade || "").trim() ||
            !String(endereco.estado || "").trim()
        ) {
            setOpcoesFrete([]);
            setFreteSelecionado(null);
            setCalculandoFrete(false);
            setErroFrete("");
            return;
        }

        let cancelado = false;

        setCalculandoFrete(true);
        setOpcoesFrete([]);
        setFreteSelecionado(null);
        setErroFrete("");

        const timeout = setTimeout(async () => {
            try {
                const [regionalResult, superfreteResult] = await Promise.allSettled([
                    (async () => {
                        const resposta = await api(
                            `/api/publico/lojas/${lojaId}/frete/regional`,
                            {
                                method: "POST",
                                publico: true,
                                body: JSON.stringify({
                                    cep,
                                    bairro: endereco.bairro.trim(),
                                    cidade: endereco.cidade.trim(),
                                    estado: endereco.estado.trim().toUpperCase(),
                                }),
                            }
                        );

                        const dados = await resposta.json().catch(() => null);

                        if (!resposta.ok) {
                            throw new Error(
                                dados?.message ||
                                dados?.mensagem ||
                                dados?.detail ||
                                "Não foi possível consultar o frete regional."
                            );
                        }

                        return dados;
                    })(),

                    (async () => {
                        const resposta = await api(
                            `/api/publico/lojas/${lojaId}/frete/superfrete`,
                            {
                                method: "POST",
                                publico: true,
                                body: JSON.stringify({ cepDestino: cep }),
                            }
                        );

                        const dados = await resposta.json().catch(() => null);

                        if (!resposta.ok) {
                            throw new Error(
                                dados?.message ||
                                dados?.mensagem ||
                                dados?.detail ||
                                "Não foi possível consultar a SuperFrete."
                            );
                        }

                        return dados;
                    })(),
                ]);

                const opcoes = [];

                if (regionalResult.status === "fulfilled") {
                    const regional = regionalResult.value;

                    if (
                        regional &&
                        regional.regiaoId != null &&
                        regional.valorFrete != null
                    ) {
                        opcoes.push({
                            tipo: "REGIONAL",
                            identificador: String(regional.regiaoId),
                            nome: `Entrega regional - ${regional.regiaoAtendida || endereco.cidade}`,
                            valorFrete: Number(regional.valorFrete),
                            prazoMinimoDias: Number(regional.prazoMinimoDias ?? 0),
                            prazoMaximoDias: Number(
                                regional.prazoMaximoDias ??
                                regional.prazoMinimoDias ??
                                0
                            ),
                        });
                    }
                }

                if (superfreteResult.status === "fulfilled") {
                    const opcoesSuperfrete = Array.isArray(superfreteResult.value?.opcoes)
                        ? superfreteResult.value.opcoes
                        : [];

                    opcoes.push(...opcoesSuperfrete);
                }

                if (!cancelado) {
                    setOpcoesFrete(opcoes);

                    if (opcoes.length === 0) {
                        setErroFrete(
                            "Não encontramos opções de entrega para este endereço. Verifique os dados ou entre em contato com a loja."
                        );
                    }
                }
            } catch (error) {
                if (!cancelado) {
                    setErroFrete(
                        error.message || "Não foi possível calcular as opções de frete."
                    );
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
    }, [
        tipoEntrega,
        lojaId,
        endereco.cep,
        endereco.bairro,
        endereco.cidade,
        endereco.estado,
    ]);

    async function carregarPagamentoPix(pedido) {
        if (!pedido?.numeroPedido || !pedido?.checkoutToken) {
            throw new Error("O pedido foi criado, mas os dados seguros do PIX não foram retornados.");
        }

        setCarregandoPix(true);
        setErroPix("");

        try {
            const query = new URLSearchParams({
                token: pedido.checkoutToken,
            });

            const resposta = await api(
                `/api/lojas/${lojaId}/pedidos/${encodeURIComponent(pedido.numeroPedido)}/pix?${query.toString()}`,
                { publico: true }
            );

            const dados = await resposta.json().catch(() => null);

            if (!resposta.ok) {
                throw new Error(
                    dados?.message ||
                    dados?.mensagem ||
                    dados?.detail ||
                    "Não foi possível gerar os dados do PIX."
                );
            }

            setPagamentoPix(dados);
        } catch (error) {
            setErroPix(error.message || "Erro ao carregar o PIX.");
        } finally {
            setCarregandoPix(false);
        }
    }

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

        if (carregandoPagamento || !configuracoesPagamento) {
            setErro("Aguarde o carregamento das formas de pagamento.");
            return;
        }

        if (!formaPagamento || !opcoesPagamento.some((opcao) => opcao.valor === formaPagamento)) {
            setErro("Selecione uma forma de pagamento disponível.");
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

            if (calculandoFrete || !freteSelecionado) {
                setErro("Selecione uma modalidade de frete antes de finalizar o pedido.");
                return;
            }
        }

        const payload = {
            nomeCliente: cliente.nome.trim(),
            telefoneCliente: cliente.telefone.trim(),
            modalidade: tipoEntrega === "entrega" ? "ENTREGA" : "RETIRADA",
            formaPagamento,
            endereco: tipoEntrega === "entrega" ? endereco : null,

            frete: tipoEntrega === "entrega" && freteSelecionado
                ? {
                    tipo: freteSelecionado.tipo,
                    identificador: freteSelecionado.identificador,
                    nome: freteSelecionado.nome,
                    valorFrete: Number(freteSelecionado.valorFrete),
                    prazoMinimoDias: freteSelecionado.prazoMinimoDias,
                    prazoMaximoDias: freteSelecionado.prazoMaximoDias,
                }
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

            if (formaPagamento === "PIX") {
                await carregarPagamentoPix(dados);
            }
        } catch (error) {
            setErro(error.message || "Erro ao criar pedido.");
        } finally {
            setEnviando(false);
        }
    }

    async function copiarCodigoPix() {
        if (!pagamentoPix?.codigoPix) return;

        try {
            await navigator.clipboard.writeText(pagamentoPix.codigoPix);
            setPixCopiado(true);
            setTimeout(() => setPixCopiado(false), 2200);
        } catch {
            setErroPix("Não foi possível copiar automaticamente. Selecione e copie o código PIX.");
        }
    }

    const valorFrete =
    tipoEntrega === "retirada"
        ? 0
        : Number(freteSelecionado?.valorFrete ?? 0);

const valorTotal = Number(total || 0) + valorFrete;


    useEffect(() => {
    if (!configuracoesPagamento) return;

    const disponiveis = [];

    if (configuracoesPagamento.pixAtivo) {
        disponiveis.push("PIX");
    }

    const pagamentoLocalAtivo =
        tipoEntrega === "entrega"
            ? configuracoesPagamento.pagamentoNaEntregaAtivo
            : configuracoesPagamento.pagamentoNaRetiradaAtivo;

    if (pagamentoLocalAtivo) {
        if (configuracoesPagamento.dinheiroAtivo) {
            disponiveis.push("DINHEIRO");
        }

        if (configuracoesPagamento.cartaoCreditoAtivo) {
            disponiveis.push("CARTAO_CREDITO");
        }

        if (configuracoesPagamento.cartaoDebitoAtivo) {
            disponiveis.push("CARTAO_DEBITO");
        }
    }

    setFormaPagamento((atual) =>
        disponiveis.includes(atual) ? atual : (disponiveis[0] || "")
    );
}, [configuracoesPagamento, tipoEntrega]);
    // Tela de confirmação do pedido.
    if (pedidoCriado) {
        const imagemPix = pagamentoPix?.qrCodeBase64
            ? (pagamentoPix.qrCodeBase64.startsWith("data:")
                ? pagamentoPix.qrCodeBase64
                : `data:image/png;base64,${pagamentoPix.qrCodeBase64}`)
            : "";

        return (
            <div
                style={estilosVitrine}
                className="min-h-screen bg-[var(--cor-fundo)] px-4 pt-10 font-['Poppins']"
            >
                <Navbar personalizacao={personalizacao} />

                <main className="mx-auto max-w-2xl pb-10 pt-20">
                    <section className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">
                        <div
                            className="mx-auto mb-5 flex size-20 items-center justify-center rounded-full"
                            style={{ backgroundColor: "var(--cor-secundaria)" }}
                        >
                            <PackageCheck size={42} style={{ color: "var(--cor-primaria)" }} />
                        </div>

                        <div className="text-center">
                            <h1 className="text-2xl font-bold text-gray-900">
                                Pedido realizado!
                            </h1>
                            <p className="mt-2 text-sm text-gray-500">
                                Seu pedido foi enviado para a loja com sucesso.
                            </p>
                        </div>

                        <div
                            className="my-7 rounded-xl p-5"
                            style={{ backgroundColor: "var(--cor-secundaria)" }}
                        >
                            <p className="text-sm text-gray-500">Número do pedido</p>
                            <p className="mt-1 text-xl font-bold" style={{ color: "var(--cor-primaria)" }}>
                                {pedidoCriado.numeroPedido}
                            </p>

                            <div className="my-4 border-t border-gray-200" />

                            <div className="flex justify-between text-sm">
                                <span className="text-gray-500">Subtotal</span>
                                <strong>{formatarPreco(pedidoCriado.valorSubtotal)}</strong>
                            </div>
                            <div className="mt-3 flex justify-between text-sm">
                                <span className="text-gray-500">Frete</span>
                                <strong>{formatarPreco(pedidoCriado.valorFrete)}</strong>
                            </div>
                            <div className="mt-4 flex justify-between text-lg">
                                <span className="font-bold">Total</span>
                                <strong style={{ color: "var(--cor-primaria)" }}>
                                    {formatarPreco(pedidoCriado.valorTotal)}
                                </strong>
                            </div>
                        </div>

                        {pedidoCriado.formaPagamento === "PIX" || formaPagamento === "PIX" ? (
                            <div className="mb-7 rounded-2xl border border-gray-200 p-5">
                                <div className="mb-4 text-center">
                                    <h2 className="text-lg font-bold text-gray-900">Pague com PIX</h2>
                                    <p className="mt-1 text-sm text-gray-500">
                                        Escaneie o QR Code ou copie o código PIX abaixo.
                                    </p>
                                </div>

                                {carregandoPix ? (
                                    <div className="flex flex-col items-center gap-3 py-8 text-sm text-gray-500">
                                        <LoaderCircle size={28} className="animate-spin" />
                                        Preparando seu pagamento...
                                    </div>
                                ) : imagemPix ? (
                                    <div className="flex flex-col items-center">
                                        <div className="rounded-xl border border-gray-100 bg-white p-3">
                                            <img
                                                src={imagemPix}
                                                alt="QR Code para pagamento PIX"
                                                className="h-56 w-56 object-contain"
                                            />
                                        </div>
                                        <p className="mt-3 text-sm font-semibold text-gray-800">
                                            Valor: {formatarPreco(pagamentoPix.valor ?? pedidoCriado.valorTotal)}
                                        </p>

                                        {pagamentoPix.codigoPix && (
                                            <div className="mt-5 w-full">
                                                <label className="mb-2 block text-sm font-semibold text-gray-700">
                                                    PIX copia e cola
                                                </label>
                                                <textarea
                                                    readOnly
                                                    value={pagamentoPix.codigoPix}
                                                    rows={4}
                                                    className="w-full resize-none rounded-xl border border-gray-200 bg-gray-50 p-3 text-xs text-gray-700 outline-none"
                                                />
                                                <button
                                                    type="button"
                                                    onClick={copiarCodigoPix}
                                                    className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-bold text-white transition hover:brightness-90"
                                                    style={{ backgroundColor: "var(--cor-primaria)" }}
                                                >
                                                    {pixCopiado ? <CheckCircle2 size={18} /> : <Copy size={18} />}
                                                    {pixCopiado ? "Código copiado!" : "Copiar código PIX"}
                                                </button>
                                            </div>
                                        )}
                                    </div>
                                ) : (
                                    <div className="rounded-xl bg-amber-50 p-4 text-sm text-amber-800">
                                        <p>{erroPix || "Não foi possível carregar o QR Code PIX."}</p>
                                        <button
                                            type="button"
                                            onClick={() => carregarPagamentoPix(pedidoCriado)}
                                            disabled={carregandoPix}
                                            className="mt-3 font-bold underline"
                                        >
                                            Tentar novamente
                                        </button>
                                    </div>
                                )}

                                <p className="mt-4 text-center text-xs text-gray-500">
                                    O pagamento será confirmado pela loja. Guarde o número do pedido.
                                </p>
                            </div>
                        ) : (
                            <div className="mb-7 rounded-xl border border-gray-200 p-4 text-sm text-gray-600">
                                Forma de pagamento: <strong>{formaPagamento.replaceAll("_", " ")}</strong>.
                                O pagamento será realizado no momento da {tipoEntrega === "entrega" ? "entrega" : "retirada"}.
                            </div>
                        )}

                        <p className="mb-6 text-center text-sm text-gray-500">
                            Status do pedido: <strong>{pedidoCriado.status}</strong>
                        </p>

                        <div className="text-center">
                            <Link
                                to={`/${slug}`}
                                className="inline-flex items-center justify-center rounded-xl px-6 py-3 font-bold text-white transition hover:brightness-90"
                                style={{ backgroundColor: "var(--cor-primaria)" }}
                            >
                                Voltar para a loja
                            </Link>
                        </div>
                    </section>
                </main>
            </div>
        );
    }

    const opcoesPagamento = [];

if (configuracoesPagamento) {
    if (configuracoesPagamento.pixAtivo) {
        opcoesPagamento.push({
            valor: "PIX",
            titulo: "PIX",
            descricao: "Pague antecipadamente pelo QR Code.",
            icone: "pix",
        });
    }

    const pagamentoLocalAtivo =
        tipoEntrega === "entrega"
            ? configuracoesPagamento.pagamentoNaEntregaAtivo
            : configuracoesPagamento.pagamentoNaRetiradaAtivo;

    if (pagamentoLocalAtivo) {
        if (configuracoesPagamento.dinheiroAtivo) {
            opcoesPagamento.push({
                valor: "DINHEIRO",
                titulo: "Dinheiro",
                descricao: "Pague no momento do recebimento.",
            });
        }

        if (configuracoesPagamento.cartaoCreditoAtivo) {
            opcoesPagamento.push({
                valor: "CARTAO_CREDITO",
                titulo: "Cartão de crédito",
                descricao: "Pague com cartão de crédito.",
            });
        }

        if (configuracoesPagamento.cartaoDebitoAtivo) {
            opcoesPagamento.push({
                valor: "CARTAO_DEBITO",
                titulo: "Cartão de débito",
                descricao: "Pague com cartão de débito.",
            });
        }
    }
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
                                <div className="mb-5 flex items-center gap-2">
                                    <CreditCard
                                        size={24}
                                        style={{ color: "var(--cor-primaria)" }}
                                    />

                                    <h2 className="text-lg font-bold text-gray-900">
                                        Forma de pagamento
                                    </h2>
                                </div>

                                {carregandoPagamento ? (
                                    <div className="flex items-center gap-2 text-sm text-gray-500">
                                        <LoaderCircle className="animate-spin" size={18} />
                                        Carregando formas de pagamento...
                                    </div>
                                ) : opcoesPagamento.length > 0 ? (
                                    <div className="grid gap-3 sm:grid-cols-2">
                                        {opcoesPagamento.map((opcao) => {
                                            const selecionado = formaPagamento === opcao.valor;

                                            return (
                                                <button
                                                    key={opcao.valor}
                                                    type="button"
                                                    onClick={() => setFormaPagamento(opcao.valor)}
                                                    className="flex items-center justify-between rounded-xl border-2 p-4 text-left transition"
                                                    style={{
                                                        borderColor: selecionado
                                                            ? "var(--cor-primaria)"
                                                            : "#e5e7eb",
                                                        backgroundColor: selecionado
                                                            ? "var(--cor-secundaria)"
                                                            : "#fff",
                                                    }}
                                                >
                                                    <div>
                                                        <h3 className="font-semibold text-gray-900">
                                                            {opcao.titulo}
                                                        </h3>

                                                        <p className="mt-1 text-xs text-gray-500">
                                                            {opcao.descricao}
                                                        </p>
                                                    </div>

                                                    {selecionado ? (
                                                        <Check
                                                            size={21}
                                                            style={{ color: "var(--cor-primaria)" }}
                                                        />
                                                    ) : (
                                                        <Circle size={21} className="text-gray-300" />
                                                    )}
                                                </button>
                                            );
                                        })}
                                    </div>
                                ) : (
                                    <p className="rounded-xl bg-gray-50 p-4 text-sm text-gray-500">
                                        Esta loja não possui formas de pagamento disponíveis para esta modalidade.
                                    </p>
                                )}

                                {formaPagamento === "PIX" && (
                                    <div className="mt-4 rounded-xl border border-gray-200 p-4">
                                        <p className="text-sm font-medium text-gray-800">
                                            Pagamento via PIX
                                        </p>
                                        <p className="mt-1 text-xs text-gray-500">
                                            Após confirmar o pedido, você receberá o QR Code e o código
                                            PIX para realizar o pagamento.
                                        </p>
                                    </div>
                                )}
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
                                            <span className="font-medium text-gray-700">Frete</span>
                                            <Info size={16} className="text-gray-500" />
                                        </div>

                                        <span className="font-bold text-gray-900">
                                            {tipoEntrega === "retirada"
                                                ? "Grátis"
                                                : calculandoFrete
                                                    ? "Calculando..."
                                                    : freteSelecionado
                                                        ? formatarPreco(freteSelecionado.valorFrete)
                                                        : opcoesFrete.length > 0
                                                            ? "Selecione uma opção"
                                                            : "Informe o CEP"}
                                        </span>
                                    </div>

                                    {tipoEntrega === "entrega" && opcoesFrete.length > 0 && (
                                        <div className="mt-3 space-y-3">
                                            <p className="text-sm font-semibold text-gray-800">
                                                Escolha a modalidade de entrega
                                            </p>

                                            {opcoesFrete.map((opcao) => {
                                                const selecionado =
                                                    freteSelecionado?.tipo === opcao.tipo &&
                                                    freteSelecionado?.identificador === opcao.identificador;

                                                return (
                                                    <button
                                                        key={`${opcao.tipo}-${opcao.identificador}`}
                                                        type="button"
                                                        onClick={() => setFreteSelecionado(opcao)}
                                                        className="flex w-full items-center justify-between rounded-xl border-2 p-3 text-left transition"
                                                        style={{
                                                            borderColor: selecionado ? "var(--cor-primaria)" : "#e5e7eb",
                                                            backgroundColor: selecionado ? "var(--cor-secundaria)" : "#fff",
                                                        }}
                                                    >
                                                        <div className="flex items-center gap-3">
                                                            <Truck size={21} style={{ color: "var(--cor-primaria)" }} />
                                                            <div>
                                                                <p className="font-semibold text-gray-900">{opcao.nome}</p>
                                                                <p className="mt-0.5 text-[11px] font-medium text-gray-400">
                                                                    {opcao.tipo === "REGIONAL" ? "Frete definido pela loja" : "Cotação SuperFrete"}
                                                                </p>
                                                                <p className="mt-1 text-xs text-gray-500">
                                                                    {Number(opcao.prazoMinimoDias) === Number(opcao.prazoMaximoDias)
                                                                        ? `${opcao.prazoMinimoDias} dias úteis`
                                                                        : `${opcao.prazoMinimoDias} a ${opcao.prazoMaximoDias} dias úteis`}
                                                                </p>
                                                            </div>
                                                        </div>

                                                        <div className="text-right">
                                                            <p className="font-bold text-gray-900">
                                                                {formatarPreco(opcao.valorFrete)}
                                                            </p>
                                                            {selecionado && (
                                                                <Check size={18} className="ml-auto mt-1" style={{ color: "var(--cor-primaria)" }} />
                                                            )}
                                                        </div>
                                                    </button>
                                                );
                                            })}
                                        </div>
                                    )}

                                    {tipoEntrega === "entrega" && erroFrete && (
                                        <p className="text-sm text-red-600">{erroFrete}</p>
                                    )}

                                    {tipoEntrega === "entrega" && freteSelecionado && (
                                        <div className="rounded-lg bg-green-50 p-3 text-sm text-green-700">
                                            <p className="font-semibold">Frete selecionado com sucesso</p>
                                            <p>
                                                {freteSelecionado.nome} · Prazo de {freteSelecionado.prazoMinimoDias === freteSelecionado.prazoMaximoDias
                                                    ? `${freteSelecionado.prazoMinimoDias} dias úteis`
                                                    : `${freteSelecionado.prazoMinimoDias} a ${freteSelecionado.prazoMaximoDias} dias úteis`}
                                            </p>
                                        </div>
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
                                        carregandoPagamento ||
                                        !configuracoesPagamento ||
                                        !formaPagamento ||
                                        !lojaId ||
                                        (tipoEntrega === "entrega" &&
                                            (!freteSelecionado || calculandoFrete))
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
                                    ) : carregandoPagamento ? (
                                        "Carregando pagamentos..."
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
