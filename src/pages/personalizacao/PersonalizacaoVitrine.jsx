
import { useEffect, useState } from "react";

import Sidebar from "../../components/sidebar/Sidebar";

import UploadLogo from "../../components/personalizacao/UploadLogo";
import EditorCores from "../../components/personalizacao/EditorCores";
import EditorBanner from "../../components/personalizacao/EditorBanner";
import PreviewVitrine from "../../components/personalizacao/PreviewVitrine";

import {
    buscarPersonalizacao,
    atualizarPersonalizacao,
    enviarLogo,
    enviarBanner
} from "../../services/personalizacaoService";

const API_URL = "http://localhost:8080";

const personalizacaoInicial = {
    logoUrl: "",

    // Identidade visual Cabide
    corPrimaria: "#E8301F",
    corSecundaria: "#FFF0ED",
    corFundo: "#FFFFFF",
    corTexto: "#da0629",

    // Banner da loja
    bannerUrl: "",
    bannerTitulo: "Vista seu estilo.",
    bannerDescricao: "Descubra peças que combinam com você.",
    bannerBotaoTexto: "Explorar agora",

    // Arquivos
    logoArquivo: null,
    bannerArquivo: null,
    logoPreview: null,
    bannerPreview: null
};

// Converte caminhos relativos do backend em URLs completas
function normalizarUrl(url) {
    if (!url) return "";

    if (url.startsWith("http://") || url.startsWith("https://")) {
        return url;
    }

    return `${API_URL}${url.startsWith("/") ? "" : "/"}${url}`;
}

export default function PersonalizacaoVitrine() {

    const [personalizacao, setPersonalizacao] = useState(personalizacaoInicial);
    const [carregando, setCarregando] = useState(true);
    const [erro, setErro] = useState("");
    const [salvando, setSalvando] = useState(false);
    const [sucesso, setSucesso] = useState("");

    // =====================================================
    // ATUALIZAR ESTADO COM RESPOSTA DO BACKEND
    // =====================================================

    function aplicarDadosServidor(dados) {
        if (!dados) return;

        setPersonalizacao(atual => ({
            ...atual,
            ...dados,
            logoUrl: normalizarUrl(dados.logoUrl ?? atual.logoUrl),
            bannerUrl: normalizarUrl(dados.bannerUrl ?? atual.bannerUrl)
        }));
    }

    // =====================================================
    // CARREGAR PERSONALIZAÇÃO
    // =====================================================

    useEffect(() => {

        async function carregarPersonalizacao() {
            try {
                setErro("");

                const dados = await buscarPersonalizacao();

                aplicarDadosServidor(dados);

            } catch (error) {
                console.error("Erro ao carregar personalização:", error);
                setErro(error.message || "Não foi possível carregar a personalização da loja.");
            } finally {
                setCarregando(false);
            }
        }

        carregarPersonalizacao();

    }, []);

    // =====================================================
    // SALVAR PERSONALIZAÇÃO
    // =====================================================

    async function salvarPersonalizacao() {

        try {
            setSalvando(true);
            setErro("");
            setSucesso("");

            // 1. Atualizar cores e textos
            const dados = {
                corPrimaria: personalizacao.corPrimaria,
                corSecundaria: personalizacao.corSecundaria,
                corFundo: personalizacao.corFundo,
                corTexto: personalizacao.corTexto,
                bannerTitulo: personalizacao.bannerTitulo,
                bannerDescricao: personalizacao.bannerDescricao,
                bannerBotaoTexto: personalizacao.bannerBotaoTexto
            };

            let resposta = await atualizarPersonalizacao(dados);

            aplicarDadosServidor(resposta);

            // 2. Enviar nova logo, se selecionada
            if (personalizacao.logoArquivo) {

                resposta = await enviarLogo(personalizacao.logoArquivo);

                aplicarDadosServidor(resposta);

                setPersonalizacao(atual => ({
                    ...atual,
                    logoArquivo: null,
                    logoPreview: null
                }));
            }

            // 3. Enviar novo banner, se selecionado
            if (personalizacao.bannerArquivo) {

                resposta = await enviarBanner(personalizacao.bannerArquivo);

                aplicarDadosServidor(resposta);

                setPersonalizacao(atual => ({
                    ...atual,
                    bannerArquivo: null,
                    bannerPreview: null
                }));
            }

            setSucesso("Personalização salva com sucesso!");

        } catch (error) {
            console.error("Erro ao salvar personalização:", error);
            setErro(error.message || "Não foi possível salvar as alterações.");
        } finally {
            setSalvando(false);
        }
    }

    // =====================================================
    // INTERFACE
    // =====================================================

    return (
        <div className="flex h-screen bg-white">

            <Sidebar />

            <main className="min-w-0 flex-1 overflow-y-auto p-6 md:p-8">

                <div className="mx-auto max-w-7xl space-y-8">

                    <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

                        <div>
                            <h1 className="text-2xl font-semibold text-[#E8301F]">
                                Personalização da vitrine
                            </h1>

                            <p className="mt-1 text-sm text-gray-500">
                                Personalize a identidade visual da sua loja.
                            </p>
                        </div>

                        <button
                            type="button"
                            disabled={salvando || carregando}
                            onClick={salvarPersonalizacao}
                            className="flex items-center justify-center gap-2 rounded-xl bg-[#E8301F] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#872609] disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            {salvando ? "Salvando..." : "Salvar alterações"}
                        </button>

                    </header>

                    {erro && (
                        <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-600">
                            {erro}
                        </div>
                    )}

                    {sucesso && (
                        <div className="rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-700">
                            {sucesso}
                        </div>
                    )}

                    {carregando ? (
                        <p className="text-sm text-gray-500">
                            Carregando personalização...
                        </p>
                    ) : (
                        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">

                            <div className="space-y-6">

                                <UploadLogo
                                    personalizacao={personalizacao}
                                    setPersonalizacao={setPersonalizacao}
                                />

                                <EditorCores
                                    personalizacao={personalizacao}
                                    setPersonalizacao={setPersonalizacao}
                                />

                                <EditorBanner
                                    personalizacao={personalizacao}
                                    setPersonalizacao={setPersonalizacao}
                                />

                            </div>

                            <div className="lg:sticky lg:top-6 lg:self-start">
                                <PreviewVitrine
                                    personalizacao={personalizacao}
                                />
                            </div>

                        </div>
                    )}

                </div>

            </main>

        </div>
    );
}
