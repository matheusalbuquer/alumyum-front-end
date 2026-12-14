
import { useEffect, useState, useRef } from "react";
import MessageBubble from "./MessageBubble";
import { listarMensagens } from "../../services/conversaService";

const API_URL = "http://localhost:8080";

function normalizarImagem(imagem) {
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

    return `${API_URL}${url.startsWith("/") ? "" : "/"}${url}`;
}

function extrairImagens(mensagem) {
    const imagens = [];

    if (Array.isArray(mensagem.imagens)) {
        imagens.push(...mensagem.imagens);
    }

    if (Array.isArray(mensagem.imageUrls)) {
        imagens.push(...mensagem.imageUrls);
    }

    if (mensagem.imagemUrl) imagens.push(mensagem.imagemUrl);
    if (mensagem.imageUrl) imagens.push(mensagem.imageUrl);
    if (mensagem.mediaUrl) imagens.push(mensagem.mediaUrl);

    if (Array.isArray(mensagem.produtos)) {
        mensagem.produtos.forEach((produto) => {
            imagens.push(
                produto.imagemUrl,
                produto.imagem,
                produto.img
            );

            if (Array.isArray(produto.imagens)) {
                imagens.push(...produto.imagens);
            }
        });
    }

    return [
        ...new Set(
            imagens
                .map(normalizarImagem)
                .filter(Boolean)
        ),
    ];
}

function MessageList({ conversaId }) {
    const [messages, setMessages] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const scrollContainerRef = useRef(null);
    const isAtBottomRef = useRef(true);
    const shouldScrollRef = useRef(false);

    function handleScroll() {
        const container = scrollContainerRef.current;
        if (!container) return;

        const distancia =
            container.scrollHeight -
            container.scrollTop -
            container.clientHeight;

        isAtBottomRef.current = distancia < 100;
    }

    useEffect(() => {
        if (!shouldScrollRef.current) return;

        const container = scrollContainerRef.current;

        if (container) {
            container.scrollTo({
                top: container.scrollHeight,
                behavior: "smooth",
            });
        }

        shouldScrollRef.current = false;
    }, [messages]);

    useEffect(() => {
        if (!conversaId) {
            setMessages([]);
            setError("");
            return;
        }

        let ativo = true;
        let carregando = false;

        isAtBottomRef.current = true;
        shouldScrollRef.current = false;

        setMessages([]);
        setLoading(true);
        setError("");

        async function carregarMensagens() {
            if (carregando || !ativo) return;

            carregando = true;

            try {
                const dados = await listarMensagens(conversaId);

                console.log("RESPOSTA COMPLETA:", dados);

                console.log(
                    "MENSAGENS E SUAS ESTRUTURAS:",
                    dados?.content?.filter(m => m.remetente === "BOT")
                );

                if (!ativo) return;

                const listaMensagens = Array.isArray(dados)
                    ? dados
                    : dados?.content ?? [];

                const mensagensFormatadas = listaMensagens.map(
                    (mensagem) => {
                        const imageUrls = extrairImagens(mensagem);

                        return {
                            ...mensagem,
                            id: mensagem.id,
                            text: mensagem.conteudo ?? "",
                            imageUrl: imageUrls[0] || null,
                            imageUrls,
                            produtos: Array.isArray(mensagem.produtos)
                                ? mensagem.produtos
                                : [],
                            sender:
                                mensagem.remetente === "CLIENTE"
                                    ? "customer"
                                    : "agent",
                            time: mensagem.createdAt
                                ? new Date(mensagem.createdAt)
                                      .toLocaleTimeString("pt-BR", {
                                          hour: "2-digit",
                                          minute: "2-digit",
                                      })
                                : "",
                        };
                    }
                );

                // Diagnóstico: mostra quantas imagens chegaram por mensagem
                console.table(
                    mensagensFormatadas.map((mensagem) => ({
                        id: mensagem.id,
                        remetente: mensagem.remetente,
                        imagensRecebidas: mensagem.imageUrls.length,
                        produtosRecebidos: mensagem.produtos.length,
                        imagensDosProdutos: mensagem.produtos.reduce(
                            (total, produto) =>
                                total +
                                [
                                    produto.imagemUrl,
                                    produto.imagem,
                                    produto.img,
                                    ...(Array.isArray(produto.imagens)
                                        ? produto.imagens
                                        : []),
                                ].filter(Boolean).length,
                            0
                        ),
                    }))
                );

                setMessages((anteriores) => {
                    if (
                        JSON.stringify(anteriores) ===
                        JSON.stringify(mensagensFormatadas)
                    ) {
                        return anteriores;
                    }

                    shouldScrollRef.current = isAtBottomRef.current;
                    return mensagensFormatadas;
                });

                setError("");
            } catch (err) {
                console.error("Erro ao atualizar mensagens:", err);

                if (ativo) {
                    setError("Não foi possível atualizar as mensagens.");
                }
            } finally {
                carregando = false;

                if (ativo) {
                    setLoading(false);
                }
            }
        }

        carregarMensagens();

  const intervalo = setInterval(carregarMensagens, 3000);

  window.addEventListener(
      "mensagens-atualizadas",
      carregarMensagens
  );

  return () => {
      ativo = false;
      clearInterval(intervalo);

      window.removeEventListener(
          "mensagens-atualizadas",
          carregarMensagens
      );
  };

    }, [conversaId]);

    if (!conversaId) {
        return (
            <div className="flex min-h-0 flex-1 items-center justify-center bg-[#efeae2]">
                <p className="text-sm text-[#667781]">
                    Selecione uma conversa para visualizar as mensagens.
                </p>
            </div>
        );
    }

    return (
        <div
            ref={scrollContainerRef}
            onScroll={handleScroll}
            className="relative min-h-0 flex-1 overflow-y-auto bg-[#efeae2] px-4 py-5 sm:px-8 sm:py-6"
        >
            <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-col gap-3">
                {loading && messages.length === 0 && (
                    <p className="py-8 text-center text-sm text-[#667781]">
                        Carregando mensagens...
                    </p>
                )}

                {error && (
                    <p className="text-center text-sm text-red-500">
                        {error}
                    </p>
                )}

                {!loading && !error && messages.length === 0 && (
                    <p className="py-8 text-center text-sm text-[#667781]">
                        Nenhuma mensagem encontrada.
                    </p>
                )}

                {messages.map((message) => (
                    <MessageBubble
                        key={message.id}
                        message={message}
                    />
                ))}
            </div>
        </div>
    );
}

export default MessageList;
