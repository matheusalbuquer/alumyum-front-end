import { useState } from "react";

import {
    CircleHelp,
    ShoppingCart,
    MessageCircle,
    Menu,
    X,
    Search,
} from "lucide-react";

import { NavLink, useParams } from "react-router-dom";

import { useCarrinho } from "../../context/CardContext";
import useProdutos from "../../components/functions/produtos/useProdutos";

export default function Navbar() {

    const { slug } = useParams();

    const { itens } = useCarrinho();

    const [menuAberto, setMenuAberto] = useState(false);

    // Quantidade total de produtos no carrinho
    const quantidadeCarrinho = itens.reduce(
        (total, item) => total + Number(item.quantidade || 0),
        0
    );

    // Pesquisa
    const {
        pesquisa,
        setPesquisa,
    } = useProdutos();

    const links = [
        { label: "Início", path: `/${slug}` },
        { label: "Ajuda", path: `/${slug}/help` },
        { label: "Sobre", path: `/${slug}/about` },
    ];

    return (

        <header className="fixed left-0 top-0 z-50 h-[70px] w-full border-b border-gray-200 bg-white font-['Poppins']">

            <nav className="flex h-full items-center justify-between gap-5 px-5 lg:px-10">

                {/* Logo */}
                <NavLink
                    to={`/${slug}`}
                    className="flex shrink-0 items-center gap-2"
                    onClick={() => setMenuAberto(false)}
                >

                    <svg
                        width="35"
                        height="35"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#A8320D"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    >
                        <path d="M9 5a3 3 0 1 1 5.1 2.1l-1.5 1.5A2 2 0 0 0 12 10v1" />
                        <path d="M4 21a2 2 0 0 1-1.1-3.7L12 11l9.2 6.4A2 2 0 0 1 20 21Z" />
                    </svg>

                    <span className="font-['Fira_Code'] text-2xl font-bold text-[#A8320D]">
                        Cabide
                    </span>

                </NavLink>

                {/* Links */}
                <div className="hidden items-center gap-2 xl:flex">

                    {links.map((item) => (

                        <NavLink
                            key={item.path}
                            to={item.path}
                            end={item.label === "Início"}
                            className={({ isActive }) =>
                                `rounded-full px-4 py-2 text-sm transition ${isActive
                                    ? "bg-[#F9EEE9] font-bold text-[#A8320D]"
                                    : "text-gray-800 hover:bg-[#F9EEE9] hover:text-[#A8320D]"
                                }`
                            }
                        >
                            {item.label}
                        </NavLink>

                    ))}

                </div>

                {/* Busca */}
                <div className="relative hidden flex-1 xl:block">

                    <Search
                        size={19}
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                    />

                    <input
                        type="text"
                        value={pesquisa}
                        onChange={(e) => setPesquisa(e.target.value)}
                        placeholder="Buscar produtos, categorias ou marcas..."
                        className="h-12 w-full rounded-xl border border-[#E8DEDA] bg-white pl-11 pr-10 text-sm text-gray-700 outline-none transition placeholder:text-gray-400 focus:border-[#B51B00] focus:ring-2 focus:ring-[#B51B00]/10"
                    />

                    {pesquisa && (

                        <button
                            type="button"
                            onClick={() => setPesquisa("")}
                            className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#B51B00]"
                        >
                            <X size={17} />
                        </button>

                    )}

                </div>

                {/* Ações */}
                <div className="flex shrink-0 items-center gap-3 lg:gap-5">

                    {/* Ajuda */}
                    <NavLink
                        to={`/${slug}/help`}
                        className="flex items-center gap-2 text-gray-800 transition hover:text-[#A8320D]"
                    >
                        <CircleHelp size={22} />

                        <span className="hidden text-sm lg:block">
                            Ajuda
                        </span>
                    </NavLink>

                    {/* WhatsApp */}
                    <a
                        href="https://wa.me/"
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-2 text-gray-800 transition hover:text-green-600"
                    >
                        <MessageCircle
                            size={23}
                            className="text-green-600"
                        />

                        <span className="hidden text-sm lg:block">
                            WhatsApp
                        </span>
                    </a>

                    {/* Carrinho */}
                    <NavLink
                        to={`/${slug}/cart`}
                        aria-label="Carrinho"
                        className="relative p-2 text-[#A8320D] transition hover:opacity-70"
                    >

                        <ShoppingCart size={26} />

                        {quantidadeCarrinho > 0 && (

                            <strong className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-red-600 px-1 text-xs text-white">
                                {quantidadeCarrinho}
                            </strong>

                        )}

                    </NavLink>

                    {/* Menu mobile */}
                    <button
                        type="button"
                        aria-label={menuAberto ? "Fechar menu" : "Abrir menu"}
                        aria-expanded={menuAberto}
                        onClick={() => setMenuAberto(!menuAberto)}
                        className="text-[#A8320D] cursor-pointer hover:opacity-50 xl:hidden"
                    >

                        {menuAberto ? (
                            <X size={25} />
                        ) : (
                            <Menu size={25} />
                        )}

                    </button>

                </div>

            </nav>

            {/* Menu mobile */}
            {menuAberto && (

                <div className="absolute left-0 top-[70px] w-full border-b border-gray-200 bg-white px-5 py-4 shadow-lg xl:hidden">

                    <div className="mb-4 relative">

                        <Search
                            size={18}
                            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                        />

                        <input
                            type="text"
                            value={pesquisa}
                            onChange={(e) => setPesquisa(e.target.value)}
                            placeholder="Buscar produtos..."
                            className="h-11 w-full rounded-lg border border-gray-200 pl-10 pr-4 text-sm outline-none focus:border-[#B51B00]"
                        />

                    </div>

                    <div className="flex flex-col gap-2">

                        {links.map((item) => (

                            <NavLink
                                key={item.path}
                                to={item.path}
                                end={item.label === "Início"}
                                onClick={() => setMenuAberto(false)}
                                className={({ isActive }) =>
                                    `rounded-lg px-4 py-3 text-sm transition ${isActive
                                        ? "bg-[#F9EEE9] font-bold text-[#A8320D]"
                                        : "text-gray-800 hover:bg-[#F9EEE9] hover:text-[#A8320D]"
                                    }`
                                }
                            >
                                {item.label}
                            </NavLink>

                        ))}

                    </div>

                </div>

            )}

        </header>

    );
}''