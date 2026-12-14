
import { useEffect, useState } from "react";
import {
    Store,
    FileText,
    Globe,
    CheckCircle2,
    Save,
    Loader2,
    AlertCircle,
    Pencil
} from "lucide-react";

import {
    buscarMinhaLoja,
    atualizarMinhaLoja
} from "../../services/lojaService";

function DadosEmpresa() {
    const [loja, setLoja] = useState(null);
    const [nome, setNome] = useState("");
    const [carregando, setCarregando] = useState(true);
    const [salvando, setSalvando] = useState(false);
    const [mensagem, setMensagem] = useState("");
    const [tipoMensagem, setTipoMensagem] = useState("");
    const [editando, setEditando] = useState(false);

    useEffect(() => {
        carregarLoja();
    }, []);

    async function carregarLoja() {
        try {
            setCarregando(true);

            const dados = await buscarMinhaLoja();

            setLoja(dados);
            setNome(dados.nome || "");

        } catch (error) {
            console.error("Erro ao buscar loja:", error);
            setTipoMensagem("erro");
            setMensagem(error.message || "Não foi possível carregar os dados da loja.");
        } finally {
            setCarregando(false);
        }
    }

    async function salvarAlteracoes(e) {
        e.preventDefault();

        if (!nome.trim()) {
            setTipoMensagem("erro");
            setMensagem("O nome da loja é obrigatório.");
            return;
        }

        try {
            setSalvando(true);
            setMensagem("");

            const dadosAtualizados = await atualizarMinhaLoja({
                nome: nome.trim()
            });

            setLoja(dadosAtualizados);
            setNome(dadosAtualizados.nome);
            setEditando(false);

            setTipoMensagem("sucesso");
            setMensagem("Dados da empresa atualizados com sucesso!");

        } catch (error) {
            console.error("Erro ao atualizar loja:", error);
            setTipoMensagem("erro");
            setMensagem(error.message || "Não foi possível atualizar os dados.");
        } finally {
            setSalvando(false);
        }
    }

    function cancelarEdicao() {
        setNome(loja?.nome || "");
        setEditando(false);
        setMensagem("");
    }

    if (carregando) {
        return (
            <div className="flex justify-center items-center py-16">
                <Loader2 className="animate-spin text-[#B83225]" size={28} />
            </div>
        );
    }

    if (!loja) {
        return (
            <div className="bg-white border border-gray-100 rounded-2xl p-6">
                <div className="flex items-center gap-2 text-red-600">
                    <AlertCircle size={20} />
                    <p className="text-sm">
                        {mensagem || "Não foi possível carregar os dados da empresa."}
                    </p>
                </div>

                <button
                    type="button"
                    onClick={carregarLoja}
                    className="mt-4 text-sm font-semibold text-[#B83225] hover:underline"
                >
                    Tentar novamente
                </button>
            </div>
        );
    }

    return (
        <section className="space-y-5">

            {/* Cabeçalho */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <div className="flex items-center gap-3">
                    <div className="bg-red-50 p-3 rounded-xl">
                        <Store className="text-[#B83225]" size={22} />
                    </div>

                    <div>
                        <h2 className="text-lg font-bold text-gray-900">
                            Dados da empresa
                        </h2>

                        <p className="text-sm text-gray-500">
                            Gerencie as informações comerciais da sua loja.
                        </p>
                    </div>
                </div>

                {!editando && (
                    <button
                        type="button"
                        onClick={() => {
                            setEditando(true);
                            setMensagem("");
                        }}
                        className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-gray-200 text-gray-700 text-sm font-semibold hover:bg-gray-50 transition"
                    >
                        <Pencil size={16} />
                        Editar informações
                    </button>
                )}
            </div>

            {/* Formulário */}
            <form
                onSubmit={salvarAlteracoes}
                className="bg-white border border-gray-100 rounded-2xl p-6 space-y-6"
            >

                <div>
                    <h3 className="font-semibold text-gray-900">
                        Informações comerciais
                    </h3>

                    <p className="text-sm text-gray-500 mt-1">
                        Informações utilizadas para identificar sua empresa na Cabide.
                    </p>
                </div>

                {/* Nome */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Nome da loja
                    </label>

                    <div className="relative">
                        <Store
                            size={18}
                            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                        />

                        <input
                            type="text"
                            value={nome}
                            onChange={(e) => setNome(e.target.value)}
                            disabled={!editando || salvando}
                            placeholder="Nome da sua loja"
                            maxLength={150}
                            className="w-full rounded-xl border border-gray-200 bg-white pl-11 pr-4 py-3 text-sm text-gray-800 outline-none transition focus:border-[#B83225] focus:ring-2 focus:ring-red-100 disabled:bg-gray-50 disabled:text-gray-500"
                        />
                    </div>
                </div>

                {/* Documento */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        CNPJ / CPF
                    </label>

                    <div className="relative">
                        <FileText
                            size={18}
                            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                        />

                        <input
                            type="text"
                            value={loja.documento || ""}
                            disabled
                            className="w-full rounded-xl border border-gray-200 bg-gray-50 pl-11 pr-4 py-3 text-sm text-gray-500 cursor-not-allowed"
                        />
                    </div>

                    <p className="text-xs text-gray-400 mt-2">
                        O documento não pode ser alterado por esta tela.
                    </p>
                </div>

                {/* Slug */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Identificação da vitrine
                    </label>

                    <div className="relative">
                        <Globe
                            size={18}
                            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                        />

                        <input
                            type="text"
                            value={loja.slug || ""}
                            disabled
                            className="w-full rounded-xl border border-gray-200 bg-gray-50 pl-11 pr-4 py-3 text-sm text-gray-500 cursor-not-allowed"
                        />
                    </div>

                    <p className="text-xs text-gray-400 mt-2">
                        Identificador utilizado no endereço público da sua loja.
                    </p>
                </div>

                {/* Status */}
                <div className="flex items-center justify-between border border-gray-100 rounded-xl p-4">
                    <div>
                        <p className="text-sm font-semibold text-gray-800">
                            Status da loja
                        </p>

                        <p className="text-xs text-gray-500 mt-1">
                            Situação atual da sua empresa na Cabide.
                        </p>
                    </div>

                    <span
                        className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold ${
                            loja.ativa
                                ? "bg-green-50 text-green-700"
                                : "bg-gray-100 text-gray-600"
                        }`}
                    >
                        <span className={`w-2 h-2 rounded-full ${
                            loja.ativa ? "bg-green-500" : "bg-gray-400"
                        }`} />

                        {loja.ativa ? "Ativa" : "Inativa"}
                    </span>
                </div>

                {/* Feedback */}
                {mensagem && (
                    <div className={`flex items-center gap-2 p-4 rounded-xl text-sm ${
                        tipoMensagem === "sucesso"
                            ? "bg-green-50 text-green-700"
                            : "bg-red-50 text-red-700"
                    }`}>
                        {tipoMensagem === "sucesso" ? (
                            <CheckCircle2 size={18} />
                        ) : (
                            <AlertCircle size={18} />
                        )}

                        {mensagem}
                    </div>
                )}

                {/* Ações */}
                {editando && (
                    <div className="flex flex-col-reverse sm:flex-row justify-end gap-3 pt-4 border-t border-gray-100">

                        <button
                            type="button"
                            onClick={cancelarEdicao}
                            disabled={salvando}
                            className="px-5 py-3 rounded-xl border border-gray-200 text-gray-600 text-sm font-semibold hover:bg-gray-50 transition disabled:opacity-50"
                        >
                            Cancelar
                        </button>

                        <button
                            type="submit"
                            disabled={salvando || !nome.trim()}
                            className="flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#B83225] text-white text-sm font-semibold hover:bg-[#98291F] transition disabled:opacity-60"
                        >
                            {salvando ? (
                                <Loader2 size={18} className="animate-spin" />
                            ) : (
                                <Save size={18} />
                            )}

                            {salvando ? "Salvando..." : "Salvar alterações"}
                        </button>

                    </div>
                )}

            </form>
        </section>
    );
}

export default DadosEmpresa;
