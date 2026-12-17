
import {
    ClipboardList,
    FileChartColumnIncreasing,
    Banknote,
    Wallet,
} from "lucide-react";

function StatCard({
    title,
    value,
    icon: Icon,
    cardBg,
    cardHoverBg,
    iconColor,
    iconBg,
    titleColor,
    valueColor,
}) {
    return (
        <div
            className="font-['Poppins'] group min-w-0 cursor-pointer rounded-xl border p-4 transition duration-300 hover:-translate-y-1 hover:border-[#EBC4B8] hover:shadow-md sm:p-5"
            style={{
                backgroundColor: cardBg,
                borderColor: iconBg,
            }}
            onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = cardHoverBg;
            }}
            onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = cardBg;
            }}
        >
            <div className="flex items-start gap-3 sm:gap-5">
                <div
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full"
                    style={{ backgroundColor: iconBg }}
                >
                    <Icon
                        size={25}
                        style={{ color: iconColor }}
                        className="shrink-0"
                    />
                </div>

                <div className="flex min-w-0 flex-col">
                    <h2
                        className="mt-2 text-lg font-bold transition-colors duration-300 group-hover:!text-white md:text-xl"
                        style={{ color: valueColor }}
                    >
                        {value}
                    </h2>

                    <p
                        className="text-sm font-semibold transition-colors duration-300 group-hover:!text-white"
                        style={{ color: titleColor }}
                    >
                        {title}
                    </p>
                </div>
            </div>

            <div className="mt-3 text-xs text-[#a99c8e] transition-colors duration-300 group-hover:!text-white">
                Últimos 7 dias
            </div>
        </div>
    );
}

export default function ReportsCards({
    resumoFinanceiro,
    carregando = false,
}) {
    const formatarMoeda = (valor) => {
        return Number(valor ?? 0).toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL",
        });
    };

    const cards = [
        {
            title: "Faturamento",
            value: formatarMoeda(resumoFinanceiro?.faturamento),
            icon: Banknote,
            cardBg: "#fff",
            cardHoverBg: "#6B21A8",
            iconColor: "#6B21A8",
            iconBg: "#F3E8FF",
            titleColor: "#5a463b",
            valueColor: "#6B21A8",
        },
        {
            title: "Vendas realizadas",
            value: resumoFinanceiro?.vendasRealizadas ?? 0,
            icon: FileChartColumnIncreasing,
            cardBg: "#fff",
            cardHoverBg: "#FE9A00",
            iconColor: "#FE9A00",
            iconBg: "#FEF3C6",
            titleColor: "#5a463b",
            valueColor: "#FE9A00",
        },
        {
            title: "Ticket médio",
            value: formatarMoeda(resumoFinanceiro?.ticketMedio),
            icon: Wallet,
            cardBg: "#fff",
            cardHoverBg: "#2563EB",
            iconColor: "#2563EB",
            iconBg: "#DBEAFE",
            titleColor: "#5a463b",
            valueColor: "#2563EB",
        },
        {
            title: "Pedidos pendentes",
            value: resumoFinanceiro?.pedidosPendentes ?? 0,
            icon: ClipboardList,
            cardBg: "#fff",
            cardHoverBg: "#047857",
            iconColor: "#047857",
            iconBg: "#D1FAE5",
            titleColor: "#5a463b",
            valueColor: "#047857",
        },
    ];

    if (carregando) {
        return (
            <section className="mb-7 grid grid-cols-1 gap-4 sm:grid-cols-2 2xl:grid-cols-4">
                {cards.map((card) => (
                    <div
                        key={card.title}
                        className="h-28 animate-pulse rounded-xl border border-gray-100 bg-gray-100"
                    />
                ))}
            </section>
        );
    }

    return (
        <section className="mb-7 grid grid-cols-1 gap-4 sm:grid-cols-2 2xl:grid-cols-4">
            {cards.map((card) => (
                <StatCard key={card.title} {...card} />
            ))}
        </section>
    );
}
