import { useEffect, useState } from "react";

import Sidebar from "../../components/sidebar/Sidebar";
import ConversationList from "../../components/conversations/ConversationList";
import ConversationHeader from "../../components/conversations/ConversationHeader";
import MessageList from "../../components/conversations/MessageList";
import MessageInput from "../../components/conversations/MessageInput";

import { api } from "../../services/api";

function Conversations() {
  const [conversaSelecionada, setConversaSelecionada] = useState(null);
  const [modoAtendimento, setModoAtendimento] = useState("BOT");
  const [alterandoModo, setAlterandoModo] = useState(false);

  useEffect(() => {
    setModoAtendimento(
      conversaSelecionada?.modoAtendimento || "BOT"
    );
  }, [conversaSelecionada?.id, conversaSelecionada?.modoAtendimento]);

  async function alterarModoAtendimento() {
    if (!conversaSelecionada?.id || alterandoModo) return;

    const novoModo =
      modoAtendimento === "HUMANO" ? "BOT" : "HUMANO";

    try {
      setAlterandoModo(true);

      const response = await api(
        `/conversas/${conversaSelecionada.id}/modo-atendimento`,
        {
          method: "PUT",
          body: JSON.stringify({ modo: novoModo }),
        }
      );

      if (!response.ok) {
        throw new Error("Não foi possível alterar o atendimento.");
      }

      setModoAtendimento(novoModo);

      setConversaSelecionada((anterior) => ({
        ...anterior,
        modoAtendimento: novoModo,
      }));

    } catch (error) {
      console.error("Erro ao alterar modo:", error);
      alert("Não foi possível alterar o modo de atendimento.");
    } finally {
      setAlterandoModo(false);
    }
  }

  return (
    <div className="flex h-screen w-full overflow-hidden bg-[#f0f2f5]">

      <Sidebar />

      <main className="flex min-w-0 flex-1 overflow-hidden">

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

        <section className="relative flex min-w-0 flex-1 flex-col overflow-hidden bg-[#efeae2]">

          <div className="z-10 shrink-0">
            <ConversationHeader
              conversation={conversaSelecionada}
              modoAtendimento={modoAtendimento}
              alterandoModo={alterandoModo}
              onAlterarModo={alterarModoAtendimento}
            />
          </div>

          <div className="flex min-h-0 flex-1 flex-col overflow-hidden">
            <MessageList
              conversaId={conversaSelecionada?.id}
            />
          </div>

          <div className="z-10 shrink-0">
            <MessageInput
              conversaId={conversaSelecionada?.id}
              modoAtendimento={modoAtendimento}
            />
          </div>

        </section>
      </main>
    </div>
  );
}

export default Conversations;