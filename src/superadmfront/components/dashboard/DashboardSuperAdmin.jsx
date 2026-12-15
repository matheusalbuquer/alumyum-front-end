
import { useCallback, useEffect, useState } from "react";
import { listarLojas, atualizarStatusLoja } from "../../../services/superAdminService";
import Cards from "../card/Cards";
import Listas from "../listas/Listas";

export default function DashboardSuperAdmin() {
    const [lojas, setLojas] = useState([]);
    const [carregando, setCarregando] = useState(true);
    const [erro, setErro] = useState("");
    const [atualizandoId, setAtualizandoId] = useState(null);

    const carregarLojas = useCallback(async () => {
        try {
            setErro("");
            const dados = await listarLojas();
            setLojas(dados);
        } catch (error) {
            setErro(error.message || "Não foi possível carregar as lojas.");
        } finally {
            setCarregando(false);
        }
    }, []);

    useEffect(() => {
        carregarLojas();
    }, [carregarLojas]);

    async function alterarStatus(loja) {
        try {
            setAtualizandoId(loja.id);
            setErro("");

            await atualizarStatusLoja(loja.id, !loja.ativa);

            await carregarLojas();
        } catch (error) {
            setErro(error.message || "Não foi possível atualizar a loja.");
        } finally {
            setAtualizandoId(null);
        }
    }

    return (
        <div className="space-y-7">
            <div>
                <p className="text-sm font-medium text-[#E8301F]">
                    Administração da plataforma
                </p>

                <h1 className="mt-1 text-2xl font-bold text-[#3B0A12]">
                    Dashboard
                </h1>

                <p className="mt-1 text-sm text-gray-500">
                    Acompanhe e gerencie as lojas cadastradas na Cabide.
                </p>
            </div>

            {erro && (
                <div className="flex items-center justify-between gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                    <span>{erro}</span>

                    <button
                        onClick={carregarLojas}
                        className="font-semibold underline"
                    >
                        Tentar novamente
                    </button>
                </div>
            )}

            <Cards lojas={lojas} carregando={carregando} />

            <Listas
                lojas={lojas}
                carregando={carregando}
                atualizandoId={atualizandoId}
                onAlterarStatus={alterarStatus}
            />
        </div>
    );
}
