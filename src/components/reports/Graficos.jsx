
import {
    ResponsiveContainer,
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    PieChart,
    Pie,
    Cell,
} from "recharts";

import {
    ChartNoAxesColumnIncreasing,
    ChartPie,
} from "lucide-react";

const CORES = [
    "#B90019",
    "#FF956D",
    "#F28B75",
    "#FBE0D5",
    "#8F1425",
];

const formatarMoeda = (valor) =>
    Number(valor || 0).toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL",
    });

const formatarData = (data) => {
    if (!data) return "";

    const [ano, mes, dia] = data.split("-");
    return `${dia}/${mes}`;
};

export default function Graficos({
    vendasPorPeriodo = [],
    produtosMaisVendidos = [],
}) {
    const vendas = [...vendasPorPeriodo].sort((a, b) =>
        a.data.localeCompare(b.data)
    );

    const produtos = [...produtosMaisVendidos]
        .sort((a, b) => b.quantidadeVendida - a.quantidadeVendida)
        .slice(0, 5);

    const faturamentoTotal = vendas.reduce(
        (total, item) => total + Number(item.faturamento || 0),
        0
    );

    const totalProdutos = produtos.reduce(
        (total, item) => total + Number(item.quantidadeVendida || 0),
        0
    );

    const dadosProdutos = produtos.map((produto, index) => ({
        ...produto,
        cor: CORES[index % CORES.length],
    }));

    return (
        <section className="font-['Poppins'] grid grid-cols-1 gap-4 2xl:grid-cols-[1.55fr_1fr]">

            {/* GRÁFICO DE FATURAMENTO */}
            <article className="min-w-0 rounded-2xl border border-[#F0E5E1] bg-white p-5">

                <div className="mb-5 flex flex-wrap items-center justify-between gap-3">

                    <div>
                        <h2 className="flex items-center gap-2 text-lg font-bold text-marrom-2">
                            <ChartNoAxesColumnIncreasing
                                className="text-temp-1"
                                size={23}
                            />
                            Vendas nos Últimos 7 Dias
                        </h2>

                        <p className="mt-1 text-sm text-gray-500">
                            {formatarMoeda(faturamentoTotal)} em vendas pagas
                        </p>
                    </div>

                    <span className="rounded-full bg-[#FFF0E9] px-3 py-1.5 text-xs font-semibold text-[#B90019]">
                        Últimos 7 dias
                    </span>

                </div>

                <div className="h-[260px] w-full">

                    {vendas.length > 0 ? (
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart
                                data={vendas}
                                margin={{
                                    top: 8,
                                    right: 8,
                                    left: -18,
                                    bottom: 0,
                                }}
                            >

                                <defs>
                                    <linearGradient
                                        id="corVendasCabide"
                                        x1="0"
                                        y1="0"
                                        x2="0"
                                        y2="1"
                                    >
                                        <stop
                                            offset="0%"
                                            stopColor="#B90019"
                                            stopOpacity={0.25}
                                        />

                                        <stop
                                            offset="95%"
                                            stopColor="#B90019"
                                            stopOpacity={0.02}
                                        />
                                    </linearGradient>
                                </defs>

                                <CartesianGrid
                                    stroke="#EEE9E7"
                                    vertical={true}
                                />

                                <XAxis
                                    dataKey="data"
                                    tickFormatter={formatarData}
                                    tickLine={false}
                                    axisLine={false}
                                    tick={{
                                        fill: "#51464A",
                                        fontSize: 12,
                                    }}
                                />

                                <YAxis
                                    domain={[0, "auto"]}
                                    tickLine={false}
                                    axisLine={false}
                                    tick={{
                                        fill: "#51464A",
                                        fontSize: 12,
                                    }}
                                    tickFormatter={(valor) =>
                                        valor === 0
                                            ? "0"
                                            : `${valor >= 1000
                                                ? `${(valor / 1000).toFixed(1)}k`
                                                : valor}`
                                    }
                                />

                                <Tooltip
                                    labelFormatter={formatarData}
                                    formatter={(valor) => [
                                        formatarMoeda(valor),
                                        "Faturamento",
                                    ]}
                                    contentStyle={{
                                        borderRadius: 12,
                                        borderColor: "#F0E5E1",
                                    }}
                                />

                                <Area
                                    type="monotone"
                                    dataKey="faturamento"
                                    stroke="#B90019"
                                    strokeWidth={3}
                                    fill="url(#corVendasCabide)"
                                    activeDot={{
                                        r: 6,
                                        fill: "#B90019",
                                        stroke: "#fff",
                                        strokeWidth: 2,
                                    }}
                                    dot={{
                                        r: 4,
                                        fill: "#B90019",
                                        stroke: "#fff",
                                        strokeWidth: 2,
                                    }}
                                />

                            </AreaChart>
                        </ResponsiveContainer>
                    ) : (
                        <div className="flex h-full items-center justify-center text-sm text-gray-400">
                            Nenhum dado de venda disponível.
                        </div>
                    )}

                </div>
            </article>

            {/* PRODUTOS MAIS VENDIDOS */}
            <article className="min-w-0 rounded-2xl border border-[#F0E5E1] bg-white p-5">

                <h2 className="mb-4 flex items-center gap-2 text-lg font-bold text-[#211B1B]">
                    <ChartPie
                        className="text-temp-1"
                        size={22}
                    />
                    Produtos Mais Vendidos
                </h2>

                {dadosProdutos.length > 0 ? (
                    <>
                        <div className="grid min-h-[260px] grid-cols-1 items-center gap-2 sm:grid-cols-[1fr_1fr]">

                            {/* GRÁFICO CIRCULAR */}
                            <div className="relative mx-auto h-[230px] w-full max-w-[260px]">

                                <ResponsiveContainer width="100%" height="100%">
                                    <PieChart>
                                        <Pie
                                            data={dadosProdutos}
                                            dataKey="quantidadeVendida"
                                            nameKey="nome"
                                            cx="50%"
                                            cy="50%"
                                            innerRadius={62}
                                            outerRadius={96}
                                            paddingAngle={2}
                                            stroke="none"
                                        >
                                            {dadosProdutos.map((produto, index) => (
                                                <Cell
                                                    key={produto.produtoId ?? index}
                                                    fill={produto.cor}
                                                />
                                            ))}
                                        </Pie>

                                        <Tooltip
                                            formatter={(valor) => [
                                                `${valor} unidades`,
                                                "Vendidas",
                                            ]}
                                        />
                                    </PieChart>
                                </ResponsiveContainer>

                                <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
                                    <strong className="text-2xl text-[#211B1B]">
                                        {totalProdutos}
                                    </strong>

                                    <span className="text-xs text-gray-600">
                                        Unidades
                                    </span>
                                </div>

                            </div>

                            {/* LEGENDA */}
                            <div className="space-y-4">

                                {dadosProdutos.map((produto) => (
                                    <div
                                        key={produto.produtoId}
                                        className="flex items-center justify-between gap-3 text-sm"
                                    >
                                        <span className="flex min-w-0 items-center gap-2 text-gray-700">
                                            <span
                                                className="h-3 w-3 shrink-0 rounded-full"
                                                style={{
                                                    backgroundColor: produto.cor,
                                                }}
                                            />

                                            <span className="truncate">
                                                {produto.nome}
                                            </span>
                                        </span>

                                        <strong className="shrink-0 text-gray-900">
                                            {produto.quantidadeVendida}
                                        </strong>
                                    </div>
                                ))}

                            </div>

                        </div>

                        <p className="mt-2 text-xs text-gray-400">
                            Distribuição das unidades vendidas por produto.
                        </p>
                    </>
                ) : (
                    <div className="flex min-h-[260px] items-center justify-center text-sm text-gray-400">
                        Nenhum produto vendido no período.
                    </div>
                )}

            </article>

        </section>
    );
}
