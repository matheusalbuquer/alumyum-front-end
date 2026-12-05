
import { useEffect, useState } from "react";
import {
  Search,
  MessageSquarePlus,
  MoreVertical,
  Filter,
  User
} from "lucide-react";

import ConversationItem from "./ConversationItem";
import { listarConversas } from "../../services/conversaService";

function ConversationList({
  onSelecionarConversa,
  conversaSelecionada,
}) {
  const [conversations, setConversations] = useState([]);
  const [pesquisa, setPesquisa] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let ativo = true;

    async function carregarConversas() {
      try {
        const data = await listarConversas();

        if (ativo) {
          setConversations(
            Array.isArray(data) ? data : data.content ?? []
          );
          setError("");
        }
      } catch (err) {
        console.error("Erro ao carregar conversas:", err);

        if (ativo) {
          setError("Não foi possível carregar as conversas.");
        }
      } finally {
        if (ativo) {
          setLoading(false);
        }
      }
    }

    carregarConversas();

    const intervalo = setInterval(carregarConversas, 3000);

    return () => {
      ativo = false;
      clearInterval(intervalo);
    };
  }, []);

  const conversasFiltradas = conversations.filter((conversation) =>
    String(conversation.identificadorCliente ?? "")
      .toLowerCase()
      .includes(pesquisa.toLowerCase())
  );

  return (
    <div className="flex h-full flex-col bg-white">

      {/* Cabeçalho */}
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

      {/* Pesquisa */}
      <div className="px-3 pb-3">
        <div className="flex h-10 items-center gap-3 rounded-lg bg-[#f0f2f5] px-3 transition focus-within:bg-white focus-within:ring-1 focus-within:ring-[#b8c4ca]">

          <Search size={17} className="shrink-0 text-[#667781]" />

          <input
            type="text"
            placeholder="Pesquisar ou começar uma conversa"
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

      {/* Filtros */}
      <div className="flex items-center gap-2 overflow-x-auto px-3 pb-3">
        <button className="rounded-full bg-[#e7fce9] px-3 py-1.5 text-xs font-medium text-[#167c45]">
          Todas
        </button>

        <button className="rounded-full bg-[#f0f2f5] px-3 py-1.5 text-xs text-[#54656f] hover:bg-[#e4e6e8]">
          Não lidas
        </button>

        <button className="rounded-full bg-[#f0f2f5] px-3 py-1.5 text-xs text-[#54656f] hover:bg-[#e4e6e8]">
          Favoritas
        </button>

        <button
          title="Filtros"
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#f0f2f5] text-[#54656f] hover:bg-[#e4e6e8]"
        >
          <Filter size={15} />
        </button>
      </div>

      <div className="border-b border-[#e9edef]" />

      {/* Lista */}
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
              As conversas aparecerão aqui quando seus clientes enviarem mensagens.
            </p>
          </div>
        )}

        {!loading &&
          !error &&
          conversasFiltradas.map((conversation) => (
            <ConversationItem
              key={conversation.id}
              name={String(conversation.identificadorCliente ?? "").split("@")[0]}
              message={conversation.status}
              time=""
              unread={0}
              onClick={() => onSelecionarConversa?.(conversation)}
              selected={conversaSelecionada?.id === conversation.id}
            />
          ))}
      </div>
    </div>
  );
}

export default ConversationList;
