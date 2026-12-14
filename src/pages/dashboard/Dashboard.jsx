
import DashboardHeader from "../../components/dashboard/DashboardHeader";
import Sidebar from "../../components/sidebar/Sidebar";
import Financas from "../../components/dashboard/Finanças";
import Listas from "../../components/dashboard/Listas";
import Shortcuts from "../../components/dashboard/Shortcuts";

function Dashboard() {
  return (
    <div className="flex min-h-screen  bg-white">

      {/* Sidebar */}
      <Sidebar />

      {/* Conteúdo principal */}
      <main className="min-w-0 flex-1 px-5 py-18 md:py-6 lg:px-8 overflow-y-auto">

        <div className="max-auto max-w-8xl space-y-6  sm:space-y-8">

          {/* Cabeçalho */}
          <DashboardHeader />

          {/* Atalhos */}
          <section className="w-full min-w-0">
            <Shortcuts />
          </section>

          {/* Finanças */}
          <section className="w-full min-w-0">
            <Financas />
          </section>

          {/* Listas */}
          <section className="
                        w-full min-w-0
                        overflow-x-auto
                    ">
            <Listas />
          </section>

        </div>

      </main>

    </div>
  );
}

export default Dashboard;
