
import DashboardHeader from "../../components/dashboard/DashboardHeader";
import Sidebar from "../../components/sidebar/Sidebar";
import Financas from "../../components/dashboard/Finanças";
import Listas from "../../components/dashboard/Listas";
import Shortcuts from "../../components/dashboard/Shortcuts";

function Dashboard() {
  return (
    <div className="
            flex h-screen h-dvh
            w-full overflow-hidden
            bg-white
        ">

      {/* Sidebar */}
      <Sidebar />

      {/* Conteúdo principal */}
      <main className="
                min-w-0 min-h-0 flex-1
                overflow-y-auto overflow-x-hidden
                p-4 pt-16
                sm:p-6 sm:pt-16
                md:p-6 md:pt-6
                lg:p-8
            ">

        <div className="
                    mx-auto w-full max-w-7xl
                    space-y-6
                    sm:space-y-8
                ">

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
