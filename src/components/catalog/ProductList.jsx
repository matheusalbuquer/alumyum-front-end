
import ProductItem from "./ProductItem";

function ProductList({
  products = [],
  onEditar,
  onExcluir,
  categoriaSelecionada = "",
}) {
  if (!Array.isArray(products) || products.length === 0) {
    return (
      <div className="rounded-2xl border border-[#EADDD5] bg-white px-6 py-16 text-center">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#F8F0EB] text-3xl">
          📦
        </div>

        <h3 className="text-lg font-semibold text-[#542719]">
          {categoriaSelecionada
            ? "Nenhum produto encontrado"
            : "Nenhum produto cadastrado"}
        </h3>

        <p className="mt-2 text-sm text-[#8C756B]">
          {categoriaSelecionada
            ? "Não existem produtos cadastrados nesta categoria."
            : "Cadastre seu primeiro produto para começar a organizar seu catálogo."}
        </p>
      </div>
    );
  }

  return (
    <section className="space-y-4">

      {/* Cabeçalho da listagem */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-base font-semibold text-[#542719]">
            Seus produtos
          </h3>

          <p className="mt-1 text-sm text-[#8C756B]">
            {categoriaSelecionada
              ? "Produtos encontrados nesta categoria."
              : "Gerencie os produtos cadastrados na sua loja."}
          </p>
        </div>

        <span className="rounded-full bg-[#F8F0EB] px-3 py-1.5 text-sm font-medium text-[#A33A18]">
          {products.length}{" "}
          {products.length === 1 ? "produto" : "produtos"}
        </span>
      </div>

      {/* Lista */}
      <div className="space-y-3">
        {products.map((product) => (
          <ProductItem
            key={product.id}
            product={product}
            onEditar={onEditar}
            onExcluir={onExcluir}
          />
        ))}
      </div>

    </section>
  );
}

export default ProductList;
