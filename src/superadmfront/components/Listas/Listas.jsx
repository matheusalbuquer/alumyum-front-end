
import { useMemo, useState } from "react";
import {
    Store,
    Search,
    CheckCircle2,
    Ban,
    RefreshCw,
    Eye,
} from "lucide-react";

export default function Listas({
    lojas = [],
    carregando = false,
    atualizandoId = null,
    onAlterarStatus,
}) {
    const [busca, setBusca] = useState("");

    const lojasFiltradas = useMemo(() => {
        const termo = busca.toLowerCase().trim();

        if (!termo) return lojas;

        return lojas.filter((loja) =>
            [
                loja.nome,
                loja.documento,
                loja.slug,
                loja.administradorNome,
                loja.administradorEmail,
            ].some((valor) =>
                String(valor || "").toLowerCase().includes(termo)
            )
        );
    }, [lojas, busca]);

    return (
        <section className="overflow-hidden rounded-2xl border border-[#F0E5E2] bg-white shadow-sm">
            <div className="flex flex-col justify-between gap-4 border-b border-[#F0E5E2] p-5 md:flex-row md:items-center">
                <div>
                    <h2 className="flex items-center gap-2 text-lg font-bold text-[#3B0A12]">
                        <Store className="text-[#E8301F]" size={22} />
                        Lojas cadastradas
                    </h2>

                    <p className="mt-1 text-sm text-gray-500">
                        Gerencie as lojas que utilizam a Cabide.
                    </p>
                </div>

                <div className="relative w-full md:max-w-xs">
                    <Search
                        size={18}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                    />

                    <input
                        type="text"
                        value={busca}
                        onChange={(e) => setBusca(e.target.value)}
                        placeholder="Buscar loja ou administrador..."
                        className="w-full rounded-xl border border-[#EDE5E5] py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-[#E8301F] focus:ring-2 focus:ring-[#E8301F]/10"
                    />
                </div>
            </div>

            <div className="overflow-x-auto">
                <table className="w-full min-w-[750px] text-left">
                    <thead className="bg-[#FFF7F5]">
                        <tr className="text-xs uppercase tracking-wide text-gray-500">
                            <th className="px-5 py-4">Loja</th>
                            <th className="px-5 py-4">Administrador</th>
                            <th className="px-5 py-4">Documento</th>
                            <th className="px-5 py-4">Status</th>
                            <th className="px-5 py-4 text-right">Ações</th>
                        </tr>
                    </thead>

                    <tbody>
                        {carregando ? (
                            <tr>
                                <td colSpan="5" className="py-12 text-center text-sm text-gray-500">
                                    <RefreshCw className="mx-auto mb-2 animate-spin" />
                                    Carregando lojas...
                                </td>
                            </tr>
                        ) : lojasFiltradas.length === 0 ? (
                            <tr>
                                <td colSpan="5" className="py-12 text-center text-sm text-gray-500">
                                    {busca
                                        ? "Nenhuma loja encontrada para essa busca."
                                        : "Nenhuma loja cadastrada ainda."}
                                </td>
                            </tr>
                        ) : (
                            lojasFiltradas.map((loja) => {
                                const atualizando = atualizandoId === loja.id;

                                return (
                                    <tr
                                        key={loja.id}
                                        className="border-t border-[#F2EEEE] transition hover:bg-[#FFFAF9]"
                                    >
                                        <td className="px-5 py-4">
                                            <div className="flex items-center gap-3">
                                                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFF0ED] text-[#E8301F]">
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
                                                disabled={atualizando}
                                                onClick={() => onAlterarStatus(loja)}
                                                className={`rounded-lg px-3 py-2 text-xs font-semibold transition disabled:cursor-not-allowed disabled:opacity-50 ${
                                                    loja.ativa
                                                        ? "bg-red-50 text-red-600 hover:bg-red-100"
                                                        : "bg-green-50 text-green-700 hover:bg-green-100"
                                                }`}
                                            >
                                                {atualizando
                                                    ? "Atualizando..."
                                                    : loja.ativa
                                                        ? "Suspender"
                                                        : "Ativar"}
                                            </button>
                                        </td>
                                    </tr>
                                );
                            })
                        )}
                    </tbody>
                </table>
            </div>

            <div className="border-t border-[#F0E5E2] px-5 py-4">
                <p className="text-xs text-gray-500">
                    Exibindo {lojasFiltradas.length} de {lojas.length} lojas.
                </p>
            </div>
        </section>
    );
}
