
import {
    Store,
    Bot,
    ShoppingCart,
    Truck,
} from "lucide-react";

import { Link } from "react-router-dom";

const indicadores = [
    {
        titulo: "Vitrine",
        descricao: "Atalho para vitrine de Produtos.",
        Icone: Store,
        tema: "pink",
        rota: "/vitrine",
    },
    {
        titulo: "IA",
        descricao: "Atalho para as informações da IA.",
        Icone: Bot,
        tema: "water",
        rota: "/ia",
    },
    {
        titulo: "PDV",
        descricao: "Atalho para os seus pontos de venda.",
        Icone: ShoppingCart,
        tema: "green",
        rota: "/pdv",
    },
    {
        titulo: "Entregas",
        descricao: "Atalho para gerenciamento de entregas.",
        Icone: Truck,
        tema: "sand",
        rota: "/Deliveries",
    },
];

const temas = {
    green: {
        card: "bg-white",
        hover: "hover:bg-[#ecfdf5] hover:border-emerald-200",
        title: "text-emerald-700",
        icon: "bg-emerald-50 text-emerald-700 group-hover:bg-emerald-100",
        line: "oklch(50.8% 0.118 165.612)",
    },

    pink: {
        card: "bg-white",
        hover: "hover:bg-[#FFF1F0] hover:border-[#F5C4C0]",
        title: "text-[#B51B00]",
        icon: "bg-[#FFDCDC] text-temp-1 group-hover:bg-[#FFC5C5]",
        line: "#EF625C",
    },

    water: {
        card: "bg-white",
        hover: "hover:bg-blue-50 hover:border-blue-200",
        title: "text-blue-600",
        icon: "bg-blue-100 text-blue-500 group-hover:bg-blue-200",
        line: "oklch(62.3% 0.214 259.815)",
    },

    sand: {
        card: "bg-white",
        hover: "hover:bg-[#FFF4E8] hover:border-[#EBC99F]",
        title: "text-[#A95A16]",
        icon: "bg-[#FFE2C2] text-[#A95A16] group-hover:bg-[#FFD5A6]",
        line: "#B96A27",
    },
};

function MiniTendencia({ color }) {
    return (
        <svg
            viewBox="0 0 120 42"
            className="absolute bottom-0 right-0 h-12 w-32 opacity-90"
            aria-hidden="true"
        >
            <path
                d="M2 39 C16 35 18 25 30 29 S45 14 57 20 S73 7 85 14 S103 2 118 4 L120 42 L2 42 Z"
                fill={color}
                opacity="0.12"
            />

            <path
                d="M2 39 C16 35 18 25 30 29 S45 14 57 20 S73 7 85 14 S103 2 118 4"
                fill="none"
                stroke={color}
                strokeWidth="2.2"
                strokeLinecap="round"
            />
        </svg>
    );
}

export default function ShortcutCards() {
    return (
        <section className="
            font-['Poppins']
             grid grid-cols-2 gap-4
            sm:grid-cols-2 md:grid-cols-4
            2xl:grid-cols-4
            pb-8 border-b border-bege
        ">

            {indicadores.map(({
                titulo,
                descricao,
                Icone,
                tema,
                rota
            }) => {

                const estilo = temas[tema];

                return (
                    <Link
                        to={rota}
                        key={titulo}
                        className="
                            block rounded-2xl
                            focus-visible:outline-none
                            focus-visible:ring-2
                            focus-visible:ring-temp-1
                        "
                    >
                        <article
                            className={`
    group relative overflow-hidden
    rounded-2xl border border-bege p-5
    transition-all duration-300
    hover:-translate-y-1 hover:shadow-lg
    ${estilo.card}
    ${estilo.hover}
`}
                        >

                            {/* Detalhe decorativo */}
                            <div className="
                                absolute -right-8 -top-8
                                h-28 w-28 rounded-full
                                bg-white/60
                                transition-transform duration-300
                                group-hover:scale-150
                            " />

                            <div className="relative flex items-center justify-between">

                                {/* Informações */}
                                <div className="min-w-0 space-y-2">

                                    {/* Título */}
                                    <h2 className={`
    sm:text-xl md:text-2xl font-bold
    tracking-tight 
    transition-colors duration-300
    ${estilo.title}
`}>
                                        {titulo}
                                    </h2>


                                </div>

                                {/* Ícone principal */}
                                <div className={`
                                    flex h-12 w-12 shrink-0
                                    items-center justify-center
                                    rounded-xl shadow-sm
                                    ${estilo.icon}
                                `}>
                                    <Icone size={24} strokeWidth={1.8} />
                                </div>

                            </div>

                            {/* Descrição */}
                            <div className="
                                relative mt-5 flex items-center
                                gap-2 border-t border-[#F1EAE6] pt-3
                            ">
                                <p className="text-xs text-[#A18D83]">
                                    {descricao}
                                </p>
                            </div>

                            {/* Gráfico de tendência */}
                            <div className="absolute bottom-3 right-3 opacity-40">
                                <MiniTendencia color={estilo.line} />
                            </div>

                        </article>
                    </Link>
                );
            })}

        </section >
    );
}
