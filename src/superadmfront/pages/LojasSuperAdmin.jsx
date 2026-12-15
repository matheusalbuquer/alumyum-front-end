
import { useCallback, useEffect, useMemo, useState } from "react";

import {
    Store,
    Search,
    CheckCircle2,
    Ban,
    RefreshCw,
    ArrowLeft,
    CalendarDays,
    Plus,
} from "lucide-react";

import { useNavigate } from "react-router-dom";

import SidebarSuperAdm from "../components/sidebar/SidebarSuperAdm";
import ModalCriarEmpresa from "../components/lojas/ModalCriarEmpresa";

import {
    listarLojas,
    atualizarStatusLoja,
} from "../../services/superAdminService";

export default function LojasSuperAdmin() {
    const navigate = useNavigate();

    const [lojas, setLojas] = useState([]);
    const [busca, setBusca] = useState("");
    const [filtroStatus, setFiltroStatus] = useState("TODAS");

    const [carregando, setCarregando] = useState(true);
    const [erro, setErro] = useState("");
    const [sucesso, setSucesso] = useState("");

    const [atualizandoId, setAtualizandoId] = useState(null);
    const [modalAberto, setModalAberto] = useState(false);

    // Carregar lojas
    const carregarLojas = useCallback(async () => {
        try {
            setErro("");
            setCarregando(true);

            const dados = await listarLojas();
            setLojas(dados);
        } catch (error) {
            setErro(
                error.message || "Não foi possível carregar as lojas."
            );
        } finally {
            setCarregando(false);
        }
    }, []);

    useEffect(() => {
        carregarLojas();
    }, [carregarLojas]);

    // Filtrar lojas
    const lojasFiltradas = useMemo(() => {
        return lojas.filter((loja) => {
            const termo = busca.toLowerCase().trim();

            const correspondeBusca = [
                loja.nome,
                loja.documento,
                loja.slug,
                loja.administradorNome,
                loja.administradorEmail,
            ].some((valor) =>
                String(valor || "").toLowerCase().includes(termo)
            );

            const correspondeStatus =
                filtroStatus === "TODAS" ||
                (filtroStatus === "ATIVAS" && loja.ativa) ||
                (filtroStatus === "SUSPENSAS" && !loja.ativa);

            return correspondeBusca && correspondeStatus;
        });
    }, [lojas, busca, filtroStatus]);

    // Indicadores
    const totalAtivas = lojas.filter(
        (loja) => loja.ativa
    ).length;

    const totalSuspensas = lojas.filter(
        (loja) => !loja.ativa
    ).length;

    // Ativar ou suspender loja
    async function alterarStatus(loja) {
        const novoStatus = !loja.ativa;

        const confirmado = window.confirm(
            novoStatus
                ? `Deseja ativar a loja ${loja.nome}?`
                : `Deseja suspender a loja ${loja.nome}?`
        );

        if (!confirmado) return;

        try {
            setAtualizandoId(loja.id);
            setErro("");
            setSucesso("");

            await atualizarStatusLoja(loja.id, novoStatus);

            setLojas((anteriores) =>
                anteriores.map((item) =>
                    item.id === loja.id
                        ? { ...item, ativa: novoStatus }
                        : item
                )
            );

            setSucesso(
                novoStatus
                    ? "Loja ativada com sucesso!"
                    : "Loja suspensa com sucesso!"
            );
        } catch (error) {
            setErro(
                error.message || "Não foi possível alterar o status."
            );
        } finally {
            setAtualizandoId(null);
        }
    }

    // Cadastro concluído
    async function empresaCriada() {
        setModalAberto(false);
        setSucesso("Empresa cadastrada com sucesso!");
        setBusca("");
        setFiltroStatus("TODAS");

        await carregarLojas();
    }

    // Formatar data
    function formatarData(data) {
        if (!data) return "Não informada";

        const dataFormatada = new Date(data);

        if (Number.isNaN(dataFormatada.getTime())) {
            return "Não informada";
        }

        return dataFormatada.toLocaleDateString("pt-BR");
    }

    return (
        <div className="flex min-h-screen bg-[#FCFAF9] font-['Poppins']">

            <SidebarSuperAdm />

            <main className="min-w-0 flex-1 overflow-y-auto p-5 md:p-8">

                {/* Cabeçalho */}
                <div className="mb-8">

                    <button
                        onClick={() => navigate("/superadmin")}
                        className="mb-5 flex items-center gap-2 text-sm font-medium text-gray-500 transition hover:text-[#E8301F]"
                    >
                        <ArrowLeft size={17} />
                        Voltar ao dashboard
                    </button>

                    <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">

                        <div>
                            <p className="text-sm font-semibold text-[#E8301F]">
                                Administração da plataforma
                            </p>

                            <h1 className="mt-1 text-2xl font-bold text-[#3B0A12]">
                                Gerenciamento de lojas
                            </h1>

                            <p className="mt-1 text-sm text-gray-500">
                                Visualize e gerencie todas as lojas cadastradas na Cabide.
                            </p>
                        </div>

                        <div className="flex flex-col gap-3 sm:flex-row">

                            <button
                                onClick={() => {
                                    setErro("");
                                    setSucesso("");
                                    setModalAberto(true);
                                }}
                                className="flex items-center justify-center gap-2 rounded-xl bg-[#E8301F] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#C92518]"
                            >
                                <Plus size={18} />
                                Nova empresa
                            </button>

                            <button
                                onClick={carregarLojas}
                                disabled={carregando}
                                className="flex items-center justify-center gap-2 rounded-xl border border-[#F0DEDA] bg-white px-4 py-2.5 text-sm font-semibold text-[#3B0A12] transition hover:border-[#E8301F] hover:text-[#E8301F] disabled:opacity-50"
                            >
                                <RefreshCw
                                    size={17}
                                    className={
                                        carregando ? "animate-spin" : ""
                                    }
                                />
                                Atualizar
                            </button>

                        </div>
                    </div>
                </div>

                {/* Mensagem de sucesso */}
                {sucesso && (
                    <div className="mb-5 flex items-center gap-2 rounded-xl border border-green-200 bg-green-50 p-4 text-sm font-medium text-green-700">
                        <CheckCircle2 size={18} />
                        {sucesso}
                    </div>
                )}

                {/* Mensagem de erro */}
                {erro && (
                    <div className="mb-6 flex flex-col justify-between gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700 sm:flex-row sm:items-center">

                        <span>{erro}</span>

                        <button
                            onClick={carregarLojas}
                            className="font-semibold underline"
                        >
                            Tentar novamente
                        </button>

                    </div>
                )}

                {/* Indicadores */}
                <section className="mb-7 grid grid-cols-1 gap-4 sm:grid-cols-3">

                    <article className="rounded-2xl border border-[#F0E5E2] bg-white p-5 shadow-sm">

                        <div className="flex items-center justify-between">
                            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FFF0ED] text-[#E8301F]">
                                <Store size={22} />
                            </div>

                            <span className="text-xs font-semibold text-gray-400">
                                TOTAL
                            </span>
                        </div>

                        <p className="mt-4 text-sm text-gray-500">
                            Lojas cadastradas
                        </p>

                        <h2 className="mt-1 text-3xl font-bold text-[#3B0A12]">
                            {carregando ? "..." : lojas.length}
                        </h2>

                    </article>

                    <article className="rounded-2xl border border-[#F0E5E2] bg-white p-5 shadow-sm">

                        <div className="flex items-center justify-between">
                            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-green-50 text-green-600">
                                <CheckCircle2 size={22} />
                            </div>

                            <span className="text-xs font-semibold text-gray-400">
                                ATIVAS
                            </span>
                        </div>

                        <p className="mt-4 text-sm text-gray-500">
                            Lojas em funcionamento
                        </p>

                        <h2 className="mt-1 text-3xl font-bold text-[#166534]">
                            {carregando ? "..." : totalAtivas}
                        </h2>

                    </article>

                    <article className="rounded-2xl border border-[#F0E5E2] bg-white p-5 shadow-sm">

                        <div className="flex items-center justify-between">
                            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-red-50 text-red-600">
                                <Ban size={22} />
                            </div>

                            <span className="text-xs font-semibold text-gray-400">
                                SUSPENSAS
                            </span>
                        </div>

                        <p className="mt-4 text-sm text-gray-500">
                            Lojas suspensas
                        </p>

                        <h2 className="mt-1 text-3xl font-bold text-red-700">
                            {carregando ? "..." : totalSuspensas}
                        </h2>

                    </article>

                </section>

                {/* Tabela */}
                <section className="overflow-hidden rounded-2xl border border-[#F0E5E2] bg-white shadow-sm">

                    {/* Filtros */}
                    <div className="flex flex-col justify-between gap-4 border-b border-[#F0E5E2] p-5 xl:flex-row xl:items-center">

                        <div>
                            <h2 className="text-lg font-bold text-[#3B0A12]">
                                Todas as lojas
                            </h2>

                            <p className="mt-1 text-sm text-gray-500">
                                Consulte os dados e a situação de cada loja.
                            </p>
                        </div>

                        <div className="flex flex-col gap-3 sm:flex-row">

                            <div className="relative">
                                <Search
                                    size={18}
                                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                                />

                                <input
                                    type="text"
                                    value={busca}
                                    onChange={(e) => setBusca(e.target.value)}
                                    placeholder="Buscar loja ou administrador..."
                                    className="w-full rounded-xl border border-[#EDE5E5] py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-[#E8301F] sm:w-64"
                                />
                            </div>

                            <select
                                value={filtroStatus}
                                onChange={(e) => setFiltroStatus(e.target.value)}
                                className="rounded-xl border border-[#EDE5E5] bg-white px-4 py-2.5 text-sm outline-none focus:border-[#E8301F]"
                            >
                                <option value="TODAS">Todos os status</option>
                                <option value="ATIVAS">Ativas</option>
                                <option value="SUSPENSAS">Suspensas</option>
                            </select>

                        </div>
                    </div>

                    {/* Conteúdo */}
                    <div className="overflow-x-auto">

                        <table className="w-full min-w-[850px] text-left">

                            <thead className="bg-[#FFF7F5]">
                                <tr className="text-xs uppercase tracking-wide text-gray-500">
                                    <th className="px-5 py-4">Loja</th>
                                    <th className="px-5 py-4">Administrador</th>
                                    <th className="px-5 py-4">Documento</th>
                                    <th className="px-5 py-4">Cadastro</th>
                                    <th className="px-5 py-4">Status</th>
                                    <th className="px-5 py-4 text-right">Ações</th>
                                </tr>
                            </thead>

                            <tbody>

                                {carregando ? (
                                    <tr>
                                        <td colSpan="6" className="py-16 text-center">
                                            <RefreshCw
                                                size={25}
                                                className="mx-auto mb-3 animate-spin text-[#E8301F]"
                                            />

                                            <p className="text-sm text-gray-500">
                                                Carregando lojas...
                                            </p>
                                        </td>
                                    </tr>
                                ) : lojasFiltradas.length === 0 ? (
                                    <tr>
                                        <td colSpan="6" className="py-16 text-center">

                                            <Store
                                                size={32}
                                                className="mx-auto mb-3 text-gray-300"
                                            />

                                            <p className="font-semibold text-gray-600">
                                                Nenhuma loja encontrada
                                            </p>

                                            <p className="mt-1 text-sm text-gray-400">
                                                Tente alterar os filtros da pesquisa.
                                            </p>

                                        </td>
                                    </tr>
                                ) : (
                                    lojasFiltradas.map((loja) => (
                                        <tr
                                            key={loja.id}
                                            className="border-t border-[#F2EEEE] transition hover:bg-[#FFFAF9]"
                                        >

                                            <td className="px-5 py-4">
                                                <div className="flex items-center gap-3">

                                                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FFF0ED] text-[#E8301F]">
                                                        <Store size={19} />
                                                    </div>

                                                    <div>
                                                        <p className="font-semibold text-[#3B0A12]">
                                                            {loja.nome}
                                                        </p>

                                                        <p className="text-xs text-gray-500">
                                                            {loja.slug || "Sem slug"}
                                                        </p>
                                                    </div>

                                                </div>
                                            </td>

                                            <td className="px-5 py-4">
                                                <p className="text-sm font-medium text-gray-700">
                                                    {loja.administradorNome || "Não informado"}
                                                </p>

                                                <p className="text-xs text-gray-500">
                                                    {loja.administradorEmail || "Sem administrador"}
                                                </p>
                                            </td>

                                            <td className="px-5 py-4 text-sm text-gray-600">
                                                {loja.documento || "Não informado"}
                                            </td>

                                            <td className="px-5 py-4">
                                                <div className="flex items-center gap-2 text-sm text-gray-600">
                                                    <CalendarDays
                                                        size={15}
                                                        className="text-gray-400"
                                                    />

                                                    {formatarData(loja.criadaEm)}
                                                </div>
                                            </td>

                                            <td className="px-5 py-4">
                                                {loja.ativa ? (
                                                    <span className="inline-flex items-center gap-1.5 rounded-full bg-green-50 px-3 py-1.5 text-xs font-semibold text-green-700">
                                                        <CheckCircle2 size={14} />
                                                        Ativa
                                                    </span>
                                                ) : (
                                                    <span className="inline-flex items-center gap-1.5 rounded-full bg-red-50 px-3 py-1.5 text-xs font-semibold text-red-700">
                                                        <Ban size={14} />
                                                        Suspensa
                                                    </span>
                                                )}
                                            </td>

                                            <td className="px-5 py-4 text-right">
                                                <button
                                                    type="button"
                                                    disabled={atualizandoId === loja.id}
                                                    onClick={() => alterarStatus(loja)}
                                                    className={`rounded-lg px-3 py-2 text-xs font-semibold transition disabled:opacity-50 ${
                                                        loja.ativa
                                                            ? "bg-red-50 text-red-600 hover:bg-red-100"
                                                            : "bg-green-50 text-green-700 hover:bg-green-100"
                                                    }`}
                                                >
                                                    {atualizandoId === loja.id
                                                        ? "Atualizando..."
                                                        : loja.ativa
                                                            ? "Suspender"
                                                            : "Ativar"}
                                                </button>
                                            </td>

                                        </tr>
                                    ))
                                )}

                            </tbody>
                        </table>
                    </div>

                    <div className="flex flex-col justify-between gap-2 border-t border-[#F0E5E2] px-5 py-4 sm:flex-row sm:items-center">

                        <p className="text-xs text-gray-500">
                            Exibindo {lojasFiltradas.length} de {lojas.length} lojas.
                        </p>

                        <p className="text-xs text-gray-400">
                            Cabide · Super Admin
                        </p>

                    </div>
                </section>
            </main>

            {/* Modal de cadastro */}
            {modalAberto && (
                <ModalCriarEmpresa
                    onClose={() => setModalAberto(false)}
                    onSucesso={empresaCriada}
                />
            )}

        </div>
    );
}
