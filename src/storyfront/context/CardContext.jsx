
import { createContext, useContext, useState } from "react";

const CartContext = createContext(null);

const BACKEND_URL = "http://localhost:8080";

// Extrai a URL independentemente do formato recebido
function resolverImagem(imagem) {
    if (!imagem) return "";

    const url = typeof imagem === "string"
        ? imagem
        : imagem.src ||
          imagem.url ||
          imagem.imagemUrl ||
          imagem.caminho ||
          imagem.path ||
          "";

    if (!url) return "";

    if (url.startsWith("http://") || url.startsWith("https://")) {
        return url;
    }

    return `${BACKEND_URL}${url.startsWith("/") ? "" : "/"}${url}`;
}

function obterImagemProduto(produto) {
    const imagem =
        produto.imagemUrl ||
        produto.imagem ||
        produto.img ||
        produto.imagens?.[0] ||
        "";

    return resolverImagem(imagem);
}

export function CartProvider({ children }) {
    const [itens, setItens] = useState([]);

    const adicionarAoCarrinho = (produto, variacao, slug) => {
        if (!produto || !variacao || !slug) {
            console.error("Produto, variação ou loja inválidos.");
            return;
        }

        if (variacao.ativo === false || Number(variacao.estoque) <= 0) {
            alert("Esta variação está indisponível.");
            return;
        }

        const lojaAtual = itens[0]?.lojaSlug;

        if (lojaAtual && lojaAtual !== slug) {
            alert("Seu carrinho possui produtos de outra loja.");
            return;
        }

        const variacaoId = variacao.id;
        const estoque = Number(variacao.estoque);
        const imagem = obterImagemProduto(produto);

        setItens((atuais) => {
            const existente = atuais.find(
                item =>
                    String(item.variacaoProdutoId) === String(variacaoId)
            );

            if (existente) {
                if (existente.quantidade >= estoque) {
                    alert("Estoque máximo atingido.");
                    return atuais;
                }

                return atuais.map(item =>
                    String(item.variacaoProdutoId) === String(variacaoId)
                        ? {
                            ...item,
                            quantidade: item.quantidade + 1,
                            imagem: item.imagem || imagem
                        }
                        : item
                );
            }

            return [
                ...atuais,
                {
                    id: variacaoId,
                    produtoId: produto.id,
                    variacaoProdutoId: variacaoId,
                    nome: produto.nome,
                    preco: Number(variacao.preco ?? produto.preco ?? 0),
                    imagem,
                    estoque,
                    sku: variacao.sku,
                    tamanho: variacao.tamanho,
                    cor: variacao.cor,
                    quantidade: 1,
                    lojaSlug: slug
                }
            ];
        });
    };

    const removerDoCarrinho = (variacaoId) => {
        setItens(atuais =>
            atuais.filter(
                item => String(item.variacaoProdutoId) !== String(variacaoId)
            )
        );
    };

    const alterarQuantidade = (variacaoId, quantidade) => {
        setItens(atuais =>
            atuais.map(item => {
                if (String(item.variacaoProdutoId) !== String(variacaoId)) {
                    return item;
                }

                return {
                    ...item,
                    quantidade: Math.max(
                        1,
                        Math.min(Number(quantidade), item.estoque)
                    )
                };
            })
        );
    };

    const limparCarrinho = () => setItens([]);

    const quantidadeTotal = itens.reduce(
        (soma, item) => soma + Number(item.quantidade || 0),
        0
    );

    const total = itens.reduce(
        (soma, item) => soma + item.preco * item.quantidade,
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
                limparCarrinho
            }}
        >
            {children}
        </CartContext.Provider>
    );
}

export function useCarrinho() {
    const contexto = useContext(CartContext);

    if (!contexto) {
        throw new Error("useCarrinho deve ser usado dentro de CartProvider");
    }

    return contexto;
}
