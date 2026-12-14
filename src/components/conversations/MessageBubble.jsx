import { UserRound, Bot } from "lucide-react";


function MessageBubble({ message }) {
   const isAgent = message.sender === "agent";
  const isAdmin = message.remetente === "ADMIN";
  const isBot = message.remetente === "BOT";

  const origemMensagem = isAdmin
      ? "Atendimento humano"
      : isBot
          ? "Assistente virtual"
          : null;
    const backendUrl = "http://localhost:8080";

    function resolverImagem(imagem) {
        if (!imagem) return null;

        const url =
            typeof imagem === "string"
                ? imagem
                : imagem.url ||
                  imagem.imagemUrl ||
                  imagem.caminho ||
                  imagem.path ||
                  imagem.src;

        if (!url || typeof url !== "string") return null;

        if (url.startsWith("http://") || url.startsWith("https://")) {
            return url;
        }

        return `${backendUrl}${url.startsWith("/") ? "" : "/"}${url}`;
    }

    const produtos = Array.isArray(message.produtos)
        ? message.produtos
        : [];

    // Imagens individuais da mensagem
    const imagensDaMensagem = Array.isArray(message.imageUrls)
        ? message.imageUrls
        : message.imageUrl || message.imagemUrl || message.mediaUrl
            ? [message.imageUrl || message.imagemUrl || message.mediaUrl]
            : [];

    // Identifica imagens que já aparecem nos cards dos produtos
    const imagensDosProdutos = produtos
        .flatMap((produto) => [
            produto.imagemUrl,
            produto.imagem,
            produto.img,
            ...(Array.isArray(produto.imagens) ? produto.imagens : []),
        ])
        .map(resolverImagem)
        .filter(Boolean);

    // Evita imagens duplicadas na mesma mensagem
    const imagens = [
        ...new Set(
            imagensDaMensagem
                .map(resolverImagem)
                .filter(Boolean)
                .filter((imagem) => !imagensDosProdutos.includes(imagem))
        ),
    ];

    const temConteudo =
        Boolean(message.text) ||
        imagens.length > 0 ||
        produtos.length > 0;

    return (
        <div
            className={`flex w-full ${
                isAgent ? "justify-end" : "justify-start"
            }`}
        >
            <div
                className={`
                    relative w-fit min-w-[100px] max-w-[85%]
                    overflow-hidden rounded-xl px-3 py-2 shadow-sm
                    sm:max-w-[70%] lg:max-w-[65%]
                    ${
                        isAgent
                            ? "rounded-tr-[4px] bg-[#d9fdd3] text-[#111b21]"
                            : "rounded-tl-[4px] bg-white text-[#111b21]"
                    }
                `}
            >
              {/* Identificação de quem enviou */}
              {origemMensagem && (
                  <div className="mb-1 flex items-center gap-1">
                      {isAdmin ? (
                          <UserRound size={11} className="text-[#E8301F]" />
                      ) : (
                          <Bot size={11} className="text-[#667781]" />
                      )}

                      <span
                          className={`text-[10px] font-semibold ${
                              isAdmin
                                  ? "text-[#E8301F]"
                                  : "text-[#667781]"
                          }`}
                      >
                          {origemMensagem}
                      </span>
                  </div>
              )}
                {/* Texto da mensagem */}
                {message.text && (
                    <p className="whitespace-pre-wrap break-words text-[14px] leading-[20px]">
                        {message.text}
                    </p>
                )}

                {/* Galeria de imagens da mensagem */}
                {imagens.length > 0 && (
                    <div
                        className={`grid grid-cols-2 gap-2 ${
                            message.text ? "mt-2" : ""
                        }`}
                    >
                        {imagens.map((imagem, index) => (
                            <a
                                key={`${imagem}-${index}`}
                                href={imagem}
                                target="_blank"
                                rel="noreferrer"
                                className={`
                                    block overflow-hidden rounded-lg bg-white
                                    ${
                                        imagens.length === 1
                                            ? "col-span-2"
                                            : ""
                                    }
                                `}
                            >
                                <img
                                    src={imagem}
                                    alt={`Imagem ${index + 1} da mensagem`}
                                    loading="lazy"
                                    className={`
                                        w-full object-contain
                                        ${
                                            imagens.length === 1
                                                ? "max-h-[320px]"
                                                : "h-36 sm:h-44"
                                        }
                                    `}
                                    onError={(event) => {
                                        event.currentTarget.style.display = "none";
                                    }}
                                />
                            </a>
                        ))}
                    </div>
                )}

                {/* Produtos apresentados pela IA */}
                {produtos.length > 0 && (
                    <div
                        className={`grid grid-cols-1 gap-2 sm:grid-cols-2 ${
                            temConteudo ? "mt-3" : ""
                        }`}
                    >
                        {produtos.map((produto, index) => {
                            const foto = resolverImagem(
                                produto.imagemUrl ||
                                produto.imagem ||
                                produto.img ||
                                produto.imagens?.[0]
                            );

                            return (
                                <div
                                    key={produto.id ?? index}
                                    className="min-w-0 overflow-hidden rounded-lg border border-[#e9edef] bg-white text-[#111b21]"
                                >
                                    {foto && (
                                        <a
                                            href={foto}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="block bg-[#f7f7f7]"
                                        >
                                            <img
                                                src={foto}
                                                alt={produto.nome || "Produto"}
                                                loading="lazy"
                                                className="h-44 w-full object-contain"
                                                onError={(event) => {
                                                    event.currentTarget.style.display = "none";
                                                }}
                                            />
                                        </a>
                                    )}

                                    <div className="p-3">
                                        <h3 className="text-sm font-semibold">
                                            {produto.nome}
                                        </h3>

                                        {produto.preco != null && (
                                            <p className="mt-1 text-base font-bold text-[#128c52]">
                                                {Number(
                                                    produto.preco
                                                ).toLocaleString("pt-BR", {
                                                    style: "currency",
                                                    currency: "BRL",
                                                })}
                                            </p>
                                        )}

                                        {produto.variacoes?.length > 0 && (
                                            <div className="mt-2 space-y-1 border-t border-[#e9edef] pt-2 text-xs text-[#667781]">
                                                {produto.variacoes.map(
                                                    (variacao, indexVariacao) => (
                                                        <p
                                                            key={
                                                                variacao.id ??
                                                                variacao.sku ??
                                                                indexVariacao
                                                            }
                                                        >
                                                            {variacao.cor ||
                                                                "Cor não informada"}
                                                            {" — "}
                                                            {variacao.tamanho ||
                                                                "Tamanho não informado"}
                                                            {" — "}
                                                            Estoque:{" "}
                                                            {variacao.estoque ?? 0}
                                                        </p>
                                                    )
                                                )}
                                            </div>
                                        )}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}

                {/* Horário e confirmação */}
                <div className="mt-2 flex items-center justify-end gap-1">
                    <span className="text-[10px] text-[#667781]">
                        {message.time}
                    </span>

                    {isAgent && (
                        <span
                            className="text-[13px] font-semibold text-[#53a5e0]"
                            title="Status de envio não confirmado pelo backend"
                        >
                            ✓
                        </span>
                    )}
                </div>
            </div>
        </div>
    );
}

export default MessageBubble;


