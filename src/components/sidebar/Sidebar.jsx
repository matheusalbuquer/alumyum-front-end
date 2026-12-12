
import {
  LayoutDashboard,
  MessageCircle,
  ShoppingBag,
  Clipboard,
  Sparkles,
  Settings,
  QrCode,
  File,
  Truck,
  Store,
  ShoppingCart,
  CreditCard,
} from "lucide-react";

import { NavLink } from "react-router-dom";

function Sidebar() {
  const menuItems = [
    { label: "Dashboard", icon: LayoutDashboard, path: "/dashboard" },
    { label: "PDV", icon: ShoppingCart, path: "/pdv" },
    { label: "Conversas", icon: MessageCircle, path: "/conversations" },
    { label: "Catálogo", icon: ShoppingBag, path: "/catalog" },
    { label: "Pedidos", icon: Clipboard, path: "/orders" },
    { label: "Pagamentos", icon: CreditCard, path: "/payments" },
    { label: "Relatórios", icon: File, path: "/reports" },
    { label: "Entregas", icon: Truck, path: "/deliveries" },
    { label: "IA", icon: Sparkles, path: "/ia" },
    { label: "Whatsapp", icon: QrCode, path: "/whatsapp" },
    {
      label: "Personalizar vitrine",
      icon: Store,
      path: "/personalizacao/vitrine",
    },
    { label: "Configurações", icon: Settings, path: "/settings" },
  ];

  return (
    <aside className="sticky top-0 z-30 flex h-screen h-dvh w-64 shrink-0 flex-col self-start bg-white shadow-md shadow-[#EBC4B8]">

      {/* Logo */}
      <div className="mb-4 flex h-20 shrink-0 items-center justify-start gap-2 px-6">
        <h1 className="font-['Fira_Code'] text-xl font-bold text-temp-1">
          Cabide
        </h1>

        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#B51B00"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M9 5a3 3 0 1 1 5.1 2.1l-1.5 1.5A2 2 0 0 0 12 10v1" />
          <path d="M4 21a2 2 0 0 1-1.1-3.7L12 11l9.2 6.4A2 2 0 0 1 20 21Z" />
        </svg>
      </div>

      {/* Navegação */}
      <nav className="min-h-0 flex-1 overflow-y-auto border-b border-[#EBC4B8] px-3">

        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.label}
              to={item.path}
              className={({ isActive }) =>
                `mb-1 flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-marrom-2 transition hover:bg-bege hover:text-temp-1 ${
                  isActive
                    ? "bg-temp-1 text-white hover:bg-temp-1 hover:text-white"
                    : ""
                }`
              }
            >
              <Icon size={18} />
              <span>{item.label}</span>
            </NavLink>
          );
        })}

      </nav>

      {/* Usuário */}
      <div className="shrink-0 border-t border-[#EBC4B8] p-4">
        <div className="flex items-center gap-3">
          <NavLink to="/superadmin">
            <div className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-bege text-sm font-semibold text-temp-1 hover:border hover:border-temp-1">
              M
            </div>
          </NavLink>

          <div>
            <p className="font-['Poppins'] text-sm font-semibold text-temp-1">
              Matheus
            </p>
            <p className="text-xs text-slate-500">
              Administrador
            </p>
          </div>
        </div>

        <NavLink
          to="/"
          className="mt-4 flex cursor-pointer items-center justify-center rounded-lg bg-bege p-1 py-2 font-['Poppins'] text-sm font-medium text-temp-1 transition hover:bg-temp-1 hover:text-white"
        >
          Sair
        </NavLink>
      </div>

    </aside>
  );
}

export default Sidebar;
