
import { useEffect, useState } from "react";

import DashboardHeader from "../../components/dashboard/DashboardHeader";
import Sidebar from "../../components/sidebar/Sidebar";
import Financas from "../../components/dashboard/Finanças";
import Listas from "../../components/dashboard/Listas";
import Shortcuts from "../../components/dashboard/Shortcuts";

import { obterDashboard } from "../../services/pedidoService";

function Dashboard() {
  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);
  const [erro, setErro] = useState("");

  useEffect(() => {
    let ativo = true;

    async function carregarDashboard() {
      try {
        setLoading(true);
        setErro("");

        const dados = await obterDashboard();

        if (ativo) {
          setDashboard(dados);
        }
      } catch (error) {
        console.error("Erro ao carregar Dashboard:", error);

        if (ativo) {
          setErro(error.message || "Não foi possível carregar o Dashboard.");
        }
      } finally {
        if (ativo) {
          setLoading(false);
        }
      }
    }

    carregarDashboard();

    return () => {
      ativo = false;
    };
  }, []);

  return (
    <div className="flex min-h-screen bg-white">
      <Sidebar />

      <main className="min-w-0 flex-1 overflow-y-auto px-5 py-18 md:py-6 lg:px-8">
        <div className="mx-auto max-w-8xl space-y-6 sm:space-y-8">

          <DashboardHeader />

          <section className="w-full min-w-0">
            <Shortcuts />
          </section>

          {loading && (
            <div className="flex items-center justify-center py-12">
              <div className="text-sm text-gray-500">
                Carregando informações do Dashboard...
              </div>
            </div>
          )}

          {!loading && erro && (
            <div className="rounded-xl border border-red-200 bg-red-50 p-4">
              <p className="text-sm font-medium text-red-700">
                {erro}
              </p>

              <button
                onClick={() => window.location.reload()}
                className="mt-2 text-sm font-semibold text-red-700 underline"
              >
                Tentar novamente
              </button>
            </div>
          )}

          {!loading && !erro && dashboard && (
            <>
              <section className="w-full min-w-0">
                <Financas
                  resumo={dashboard.resumoFinanceiro}
                  vendasPorPeriodo={dashboard.vendasPorPeriodo}
                  produtosMaisVendidos={dashboard.produtosMaisVendidos}
                />
              </section>

              <section className="w-full min-w-0 overflow-x-auto">
                <Listas
                  produtosMaisVendidos={dashboard.produtosMaisVendidos}
                  atividadesRecentes={dashboard.atividadesRecentes}
                />
              </section>
            </>
          )}

        </div>
      </main>
    </div>
  );
}

export default Dashboard;
