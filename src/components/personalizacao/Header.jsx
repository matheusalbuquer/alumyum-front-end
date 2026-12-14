import { useEffect, useState, React } from 'react'
import { Save } from "lucide-react"
export default function Header() {
    const [carregando, setCarregando] = useState(true);
    const [salvando, setSalvando] = useState(false);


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

    return (
        <header className="font-['Poppins'] flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            {/*CABEÇALHO*/}
            <div>
                <h1 className="text-2xl font-bold text-temp-1">
                    Vitrine
                </h1>

                <p className="mt-1 text-sm font-semibold text-bege-2">
                    Personalize a identidade visual da sua loja.
                </p>
            </div>

            <button
                type="button"
                disabled={salvando || carregando}
                onClick={salvarPersonalizacao}
                className="cursor-pointer flex items-center justify-center gap-2 rounded-lg bg-bege  px-5 py-3 text-sm font-semibold text-temp-1 hover:text-white transition hover:bg-temp-1 disabled:cursor-not-allowed disabled:opacity-60"
            >
                <Save size={24} />
                {salvando ? "Salvando..." : "Salvar alterações"}
            </button>

        </header>

    );
}


