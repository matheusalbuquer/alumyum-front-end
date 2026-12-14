import Sidebar from '../../components/sidebar/Sidebar'
import ReportsHeader from '../../components/reports/ReportsHeader'
import ReportsCards from '../../components/reports/ReportsCards'
import ReportsFilters from '../../components/reports/ReportsFilters'
import ReportsCharts from '../../components/reports/ReportsCharts'
import { reports } from "../../components/reports/data/reports"
import Graficos from "../../components/reports/Graficos"

import { useState, useMemo } from 'react'

export default function Reports() {
    const [pesquisa, setPesquisa] = useState("");
    const [periodo, setPeriodo] = useState("");
    const [tipo, setTipo] = useState("");

    const relatoriosFiltrados = useMemo(() => {
        return reports.filter((relatorio) => {
            const termo = pesquisa.toLowerCase();

            const correspondePesquisa =
                relatorio.nome.toLowerCase().includes(termo) ||
                relatorio.descricao.toLowerCase().includes(termo);

            const correspondePeriodo =
                !periodo || relatorio.periodo === periodo;

            const correspondeTipo =
                !tipo || relatorio.tipo === tipo;

            return (
                correspondePesquisa &&
                correspondePeriodo &&
                correspondeTipo
            );
        });
    }, [pesquisa, periodo, tipo]);
    function novoRelatorio() {
        alert("Aqui você poderá abrir o formulário de novo relatório.");
    }
    return (
        <div className="flex h-screen bg-white">
            <Sidebar />
            <main className="min-w-0 flex-1 px-5 py-18 md:py-6 lg:px-8 overflow-y-auto">
                <div className='max-auto max-w-8xl space-y-6 sm:space-y-8'>
                    <ReportsHeader onNovoRelatorio={novoRelatorio} />
                    <ReportsCards />
                    <Graficos />
                    <ReportsFilters
                        pesquisa={pesquisa}
                        setPesquisa={setPesquisa}
                        periodo={periodo}
                        setPeriodo={setPeriodo}
                        tipo={tipo}
                        setTipo={setTipo} />
                    <ReportsCharts
                        relatorios={relatoriosFiltrados} />
                </div>
            </main>

        </div>
    );
}
