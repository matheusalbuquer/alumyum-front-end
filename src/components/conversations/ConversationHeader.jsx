
import {
  Search,
  Phone,
  MoreVertical,
  MessageCircle,
  UserRound
} from "lucide-react";

function ConversationHeader({ conversation }) {
  if (!conversation) {
    return (
      <header className="flex h-[72px] shrink-0 items-center gap-3 border-b border-[#e9edef] bg-[#f0f2f5] px-5">
        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#dfe5e7]">
          <UserRound size={21} className="text-[#667781]" />
        </div>

        <div>
          <h2 className="text-[15px] font-medium text-[#111b21]">
            Nenhuma conversa selecionada
          </h2>

          <p className="mt-0.5 text-xs text-[#667781]">
            Selecione um cliente para iniciar o atendimento
          </p>
        </div>
      </header>
    );
  }

  // Remove o identificador técnico do WhatsApp apenas na exibição
  const identificador = String(
    conversation.identificadorCliente ?? ""
  ).split("@")[0];

  const nome =
    conversation.nomeCliente ||
    identificador ||
    "Cliente";

  const inicial = String(nome).charAt(0).toUpperCase();

  return (
    <header className="flex h-[72px] shrink-0 items-center justify-between border-b border-[#e9edef] bg-[#f0f2f5] px-4 sm:px-5">

      {/* Informações do contato */}
      <div className="flex min-w-0 items-center gap-3">

        {/* Avatar */}
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#dfe5e7] text-lg font-medium text-[#54656f]">
          {inicial}
        </div>

        {/* Nome e telefone */}
        <div className="min-w-0">
          <h2 className="truncate text-[15px] font-medium text-[#111b21]">
            {nome}
          </h2>

          <p className="mt-0.5 truncate text-xs text-[#667781]">
            {identificador || "Contato"}
          </p>
        </div>

      </div>

      {/* Ações */}
      <div className="flex shrink-0 items-center gap-1 sm:gap-2">

        <span className="hidden items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-xs font-medium text-[#54656f] sm:flex">
          <MessageCircle size={14} />
          WhatsApp
        </span>

        <button
          type="button"
          title="Pesquisar mensagens"
          className="flex h-10 w-10 items-center justify-center rounded-full text-[#54656f] transition hover:bg-[#e4e6e8]"
        >
          <Search size={19} />
        </button>

        <button
          type="button"
          title="Ligação de voz"
          className="flex h-10 w-10 items-center justify-center rounded-full text-[#54656f] transition hover:bg-[#e4e6e8]"
        >
          <Phone size={19} />
        </button>

        <button
          type="button"
          title="Mais opções"
          className="flex h-10 w-10 items-center justify-center rounded-full text-[#54656f] transition hover:bg-[#e4e6e8]"
        >
          <MoreVertical size={20} />
        </button>

      </div>
    </header>
  );
}

export default ConversationHeader;
