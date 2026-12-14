
import {
    DollarSign,
    TrendingUp,
    Wallet,
    Receipt,
    ShoppingBag,
    TrendingDown,
} from "lucide-react";

const indicadores = [
    {
        titulo: "Faturamento",
        valor: "R$ 12.540",
        valorCor: "text-emerald-700",
        variacao: {

            percentual: "+12% vs período anterior",
            cor: "text-marrom-1",
        },
        Icone: Wallet,
        tema: "green",
    },
    {
        titulo: "Despesas",
        valor: "R$ 8.320",
        valorCor: "text-temp-1",
        variacao: {

            percentual: "+10% vs período anterior",
            cor: "text-marrom-1",
        },
        Icone: Receipt,
        tema: "pink",
    },
    {
        titulo: "Lucro Líquido",
        valor: "R$ 2.248",
        valorCor: "text-[#A95A16]",
        variacao: {

            percentual: "+5% vs período anterior",
            cor: "text-marrom-1",
        },
        Icone: TrendingUp,
        tema: "sand",
    },
    {
        titulo: "Ticket Médio",
        valor: "R$ 89.750,00",
        valorCor: "text-[#C47A08]",
        variacao: {

            percentual: "+18% vs período anterior",
            cor: "text-marrom-1",
        },
        Icone: ShoppingBag,
        tema: "yellow",
    },
];

const temas = {
    green: {
        card: "bg-white",
        icon: "bg-emerald-50 text-emerald-700",
        line: "oklch(50.8% 0.118 165.612)",
    },
    orange: {
        card: "bg-white",
        icon: "bg-[#FFE0D1] text-[#C63A0B]",
        line: "#E85B12",
    },
    yellow: {
        card: "bg-white",
        icon: "bg-[#FFE9C5] text-[#C47A08]",
        line: "#E99A13",
    },
    pink: {
        card: "bg-white",
        icon: "bg-[#FFDCDC] text-temp-1",
        line: "#EF625C",
    },
    sand: {
        card: "bg-white",
        icon: "bg-[#FFE2C2] text-[#A95A16]",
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

export default function Cards() {
    return (
        <section className="
            font-['Poppins']
            grid grid-cols-2 gap-4
            sm:grid-cols-2 md:grid-cols-4
            2xl:grid-cols-4
        ">

            {indicadores.map(({
                titulo,
                valor,
                valorCor,
                variacao,
                Icone,
                tema
            }) => {

                const estilo = temas[tema];
                const IconeVariacao = variacao.Icone;

                return (
                    <article
                        key={titulo}
                        className={`
        group relative overflow-hidden
        rounded-2xl border border-bege  p-5
        transition-all duration-300
        hover:-translate-y-1 hover:shadow-lg
        ${estilo.card}
    `}
                    >
                        {/* Detalhe decorativo */}
                        <div className="
        absolute -right-8 -top-8
        h-28 w-28 rounded-full
        bg-[#F8F0EB]/60
        transition-transform duration-300
        group-hover:scale-150
    " />

                        <div className="relative flex items-center justify-between">

                            {/* Informações */}
                            <div className="space-y-2 min-w-0">

                                {/* Título */}
                                <p className="text-sm font-medium text-[#8C756B]">
                                    {titulo}
                                </p>

                                {/* Valor financeiro */}
                                <h2 className={`
               sm:text-xl md:text-2xl font-bold
                tracking-tight
                ${valorCor}
            `}>
                                    {valor}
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

                        {/* Descrição e variação */}
                        <div className="
        relative mt-5 flex items-center
        gap-2 border-t border-[#F1EAE6] pt-3
    ">

                            {/* Ícone da variação */}
                            <span className={`
            flex h-6 w-6 shrink-0
            items-center justify-center
            rounded-full
            ${variacao.cor}
        `}>
                                <TrendingUp size={13} />
                            </span>

                            {/* Porcentagem */}
                            <p className={`
            text-xs font-medium
            ${variacao.cor}
        `}>
                                {variacao.percentual}
                            </p>

                        </div>

                        {/* Gráfico de tendência */}
                        <div className="absolute bottom-3 right-3 opacity-40">
                            <MiniTendencia color={estilo.line} />
                        </div>

                    </article>
                );
            })}

        </section>
    );
}
