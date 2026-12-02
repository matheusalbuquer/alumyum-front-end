
import {
    Search,
    CircleHelp,
    ShoppingCart,
    MessageCircle,
    Menu,
} from "lucide-react";

import { NavLink, useParams } from "react-router-dom";
function Navbar() {
    const { slug } = useParams();
    const links = [
        { label: "Início", path: "/" },
        { label: "Sobre", path: `/${slug}/sobre` },
        { label: "Contato", path: `/${slug}/contato` },
    ]
    return (
        <header className="font-['Poppins'] fixed left-0 top-0 z-50 h-[70px] w-full border-b border-gray-200 bg-white">
            <nav className="flex h-full items-center justify-between gap-5 px-5 lg:px-10">
                <NavLink to="/" className="flex shrink-0 items-center gap-2">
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
            </nav >
        </header>
    )
}

export default Navbar
