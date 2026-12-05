
import { useState } from "react";

import Sidebar from "../../components/sidebar/Sidebar";
import ConversationList from "../../components/conversations/ConversationList";
import ConversationHeader from "../../components/conversations/ConversationHeader";
import MessageList from "../../components/conversations/MessageList";
import MessageInput from "../../components/conversations/MessageInput";

function Conversations() {
  const [conversaSelecionada, setConversaSelecionada] = useState(null);

  return (
    <div className="flex h-screen w-full overflow-hidden bg-[#f0f2f5]">

      {/* Menu principal da Cabide */}
      <Sidebar />

      {/* Área de conversas */}
      <main className="flex min-w-0 flex-1 overflow-hidden">

        {/* Lista de contatos */}
        <section
          className="
            flex w-[350px] max-w-[40%] shrink-0
            flex-col overflow-hidden
            border-r border-[#e9edef]
            bg-white
          "
        >
          <ConversationList
            onSelecionarConversa={setConversaSelecionada}
            conversaSelecionada={conversaSelecionada}
          />
        </section>

        {/* Janela de mensagens */}
        <section className="relative flex min-w-0 flex-1 flex-col overflow-hidden bg-[#efeae2]">

          {/* Cabeçalho do contato */}
          <div className="z-10 shrink-0">
            <ConversationHeader
              conversation={conversaSelecionada}
            />
          </div>

          {/* Mensagens */}
         <div className="flex min-h-0 flex-1 flex-col overflow-hidden">
            <MessageList
              conversaId={conversaSelecionada?.id}
            />
          </div>

          {/* Campo de envio */}
          <div className="z-10 shrink-0">
            <MessageInput
              conversaId={conversaSelecionada?.id}
            />
          </div>

        </section>
      </main>
    </div>
  );
}

export default Conversations;
