
function ConversationItem({
  name,
  message,
  time,
  unread,
  onClick,
  selected,
}) {
  const nomeContato = String(name ?? "Cliente");

  const iniciais = nomeContato
    .trim()
    .charAt(0)
    .toUpperCase();

  return (
    <button
      type="button"
      onClick={onClick}
      className={`
        group relative flex w-full items-center gap-3
        px-3 py-3 text-left
        transition-colors duration-150
        ${selected
          ? "bg-[#f0f2f5]"
          : "bg-white hover:bg-[#f5f6f6]"
        }
      `}
    >
      {/* Avatar */}
      <div className="relative flex h-[49px] w-[49px] shrink-0 items-center justify-center rounded-full bg-[#dfe5e7] text-lg font-medium text-[#54656f]">
        {iniciais}

        {/* Indicador visual */}
        {unread > 0 && (
          <span className="absolute -right-0.5 -top-0.5 h-3 w-3 rounded-full border-2 border-white bg-[#25d366]" />
        )}
      </div>

      {/* Informações */}
      <div className="min-w-0 flex-1 border-b border-[#e9edef] py-1 group-last:border-b-0">

        {/* Nome e horário */}
        <div className="flex items-center justify-between gap-2">
          <span className="truncate text-[15px] font-normal text-[#111b21]">
            {nomeContato}
          </span>

          {time && (
            <span className="shrink-0 text-[11px] text-[#667781]">
              {time}
            </span>
          )}
        </div>

        {/* Última mensagem e notificações */}
        <div className="mt-1 flex items-center justify-between gap-2">
          <p className="truncate text-[13px] text-[#667781]">
            {message || "Nenhuma mensagem"}
          </p>

          {unread > 0 && (
            <span className="flex h-[20px] min-w-[20px] shrink-0 items-center justify-center rounded-full bg-[#25d366] px-1.5 text-[11px] font-semibold text-white">
              {unread}
            </span>
          )}
        </div>

      </div>
    </button>
  );
}

export default ConversationItem;
