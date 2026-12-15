
import {
    LayoutDashboard,
    Store,
    Settings,
    LogOut,
    Users,
} from "lucide-react";

import { NavLink, useNavigate } from "react-router-dom";

function SidebarSuperAdm() {
    const navigate = useNavigate();

    const menuItems = [
        {
            label: "Dashboard",
            icon: LayoutDashboard,
            path: "/superadmin",
            end: true,
        },
        {
            label: "Lojas",
            icon: Store,
            path: "/superadmin/lojas",
        },
        {
            label: "Administradores",
            icon: Users,
            path: "/superadmin/administradores",
        },
        {
            label: "Configurações",
            icon: Settings,
            path: "/superadmin/configuracoes",
        },
    ];

    function sair() {
        localStorage.removeItem("token");
        navigate("/login");
    }

    return (
        <aside className="sticky top-0 flex h-screen w-64 shrink-0 flex-col border-r border-[#F0DEDA] bg-white shadow-sm">

            {/* Logo */}
            <div className="mb-4 flex h-20 items-center gap-2 px-6">
                <h1 className="font-['Fira_Code'] text-xl font-bold text-[#E8301F]">
                    Cabide
                </h1>

                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="25"
                    height="25"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#E8301F"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                >
                    <path d="M9 5a3 3 0 1 1 5.1 2.1l-1.5 1.5A2 2 0 0 0 12 10v1" />
                    <path d="M4 21a2 2 0 0 1-1.1-3.7L12 11l9.2 6.4A2 2 0 0 1 20 21Z" />
                </svg>
            </div>

            {/* Menu */}
            <nav className="flex-1 space-y-1 border-b border-[#F0DEDA] px-3">
                <p className="mb-3 px-4 text-xs font-semibold uppercase tracking-wider text-gray-400">
                    Plataforma
                </p>

                {menuItems.map((item) => {
                    const Icon = item.icon;

                    return (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            end={item.end}
                            className={({ isActive }) =>
                                `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${
                                    isActive
                                        ? "bg-[#E8301F] text-white shadow-sm"
                                        : "text-[#594747] hover:bg-[#FFF0ED] hover:text-[#E8301F]"
                                }`
                            }
                        >
                            <Icon size={19} />
                            <span>{item.label}</span>
                        </NavLink>
                    );
                })}
            </nav>

            {/* Perfil */}
            <div className="p-4">
                <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#FFF0ED] font-semibold text-[#E8301F]">
                        M
                    </div>

                    <div>
                        <p className="text-sm font-semibold text-[#3B0A12]">
                            Super Admin
                        </p>
                        <p className="text-xs text-gray-500">
                            Administração da Cabide
                        </p>
                    </div>
                </div>

                <button
                    type="button"
                    onClick={sair}
                    className="mt-5 flex w-full items-center justify-center gap-2 rounded-lg bg-[#FFF0ED] px-3 py-2.5 text-sm font-medium text-[#E8301F] transition hover:bg-[#E8301F] hover:text-white"
                >
                    <LogOut size={17} />
                    Sair
                </button>
            </div>
        </aside>
    );
}

export default SidebarSuperAdm;
