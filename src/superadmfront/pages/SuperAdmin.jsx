
import SidebarSuperAdm from "../components/sidebar/SidebarSuperAdm";
import DashboardSuperAdmin from "../components/dashboard/DashboardSuperAdmin";

export default function SuperAdm() {
    return (
        <div className="flex min-h-screen bg-[#FCFAF9] font-['Poppins']">
            <SidebarSuperAdm />

            <main className="min-w-0 flex-1 overflow-y-auto p-5 md:p-8">
                <DashboardSuperAdmin />
            </main>
        </div>
    );
}
