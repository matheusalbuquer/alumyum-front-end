
import {
    TrendingUp,
    Wallet,
    ShoppingBag,
    Receipt,
} from "lucide-react";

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

function formatarMoeda(valor) {
    return Number(valor ?? 0).toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL",
    });
}

export default function Cards({ resumo }) {

    const indicadores = [
        {
            titulo: "Faturamento",
            valor: formatarMoeda(resumo?.faturamento),
            descricao: "Pagamentos aprovados",
            valorCor: "text-emerald-700",
            Icone: Wallet,
            tema: "green",
        },
        {
            titulo: "Vendas realizadas",
            valor: Number(resumo?.vendasRealizadas ?? 0).toLocaleString("pt-BR"),
            descricao: "Vendas no período de 7 dias",
            valorCor: "text-temp-1",
            Icone: ShoppingBag,
            tema: "pink",
        },
        {
            titulo: "Pedidos pendentes",
            valor: Number(resumo?.pedidosPendentes ?? 0).toLocaleString("pt-BR"),
            descricao: "Aguardando pagamento",
            valorCor: "text-[#A95A16]",
            Icone: Receipt,
            tema: "orange",
        },
        {
            titulo: "Ticket Médio",
            valor: formatarMoeda(resumo?.ticketMedio),
            descricao: "Valor médio por venda",
            valorCor: "text-[#C47A08]",
            Icone: TrendingUp,
            tema: "yellow",
        },
    ];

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
                descricao,
                valorCor,
                Icone,
                tema
            }) => {

                const estilo = temas[tema];

                return (
                    <article
                        key={titulo}
                        className={`
                            group relative overflow-hidden
                            rounded-2xl border border-bege p-5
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

                            <div className="min-w-0 space-y-2">

                                <p className="text-sm font-medium text-[#8C756B]">
                                    {titulo}
                                </p>

                                <h2 className={`
                                    break-words
                                    text-lg font-bold tracking-tight
                                    sm:text-xl md:text-2xl
                                    ${valorCor}
                                `}>
                                    {valor}
                                </h2>

                            </div>

                            {/* Ícone */}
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

                            <span className={`
                                flex h-6 w-6 shrink-0
                                items-center justify-center
                                rounded-full
                                ${estilo.icon}
                            `}>
                                <TrendingUp size={13} />
                            </span>

                            <p className="text-xs font-medium text-[#8C756B]">
                                {descricao}
                            </p>

                        </div>

                        {/* Gráfico decorativo */}
                        <div className="absolute bottom-3 right-3 opacity-40">
                            <MiniTendencia color={estilo.line} />
                        </div>

                    </article>
                );
            })}

        </section>
    );
}
