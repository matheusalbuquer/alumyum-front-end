import { createContext, useContext, useState } from "react";

const CartContext = createContext(null);

export function CartProvider({ children }) {
    const [itens, setItens] = useState([]);

    // Adiciona um produto ao carrinho
    const adicionarAoCarrinho = (produto, slug) => {
        if (!produto || produto.id == null || !slug) {
            console.error("Produto ou loja inválidos.");
            return;
        }

        const lojaAtual = itens[0]?.lojaSlug;

        // Impede misturar produtos de lojas diferentes
        if (lojaAtual && lojaAtual !== slug) {
            alert("Seu carrinho possui produtos de outra loja.");
            return;
        }

        const estoque = Number(produto.estoque ?? 0);

        if (estoque <= 0) {
            alert("Este produto está sem estoque.");
            return;
        }

        const produtoFormatado = {
            ...produto,
            preco: Number(produto.preco ?? produto.preço ?? 0),
            imagem: produto.imagem ?? produto.img ?? "",
            estoque,
            lojaSlug: slug,
        };

        setItens((atuais) => {
            const existente = atuais.find(
                (item) => String(item.id) === String(produto.id)
            );

            // Se o produto já existe, aumenta a quantidade
            if (existente) {
                if (existente.quantidade >= estoque) {
                    alert("Estoque máximo atingido.");
                    return atuais;
                }

                return atuais.map((item) =>
                    String(item.id) === String(produto.id)
                        ? {
                            ...item,
                            quantidade: item.quantidade + 1,
                        }
                        : item
                );
            }

            // Adiciona um novo produto
            return [
                ...atuais,
                {
                    ...produtoFormatado,
                    quantidade: 1,
                },
            ];
        });
    };

    // Remove um produto
    const removerDoCarrinho = (produtoId) => {
        setItens((atuais) =>
            atuais.filter(
                (item) => String(item.id) !== String(produtoId)
            )
        );
    };

    // Aumenta ou diminui a quantidade
    const alterarQuantidade = (produtoId, quantidade) => {
        setItens((atuais) =>
            atuais.map((item) => {
                if (String(item.id) !== String(produtoId)) {
                    return item;
                }

                const estoque = Number(item.estoque ?? 0);

                const novaQuantidade = Math.max(
                    1,
                    Math.min(Number(quantidade), estoque)
                );

                return {
                    ...item,
                    quantidade: novaQuantidade,
                };
            })
        );
    };

    // Limpa o carrinho
    const limparCarrinho = () => {
        setItens([]);
    };

    // Quantidade total de unidades
    const quantidadeTotal = itens.reduce(
        (soma, item) =>
            soma + Number(item.quantidade || 0),
        0
    );

    // Calcula o preço total
    const total = itens.reduce(
        (soma, item) =>
            soma +
            Number(item.preco || 0) *
            Number(item.quantidade || 0),
        0
    );

    const lojaSlug = itens[0]?.lojaSlug ?? null;

    return (
        <CartContext.Provider
            value={{
                itens,
                lojaSlug,
                total,
                quantidadeTotal,
                adicionarAoCarrinho,
                removerDoCarrinho,
                alterarQuantidade,
                limparCarrinho,
            }}
        >
            {children}
        </CartContext.Provider>
    );
}

export function useCarrinho() {
    const contexto = useContext(CartContext);

    if (!contexto) {
        throw new Error(
            "useCarrinho deve ser usado dentro de CartProvider"
        );
    }

    return contexto;
}