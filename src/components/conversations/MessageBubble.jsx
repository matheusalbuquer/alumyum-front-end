
function MessageBubble({ message }) {
  const isAgent = message.sender === "agent";

  const backendUrl = "http://localhost:8080";

  function resolverImagem(url) {
    if (!url) return null;

    if (url.startsWith("http")) {
      return url;
    }

    return `${backendUrl}${url.startsWith("/") ? "" : "/"}${url}`;
  }

  const imageUrl = resolverImagem(
    message.imageUrl || message.imagemUrl || message.mediaUrl
  );

  const produtos = Array.isArray(message.produtos)
    ? message.produtos
    : [];

  const temConteudo = message.text || imageUrl || produtos.length > 0;

  return (
    <div
      className={`flex w-full ${
        isAgent ? "justify-end" : "justify-start"
      }`}
    >
      <div
        className={`
          relative w-fit max-w-[85%] min-w-[100px]
          overflow-hidden rounded-xl
          px-3 py-2 shadow-sm
          sm:max-w-[70%] lg:max-w-[65%]
          ${
            isAgent
              ? "rounded-tr-[4px] bg-[#d9fdd3] text-[#111b21]"
              : "rounded-tl-[4px] bg-white text-[#111b21]"
          }
        `}
      >
        {/* Texto */}
        {message.text && (
          <p className="whitespace-pre-wrap break-words text-[14px] leading-[20px]">
            {message.text}
          </p>
        )}

        {/* Imagem */}
        {imageUrl && (
          <a
            href={imageUrl}
            target="_blank"
            rel="noreferrer"
            className={`block ${
              temConteudo && message.text ? "mt-2" : ""
            }`}
          >
            <img
              src={imageUrl}
              alt={message.imageName || "Imagem da mensagem"}
              className="max-h-[320px] w-full rounded-lg object-contain"
              loading="lazy"
              onError={(event) => {
                console.error("Erro ao carregar imagem:", imageUrl);
                event.currentTarget.style.display = "none";
              }}
            />
          </a>
        )}

        {/* Produtos */}
        {produtos.map((produto) => {
          const foto = resolverImagem(produto.imagemUrl);

          return (
            <div
              key={produto.id}
              className="mt-2 w-full max-w-[290px] overflow-hidden rounded-lg border border-[#e9edef] bg-white text-[#111b21]"
            >
              {foto && (
                <img
                  src={foto}
                  alt={produto.nome || "Produto"}
                  className="max-h-[220px] w-full bg-white object-contain"
                  loading="lazy"
                  onError={(event) => {
                    console.error("Erro ao carregar foto:", foto);
                    event.currentTarget.style.display = "none";
                  }}
                />
              )}

              <div className="p-3">
                <h3 className="text-sm font-semibold">
                  {produto.nome}
                </h3>

                {produto.preco != null && (
                  <p className="mt-1 text-base font-bold text-[#128c52]">
                    {Number(produto.preco).toLocaleString("pt-BR", {
                      style: "currency",
                      currency: "BRL",
                    })}
                  </p>
                )}

                {produto.variacoes?.length > 0 && (
                  <div className="mt-2 space-y-1 border-t border-[#e9edef] pt-2 text-xs text-[#667781]">
                    {produto.variacoes.map((variacao, index) => (
                      <p key={variacao.id ?? variacao.sku ?? index}>
                        {variacao.cor || "Cor não informada"}
                        {" — "}
                        {variacao.tamanho || "Tamanho não informado"}
                        {" — "}
                        Estoque: {variacao.estoque ?? 0}
                      </p>
                    ))}
                  </div>
                )}
              </div>
            </div>
          );
        })}

        {/* Horário e confirmação */}
        <div className="mt-1 flex items-center justify-end gap-1">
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
