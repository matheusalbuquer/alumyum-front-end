
import { useEffect, useState } from "react";
import {
    Save,
    LoaderCircle,
    CheckCircle2,
    AlertCircle,
} from "lucide-react";

import { api } from "../../services/api";

import Sidebar from "../../components/sidebar/Sidebar";
import PixCard from "../../components/payments/PixCard";
import PaymentMethodCard from "../../components/payments/PaymentMethodCard";

const configuracaoInicial = {
    pixAtivo: false,
    tipoChavePix: "CPF",
    chavePix: "",
    titularPix: "",
    dinheiroAtivo: false,
    cartaoCreditoAtivo: false,
    cartaoDebitoAtivo: false,
    pagamentoNaEntregaAtivo: false,
    pagamentoNaRetiradaAtivo: false,
};

function Payments() {
    const [config, setConfig] = useState(configuracaoInicial);
    const [carregando, setCarregando] = useState(true);
    const [salvando, setSalvando] = useState(false);
    const [erro, setErro] = useState("");
    const [sucesso, setSucesso] = useState(false);

    useEffect(() => {
        carregarConfiguracao();
    }, []);

    async function carregarConfiguracao() {
        try {
            setCarregando(true);
            setErro("");

            const response = await api("/api/pagamentos/configuracao");

            if (!response.ok) {
                throw new Error("Não foi possível carregar as configurações.");
            }

            const dados = await response.json();

            setConfig({
                ...configuracaoInicial,
                ...dados,
            });
        } catch (error) {
            setErro(error.message || "Erro ao carregar configurações.");
        } finally {
            setCarregando(false);
        }
    }

    async function salvarConfiguracao(e) {
        e.preventDefault();

        try {
            setSalvando(true);
            setErro("");
            setSucesso(false);

            const payload = {
                    ...config,
                    tipoChavePix: config.pixAtivo
                        ? (config.tipoChavePix || "CPF")
                        : null,
                    chavePix: config.pixAtivo
                        ? config.chavePix?.trim()
                        : null,
                    titularPix: config.pixAtivo
                        ? config.titularPix?.trim()
                        : null,
                };

            const response = await api("/api/pagamentos/configuracao", {
                method: "PUT",
                body: JSON.stringify(payload),
            });

            if (!response.ok) {
                let mensagem = "Não foi possível salvar as configurações.";

                try {
                    const dadosErro = await response.json();
                    mensagem =
                        dadosErro.message ||
                        dadosErro.mensagem ||
                        mensagem;
                } catch {
                    // Mantém a mensagem padrão.
                }

                throw new Error(mensagem);
            }

            const dados = await response.json();

            setConfig({
                ...configuracaoInicial,
                ...dados,
            });

            setSucesso(true);
        } catch (error) {
            setErro(error.message || "Erro ao salvar configurações.");
        } finally {
            setSalvando(false);
        }
    }

    return (
        <div className="flex min-h-screen w-full bg-white">

            {/* Sidebar principal */}
            <Sidebar />

            {/* Conteúdo da página */}
            <main className="min-w-0 flex-1 bg-white px-5 py-6 sm:px-7 lg:px-8">

                <div className="w-full max-w-6xl">

                    {/* Cabeçalho */}
                    <div className="mb-8">
                        <h1 className="text-xl font-bold tracking-tight text-[#A83216]">
                            Pagamentos
                        </h1>

                        <p className="mt-1 text-xs text-[#96877F]">
                            Configure como sua loja recebe os pagamentos.
                        </p>
                    </div>

                    {carregando ? (
                        <div className="flex min-h-[300px] items-center justify-center">
                            <div className="flex items-center gap-3 text-sm text-[#8A7B72]">
                                <LoaderCircle
                                    size={20}
                                    className="animate-spin text-[#A83216]"
                                />
                                Carregando configurações...
                            </div>
                        </div>
                    ) : (
                        <form onSubmit={salvarConfiguracao}>

                            {/* Componentes de pagamento */}
                            <div className="space-y-5">

                                <PixCard
                                    config={config}
                                    onChange={setConfig}
                                />

                                <PaymentMethodCard
                                    config={config}
                                    onChange={setConfig}
                                />

                            </div>

                            {/* Mensagem de erro */}
                            {erro && (
                                <div className="mt-5 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                                    <AlertCircle
                                        size={19}
                                        className="mt-0.5 shrink-0"
                                    />
                                    {erro}
                                </div>
                            )}

                            {/* Mensagem de sucesso */}
                            {sucesso && (
                                <div className="mt-5 flex items-center gap-3 rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-700">
                                    <CheckCircle2 size={19} />
                                    Configurações salvas com sucesso!
                                </div>
                            )}

                            {/* Botão salvar */}
                            <div className="mt-6 flex justify-end pb-8">
                                <button
                                    type="submit"
                                    disabled={salvando}
                                    className="flex items-center justify-center gap-2 rounded-xl bg-[#A83216] px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#872610] disabled:cursor-not-allowed disabled:opacity-60"
                                >
                                    {salvando ? (
                                        <>
                                            <LoaderCircle
                                                size={18}
                                                className="animate-spin"
                                            />
                                            Salvando...
                                        </>
                                    ) : (
                                        <>
                                            <Save size={18} />
                                            Salvar configurações
                                        </>
                                    )}
                                </button>
                            </div>

                        </form>
                    )}

                </div>
            </main>
        </div>
    );
}

export default Payments;
