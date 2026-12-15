
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

import {
  TrendingUp,
  ShoppingBag,
} from "lucide-react";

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

const TooltipFaturamento = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;

  return (
    <div className="rounded-xl border border-gray-100 bg-white p-3 shadow-lg">
      <p className="mb-1 text-xs text-gray-500">
        {formatarData(label)}
      </p>
      <p className="text-sm font-bold text-[#B90019]">
        {formatarMoeda(payload[0].value)}
      </p>
    </div>
  );
};

const TooltipVendas = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;

  return (
    <div className="rounded-xl border border-gray-100 bg-white p-3 shadow-lg">
      <p className="mb-1 text-xs text-gray-500">
        {formatarData(label)}
      </p>
      <p className="text-sm font-bold text-gray-800">
        {payload[0].value} vendas
      </p>
    </div>
  );
};

const Graficos = ({ vendasPorPeriodo = [] }) => {
  const dados = [...vendasPorPeriodo].sort((a, b) =>
    a.data.localeCompare(b.data)
  );

  const faturamentoTotal = dados.reduce(
    (total, item) => total + Number(item.faturamento || 0),
    0
  );

  const totalVendas = dados.reduce(
    (total, item) => total + Number(item.quantidadeVendas || 0),
    0
  );

  return (
    <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">

      {/* GRÁFICO DE FATURAMENTO */}
      <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">

        <div className="mb-6 flex items-start justify-between">
          <div>
            <div className="mb-2 flex items-center gap-2">
              <div className="rounded-lg bg-red-50 p-2">
                <TrendingUp className="h-4 w-4 text-[#B90019]" />
              </div>

              <span className="text-sm font-medium text-gray-500">
                Faturamento
              </span>
            </div>

            <h3 className="text-2xl font-bold text-gray-900">
              {formatarMoeda(faturamentoTotal)}
            </h3>

            <p className="mt-1 text-xs text-gray-400">
              Total dos últimos 7 dias
            </p>
          </div>

          <span className="rounded-full bg-red-50 px-3 py-1 text-xs font-medium text-[#B90019]">
            7 dias
          </span>
        </div>

        <div className="h-[250px] w-full">
          {dados.length > 0 ? (
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={dados}>
                <defs>
                  <linearGradient
                    id="corFaturamento"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop
                      offset="0%"
                      stopColor="#B90019"
                      stopOpacity={0.2}
                    />
                    <stop
                      offset="95%"
                      stopColor="#B90019"
                      stopOpacity={0}
                    />
                  </linearGradient>
                </defs>

                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="#F1F1F1"
                />

                <XAxis
                  dataKey="data"
                  tickFormatter={formatarData}
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#9CA3AF", fontSize: 11 }}
                  dy={10}
                />

                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#9CA3AF", fontSize: 11 }}
                  tickFormatter={(valor) =>
                    `R$${valor >= 1000
                      ? `${(valor / 1000).toFixed(1)}k`
                      : valor}`
                  }
                  width={55}
                />

                <Tooltip content={<TooltipFaturamento />} />

                <Area
                  type="monotone"
                  dataKey="faturamento"
                  stroke="#B90019"
                  strokeWidth={3}
                  fill="url(#corFaturamento)"
                  activeDot={{ r: 5, strokeWidth: 0 }}
                />
              </AreaChart>
            </ResponsiveContainer>
          ) : (
            <div className="flex h-full items-center justify-center text-sm text-gray-400">
              Nenhum dado de faturamento disponível.
            </div>
          )}
        </div>
      </div>

      {/* GRÁFICO DE VENDAS */}
      <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">

        <div className="mb-6 flex items-start justify-between">
          <div>
            <div className="mb-2 flex items-center gap-2">
              <div className="rounded-lg bg-gray-100 p-2">
                <ShoppingBag className="h-4 w-4 text-gray-700" />
              </div>

              <span className="text-sm font-medium text-gray-500">
                Vendas realizadas
              </span>
            </div>

            <h3 className="text-2xl font-bold text-gray-900">
              {totalVendas}
            </h3>

            <p className="mt-1 text-xs text-gray-400">
              Vendas nos últimos 7 dias
            </p>
          </div>

          <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-600">
            7 dias
          </span>
        </div>

        <div className="h-[250px] w-full">
          {dados.length > 0 ? (
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={dados} barSize={28}>
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="#F1F1F1"
                />

                <XAxis
                  dataKey="data"
                  tickFormatter={formatarData}
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#9CA3AF", fontSize: 11 }}
                  dy={10}
                />

                <YAxis
                  allowDecimals={false}
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#9CA3AF", fontSize: 11 }}
                  width={30}
                />

                <Tooltip content={<TooltipVendas />} />

                <Bar
                  dataKey="quantidadeVendas"
                  fill="#B90019"
                  radius={[6, 6, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <div className="flex h-full items-center justify-center text-sm text-gray-400">
              Nenhuma venda disponível.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Graficos;
