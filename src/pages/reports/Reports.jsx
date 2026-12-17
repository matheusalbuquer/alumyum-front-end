
import { useState, useEffect } from "react";

import Sidebar from "../../components/sidebar/Sidebar";
import ReportsHeader from "../../components/reports/ReportsHeader";
import ReportsCards from "../../components/reports/ReportsCards";
import Graficos from "../../components/reports/Graficos";
import AtividadesRecentes from "../../components/reports/AtividadesRecentes";

import { buscarDashboard } from "../../services/dashboardService";

export default function Reports() {
    const [dashboard, setDashboard] = useState(null);
    const [carregando, setCarregando] = useState(true);
    const [erro, setErro] = useState("");

    useEffect(() => {
        async function carregarDashboard() {
            try {
                setCarregando(true);
                setErro("");

                const dados = await buscarDashboard();
                setDashboard(dados);
            } catch (error) {
                console.error("Erro ao carregar relatórios:", error);
                setErro(error.message);
            } finally {
                setCarregando(false);
            }
        }

        carregarDashboard();
    }, []);

    function novoRelatorio() {
        alert("Funcionalidade de relatórios em desenvolvimento.");
    }

    return (
        <div className="flex h-screen bg-white">
            <Sidebar />

            <main className="min-w-0 flex-1 overflow-y-auto px-5 py-18 md:py-6 lg:px-8">
                <div className="mx-auto max-w-8xl space-y-6 sm:space-y-8">

                    <ReportsHeader onNovoRelatorio={novoRelatorio} />

                    {erro && (
                        <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                            {erro}
                        </div>
                    )}

                    <ReportsCards
                        resumoFinanceiro={dashboard?.resumoFinanceiro}
                        carregando={carregando}
                    />

                    <Graficos
                        vendasPorPeriodo={
                            dashboard?.vendasPorPeriodo ?? []
                        }
                        produtosMaisVendidos={
                            dashboard?.produtosMaisVendidos ?? []
                        }
                    />

                    <AtividadesRecentes
                        atividades={
                            dashboard?.atividadesRecentes ?? []
                        }
                        carregando={carregando}
                    />

                </div>
            </main>
        </div>
    );
}
