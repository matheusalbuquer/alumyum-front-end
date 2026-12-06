
import { useEffect, useState, useRef } from "react";
import MessageBubble from "./MessageBubble";
import { listarMensagens } from "../../services/conversaService";

function MessageList({ conversaId }) {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const scrollContainerRef = useRef(null);
  const isAtBottomRef = useRef(true);
  const shouldScrollRef = useRef(false);

  // Detecta se o usuário está no final da conversa
  function handleScroll() {
    const container = scrollContainerRef.current;

    if (!container) return;

    const distancia =
      container.scrollHeight -
      container.scrollTop -
      container.clientHeight;

    isAtBottomRef.current = distancia < 100;
  }

  // Desce somente quando necessário
  useEffect(() => {
    if (shouldScrollRef.current) {
      const container = scrollContainerRef.current;

      if (container) {
        container.scrollTo({
          top: container.scrollHeight,
          behavior: "smooth",
        });
      }

      shouldScrollRef.current = false;
    }
  }, [messages]);

  useEffect(() => {
    if (!conversaId) {
      setMessages([]);
      setError("");
      return;
    }

    let ativo = true;
    let carregando = false;

    // Ao trocar de conversa, inicia no final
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

      if (!ativo) return;

      const listaMensagens = Array.isArray(dados)
          ? dados
          : dados?.content ?? [];

      const mensagensFormatadas = listaMensagens.map((mensagem) => ({
          ...mensagem,
          id: mensagem.id,
          text: mensagem.conteudo ?? "",

          imageUrl: mensagem.imagemUrl
            ? mensagem.imagemUrl.startsWith("http")
              ? mensagem.imagemUrl
              : `http://localhost:8080${
                  mensagem.imagemUrl.startsWith("/") ? "" : "/"
                }${mensagem.imagemUrl}`
            : null,

          produtos: Array.isArray(mensagem.produtos)
            ? mensagem.produtos
            : [],

          sender:
            mensagem.remetente === "CLIENTE"
              ? "customer"
              : "agent",

          time: mensagem.createdAt
            ? new Date(mensagem.createdAt).toLocaleTimeString(
                "pt-BR",
                {
                  hour: "2-digit",
                  minute: "2-digit",
                }
              )
            : "",
        }));

        setMessages((anteriores) => {
          // Evita renderizações desnecessárias no polling
          if (
            JSON.stringify(anteriores) ===
            JSON.stringify(mensagensFormatadas)
          ) {
            return anteriores;
          }

          // Só acompanha novas mensagens se o usuário
          // já estiver próximo do final da conversa.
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

    return () => {
      ativo = false;
      clearInterval(intervalo);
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
      className="
        relative min-h-0 flex-1 overflow-y-auto
        bg-[#efeae2]
        px-4 py-5
        sm:px-8 sm:py-6
      "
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
