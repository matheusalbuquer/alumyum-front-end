
import { useState, useEffect } from "react";
import Logo from "../../assets/images/logo.png"

import {
  Home,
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
  ChevronLeft,
  ChevronRight,
  Menu,
  X,
  LogOut,
} from "lucide-react";

import { NavLink } from "react-router-dom";

function Sidebar() {

  const [colapsada, setColapsada] = useState(() => {
    return localStorage.getItem("sidebarColapsada") === "true";
  });

  const [menuMobile, setMenuMobile] = useState(false);

  useEffect(() => {
    localStorage.setItem("sidebarColapsada", colapsada);
  }, [colapsada]);

  const menuItems = [
    { label: "Início", icon: Home, path: "/dashboard" },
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
      label: "Vitrine",
      icon: Store,
      path: "/personalizacao/vitrine",
    },
    { label: "Configurações", icon: Settings, path: "/settings" },
  ];

  const alternarSidebar = () => {
    setColapsada((anterior) => !anterior);
  };

  const fecharMenuMobile = () => {
    setMenuMobile(false);
  };

  return (
    <>
      {/* Botão de abrir no mobile */}
      <button
        onClick={() => setMenuMobile(true)}
        className="
                    cursor-pointer fixed left-4 top-4 z-[60]
                    flex h-10 w-10 items-center justify-center
                    rounded-lg bg-white text-temp-1 shadow-md
                    hover:bg-bege
                    md:hidden
                "
        aria-label="Abrir menu"
      >
        <Menu size={22} />
      </button>

      {/* Fundo escuro no mobile */}
      {menuMobile && (
        <div
          onClick={fecharMenuMobile}
          className="
                        fixed inset-0 z-40
                        bg-black/40 backdrop-blur-[2px]
                        md:hidden
                    "
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
    font-['Poppins'] fixed inset-y-0 left-0 z-50
    ${colapsada ? "w-20 md:w-20" : "w-64 md:w-64"}
    ${menuMobile ? "translate-x-0" : "-translate-x-full md:translate-x-0"}
    md:sticky md:top-0
    flex flex-col  h-dvh shrink-0 
    bg-white border-r border-gray-200
    transition-all duration-300 ease-in-out
  `}
      >

        {/* Logo */}
        <div className={`
                    mb-4 flex h-20 min-h-20 shrink-0 justify-center
                    items-center border-b border-[#EBC4B8]
                    transition-all duration-300

                    ${colapsada
            ? "justify-center px-2"
            : " px-20"
          }
                `}>

          {/*{!colapsada && (
           
           
           <h1 className="
                            whitespace-nowrap
                            font-['Fira_Code']
                            text-xl font-bold text-temp-1
                        ">
            </h1>
          )}*/}
          <img src={Logo}
            alt=""
            className="flex self-center  w-auto h-6"
            width={24}
            height={24} />
          {/*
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
            className="shrink-0"
          >
            <path d="M9 5a3 3 0 1 1 5.1 2.1l-1.5 1.5A2 2 0 0 0 12 10v1" />
            <path d="M4 21a2 2 0 0 1-1.1-3.7L12 11l9.2 6.4A2 2 0 0 1 20 21Z" />
          </svg>
          */}
          {/* Fechar no mobile */}
          <button
            onClick={fecharMenuMobile}
            className="
                            ml-auto flex h-8 w-8
                            items-center justify-center
                            rounded-lg text-temp-1
                            hover:bg-bege md:hidden
                        "
            aria-label="Fechar menu"
          >
            <X size={20} />
          </button>

        </div>

        {/* Botão de recolher na borda - Desktop */}
        <button
          onClick={alternarSidebar}
          className="
                         cursor-pointer absolute -right-3 top-24 z-50
                        hidden h-7 w-7
                        items-center justify-center
                        rounded-full border border-[#EBC4B8]
                        bg-white text-temp-1 shadow-md
                        transition-all duration-200
                        hover:scale-110 hover:border-temp-1 hover:bg-bege
                        md:flex
                    "
          aria-label={colapsada ? "Expandir sidebar" : "Recolher sidebar"}
          title={colapsada ? "Expandir menu" : "Recolher menu"}
        >
          {colapsada
            ? <ChevronRight size={16} />
            : <ChevronLeft size={16} />
          }
        </button>

        {/* Navegação */}
        <nav className="
                    min-h-0 flex-1 overflow-y-auto
                    overflow-x-hidden border-b border-[#EBC4B8]
                    px-3  py-2 overscroll-contain
                ">

          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.label}
                to={item.path}
                onClick={fecharMenuMobile}
                title={colapsada ? item.label : ""}
                className={({ isActive }) => `
                                    mb-1 flex items-center
                                    rounded-xl py-3 text-sm
                                    font-medium transition-all duration-200

                                    ${colapsada
                    ? "justify-center px-0"
                    : "gap-3 px-4"
                  }

                                    ${isActive
                    ? "bg-temp-1 text-white hover:bg-temp-1 hover:text-white"
                    : "text-marrom-2 hover:bg-bege hover:text-temp-1"
                  }
                                `}
              >
                <Icon
                  size={20}
                  className="shrink-0"
                />

                {!colapsada && (
                  <span className="whitespace-nowrap">
                    {item.label}
                  </span>
                )}

              </NavLink>
            );
          })}

        </nav>

        {/* Usuário */}
        <div className={`
                    shrink-0 border-t border-[#EBC4B8] p-4
                    ${colapsada ? "px-2" : ""}
                `}>

          <NavLink
            to="/superadmin"
            onClick={fecharMenuMobile}
            title={colapsada ? "Matheus" : ""}
            className={`
                            flex items-center
                            ${colapsada ? "justify-center" : "gap-3"}
                        `}
          >

            {/* Avatar */}
            <div className="
                            flex h-9 w-9 shrink-0
                            cursor-pointer items-center
                            justify-center rounded-full
                            bg-bege text-sm font-semibold
                            text-temp-1 transition
                            hover:border hover:border-temp-1
                        ">
              M
            </div>

            {!colapsada && (
              <div className="min-w-0">
                <p className="
                                    whitespace-nowrap
                                    font-['Poppins']
                                    text-sm font-semibold text-temp-1
                                ">
                  Matheus
                </p>

                <p className="text-xs text-slate-500">
                  Administrador
                </p>
              </div>
            )}

          </NavLink>

          {/* Botão sair */}
          <NavLink
            to="/"
            onClick={fecharMenuMobile}
            title={colapsada ? "Sair" : ""}
            className={`
                            mt-4 flex items-center
                            rounded-lg bg-bege py-2
                            font-['Poppins'] text-sm
                            font-medium text-temp-1
                            transition hover:bg-temp-1
                            hover:text-white

                            ${colapsada
                ? "justify-center px-0"
                : "justify-center gap-2"
              }
                        `}
          >
            <LogOut size={18} />

            {!colapsada && <span>Sair</span>}
          </NavLink>

        </div>

      </aside>
    </>
  );
}

export default Sidebar;
