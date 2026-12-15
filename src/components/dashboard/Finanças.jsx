
import Cards from "../../components/dashboard/Cards";
import Graficos from "../../components/reports/Graficos";

const Financas = ({
    resumo,
    vendasPorPeriodo,
    produtosMaisVendidos,
}) => {
    return (
        <div className="space-y-6">
            <div>
                <h2 className="text-xl font-bold text-gray-900">
                    Finanças
                </h2>

                <p className="text-sm text-gray-500">
                    Avalie seu rendimento.
                </p>
            </div>

            <Cards resumo={resumo} />

            <Graficos
                vendasPorPeriodo={vendasPorPeriodo}
                produtosMaisVendidos={produtosMaisVendidos}
            />
        </div>
    );
};

export default Financas;
