
import { NavLink } from "react-router-dom";
export default function Header() {
    return (
        <header className=" xs fixed z-1000 flex w-full items-center justify-between gap-8 border-b border-[#fff3ec]/15 bg-[#fff3ec]/[0.08] px-5 py-7 shadow-[0_8px_30px_rgba(26,5,8,0.08)] backdrop-blur-[18px] sm:px-8 lg:px-[5vw]">

            <div className="text-2xl font-semibold tracking-tight">
                Cabide.
            </div>

            <nav className="flex font-['Poppins'] items-center gap-4 md:gap-8 lg:gap-10">

                <NavLink to="/" className="hidden text-sm font-bold hover:underline md:block">
                    Início
                </NavLink>

                <NavLink to="" className="hidden text-sm font-bold hover:underline md:block">
                    Sobre
                </NavLink>

                <NavLink to="" className="hidden text-sm font-bold hover:underline md:block">
                    Serviços
                </NavLink>

                <NavLink to="" className="hidden text-sm font-bold hover:underline md:block">
                    Contato
                </NavLink>

                <NavLink to="/login" className="rounded-full bg-gradient-to-br from-[#fff3ec] to-[#ffd9b8] px-6 py-3 text-sm font-bold text-[#3b0a12] shadow-lg transition hover:-translate-y-0.5">
                    Começar
                </NavLink>

            </nav>
        </header>
    );
}
