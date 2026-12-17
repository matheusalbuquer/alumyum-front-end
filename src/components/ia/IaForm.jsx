
import { useState, useEffect } from "react";
import {
    BriefcaseBusiness,
    Armchair,
    Meh,
    Bot
} from "lucide-react";

import {
    buscarConfiguracaoIA,
    salvarConfiguracaoIA
} from "../../services/configuracaoIAService";

// Componente reutilizável de toggle
function Toggle({ ativo, onChange, disabled = false, label }) {
    return (
        <button
            type="button"
            role="switch"
            aria-checked={ativo}
            aria-label={label}
            onClick={onChange}
            disabled={disabled}
            className={`relative ml-auto shrink-0 w-12 h-6 rounded-full transition-all duration-300 ${
                ativo ? "bg-temp-1" : "bg-gray-300"
            } disabled:opacity-50`}
        >
            <span
                className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full shadow-sm transition-transform duration-300 ${
                    ativo ? "translate-x-6" : "translate-x-0"
                }`}
            />
        </button>
    );
}

function IaForm() {
    const [nomeBot, setNomeBot] = useState("Assistente de vendas");
    const [mensagemInicial, setMensagemInicial] = useState("");
    const [estiloAtivo, setEstiloAtivo] = useState("neutro");
    const [iaAtiva, setIaAtiva] = useState(true);

    const [carregando, setCarregando] = useState(true);
    const [salvando, setSalvando] = useState(false);
    const [erro, setErro] = useState("");
    const [sucesso, setSucesso] = useState("");

    useEffect(() => {
        let componenteAtivo = true;

        async function carregarConfiguracoes() {
            try {
                setCarregando(true);
                setErro("");

                const dados = await buscarConfiguracaoIA();

                if (!componenteAtivo) return;

                setNomeBot(dados.nomeBot || "Assistente de vendas");
                setMensagemInicial(dados.mensagemInicial || "");

                const estilo = String(
                    dados.estiloMensagem || "neutro"
                ).toLowerCase();

                setEstiloAtivo(
                    ["formal", "casual", "neutro"].includes(estilo)
                        ? estilo
                        : "neutro"
                );

                setIaAtiva(dados.ativa ?? true);

            } catch (error) {
                console.error(
                    "Erro ao carregar configuração da IA:",
                    error
                );

                if (componenteAtivo) {
                    setErro(
                        error.message ||
                        "Não foi possível carregar as configurações da IA."
                    );
                }
            } finally {
                if (componenteAtivo) {
                    setCarregando(false);
                }
            }
        }

        carregarConfiguracoes();

        return () => {
            componenteAtivo = false;
        };
    }, []);

    const campoClass =
        "w-full rounded-lg border border-bege px-4 py-3 text-sm text-marrom-1 placeholder-marrom-1 outline-none transition focus:ring-2 focus:ring-temp-1";

    const labelClass =
        "mb-2 block text-md font-semibold text-marrom-1";

    const divClass =
        "flex items-center gap-5 w-full rounded-lg capitalize border border-bege px-4 py-3 text-sm text-marrom-1 transition";

    function limparFeedback() {
        setErro("");
        setSucesso("");
    }

    function alterarEstilo(estilo) {
        setEstiloAtivo(estilo);
        limparFeedback();
    }

    
async function handleSalvar(event) {
    event.preventDefault();

    if (salvando) return;

    if (!nomeBot.trim()) {
        setErro("Informe o nome do seu assistente.");
        return;
    }

    // A mensagem inicial só é obrigatória quando a IA está ativa.
    if (iaAtiva && !mensagemInicial.trim()) {
        setErro("Informe a mensagem inicial.");
        return;
    }

    try {
        setSalvando(true);
        limparFeedback();

        const dadosSalvos = await salvarConfiguracaoIA({
            ativa: iaAtiva,
            nomeBot: nomeBot.trim(),
            mensagemInicial: mensagemInicial.trim(),
            estiloMensagem: estiloAtivo
        });

        // Atualiza com o estado confirmado pelo backend.
        if (typeof dadosSalvos.ativa === "boolean") {
            setIaAtiva(dadosSalvos.ativa);
        }

        setSucesso(
            dadosSalvos.ativa
                ? "Configurações salvas! A IA está ativada."
                : "Configurações salvas! A IA está desativada."
        );

    } catch (error) {
        console.error("Erro ao salvar configuração da IA:", error);

        setErro(
            error.message ||
            "Não foi possível salvar as configurações."
        );

    } finally {
        setSalvando(false);
    }
}

    if (carregando) {
        return (
            <div className="mt-5 rounded-xl border border-[#F0E5E1] bg-white p-8 text-center font-['Poppins'] text-marrom-1">
                Carregando configurações da IA...
            </div>
        );
    }

    return (
        <div className="mt-5">
            <form
                onSubmit={handleSalvar}
                className="space-y-5 rounded-xl border border-[#F0E5E1] bg-white p-6 font-['Poppins']"
            >
                {/* Cabeçalho */}
                <div>
                    <h2 className="text-xl font-semibold text-temp-1">
                        Cadastrar seu Bot
                    </h2>

                    <p className="mt-1 text-sm font-semibold text-marrom-1">
                        Defina o comportamento e as características do assistente.
                    </p>
                </div>

                {/* Controle geral da IA */}
                <div
                    className={`flex items-center justify-between gap-4 rounded-xl border p-5 transition ${
                        iaAtiva
                            ? "border-green-200 bg-green-50"
                            : "border-red-200 bg-red-50"
                    }`}
                >
                    <div className="flex items-center gap-3 min-w-0">
                        <div
                            className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${
                                iaAtiva
                                    ? "bg-green-100"
                                    : "bg-red-100"
                            }`}
                        >
                            <Bot
                                className={`h-6 w-6 ${
                                    iaAtiva
                                        ? "text-green-700"
                                        : "text-red-600"
                                }`}
                            />
                        </div>

                        <div className="min-w-0">
                            <h3 className="font-semibold text-marrom-1">
                                Atendimento automático
                            </h3>

                            <p className="mt-1 text-xs text-marrom-1">
                                {iaAtiva
                                    ? "A IA está habilitada para atender seus clientes."
                                    : "A IA está pausada e não deve responder automaticamente."}
                            </p>

                            <span
                                className={`mt-2 inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
                                    iaAtiva
                                        ? "bg-green-100 text-green-700"
                                        : "bg-red-100 text-red-700"
                                }`}
                            >
                                {iaAtiva
                                    ? "IA ATIVADA"
                                    : "IA DESATIVADA"}
                            </span>
                        </div>
                    </div>

                    <Toggle
                        ativo={iaAtiva}
                        label="Ativar ou desativar atendimento automático"
                        disabled={salvando}
                        onChange={() => {
                            setIaAtiva(atual => !atual);
                            limparFeedback();
                        }}
                    />
                </div>

                {/* Nome do bot */}
                <div>
                    <label htmlFor="nome" className={labelClass}>
                        Nome do Bot
                    </label>

                    <input
                        type="text"
                        id="nome"
                        placeholder="Ex.: Assistente de vendas"
                        value={nomeBot}
                        onChange={(e) => {
                            setNomeBot(e.target.value);
                            limparFeedback();
                        }}
                        maxLength={60}
                        disabled={salvando}
                        className={campoClass}
                    />
                </div>

                {/* Mensagem inicial */}
                <div>
                    <label
                        htmlFor="mensagemInicial"
                        className={labelClass}
                    >
                        Mensagem inicial
                    </label>

                    <textarea
                        id="mensagemInicial"
                        className={campoClass}
                        placeholder="Ex.: Olá! Sou seu assistente virtual. Como posso ajudar?"
                        rows={3}
                        value={mensagemInicial}
                        onChange={(e) => {
                            setMensagemInicial(e.target.value);
                            limparFeedback();
                        }}
                        maxLength={500}
                        disabled={salvando}
                    />

                    <p className="mt-1 text-right text-xs text-gray-400">
                        {mensagemInicial.length}/500 caracteres
                    </p>
                </div>

                {/* Estilo de mensagem */}
                <div>
                    <label className={labelClass}>
                        Estilo de mensagem
                    </label>

                    <div className="mt-5 flex flex-col gap-5">

                        {/* Formal */}
                        <div
                            className={`${divClass} ${
                                estiloAtivo === "formal"
                                    ? "border-temp-1 bg-[#FCF7F5]"
                                    : ""
                            }`}
                        >
                            <BriefcaseBusiness className="text-temp-1 w-10 h-10 p-2.5 bg-bege rounded-xl shrink-0" />

                            <div className="min-w-0">
                                <h2>Formal</h2>
                                <span>
                                    Estilo formal de conversa, focando em frases práticas.
                                </span>
                            </div>

                            <Toggle
                                ativo={estiloAtivo === "formal"}
                                label="Selecionar estilo formal"
                                disabled={salvando}
                                onChange={() => alterarEstilo("formal")}
                            />
                        </div>

                        {/* Casual */}
                        <div
                            className={`${divClass} ${
                                estiloAtivo === "casual"
                                    ? "border-temp-1 bg-[#FCF7F5]"
                                    : ""
                            }`}
                        >
                            <Armchair className="text-temp-1 w-10 h-10 p-2.5 bg-bege rounded-xl shrink-0" />

                            <div className="min-w-0">
                                <h2>Casual</h2>
                                <span>
                                    Estilo casual priorizando conforto do cliente.
                                </span>
                            </div>

                            <Toggle
                                ativo={estiloAtivo === "casual"}
                                label="Selecionar estilo casual"
                                disabled={salvando}
                                onChange={() => alterarEstilo("casual")}
                            />
                        </div>

                        {/* Neutro */}
                        <div
                            className={`${divClass} ${
                                estiloAtivo === "neutro"
                                    ? "border-temp-1 bg-[#FCF7F5]"
                                    : ""
                            }`}
                        >
                            <Meh className="text-temp-1 w-10 h-10 p-2.5 bg-bege rounded-xl shrink-0" />

                            <div className="min-w-0">
                                <h2>Neutro</h2>
                                <span>
                                    Estilo neutro um pouco casual, porém sem fugir muito.
                                </span>
                            </div>

                            <Toggle
                                ativo={estiloAtivo === "neutro"}
                                label="Selecionar estilo neutro"
                                disabled={salvando}
                                onChange={() => alterarEstilo("neutro")}
                            />
                        </div>
                    </div>
                </div>

                {/* Mensagens de feedback */}
                {erro && (
                    <div
                        role="alert"
                        className="rounded-lg bg-red-50 border border-red-200 p-3 text-sm text-red-700"
                    >
                        {erro}
                    </div>
                )}

                {sucesso && (
                    <div
                        role="status"
                        className="rounded-lg bg-green-50 border border-green-200 p-3 text-sm text-green-700"
                    >
                        {sucesso}
                    </div>
                )}

                {/* Botão salvar */}
                <div className="flex justify-end pt-3">
                    <button
                        type="submit"
                        disabled={salvando}
                        className="rounded-lg bg-temp-1 px-8 py-3 text-sm font-semibold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                        {salvando
                            ? "Salvando..."
                            : "Salvar configurações"}
                    </button>
                </div>
            </form>
        </div>
    );
}

export default IaForm;
