
import { useState } from "react";
import { NavLink } from "react-router-dom";
import Logo from "../../../../assets/images/logo.png"
import {
    Menu,
    X,
} from "lucide-react";

export default function Header() {

    const [menuAberto, setMenuAberto] = useState(false);

    const fecharMenu = () => {
        setMenuAberto(false);
    };

    return (
        <nav className="
            fixed top-0 left-0 z-50
            w-full
            border-b border-[#fff3ec]/15
            bg-white
            shadow-[0_8px_30px_rgba(26,5,8,0.08)]
            backdrop-blur-[18px]
            font-['Poppins']
        ">

            {/* Header principal */}
            <div className="
                flex items-center justify-between
                gap-4
                px-5 py-5
                sm:px-8
                lg:px-[5vw] lg:py-7
            ">

                {/* Logo */}
                <a
                    href="#inicio"
                    onClick={fecharMenu}
                    className="
                        flex items-center gap-1
                        font-['Fira_Code']
                        text-temp-1
                        text-2xl font-semibold
                        tracking-tight
                    "
                >
                    Cabide
                    <img src={Logo}
                        alt=""
                        className="w-auto h-8"
                        width={24}
                        height={34} />
                    {/*  <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    >
                        <path d="M9 5a3 3 0 1 1 5.1 2.1l-1.5 1.5A2 2 0 0 0 12 10v1" />

                        <path d="M4 21a2 2 0 0 1-1.1-3.7L12 11l9.2 6.4A2 2 0 0 1 20 21Z" />
                    </svg>
                  */}
                </a>


                {/* Links Desktop */}
                <div className="
                                hidden md:flex
                                items-center
                                gap-5
                                text-temp-1
                            ">

                    <a href="#servicos" onClick={fecharMenu} className="font-semibold hover:bg-bege px-3 py-3 rounded-lg">
                        Serviços
                    </a>

                    <a href="#planos" onClick={fecharMenu} className="font-semibold hover:bg-bege px-3 py-3 rounded-lg">
                        Planos
                    </a>

                    <a href="#contato" onClick={fecharMenu} className="font-semibold hover:bg-bege px-3 py-3 rounded-lg">
                        Sobre
                    </a>

                    <NavLink
                        to="/login"
                        className="
                            rounded-lg
                            bg-temp-1
                            px-6 py-3
                            text-sm font-bold
                            text-white
                            shadow-lg
                            transition
                            hover:-translate-y-0.5
                        "
                    >
                        Começar
                    </NavLink>

                </div>


                {/* Botão Menu Mobile */}
                <button
                    onClick={() => setMenuAberto(!menuAberto)}
                    className="
                        md:hidden
                        flex items-center justify-center
                        text-temp-1
                        p-2 z-20 cursor-pointer
                        rounded-lg
                        hover:bg-bege
                        transition-colors
                    "
                    aria-label={menuAberto ? "Fechar menu" : "Abrir menu"}
                    aria-expanded={menuAberto}
                >

                    {menuAberto ? (
                        <X size={28} />
                    ) : (
                        <Menu size={28} />
                    )}

                </button>

            </div>


            {/* Menu Mobile */}
            <div
                className={`
                    md:hidden
                    overflow-hidden justify-center align-center
                    transition-all duration-300 ease-in-out
                    ${menuAberto
                        ? "max-h-96 opacity-100"
                        : "max-h-0 opacity-0"
                    }
                `}
            >

                <div className="
                    flex flex-col 
                  gap-2
                    px-6
                    pb-6 pt-2
                    border-t border-[#B51B00]/10
                ">

                    <a
                        href="#contato"
                        onClick={fecharMenu}
                        className="
                            text-sm font-semibold
                            text-temp-1 hover:bg-bege pt-2 pb-2 rounded-lg w-full justify-center  flex
                           
                            transition-colors
                        "
                    >
                        Serviços
                    </a>

                    <a
                        href="#contato"
                        onClick={fecharMenu}
                        className="
                            text-sm font-semibold
                            text-temp-1 hover:bg-bege pt-2 pb-2 rounded-lg w-full justify-center  flex
                            
                            transition-colors
                        "
                    >
                        Planos
                    </a>

                    <a
                        href="#contato"
                        onClick={fecharMenu}
                        className="
                            text-sm font-semibold
                            text-temp-1 hover:bg-bege pt-2 pb-2 rounded-lg w-full justify-center  flex
                            
                            transition-colors
                        "
                    >
                        Sobre
                    </a>

                    <NavLink
                        to="/login"
                        onClick={fecharMenu}
                        className="
                            w-full
                            text-center
                            rounded-lg
                            bg-temp-1
                            px-6 py-3
                            text-sm font-bold
                            text-white
                            shadow-lg
                            transition
                            hover:-translate-y-0.5
                        "
                    >
                        Começar
                    </NavLink>

                </div>

            </div>

        </nav>
    );
}
