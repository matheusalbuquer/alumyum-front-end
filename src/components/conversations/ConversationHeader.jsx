import {
  Search,
  Phone,
  MoreVertical,
  UserRound,
  Bot,
  Headset,
  LoaderCircle,
} from "lucide-react";

function ConversationHeader({
  conversation,
  modoAtendimento = "BOT",
  alterandoModo = false,
  onAlterarModo,
}) {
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

  const identificador = String(
    conversation.identificadorCliente ?? ""
  ).split("@")[0];

  const nome =
    conversation.nomeCliente || identificador || "Cliente";

  const inicial = String(nome).charAt(0).toUpperCase();

  const atendimentoHumano = modoAtendimento === "HUMANO";

  return (
    <header className="flex h-[72px] shrink-0 items-center justify-between border-b border-[#e9edef] bg-[#f0f2f5] px-4 sm:px-5">

      <div className="flex min-w-0 items-center gap-3">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#dfe5e7] text-lg font-medium text-[#54656f]">
          {inicial}
        </div>

        <div className="min-w-0">
          <h2 className="truncate text-[15px] font-medium text-[#111b21]">
            {nome}
          </h2>

          <p className="mt-0.5 truncate text-xs text-[#667781]">
            {identificador || "Contato"}
          </p>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-1 sm:gap-2">

        <button
          type="button"
          onClick={onAlterarModo}
          disabled={alterandoModo}
          title={
            atendimentoHumano
              ? "Devolver atendimento para IA"
              : "Assumir atendimento humano"
          }
          className={`
            flex h-9 items-center gap-2 rounded-full px-3
            text-xs font-semibold transition
            disabled:cursor-not-allowed disabled:opacity-60
            ${
              atendimentoHumano
                ? "bg-[#fff0ed] text-[#E8301F] hover:bg-[#ffe1db]"
                : "bg-white text-[#54656f] hover:bg-[#e4e6e8]"
            }
          `}
        >
          {alterandoModo ? (
            <LoaderCircle size={15} className="animate-spin" />
          ) : atendimentoHumano ? (
            <Bot size={15} />
          ) : (
            <Headset size={15} />
          )}

          <span className="hidden sm:inline">
            {alterandoModo
              ? "Alterando..."
              : atendimentoHumano
                ? "Devolver para IA"
                : "Assumir atendimento"}
          </span>
        </button>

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