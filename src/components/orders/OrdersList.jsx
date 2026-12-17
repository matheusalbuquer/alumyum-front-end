
import { useEffect, useMemo, useState } from "react";
import {
    Search,
    SlidersHorizontal,
    CalendarDays,
    Clock3,
    Truck,
    CircleCheck,
    XCircle,
    MoreHorizontal,
    ChevronLeft,
    ChevronRight,
    ClipboardList,
    RefreshCw,
    X,
    Package,
    MapPin,
    CreditCard,
    MessageCircle,
    ShoppingBag,
    UserRound,
    Receipt,
    Tag,
    ArrowUpRight,
} from "lucide-react";

import { api } from "../../services/api";

const PAGE_SIZE = 10;

const STATUS = [
    { value: "", label: "Todos" },
    { value: "AGUARDANDO_CONFIRMACAO", label: "Aguardando confirmação" },
    { value: "CONFIRMADO", label: "Confirmados" },
    { value: "AGUARDANDO_PAGAMENTO", label: "Aguardando pagamento" },
    { value: "PAGO", label: "Pagos" },
    { value: "EM_SEPARACAO", label: "Em preparação" },
    { value: "ENVIADO", label: "Enviados" },
    { value: "ENTREGUE", label: "Concluídos" },
    { value: "CANCELADO", label: "Cancelados" },
];

const STATUS_STYLE = {
    AGUARDANDO_PAGAMENTO: {
        label: "Aguardando pagamento",
        className: "bg-amber-50 text-amber-700 border-amber-200",
        icon: Clock3,
    },
    CONFIRMADO: {
        label: "Confirmado",
        className: "bg-blue-50 text-blue-700 border-blue-200",
        icon: CircleCheck,
    },
    EM_SEPARACAO: {
        label: "Em preparação",
        className: "bg-orange-50 text-orange-700 border-orange-200",
        icon: Package,
    },
    ENVIADO: {
        label: "Enviado",
        className: "bg-violet-50 text-violet-700 border-violet-200",
        icon: Truck,
    },
    ENTREGUE: {
        label: "Concluído",
        className: "bg-emerald-50 text-emerald-700 border-emerald-200",
        icon: CircleCheck,
    },
    CANCELADO: {
        label: "Cancelado",
        className: "bg-red-50 text-red-700 border-red-200",
        icon: XCircle,
    },
    PAGO: {
        label: "Pago",
        className: "bg-emerald-50 text-emerald-700 border-emerald-200",
        icon: CircleCheck,
    },
};

const STATUS_OPTIONS = [
    { value: "RASCUNHO", label: "Rascunho" },
    { value: "AGUARDANDO_CONFIRMACAO", label: "Aguardando confirmação" },
    { value: "CONFIRMADO", label: "Confirmado" },
    { value: "AGUARDANDO_PAGAMENTO", label: "Aguardando pagamento" },
    { value: "PAGO", label: "Pago" },
    { value: "EM_SEPARACAO", label: "Em preparação" },
    { value: "ENVIADO", label: "Enviado" },
    { value: "ENTREGUE", label: "Concluído" },
    { value: "CANCELADO", label: "Cancelado" },
];

const ORIGEM_LABEL = {
    CHATBOT: "WhatsApp",
    VITRINE: "Vitrine",
    PDV: "PDV",
};

const PAGAMENTO_LABEL = {
    PIX: "PIX",
    DINHEIRO: "Dinheiro",
    CARTAO_CREDITO: "Cartão de crédito",
    CARTAO_DEBITO: "Cartão de débito",
};

function moeda(valor) {
    return Number(valor ?? 0).toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL",
    });
}

function dataFormatada(valor) {
    if (!valor) return "—";

    const data = new Date(valor);

    if (Number.isNaN(data.getTime())) return "—";

    return data.toLocaleString("pt-BR", {
        dateStyle: "short",
        timeStyle: "short",
    });
}

function StatusBadge({ status }) {
    const config = STATUS_STYLE[status] || {
        label: String(status || "Não informado").replaceAll("_", " "),
        className: "bg-slate-100 text-slate-600 border-slate-200",
        icon: Clock3,
    };

    const Icon = config.icon;

    return (
        <span className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold ${config.className}`}>
            <Icon size={13} />
            {config.label}
        </span>
    );
}

function InfoCard({ icon: Icon, label, children }) {
    return (
        <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-3.5">
            <div className="mb-2 flex items-center gap-2 text-xs font-medium text-slate-400">
                <Icon size={15} />
                {label}
            </div>
            <div className="text-sm font-semibold text-slate-800">
                {children || "Não informado"}
            </div>
        </div>
    );
}

function DetalhesPedido({
    pedido,
    onClose,
    onStatusChange,
    atualizandoStatus,
    mensagemStatus,
    tipoMensagemStatus,
}) {
    const [aba, setAba] = useState("detalhes");

    useEffect(() => {
        setAba("detalhes");
    }, [pedido?.id]);

    if (!pedido) return null;

    const abas = [
        { id: "detalhes", label: "Detalhes", icon: Receipt },
        { id: "entrega", label: "Entrega", icon: Truck },
        { id: "pagamento", label: "Pagamento", icon: CreditCard },
    ];

    const origem = ORIGEM_LABEL[pedido.origem] || pedido.origem;
    const pagamento = PAGAMENTO_LABEL[pedido.formaPagamento] || pedido.formaPagamento;

    return (
        <div className="fixed inset-0 z-50 flex justify-end">
            <button
                type="button"
                aria-label="Fechar detalhes"
                onClick={onClose}
                className="absolute inset-0 bg-slate-950/40 backdrop-blur-[2px]"
            />

            <aside className="relative flex h-full w-full max-w-[560px] flex-col bg-white shadow-2xl animate-in slide-in-from-right duration-300">

                {/* Cabeçalho */}
                <div className="border-b border-slate-100 px-6 pb-5 pt-6">
                    <div className="flex items-start justify-between gap-4">
                        <div>
                            <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#B83225]">
                                <ShoppingBag size={14} />
                                Detalhes do pedido
                            </div>

                            <h2 className="text-2xl font-bold tracking-tight text-slate-900">
                                #{pedido.numeroPedido}
                            </h2>

                            <p className="mt-1 text-xs text-slate-400">
                                Criado em {dataFormatada(pedido.dataCriacao)}
                            </p>
                        </div>

                        <button
                            type="button"
                            onClick={onClose}
                            className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-500 transition hover:bg-red-50 hover:text-[#B83225]"
                        >
                            <X size={19} />
                        </button>
                    </div>

                    <div className="mt-4 flex flex-wrap items-center gap-2">
                        <StatusBadge status={pedido.status} />

                        {origem && (
                            <span className="rounded-full bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-600">
                                Origem: {origem}
                            </span>
                        )}
                    </div>

                    <div className="mt-5 rounded-2xl border border-slate-200 bg-slate-50/70 p-4">
                        <div className="mb-2 flex items-center justify-between gap-3">
                            <label
                                htmlFor="status-pedido"
                                className="text-xs font-bold uppercase tracking-wide text-slate-500"
                            >
                                Atualizar status
                            </label>
                            {atualizandoStatus && (
                                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#e8301f]">
                                    <RefreshCw size={13} className="animate-spin" />
                                    Salvando...
                                </span>
                            )}
                        </div>

                        <select
                            id="status-pedido"
                            value={pedido.status || ""}
                            disabled={atualizandoStatus}
                            onChange={(event) => onStatusChange(pedido, event.target.value)}
                            className="h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm font-semibold text-slate-700 outline-none transition focus:border-[#e8301f] focus:ring-4 focus:ring-red-100 disabled:cursor-not-allowed disabled:bg-slate-100 disabled:opacity-70"
                        >
                            {!STATUS_OPTIONS.some((item) => item.value === pedido.status) && (
                                <option value={pedido.status || ""}>
                                    {String(pedido.status || "Status desconhecido").replaceAll("_", " ")}
                                </option>
                            )}
                            {STATUS_OPTIONS.map((item) => (
                                <option key={item.value} value={item.value}>
                                    {item.label}
                                </option>
                            ))}
                        </select>

                        {mensagemStatus && (
                            <p className={`mt-2 text-xs font-medium ${
                                tipoMensagemStatus === "sucesso"
                                    ? "text-emerald-600"
                                    : "text-red-600"
                            }`}>
                                {mensagemStatus}
                            </p>
                        )}
                    </div>
                </div>

                {/* Navegação */}
                <div className="flex border-b border-slate-100 px-5">
                    {abas.map((item) => {
                        const Icon = item.icon;

                        return (
                            <button
                                key={item.id}
                                type="button"
                                onClick={() => setAba(item.id)}
                                className={`flex flex-1 items-center justify-center gap-2 border-b-2 px-2 py-4 text-xs font-semibold transition ${
                                    aba === item.id
                                        ? "border-[#B83225] text-[#B83225]"
                                        : "border-transparent text-slate-400 hover:text-slate-700"
                                }`}
                            >
                                <Icon size={15} />
                                {item.label}
                            </button>
                        );
                    })}
                </div>

                {/* Conteúdo */}
                <div className="flex-1 space-y-5 overflow-y-auto p-6">

                    {aba === "detalhes" && (
                        <>
                            <section>
                                <div className="mb-3 flex items-center gap-2">
                                    <UserRound size={17} className="text-[#B83225]" />
                                    <h3 className="text-sm font-bold text-slate-800">
                                        Dados do cliente
                                    </h3>
                                </div>

                                <div className="rounded-xl border border-slate-100 p-4">
                                    <p className="font-semibold text-slate-800">
                                        {pedido.nomeCliente || "Cliente não informado"}
                                    </p>

                                    <p className="mt-1 text-sm text-slate-500">
                                        {pedido.telefoneCliente || "Telefone não informado"}
                                    </p>

                                    {pedido.telefoneCliente && (
                                        <a
                                            href={`https://wa.me/${String(pedido.telefoneCliente).replace(/\D/g, "")}`}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="mt-3 inline-flex items-center gap-2 text-xs font-semibold text-[#B83225] hover:underline"
                                        >
                                            <MessageCircle size={15} />
                                            Conversar pelo WhatsApp
                                            <ArrowUpRight size={13} />
                                        </a>
                                    )}
                                </div>
                            </section>

                            <section>
                                <div className="mb-3 flex items-center gap-2">
                                    <Package size={17} className="text-[#B83225]" />
                                    <h3 className="text-sm font-bold text-slate-800">
                                        Produtos do pedido
                                    </h3>
                                </div>

                                <div className="divide-y divide-slate-100 rounded-xl border border-slate-100">
                                    {(pedido.itens || []).length > 0 ? (
                                        pedido.itens.map((item, index) => (
                                            <div key={`${item.variacaoProdutoId}-${index}`} className="flex items-start justify-between gap-4 p-4">
                                                <div className="min-w-0">
                                                    <p className="text-sm font-semibold text-slate-800">
                                                        {item.nomeProduto}
                                                    </p>

                                                    <p className="mt-1 text-xs text-slate-400">
                                                        SKU: {item.sku || "Não informado"}
                                                    </p>

                                                    <p className="mt-2 text-xs text-slate-500">
                                                        {item.quantidade} × {moeda(item.precoUnitario)}
                                                    </p>
                                                </div>

                                                <p className="shrink-0 text-sm font-bold text-slate-800">
                                                    {moeda(item.subtotal)}
                                                </p>
                                            </div>
                                        ))
                                    ) : (
                                        <p className="p-4 text-sm text-slate-400">
                                            Nenhum item encontrado neste pedido.
                                        </p>
                                    )}
                                </div>
                            </section>

                            <section className="rounded-xl border border-slate-100 p-4">
                                <h3 className="mb-3 text-sm font-bold text-slate-800">
                                    Resumo financeiro
                                </h3>

                                <div className="space-y-3 text-sm">
                                    <div className="flex justify-between text-slate-500">
                                        <span>Subtotal</span>
                                        <span>{moeda(pedido.valorSubtotal)}</span>
                                    </div>

                                    <div className="flex justify-between text-slate-500">
                                        <span>Desconto</span>
                                        <span>{moeda(pedido.valorDesconto)}</span>
                                    </div>

                                    <div className="flex justify-between text-slate-500">
                                        <span>Frete</span>
                                        <span>{moeda(pedido.valorFrete)}</span>
                                    </div>

                                    <div className="border-t border-dashed border-slate-200 pt-3">
                                        <div className="flex items-center justify-between">
                                            <span className="font-bold text-slate-800">
                                                Total do pedido
                                            </span>
                                            <span className="text-xl font-bold text-[#B83225]">
                                                {moeda(pedido.valorTotal)}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </section>

                            {pedido.observacoes && (
                                <section>
                                    <h3 className="mb-2 text-sm font-bold text-slate-800">
                                        Observações do cliente
                                    </h3>
                                    <div className="rounded-xl border border-amber-100 bg-amber-50 p-4 text-sm leading-relaxed text-amber-900">
                                        {pedido.observacoes}
                                    </div>
                                </section>
                            )}
                        </>
                    )}

                    {aba === "entrega" && (
                        <>
                            <div className="rounded-xl bg-red-50 p-4">
                                <div className="flex items-center gap-3">
                                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-[#B83225]">
                                        <Truck size={21} />
                                    </div>
                                    <div>
                                        <p className="text-sm font-bold text-slate-800">
                                            Informações de entrega
                                        </p>
                                        <p className="mt-0.5 text-xs text-slate-500">
                                            Dados registrados no pedido
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <InfoCard icon={MapPin} label="Endereço de entrega">
                                <span className="whitespace-pre-wrap font-medium leading-relaxed">
                                    {pedido.enderecoEntrega || "Endereço não informado"}
                                </span>
                            </InfoCard>

                            <InfoCard icon={Truck} label="Valor do frete">
                                {moeda(pedido.valorFrete)}
                            </InfoCard>

                            <div className="rounded-xl border border-slate-100 p-4">
                                <p className="text-sm font-bold text-slate-800">
                                    Observações
                                </p>
                                <p className="mt-2 whitespace-pre-wrap text-sm leading-relaxed text-slate-500">
                                    {pedido.observacoes || "Nenhuma observação registrada."}
                                </p>
                            </div>

                            <div className="rounded-xl border border-dashed border-slate-200 p-4 text-center">
                                <Truck size={24} className="mx-auto text-slate-300" />
                                <p className="mt-2 text-sm font-semibold text-slate-600">
                                    Acompanhamento da entrega
                                </p>
                                <p className="mt-1 text-xs leading-relaxed text-slate-400">
                                    Ainda não recebemos os dados de modalidade, prazo ou rastreamento neste retorno da API.
                                </p>
                            </div>
                        </>
                    )}

                    {aba === "pagamento" && (
                        <>
                            <div className="rounded-xl bg-red-50 p-4">
                                <div className="flex items-center gap-3">
                                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-[#B83225]">
                                        <CreditCard size={21} />
                                    </div>
                                    <div>
                                        <p className="text-sm font-bold text-slate-800">
                                            Pagamento do pedido
                                        </p>
                                        <p className="mt-0.5 text-xs text-slate-500">
                                            Informações registradas
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <InfoCard icon={CreditCard} label="Forma de pagamento">
                                {pagamento || "Não informada"}
                            </InfoCard>

                            <InfoCard icon={Receipt} label="Status do pedido">
                                <StatusBadge status={pedido.status} />
                            </InfoCard>

                            <InfoCard icon={Tag} label="Valor total">
                                {moeda(pedido.valorTotal)}
                            </InfoCard>

                            <div className="rounded-xl border border-dashed border-slate-200 p-4 text-center">
                                <p className="text-sm font-semibold text-slate-600">
                                    Situação da transação
                                </p>
                                <p className="mt-1 text-xs leading-relaxed text-slate-400">
                                    A situação específica do pagamento ainda não está disponível neste retorno. O status acima representa o status do pedido.
                                </p>
                            </div>
                        </>
                    )}
                </div>

                {/* Rodapé */}
                <div className="border-t border-slate-100 bg-white p-5">
                    <div className="flex items-center justify-between gap-3">
                        <div>
                            <p className="text-xs text-slate-400">
                                Total do pedido
                            </p>
                            <p className="text-xl font-bold text-slate-900">
                                {moeda(pedido.valorTotal)}
                            </p>
                        </div>

                        <button
                            type="button"
                            onClick={onClose}
                            className="rounded-xl bg-[#B83225] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#98291F]"
                        >
                            Fechar detalhes
                        </button>
                    </div>
                </div>
            </aside>
        </div>
    );
}

export default function OrdersList() {
    const [orders, setOrders] = useState([]);
    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("");
    const [periodFilter, setPeriodFilter] = useState("TODOS");
    const [page, setPage] = useState(0);
    const [totalPages, setTotalPages] = useState(0);
    const [totalElements, setTotalElements] = useState(0);
    const [lojaId, setLojaId] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [selectedOrder, setSelectedOrder] = useState(null);
    const [atualizandoStatus, setAtualizandoStatus] = useState(false);
    const [mensagemStatus, setMensagemStatus] = useState("");
    const [tipoMensagemStatus, setTipoMensagemStatus] = useState("");

    // Identifica a loja vinculada ao usuário autenticado antes de buscar os pedidos.
    useEffect(() => {
        let ativo = true;

        async function carregarLojaDoUsuario() {
            setLoading(true);
            setError("");

            try {
                const response = await api("/usuarios/me");

                if (!response.ok) {
                    const texto = await response.text();
                    let mensagem = texto;

                    try {
                        const erroJson = texto ? JSON.parse(texto) : null;
                        mensagem = erroJson?.mensagem || erroJson?.message || texto;
                    } catch {
                        // Mantém a mensagem original quando a API não retornar JSON.
                    }

                    throw new Error(
                        mensagem || `Não foi possível identificar a loja (${response.status}).`
                    );
                }

                const usuario = await response.json();
                const idLoja = usuario?.lojaId ?? usuario?.loja?.id;

                if (!idLoja) {
                    throw new Error("O usuário autenticado não possui uma loja vinculada.");
                }

                if (ativo) {
                    setLojaId(idLoja);
                }
            } catch (err) {
                if (ativo) {
                    setError(err.message || "Não foi possível identificar a loja.");
                    setLoading(false);
                }
            }
        }

        carregarLojaDoUsuario();

        return () => {
            ativo = false;
        };
    }, []);

    async function atualizarStatusPedido(pedido, novoStatus) {
        if (!lojaId || !pedido?.id || !novoStatus || novoStatus === pedido.status || atualizandoStatus) {
            return;
        }

        const statusAnterior = pedido.status;

        setAtualizandoStatus(true);
        setMensagemStatus("");
        setTipoMensagemStatus("");

        try {
            const response = await api(
                `/api/lojas/${lojaId}/pedidos/${pedido.id}/status`,
                {
                    method: "PATCH",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({ status: novoStatus }),
                }
            );

            if (!response.ok) {
                const texto = await response.text();
                let mensagem = texto;

                try {
                    const erroJson = texto ? JSON.parse(texto) : null;
                    mensagem = erroJson?.mensagem || erroJson?.message || texto;
                } catch {
                    // A API também pode retornar uma mensagem em texto puro.
                }

                throw new Error(mensagem || `Não foi possível atualizar o pedido (${response.status}).`);
            }

            const pedidoAtualizado = await response.json();

            setOrders((anteriores) =>
                anteriores.map((item) =>
                    item.id === pedido.id
                        ? { ...item, ...pedidoAtualizado, status: pedidoAtualizado.status || novoStatus }
                        : item
                )
            );

            setSelectedOrder((anterior) =>
                anterior?.id === pedido.id
                    ? { ...anterior, ...pedidoAtualizado, status: pedidoAtualizado.status || novoStatus }
                    : anterior
            );

            setMensagemStatus("Status atualizado com sucesso.");
            setTipoMensagemStatus("sucesso");

            // Atualiza os totais e respeita o filtro atualmente selecionado.
            await carregarPedidos();
        } catch (err) {
            setMensagemStatus(err.message || "Erro ao atualizar o status.");
            setTipoMensagemStatus("erro");

            // Mantém o status visual anterior caso a operação tenha falhado.
            setSelectedOrder((anterior) =>
                anterior?.id === pedido.id
                    ? { ...anterior, status: statusAnterior }
                    : anterior
            );
        } finally {
            setAtualizandoStatus(false);
        }
    }

    async function carregarPedidos() {
        if (!lojaId) return;

        setLoading(true);
        setError("");

        try {
            const params = new URLSearchParams({
                pagina: String(page),
                tamanho: String(PAGE_SIZE),
            });

            if (statusFilter) {
                params.set("status", statusFilter);
            }

            const response = await api(
                `/api/lojas/${lojaId}/pedidos?${params.toString()}`
            );

            if (!response.ok) {
                const mensagem = await response.text();
                throw new Error(mensagem || "Erro ao carregar pedidos.");
            }

            const resultado = await response.json();

            setOrders(resultado.content || []);
            setTotalPages(resultado.totalPages || 0);
            setTotalElements(resultado.totalElements || 0);
        } catch (err) {
            setError(err.message || "Erro ao carregar pedidos.");
            setOrders([]);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        carregarPedidos();
    }, [lojaId, page, statusFilter]);

    const pedidosFiltrados = useMemo(() => {
        const termo = search.trim().toLowerCase();

        return orders.filter((pedido) => {
            const correspondeBusca =
                !termo ||
                String(pedido.numeroPedido || "").toLowerCase().includes(termo) ||
                String(pedido.nomeCliente || "").toLowerCase().includes(termo) ||
                String(pedido.telefoneCliente || "").includes(termo);

            const dataPedido = pedido.dataCriacao
                ? new Date(pedido.dataCriacao)
                : null;

            const dias = dataPedido
                ? (Date.now() - dataPedido.getTime()) / 86400000
                : null;

            const correspondePeriodo =
                periodFilter === "TODOS" ||
                (dias !== null &&
                    dias >= 0 &&
                    dias <= Number(periodFilter));

            return correspondeBusca && correspondePeriodo;
        });
    }, [orders, search, periodFilter]);

    const contagemStatus = useMemo(() => {
        return orders.reduce((acc, pedido) => {
            acc[pedido.status] = (acc[pedido.status] || 0) + 1;
            return acc;
        }, {});
    }, [orders]);

    function selecionarStatus(status) {
        setStatusFilter(status);
        setPage(0);
    }

    return (
        <>
            <section className="space-y-7 font-['Poppins']">

                {/* Resumo */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    <div className="rounded-2xl border border-slate-200 bg-white p-5">
                        <div className="flex items-center justify-between">
                            <span className="text-sm font-medium text-slate-500">
                                Pedidos encontrados
                            </span>
                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-50 text-[#B83225]">
                                <ClipboardList size={20} />
                            </div>
                        </div>
                        <p className="mt-4 text-3xl font-bold tracking-tight text-slate-900">
                            {totalElements}
                        </p>
                        <p className="mt-1 text-xs text-slate-400">
                            Resultado da consulta atual
                        </p>
                    </div>

                    <div className="rounded-2xl border border-slate-200 bg-white p-5">
                        <div className="flex items-center justify-between">
                            <span className="text-sm font-medium text-slate-500">
                                Aguardando pagamento
                            </span>
                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
                                <Clock3 size={20} />
                            </div>
                        </div>
                        <p className="mt-4 text-3xl font-bold tracking-tight text-slate-900">
                            {contagemStatus.AGUARDANDO_PAGAMENTO || 0}
                        </p>
                        <p className="mt-1 text-xs text-slate-400">
                            Nesta página
                        </p>
                    </div>

                    <div className="rounded-2xl border border-slate-200 bg-white p-5">
                        <div className="flex items-center justify-between">
                            <span className="text-sm font-medium text-slate-500">
                                Em preparação
                            </span>
                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-50 text-orange-600">
                                <Package size={20} />
                            </div>
                        </div>
                        <p className="mt-4 text-3xl font-bold tracking-tight text-slate-900">
                            {contagemStatus.EM_SEPARACAO || 0}
                        </p>
                        <p className="mt-1 text-xs text-slate-400">
                            Nesta página
                        </p>
                    </div>

                    <div className="rounded-2xl border border-slate-200 bg-white p-5">
                        <div className="flex items-center justify-between">
                            <span className="text-sm font-medium text-slate-500">
                                Concluídos
                            </span>
                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                                <CircleCheck size={20} />
                            </div>
                        </div>
                        <p className="mt-4 text-3xl font-bold tracking-tight text-slate-900">
                            {contagemStatus.ENTREGUE || 0}
                        </p>
                        <p className="mt-1 text-xs text-slate-400">
                            Nesta página
                        </p>
                    </div>
                </div>

                {/* Título e filtros */}
                <div className="space-y-4">
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                        <div>
                            <h2 className="text-xl font-bold tracking-tight text-slate-900">
                                Central de pedidos
                            </h2>
                            <p className="mt-1 text-sm text-slate-500">
                                Acompanhe as vendas e gerencie cada pedido da sua loja.
                            </p>
                        </div>

                        <button
                            type="button"
                            onClick={carregarPedidos}
                            disabled={loading}
                            className="inline-flex items-center justify-center gap-2 self-start rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-600 transition hover:border-[#B83225] hover:text-[#B83225] disabled:opacity-50 sm:self-auto"
                        >
                            <RefreshCw size={16} className={loading ? "animate-spin" : ""} />
                            Atualizar
                        </button>
                    </div>

                    {/* Abas */}
                    <div className="flex gap-1.5 overflow-x-auto rounded-xl bg-slate-50 p-1.5 [scrollbar-width:thin] [scrollbar-color:#cbd5e1_transparent]">
                        {STATUS.map((item) => {
                            const ativo = statusFilter === item.value;
                            const quantidade = item.value
                                ? contagemStatus[item.value] || 0
                                : totalElements;

                            return (
                                <button
                                    key={item.value || "todos"}
                                    type="button"
                                    onClick={() => selecionarStatus(item.value)}
                                    className={`flex shrink-0 items-center gap-2 border-b-2 px-3 py-3 text-sm font-semibold transition ${
                                        ativo
                                            ? "border-[#B83225] text-[#B83225]"
                                            : "border-transparent text-slate-400 hover:text-slate-700"
                                    }`}
                                >
                                    {item.label}
                                    <span className={`rounded-md px-1.5 py-0.5 text-[10px] ${
                                        ativo
                                            ? "bg-red-50 text-[#B83225]"
                                            : "bg-slate-100 text-slate-500"
                                    }`}>
                                        {quantidade}
                                    </span>
                                </button>
                            );
                        })}
                    </div>

                    {/* Busca */}
                    <div className="flex flex-col gap-3 lg:flex-row">
                        <div className="flex h-12 min-w-0 flex-1 items-center gap-3 rounded-xl border border-slate-200 bg-slate-50/60 px-4 transition focus-within:border-[#B83225] focus-within:bg-white focus-within:ring-4 focus-within:ring-red-50">
                            <Search size={19} className="shrink-0 text-slate-400" />
                            <input
                                value={search}
                                onChange={(event) => setSearch(event.target.value)}
                                placeholder="Buscar por número, cliente ou telefone..."
                                className="w-full bg-transparent text-sm text-slate-700 outline-none placeholder:text-slate-400"
                            />
                        </div>

                        <div className="flex h-12 items-center gap-2 rounded-xl border border-slate-200 bg-white px-4">
                            <CalendarDays size={17} className="text-[#B83225]" />
                            <select
                                value={periodFilter}
                                onChange={(event) => setPeriodFilter(event.target.value)}
                                className="bg-transparent text-sm text-slate-600 outline-none"
                            >
                                <option value="TODOS">Todo o período</option>
                                <option value="7">Últimos 7 dias</option>
                                <option value="30">Últimos 30 dias</option>
                            </select>
                        </div>
                    </div>
                </div>

                {/* Listagem */}
                <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-[0_4px_18px_rgba(15,23,42,0.035)]">
                    <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
                        <div>
                            <h3 className="text-sm font-bold text-slate-800">
                                Pedidos recebidos
                            </h3>
                            <p className="mt-1 text-xs text-slate-400">
                                Selecione um pedido para ver todas as informações.
                            </p>
                        </div>

                        <span className="rounded-lg bg-red-50 px-3 py-1.5 text-xs font-semibold text-[#B83225]">
                            {pedidosFiltrados.length} nesta página
                        </span>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full min-w-[900px] text-left">
                            <thead>
                                <tr className="bg-slate-50/80 text-[10px] font-bold uppercase tracking-[0.12em] text-slate-400">
                                    <th className="px-5 py-4">Pedido</th>
                                    <th className="px-5 py-4">Cliente</th>
                                    <th className="px-5 py-4">Origem</th>
                                    <th className="px-5 py-4">Data</th>
                                    <th className="px-5 py-4">Itens</th>
                                    <th className="px-5 py-4">Valor</th>
                                    <th className="px-5 py-4">Status</th>
                                    <th className="px-5 py-4"></th>
                                </tr>
                            </thead>

                            <tbody className="divide-y divide-slate-100">
                                {loading ? (
                                    <tr>
                                        <td colSpan={8} className="py-20 text-center">
                                            <RefreshCw size={24} className="mx-auto animate-spin text-[#B83225]" />
                                            <p className="mt-3 text-sm text-slate-400">
                                                Carregando pedidos...
                                            </p>
                                        </td>
                                    </tr>
                                ) : error ? (
                                    <tr>
                                        <td colSpan={8} className="px-5 py-16 text-center">
                                            <XCircle size={28} className="mx-auto text-red-400" />
                                            <p className="mt-3 text-sm font-semibold text-slate-700">
                                                Não foi possível carregar os pedidos
                                            </p>
                                            <p className="mt-1 text-xs text-slate-400">
                                                {error}
                                            </p>
                                            <button
                                                type="button"
                                                onClick={carregarPedidos}
                                                className="mt-4 rounded-lg bg-[#B83225] px-4 py-2 text-xs font-semibold text-white"
                                            >
                                                Tentar novamente
                                            </button>
                                        </td>
                                    </tr>
                                ) : pedidosFiltrados.length === 0 ? (
                                    <tr>
                                        <td colSpan={8} className="px-5 py-20 text-center">
                                            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-50 text-slate-300">
                                                <ClipboardList size={27} />
                                            </div>
                                            <p className="mt-4 text-sm font-semibold text-slate-700">
                                                Nenhum pedido encontrado
                                            </p>
                                            <p className="mt-1 text-xs text-slate-400">
                                                Tente alterar sua busca ou os filtros.
                                            </p>
                                        </td>
                                    </tr>
                                ) : (
                                    pedidosFiltrados.map((pedido) => (
                                        <tr
                                            key={pedido.id}
                                            onClick={() => setSelectedOrder(pedido)}
                                            className="group cursor-pointer transition-colors hover:bg-[#B83225]/[0.035]"
                                        >
                                            <td className="px-5 py-4">
                                                <p className="text-sm font-bold text-slate-800 transition group-hover:text-[#B83225]">
                                                    #{pedido.numeroPedido}
                                                </p>
                                                <p className="mt-1 text-[11px] text-slate-400">
                                                    ID {pedido.id}
                                                </p>
                                            </td>

                                            <td className="px-5 py-4">
                                                <div className="flex items-center gap-3">
                                                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-red-50 text-xs font-bold text-[#B83225]">
                                                        {(pedido.nomeCliente || "C").charAt(0).toUpperCase()}
                                                    </div>
                                                    <div>
                                                        <p className="text-sm font-semibold text-slate-700">
                                                            {pedido.nomeCliente || "Cliente não informado"}
                                                        </p>
                                                        <p className="mt-0.5 text-xs text-slate-400">
                                                            {pedido.telefoneCliente || "Sem telefone"}
                                                        </p>
                                                    </div>
                                                </div>
                                            </td>

                                            <td className="px-5 py-4">
                                                <span className="inline-flex rounded-lg bg-slate-100 px-2.5 py-1.5 text-xs font-medium text-slate-600">
                                                    {ORIGEM_LABEL[pedido.origem] || pedido.origem || "—"}
                                                </span>
                                            </td>

                                            <td className="whitespace-nowrap px-5 py-4 text-xs text-slate-500">
                                                {dataFormatada(pedido.dataCriacao)}
                                            </td>

                                            <td className="px-5 py-4 text-sm text-slate-600">
                                                {pedido.quantidadeItens ?? 0}
                                            </td>

                                            <td className="whitespace-nowrap px-5 py-4 text-sm font-bold text-slate-800">
                                                {moeda(pedido.valorTotal)}
                                            </td>

                                            <td className="px-5 py-4">
                                                <StatusBadge status={pedido.status} />
                                            </td>

                                            <td className="px-5 py-4 text-right">
                                                <button
                                                    type="button"
                                                    onClick={(event) => {
                                                        event.stopPropagation();
                                                        setSelectedOrder(pedido);
                                                    }}
                                                    aria-label={`Ver pedido ${pedido.numeroPedido}`}
                                                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-400 transition hover:border-red-200 hover:bg-red-50 hover:text-[#B83225]"
                                                >
                                                    <MoreHorizontal size={18} />
                                                </button>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>

                    {/* Paginação */}
                    <div className="flex flex-col gap-3 border-t border-slate-100 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
                        <p className="text-xs text-slate-400">
                            {totalElements === 0
                                ? "Nenhum pedido"
                                : `Página ${page + 1} de ${Math.max(totalPages, 1)} · ${totalElements} pedidos`}
                        </p>

                        <div className="flex items-center gap-2">
                            <button
                                type="button"
                                onClick={() => setPage((atual) => Math.max(0, atual - 1))}
                                disabled={loading || page === 0}
                                className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-500 hover:border-[#B83225] hover:text-[#B83225] disabled:opacity-40"
                            >
                                <ChevronLeft size={17} />
                            </button>

                            <span className="flex h-9 min-w-9 items-center justify-center rounded-lg bg-[#B83225] px-3 text-xs font-bold text-white">
                                {page + 1}
                            </span>

                            <button
                                type="button"
                                onClick={() => setPage((atual) => Math.min(totalPages - 1, atual + 1))}
                                disabled={loading || page + 1 >= totalPages}
                                className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-500 hover:border-[#B83225] hover:text-[#B83225] disabled:opacity-40"
                            >
                                <ChevronRight size={17} />
                            </button>
                        </div>
                    </div>
                </div>
            </section>

            <DetalhesPedido
                pedido={selectedOrder}
                onClose={() => {
                    if (!atualizandoStatus) {
                        setSelectedOrder(null);
                        setMensagemStatus("");
                        setTipoMensagemStatus("");
                    }
                }}
                onStatusChange={atualizarStatusPedido}
                atualizandoStatus={atualizandoStatus}
                mensagemStatus={mensagemStatus}
                tipoMensagemStatus={tipoMensagemStatus}
            />
        </>
    );
}
