
import { useEffect, useState } from "react";

import {
    Plus,
    Pencil,
    Trash2,
    MapPin,
    RefreshCw,
    X,
    Check,
    Power
} from "lucide-react";

import {
    listarRegioesEntrega,
    cadastrarRegiaoEntrega,
    atualizarRegiaoEntrega,
    alterarStatusRegiaoEntrega,
    excluirRegiaoEntrega
} from "../../services/deliveryService";

const FORMULARIO_INICIAL = {
    tipoRegiao: "BAIRRO",
    bairro: "",
    cidade: "",
    estado: "",
    cepInicial: "",
    cepFinal: "",
    valorFrete: "",
    prazoMinimoDias: "1",
    prazoMaximoDias: "2"
};

const TIPOS_REGIAO = [
    { value: "BAIRRO", label: "Bairro" },
    { value: "CIDADE", label: "Cidade" },
    { value: "FAIXA_CEP", label: "Faixa de CEP" }
];

function formatarMoeda(valor) {
    return Number(valor || 0).toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}
function formatarCep(cep) {
    const numeros = String(cep || "").replace(/\D/g, "").slice(0, 8);

    if (numeros.length > 5) {
        return `${numeros.slice(0, 5)}-${numeros.slice(5)}`;
    }

    return numeros;
}

function formatarTipo(tipo) {
    return {
        BAIRRO: "Bairro",
        CIDADE: "Cidade",
        FAIXA_CEP: "Faixa de CEP"
    }[tipo] || tipo;
}

export default function RegioesEntrega() {
    const [regioes, setRegioes] = useState([]);
    const [formulario, setFormulario] = useState(FORMULARIO_INICIAL);

    const [regiaoEditando, setRegiaoEditando] = useState(null);

    const [carregando, setCarregando] = useState(true);
    const [salvando, setSalvando] = useState(false);

    const [modalAberto, setModalAberto] = useState(false);
    const [erro, setErro] = useState("");
    const [sucesso, setSucesso] = useState("");

    async function carregarRegioes() {
        try {
            setCarregando(true);
            setErro("");

            const resposta = await listarRegioesEntrega();

            setRegioes(Array.isArray(resposta) ? resposta : []);
        } catch (error) {
            console.error("Erro ao carregar regiões:", error);
            setErro(error.message || "Não foi possível carregar as regiões.");
        } finally {
            setCarregando(false);
        }
    }

    useEffect(() => {
        carregarRegioes();
    }, []);

    function atualizarCampo(campo, valor) {
        setFormulario(atual => ({
            ...atual,
            [campo]: valor
        }));
    }

    function abrirCadastro() {
        setFormulario(FORMULARIO_INICIAL);
        setRegiaoEditando(null);
        setErro("");
        setSucesso("");
        setModalAberto(true);
    }

    function abrirEdicao(regiao) {
        setFormulario({
            tipoRegiao: regiao.tipoRegiao || "BAIRRO",
            bairro: regiao.bairro || "",
            cidade: regiao.cidade || "",
            estado: regiao.estado || "",
            cepInicial: regiao.cepInicial || "",
            cepFinal: regiao.cepFinal || "",
            valorFrete: String(regiao.valorFrete ?? ""),
            prazoMinimoDias: String(regiao.prazoMinimoDias ?? 0),
            prazoMaximoDias: String(regiao.prazoMaximoDias ?? 0)
        });

        setRegiaoEditando(regiao);
        setErro("");
        setSucesso("");
        setModalAberto(true);
    }

    function fecharModal() {
        if (salvando) return;

        setModalAberto(false);
        setRegiaoEditando(null);
        setFormulario(FORMULARIO_INICIAL);
        setErro("");
    }

    function validarFormulario() {
    if (!formulario.cidade.trim()) {
        return "Informe a cidade.";
    }

    if (!formulario.estado.trim()) {
        return "Informe a sigla do estado.";
    }

    if (!/^[A-Za-z]{2}$/.test(formulario.estado.trim())) {
        return "O estado deve ter duas letras, exemplo: PE.";
    }

    if (
        formulario.tipoRegiao === "BAIRRO" &&
        !formulario.bairro.trim()
    ) {
        return "Informe o bairro.";
    }

    const cepInicial = formulario.cepInicial.replace(/\D/g, "");
    const cepFinal = formulario.cepFinal.replace(/\D/g, "");

    const possuiAlgumCep = cepInicial.length > 0 || cepFinal.length > 0;

    if (formulario.tipoRegiao === "FAIXA_CEP" || possuiAlgumCep) {
        if (cepInicial.length !== 8 || cepFinal.length !== 8) {
            return "Informe o CEP inicial e final com oito dígitos.";
        }

        if (Number(cepInicial) > Number(cepFinal)) {
            return "O CEP inicial não pode ser maior que o final.";
        }
    }

    if (
        formulario.valorFrete === "" ||
        !Number.isFinite(Number(formulario.valorFrete)) ||
        Number(formulario.valorFrete) < 0
    ) {
        return "Informe um valor de frete válido.";
    }

    const minimo = Number(formulario.prazoMinimoDias);
    const maximo = Number(formulario.prazoMaximoDias);

    if (
        !Number.isInteger(minimo) ||
        !Number.isInteger(maximo) ||
        minimo < 0 ||
        maximo < 0
    ) {
        return "Informe prazos válidos em dias.";
    }

    if (minimo > maximo) {
        return "O prazo mínimo não pode ser maior que o máximo.";
    }

    return null;
}

    async function salvarRegiao(event) {
        event.preventDefault();

        const mensagemValidacao = validarFormulario();

        if (mensagemValidacao) {
            setErro(mensagemValidacao);
            return;
        }

       const dados = {
                tipoRegiao: formulario.tipoRegiao,

                bairro: formulario.tipoRegiao === "BAIRRO"
                    ? formulario.bairro.trim()
                    : null,

                cidade: formulario.cidade.trim(),

                estado: formulario.estado.trim().toUpperCase(),

                cepInicial: formulario.cepInicial
                    ? formatarCep(formulario.cepInicial)
                    : null,

                cepFinal: formulario.cepFinal
                    ? formatarCep(formulario.cepFinal)
                    : null,

                valorFrete: Number(formulario.valorFrete),

                prazoMinimoDias: Number(formulario.prazoMinimoDias),

                prazoMaximoDias: Number(formulario.prazoMaximoDias)
            };

        try {
            setSalvando(true);
            setErro("");

            if (regiaoEditando) {
                await atualizarRegiaoEntrega(regiaoEditando.id, dados);
                setSucesso("Região atualizada com sucesso.");
            } else {
                await cadastrarRegiaoEntrega(dados);
                setSucesso("Região cadastrada com sucesso.");
            }

            setModalAberto(false);
            setRegiaoEditando(null);
            setFormulario(FORMULARIO_INICIAL);

            await carregarRegioes();
        } catch (error) {
            console.error("Erro ao salvar região:", error);
            setErro(error.message || "Não foi possível salvar a região.");
        } finally {
            setSalvando(false);
        }
    }

    async function alternarStatus(regiao) {
        try {
            setErro("");
            setSucesso("");

            await alterarStatusRegiaoEntrega(
                regiao.id,
                !regiao.ativo
            );

            setSucesso(
                regiao.ativo
                    ? "Região desativada."
                    : "Região ativada."
            );

            await carregarRegioes();
        } catch (error) {
            console.error("Erro ao alterar status:", error);
            setErro(error.message || "Não foi possível alterar o status.");
        }
    }

    async function removerRegiao(regiao) {
        const confirmar = window.confirm(
            `Deseja realmente excluir a região ${formatarTipo(regiao.tipoRegiao)}?`
        );

        if (!confirmar) return;

        try {
            setErro("");
            setSucesso("");

            await excluirRegiaoEntrega(regiao.id);

            setSucesso("Região excluída com sucesso.");

            await carregarRegioes();
        } catch (error) {
            console.error("Erro ao excluir região:", error);
            setErro(error.message || "Não foi possível excluir a região.");
        }
    }

    function descricaoRegiao(regiao) {
        if (regiao.tipoRegiao === "BAIRRO") {
            return `${regiao.bairro} - ${regiao.cidade}/${regiao.estado}`;
        }

        if (regiao.tipoRegiao === "CIDADE") {
            return `${regiao.cidade}/${regiao.estado}`;
        }

        if (regiao.tipoRegiao === "FAIXA_CEP") {
            return `${regiao.cepInicial} até ${regiao.cepFinal} - ${regiao.cidade}/${regiao.estado}`;
        }

        return regiao.cidade;
    }

    return (
        <div className="space-y-5">

            {/* CABEÇALHO */}
            <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                    <h2 className="text-lg font-bold text-gray-800">
                        Regiões de entrega
                    </h2>

                    <p className="text-sm text-gray-500">
                        Defina localidades atendidas e seus respectivos fretes.
                    </p>
                </div>

                <button
                    type="button"
                    onClick={abrirCadastro}
                    className="flex items-center gap-2 rounded-lg bg-[#A51E0D] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#861808]"
                >
                    <Plus size={17} />
                    Adicionar região
                </button>
            </div>

            {/* MENSAGENS */}
            {erro && !modalAberto && (
                <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
                    {erro}
                </div>
            )}

            {sucesso && (
                <div className="rounded-lg border border-green-200 bg-green-50 p-3 text-sm text-green-700">
                    {sucesso}
                </div>
            )}

            {/* LISTAGEM */}
            <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">

                {carregando ? (
                    <div className="flex items-center justify-center gap-2 p-10 text-sm text-gray-500">
                        <RefreshCw size={18} className="animate-spin" />
                        Carregando regiões...
                    </div>
                ) : regioes.length === 0 ? (
                    <div className="p-10 text-center">
                        <MapPin
                            size={32}
                            className="mx-auto mb-3 text-gray-400"
                        />

                        <p className="font-semibold text-gray-700">
                            Nenhuma região cadastrada
                        </p>

                        <p className="mt-1 text-sm text-gray-500">
                            Adicione bairros, cidades ou faixas de CEP para
                            configurar sua cobertura.
                        </p>

                        <button
                            type="button"
                            onClick={abrirCadastro}
                            className="mt-4 text-sm font-semibold text-[#A51E0D] hover:underline"
                        >
                            Cadastrar primeira região
                        </button>
                    </div>
                ) : (
                    <div className="divide-y divide-gray-100">

                        {regioes.map(regiao => (
                            <div
                                key={regiao.id}
                                className="flex flex-wrap items-center justify-between gap-4 p-4"
                            >
                                <div className="flex min-w-0 items-start gap-3">

                                    <div className="rounded-lg bg-gray-100 p-2.5">
                                        <MapPin
                                            size={19}
                                            className="text-[#A51E0D]"
                                        />
                                    </div>

                                    <div className="min-w-0">
                                        <div className="flex flex-wrap items-center gap-2">
                                            <p className="font-semibold text-gray-800">
                                                {descricaoRegiao(regiao)}
                                            </p>

                                            <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${
                                                regiao.ativo
                                                    ? "bg-green-100 text-green-700"
                                                    : "bg-gray-100 text-gray-500"
                                            }`}>
                                                {regiao.ativo ? "Ativa" : "Inativa"}
                                            </span>
                                        </div>

                                        <p className="mt-1 text-xs text-gray-500">
                                            {formatarTipo(regiao.tipoRegiao)}
                                            {" • "}
                                            Prazo: {regiao.prazoMinimoDias} a{" "}
                                            {regiao.prazoMaximoDias} dias
                                        </p>

                                        <p className="mt-1 text-sm font-bold text-gray-800">
                                            {formatarMoeda(regiao.valorFrete)}
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-2">

                                    <button
                                        type="button"
                                        onClick={() => alternarStatus(regiao)}
                                        title={regiao.ativo ? "Desativar região" : "Ativar região"}
                                        className="rounded-lg border border-gray-200 p-2 text-gray-600 hover:bg-gray-50"
                                    >
                                        <Power size={16} />
                                    </button>

                                    <button
                                        type="button"
                                        onClick={() => abrirEdicao(regiao)}
                                        title="Editar região"
                                        className="rounded-lg border border-gray-200 p-2 text-gray-600 hover:bg-gray-50"
                                    >
                                        <Pencil size={16} />
                                    </button>

                                    <button
                                        type="button"
                                        onClick={() => removerRegiao(regiao)}
                                        title="Excluir região"
                                        className="rounded-lg border border-red-100 p-2 text-red-600 hover:bg-red-50"
                                    >
                                        <Trash2 size={16} />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                <div className="flex justify-end border-t border-gray-100 p-4">
                    <button
                        type="button"
                        onClick={carregarRegioes}
                        disabled={carregando}
                        className="flex items-center gap-2 rounded-lg border border-gray-200 px-4 py-2 text-sm text-gray-600 hover:bg-gray-50 disabled:opacity-50"
                    >
                        <RefreshCw
                            size={15}
                            className={carregando ? "animate-spin" : ""}
                        />
                        Atualizar
                    </button>
                </div>
            </div>

            {/* MODAL DE CADASTRO / EDIÇÃO */}
            {modalAberto && (
                <div className="fixed inset-0 z-[1000] flex items-center justify-center overflow-y-auto bg-black/50 p-4">

                    <div className="my-auto w-full max-w-xl rounded-xl bg-white shadow-xl">

                        <div className="flex items-center justify-between border-b p-5">
                            <div>
                                <h3 className="font-bold text-gray-800">
                                    {regiaoEditando
                                        ? "Editar região"
                                        : "Adicionar região"}
                                </h3>

                                <p className="mt-1 text-xs text-gray-500">
                                    Configure a localidade, o frete e o prazo.
                                </p>
                            </div>

                            <button
                                type="button"
                                onClick={fecharModal}
                                disabled={salvando}
                                className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        <form onSubmit={salvarRegiao} className="space-y-4 p-5">

                            {/* TIPO */}
                            <div>
                                <label className="mb-1.5 block text-sm font-medium text-gray-700">
                                    Tipo de região
                                </label>

                                <select
                                    value={formulario.tipoRegiao}
                                    onChange={event => atualizarCampo("tipoRegiao", event.target.value)}
                                    className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-[#A51E0D] focus:ring-1 focus:ring-[#A51E0D]"
                                >
                                    {TIPOS_REGIAO.map(tipo => (
                                        <option key={tipo.value} value={tipo.value}>
                                            {tipo.label}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            {/* BAIRRO */}
                            {formulario.tipoRegiao === "BAIRRO" && (
                                <div>
                                    <label className="mb-1.5 block text-sm font-medium text-gray-700">
                                        Bairro
                                    </label>

                                    <input
                                        value={formulario.bairro}
                                        onChange={event => atualizarCampo("bairro", event.target.value)}
                                        placeholder="Ex.: Centro"
                                        maxLength={100}
                                        required
                                        className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-[#A51E0D]"
                                    />
                                </div>
                            )}

                            {/* CIDADE */}
                            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                                <div>
                                    <label className="mb-1.5 block text-sm font-medium text-gray-700">
                                        Cidade
                                    </label>

                                    <input
                                        value={formulario.cidade}
                                        onChange={event => atualizarCampo("cidade", event.target.value)}
                                        placeholder="Ex.: Itapissuma"
                                        maxLength={100}
                                        required
                                        className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-[#A51E0D]"
                                    />
                                </div>

                                <div>
                                    <label className="mb-1.5 block text-sm font-medium text-gray-700">
                                        Estado (UF)
                                    </label>

                                    <input
                                        value={formulario.estado}
                                        onChange={event => atualizarCampo("estado", event.target.value.toUpperCase())}
                                        placeholder="PE"
                                        maxLength={2}
                                        required
                                        className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm uppercase outline-none focus:border-[#A51E0D]"
                                    />
                                </div>
                            </div>

                            {/* FAIXA DE CEP */}
                            
                        {/* CEP INICIAL E FINAL */}
                        <div className="space-y-2">

                            <div>
                                <label className="mb-1.5 block text-sm font-medium text-gray-700">
                                    Faixa de CEP
                                    {formulario.tipoRegiao === "FAIXA_CEP"
                                        ? " (obrigatória)"
                                        : " (opcional)"}
                                </label>

                                <p className="text-xs text-gray-500">
                                    Informe os CEPs atendidos por esta região.
                                    {formulario.tipoRegiao !== "FAIXA_CEP" &&
                                        " Se deixar vazio, a região será cadastrada sem restrição de CEP."}
                                </p>
                            </div>

                            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">

                                <div>
                                    <label className="mb-1.5 block text-sm font-medium text-gray-700">
                                        CEP inicial
                                    </label>

                                    <input
                                        type="text"
                                        inputMode="numeric"
                                        value={formatarCep(formulario.cepInicial)}
                                        onChange={event =>
                                            atualizarCampo(
                                                "cepInicial",
                                                event.target.value.replace(/\D/g, "").slice(0, 8)
                                            )
                                        }
                                        placeholder="00000-000"
                                        maxLength={9}
                                        required={formulario.tipoRegiao === "FAIXA_CEP"}
                                        className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-[#A51E0D]"
                                    />
                                </div>

                                <div>
                                    <label className="mb-1.5 block text-sm font-medium text-gray-700">
                                        CEP final
                                    </label>

                                    <input
                                        type="text"
                                        inputMode="numeric"
                                        value={formatarCep(formulario.cepFinal)}
                                        onChange={event =>
                                            atualizarCampo(
                                                "cepFinal",
                                                event.target.value.replace(/\D/g, "").slice(0, 8)
                                            )
                                        }
                                        placeholder="00000-000"
                                        maxLength={9}
                                        required={formulario.tipoRegiao === "FAIXA_CEP"}
                                        className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-[#A51E0D]"
                                    />
                                </div>

                            </div>
                        </div>


                            {/* FRETE */}
                            <div>
                                <label className="mb-1.5 block text-sm font-medium text-gray-700">
                                    Valor do frete (R$)
                                </label>

                                <input
                                    type="number"
                                    min="0"
                                    step="0.01"
                                    value={formulario.valorFrete}
                                    onChange={event => atualizarCampo("valorFrete", event.target.value)}
                                    placeholder="10.00"
                                    required
                                    className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-[#A51E0D]"
                                />
                            </div>

                            {/* PRAZO */}
                            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                                <div>
                                    <label className="mb-1.5 block text-sm font-medium text-gray-700">
                                        Prazo mínimo (dias)
                                    </label>

                                    <input
                                        type="number"
                                        min="0"
                                        step="1"
                                        value={formulario.prazoMinimoDias}
                                        onChange={event => atualizarCampo("prazoMinimoDias", event.target.value)}
                                        required
                                        className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-[#A51E0D]"
                                    />
                                </div>

                                <div>
                                    <label className="mb-1.5 block text-sm font-medium text-gray-700">
                                        Prazo máximo (dias)
                                    </label>

                                    <input
                                        type="number"
                                        min="0"
                                        step="1"
                                        value={formulario.prazoMaximoDias}
                                        onChange={event => atualizarCampo("prazoMaximoDias", event.target.value)}
                                        required
                                        className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-[#A51E0D]"
                                    />
                                </div>
                            </div>

                            {erro && (
                                <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
                                    {erro}
                                </div>
                            )}

                            <div className="flex justify-end gap-2 border-t pt-4">
                                <button
                                    type="button"
                                    onClick={fecharModal}
                                    disabled={salvando}
                                    className="rounded-lg border border-gray-200 px-4 py-2.5 text-sm font-medium text-gray-600 hover:bg-gray-50"
                                >
                                    Cancelar
                                </button>

                                <button
                                    type="submit"
                                    disabled={salvando}
                                    className="flex items-center gap-2 rounded-lg bg-[#A51E0D] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#861808] disabled:opacity-50"
                                >
                                    {salvando ? (
                                        <>
                                            <RefreshCw size={16} className="animate-spin" />
                                            Salvando...
                                        </>
                                    ) : (
                                        <>
                                            <Check size={16} />
                                            {regiaoEditando ? "Salvar alterações" : "Cadastrar região"}
                                        </>
                                    )}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
