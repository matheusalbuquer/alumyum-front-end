
import { useEffect, useState } from "react";
import {
  Search,
  MessageSquarePlus,
  MoreVertical,
  Filter,
  User,
  Bot,
  Headset,
} from "lucide-react";

import ConversationItem from "./ConversationItem";
import { listarConversas } from "../../services/conversaService";

function ConversationList({
  onSelecionarConversa,
  conversaSelecionada,
}) {
  const [conversations, setConversations] = useState([]);
  const [pesquisa, setPesquisa] = useState("");
  const [filtro, setFiltro] = useState("TODAS");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let ativo = true;

    async function carregarConversas() {
      try {
        const data = await listarConversas();

        if (!ativo) return;

        const lista = Array.isArray(data)
          ? data
          : data?.content ?? [];

        setConversations(lista);

        // Atualiza os dados da conversa selecionada sem perder a seleção.
        if (conversaSelecionada?.id) {
          const atualizada = lista.find(
            (item) => item.id === conversaSelecionada.id
          );

        if (
          atualizada &&
          (
              atualizada.modoAtendimento !== conversaSelecionada.modoAtendimento ||
              atualizada.status !== conversaSelecionada.status ||
              atualizada.nomeCliente !== conversaSelecionada.nomeCliente
          )
      ) {
          onSelecionarConversa?.(atualizada);
      }
        }

        setError("");
      } catch (err) {
        console.error("Erro ao carregar conversas:", err);

        if (ativo) {
          setError("Não foi possível carregar as conversas.");
        }
      } finally {
        if (ativo) setLoading(false);
      }
    }

    carregarConversas();

    const intervalo = setInterval(carregarConversas, 3000);

    return () => {
      ativo = false;
      clearInterval(intervalo);
    };
  }, [conversaSelecionada?.id]);

  const conversasFiltradas = conversations.filter((conversation) => {
    const identificador = String(
      conversation.identificadorCliente ?? ""
    );

    const correspondePesquisa = identificador
      .toLowerCase()
      .includes(pesquisa.toLowerCase());

    const modo = conversation.modoAtendimento || "BOT";

    const correspondeFiltro =
      filtro === "TODAS" ||
      (filtro === "BOT" && modo === "BOT") ||
      (filtro === "HUMANO" && modo === "HUMANO");

    return correspondePesquisa && correspondeFiltro;
  });

  const quantidadeHumano = conversations.filter(
    (item) => item.modoAtendimento === "HUMANO"
  ).length;

  const quantidadeBot = conversations.length - quantidadeHumano;

  return (
    <div className="flex h-full flex-col bg-white">

      <header className="flex items-center justify-between px-5 pt-5 pb-4">
        <div>
          <h1 className="text-[21px] font-semibold tracking-tight text-[#111b21]">
            Conversas
          </h1>

          <p className="mt-1 text-xs text-[#667781]">
            {conversations.length} conversas recentes
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            title="Nova conversa"
            className="flex h-9 w-9 items-center justify-center rounded-full text-[#54656f] transition hover:bg-[#f0f2f5]"
          >
            <MessageSquarePlus size={19} />
          </button>

          <button
            type="button"
            title="Mais opções"
            className="flex h-9 w-9 items-center justify-center rounded-full text-[#54656f] transition hover:bg-[#f0f2f5]"
          >
            <MoreVertical size={20} />
          </button>
        </div>
      </header>

      <div className="px-3 pb-3">
        <div className="flex h-10 items-center gap-3 rounded-lg bg-[#f0f2f5] px-3 transition focus-within:bg-white focus-within:ring-1 focus-within:ring-[#b8c4ca]">
          <Search size={17} className="shrink-0 text-[#667781]" />

          <input
            type="text"
            placeholder="Pesquisar conversas"
            value={pesquisa}
            onChange={(e) => setPesquisa(e.target.value)}
            className="w-full bg-transparent text-[13px] text-[#111b21] outline-none placeholder:text-[#667781]"
          />

          {pesquisa && (
            <button
              type="button"
              onClick={() => setPesquisa("")}
              className="text-xs text-[#667781] hover:text-[#111b21]"
            >
              Limpar
            </button>
          )}
        </div>
      </div>

      {/* Filtros de atendimento */}
      <div className="flex items-center gap-2 overflow-x-auto px-3 pb-3">

        <button
          onClick={() => setFiltro("TODAS")}
          className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-medium transition ${
            filtro === "TODAS"
              ? "bg-[#fff0ed] text-[#E8301F]"
              : "bg-[#f0f2f5] text-[#54656f] hover:bg-[#e4e6e8]"
          }`}
        >
          Todas ({conversations.length})
        </button>

        <button
          onClick={() => setFiltro("BOT")}
          className={`flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition ${
            filtro === "BOT"
              ? "bg-[#e7fce9] text-[#167c45]"
              : "bg-[#f0f2f5] text-[#54656f] hover:bg-[#e4e6e8]"
          }`}
        >
          <Bot size={13} />
          IA ({quantidadeBot})
        </button>

        <button
          onClick={() => setFiltro("HUMANO")}
          className={`flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition ${
            filtro === "HUMANO"
              ? "bg-[#fff0ed] text-[#E8301F]"
              : "bg-[#f0f2f5] text-[#54656f] hover:bg-[#e4e6e8]"
          }`}
        >
          <Headset size={13} />
          Humano ({quantidadeHumano})
        </button>

        <button
          type="button"
          title="Filtros"
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#f0f2f5] text-[#54656f] hover:bg-[#e4e6e8]"
        >
          <Filter size={15} />
        </button>
      </div>

      <div className="border-b border-[#e9edef]" />

      <div className="min-h-0 flex-1 overflow-y-auto">

        {loading && (
          <div className="flex items-center justify-center p-8">
            <p className="text-sm text-[#667781]">
              Carregando conversas...
            </p>
          </div>
        )}

        {!loading && error && (
          <div className="p-5 text-center">
            <p className="text-sm text-red-500">{error}</p>
          </div>
        )}

        {!loading && !error && conversasFiltradas.length === 0 && (
          <div className="flex flex-col items-center justify-center px-5 py-12 text-center">
            <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-[#f0f2f5]">
              <User size={25} className="text-[#8696a0]" />
            </div>

            <p className="text-sm font-medium text-[#111b21]">
              Nenhuma conversa encontrada
            </p>

            <p className="mt-1 text-xs text-[#667781]">
              Não existem conversas neste filtro.
            </p>
          </div>
        )}

        {!loading &&
          !error &&
          conversasFiltradas.map((conversation) => (
            <ConversationItem
              key={conversation.id}
              name={
                String(conversation.identificadorCliente ?? "")
                  .split("@")[0]
              }
              message={conversation.status}
              time=""
              unread={0}
              modoAtendimento={conversation.modoAtendimento || "BOT"}
              onClick={() => onSelecionarConversa?.(conversation)}
              selected={conversaSelecionada?.id === conversation.id}
            />
          ))}
      </div>
    </div>
  );
}

export default ConversationList;
