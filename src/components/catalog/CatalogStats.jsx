
import {
  Package,
  CheckCircle2,
  Tags,
  TrendingUp,
  Archive,
} from "lucide-react";

function CatalogStats({ produtos = [], categorias = [] }) {
  const totalProdutos = produtos.length;

  const produtosAtivos = produtos.filter(
    (produto) => produto.ativo
  ).length;

  const produtosArquivados = produtos.filter(
    (produto) => !produto.ativo
  ).length;

  const totalCategorias = categorias.length;

  const estatisticas = [
    {
      titulo: "Total de produtos",
      valor: totalProdutos,
      descricao: "Produtos cadastrados na loja",
      icone: Package,
      cor: "text-[#A83212]",
      fundo: "bg-[#FFF0E9]",
      borda: "border-[#F1DED4]",
    },
    {
      titulo: "Produtos ativos",
      valor: produtosAtivos,
      descricao: "Disponíveis no catálogo",
      icone: CheckCircle2,
      cor: "text-emerald-700",
      fundo: "bg-emerald-50",
      borda: "border-emerald-100",
    },
    {
      titulo: "Categorias",
      valor: totalCategorias,
      descricao: "Categorias cadastradas",
      icone: Tags,
      cor: "text-blue-700",
      fundo: "bg-blue-50",
      borda: "border-blue-100",
    },
  ];

  return (
    <section className="grid grid-cols-1 gap-4 font-['Poppins'] sm:grid-cols-2 xl:grid-cols-3">

      {estatisticas.map((stat) => {
        const Icon = stat.icone;

        return (
          <article
            key={stat.titulo}
            className={`group relative overflow-hidden rounded-2xl border bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${stat.borda}`}
          >
            {/* Detalhe decorativo */}
            <div className="absolute -right-8 -top-8 h-28 w-28 rounded-full bg-[#F8F0EB]/60 transition-transform duration-300 group-hover:scale-150" />

            <div className="relative flex items-center justify-between">

              {/* Informações */}
              <div className="space-y-2">
                <p className="text-sm font-medium text-[#8C756B]">
                  {stat.titulo}
                </p>

                <h2 className="text-3xl font-bold tracking-tight text-[#542719]">
                  {stat.valor.toLocaleString("pt-BR")}
                </h2>
              </div>

              {/* Ícone */}
              <div
                className={`flex h-12 w-12 items-center justify-center rounded-xl ${stat.fundo} ${stat.cor}`}
              >
                <Icon size={24} strokeWidth={1.8} />
              </div>
            </div>

            {/* Descrição */}
            <div className="relative mt-5 flex items-center gap-2 border-t border-[#F1EAE6] pt-3">
              <span className={`flex h-6 w-6 items-center justify-center rounded-full ${stat.fundo} ${stat.cor}`}>
                <TrendingUp size={13} />
              </span>

              <p className="text-xs font-medium text-[#9A8981]">
                {stat.descricao}
              </p>
            </div>
          </article>
        );
      })}

    </section>
  );
}

export default CatalogStats;
