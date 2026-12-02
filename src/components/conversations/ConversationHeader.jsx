
function ConversationHeader({ conversation }) {
    if (!conversation) {
        return (
            <header className="flex items-center gap-3 border-b border-slate-800 bg-slate-900 px-5 py-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-700 text-white">
                    ?
                </div>

                <div>
                    <h2 className="text-sm font-semibold text-white">
                        Nenhuma conversa selecionada
                    </h2>
                    <p className="text-xs text-slate-400">
                        Selecione um cliente para iniciar o atendimento
                    </p>
                </div>
            </header>
        );
    }

    const nome = conversation.nomeCliente ||
                 conversation.identificadorCliente ||
                 "Cliente";

    return (
        <header className="flex items-center gap-3 border-b border-slate-800 bg-slate-900 px-5 py-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 font-semibold text-white">
                {nome.charAt(0).toUpperCase()}
            </div>

            <div>
                <h2 className="text-sm font-semibold text-white">
                    {nome}
                </h2>

                <p className="text-xs text-slate-400">
                    {conversation.identificadorCliente}
                </p>
            </div>
        </header>
    );
}

export default ConversationHeader;
