import { useEffect, useState, React } from 'react'

function Header() {
    const [usuario, setUsuario] = useState(null);

    useEffect(() => {
        async function iniciarPDV() {
            setCarregando(true);
            setErro("");

            try {
                const dadosUsuario = await obterUsuarioLogado();

                if (!dadosUsuario?.lojaId) {
                    throw new Error("Não foi possível identificar a loja deste usuário.");
                }

                setUsuario(dadosUsuario);

                const lista = await listarProdutosPDV();
                setProdutos(lista);
            } catch (error) {
                console.error("Erro ao iniciar PDV:", error);
                setErro(error.message || "Não foi possível iniciar o PDV.");
            } finally {
                setCarregando(false);
            }
        }

        iniciarPDV();
    }, []);
    return (
        <header className=" font-['Poppins'] ">
            {/*<p className="text-sm font-semibold tracking-wider text-[#E8301F]">
                OPERAÇÃO DE LOJA
            </p>*/}

            <div className="mt-1 flex flex-wrap items-center justify-between gap-3">
                <div>
                    <h1 className="font-['Poppins'] text-2xl font-bold text-temp-1">
                        Ponto de venda
                    </h1>

                    <p className="mt-1 text-sm font-semibold text-[#8B7775]">
                        Registre vendas e acompanhe os produtos da sua loja.
                    </p>
                </div>

                <div className="rounded-xl border border-[#F0E4E1] bg-white px-4 py-2">
                    <p className="text-xs text-[#8B7775]">
                        Loja conectada
                    </p>

                    <p className="text-sm font-semibold text-[#3B0A12]">
                        {usuario?.nome || "Minha loja"}
                    </p>
                </div>
            </div>
        </header>
    )
}

export default Header
