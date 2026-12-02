
import { Grid2X2, Package } from "lucide-react";

import CardProduto from "./CardProduto";

export default function ListaProdutos({
    produtos = [],
    categoriaAtiva,
    favoritos = [],
    alternarFavorito,
    adicionarCarrinho,
    carrinho = [],
}) {
    return (
        <div className="min-w-0">

            {/* Cabeçalho da lista */}
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">

                <div>
                    <h2 className="text-lg font-bold text-[#211B1B]">
                        {categoriaAtiva === "Todas"
                            ? "Todos os produtos"
                            : categoriaAtiva}
                    </h2>

                    <p className="mt-1 text-xs text-gray-500">
                        {produtos.length} produtos encontrados
                    </p>
                </div>

                <div className="flex items-center gap-2 text-xs text-gray-500">
                    <Grid2X2 size={17} />
                    Exibindo {produtos.length} produtos
                </div>

            </div>

            {/* Grade de produtos */}
            {produtos.length > 0 ? (

                <div className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-3 2xl:grid-cols-4">

                    {produtos.map((produto) => (
                        <CardProduto
                            key={produto.id}
                            produto={produto}
                            favorito={favoritos.some(
                                (id) =>
                                    String(id) === String(produto.id)
                            )}
                            alternarFavorito={alternarFavorito}
                            adicionarCarrinho={adicionarCarrinho}
                            adicionado={carrinho.some(
                                (item) =>
                                    String(item.id) === String(produto.id)
                            )}
                        />
                    ))}

                </div>

            ) : (

                <div className="flex min-h-[350px] flex-col items-center justify-center rounded-2xl border border-dashed border-[#E5DAD6] bg-white p-6 text-center">

                    <Package
                        size={45}
                        className="mb-4 text-[#C9B9B3]"
                    />

                    <h3 className="font-bold text-[#211B1B]">
                        Nenhum produto encontrado
                    </h3>

                    <p className="mt-2 text-sm text-gray-500">
                        Tente alterar os filtros ou realizar outra busca.
                    </p>

                </div>

            )}

        </div>
    );
}
