import { useEffect, useState, React } from 'react'
import { Save } from "lucide-react"
export default function SettingsHeader() {
    const [carregando, setCarregando] = useState(true);
    const [salvando, setSalvando] = useState(false);


    // =====================================================
    // CARREGAR PERSONALIZAÇÃO
    // =====================================================

    useEffect(() => {

        async function carregarSettings() {
            try {
                setErro("");

                const dados = await buscarSettings();

                aplicarDadosServidor(dados);

            } catch (error) {
                console.error("Erro ao carregar Configurações:", error);
                setErro(error.message || "Não foi possível carregar as Configurações da loja.");
            } finally {
                setCarregando(false);
            }
        }

        carregarSettings();

    }, []);
    // =====================================================
    // SALVAR SETTINGS
    // =====================================================

    async function salvarSettings() {

        try {
            setSalvando(true);
            setErro("");
            setSucesso("");

            // 1. Atualizar cores e textos
            const dados = {
                corPrimaria: settings.corPrimaria,
                corSecundaria: settings.corSecundaria,
                corFundo: settings.corFundo,
                corTexto: settings.corTexto,
                bannerTitulo: settings.bannerTitulo,
                bannerDescricao: settings.bannerDescricao,
                bannerBotaoTexto: settings.bannerBotaoTexto
            };

            let resposta = await atualizarSettings(dados);

            aplicarDadosServidor(resposta);

            // 2. Enviar nova logo, se selecionada
            if (settings.logoArquivo) {

                resposta = await enviarLogo(settings.logoArquivo);

                aplicarDadosServidor(resposta);

                setSettings(atual => ({
                    ...atual,
                    logoArquivo: null,
                    logoPreview: null
                }));
            }

            // 3. Enviar novo banner, se selecionado
            if (settings.bannerArquivo) {

                resposta = await enviarBanner(settings.bannerArquivo);

                aplicarDadosServidor(resposta);

                setSettings(atual => ({
                    ...atual,
                    bannerArquivo: null,
                    bannerPreview: null
                }));
            }

            setSucesso("Configurações salvas com sucesso!");

        } catch (error) {
            console.error("Erro ao salvar Configurações:", error);
            setErro(error.message || "Não foi possível salvar as altesrações.");
        } finally {
            setSalvando(false);
        }
    }

    return (
        <header className="font-['Poppins'] flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
                <h1 className=" text-2xl font-bold text-temp-1">
                    Configurações
                </h1>

                <p className="mt-1 text-sm text-bege-2 font-semibold">
                    Configure sua empresa.
                </p>
            </div>
            <button
                type="submit"
                disabled={salvando}
                className="cursor-pointer flex items-center justify-center gap-2 rounded-lg bg-bege px-6 py-3 text-sm font-semibold text-temp-1 transition hover:bg-temp-1 hover:text-white disabled:opacity-60"
            >
                {salvando ? (
                    <Loader2 className="animate-spin" size={18} />
                ) : (
                    <Save size={18} />
                )}

                {salvando ? "Salvando..." : "Salvar Definições"}
            </button>
        </header>
    )
}


