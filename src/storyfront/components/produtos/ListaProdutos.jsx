
import { Grid2X2, Package } from "lucide-react";

import CardProduto from "./CardProduto";

export default function ListaProdutos({
    produtos = [],
    categoriaAtiva,
    favoritos = [],
    alternarFavorito,
    adicionarCarrinho,
    carrinho = [],
    personalizacao = {},
}) {
    const corPrimaria = personalizacao.corPrimaria || "#873713";
    const corFundo = personalizacao.corFundo || "#FAF9F7";
    const corSecundaria = personalizacao.corSecundaria || "#F5EDE7";
    const corTexto = personalizacao.corTexto || "#321D15";

    return (
        <div className="min-w-0">

            {/* Cabeçalho da lista */}
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">

                <div>
                    <h2
                        className="text-lg font-bold"
                        style={{ color: corTexto }}
                    >
                        {categoriaAtiva === "Todas"
                            ? "Todos os produtos"
                            : categoriaAtiva || "Todos os produtos"}
                    </h2>

                    <p
                        className="mt-1 text-xs"
                        style={{ color: `${corTexto}99` }}
                    >
                        {produtos.length} produtos encontrados
                    </p>
                </div>

                <div
                    className="flex items-center gap-2 text-xs"
                    style={{ color: `${corTexto}99` }}
                >
                    <Grid2X2 size={17} />
                    Exibindo {produtos.length} produtos
                </div>

            </div>

            {/* Grade de produtos */}
            {produtos.length > 0 ? (

                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-4 sm:gap-5">

                    {produtos.map((produto) => (
                        <CardProduto
                            key={produto.id}
                            produto={produto}
                            favorito={favoritos.some(
                                (id) => String(id) === String(produto.id)
                            )}
                            alternarFavorito={alternarFavorito}
                            adicionarCarrinho={adicionarCarrinho}
                            adicionado={carrinho.some(
                                (item) => String(item.id) === String(produto.id)
                            )}
                            personalizacao={personalizacao}
                        />
                    ))}

                </div>

            ) : (

                <div
                    className="flex min-h-[350px] flex-col items-center justify-center rounded-2xl border border-dashed p-6 text-center"
                    style={{
                        borderColor: corSecundaria,
                        backgroundColor: corFundo,
                    }}
                >

                    <Package
                        size={45}
                        className="mb-4"
                        style={{ color: corPrimaria }}
                    />

                    <h3
                        className="font-bold"
                        style={{ color: corTexto }}
                    >
                        Nenhum produto encontrado
                    </h3>

                    <p
                        className="mt-2 text-sm"
                        style={{ color: `${corTexto}99` }}
                    >
                        Tente alterar os filtros ou realizar outra busca.
                    </p>

                </div>

            )}

        </div>
    );
}
