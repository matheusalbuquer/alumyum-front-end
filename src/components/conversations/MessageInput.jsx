import { useState, useRef } from "react";
import {
  Paperclip,
  Smile,
  Send,
  Mic,
  X,
  Headset,
} from "lucide-react";

import { api } from "../../services/api";

function MessageInput({ conversaId, modoAtendimento = "BOT" }) {
  const [texto, setTexto] = useState("");
  const [enviando, setEnviando] = useState(false);
  const [error, setError] = useState("");

  const inputRef = useRef(null);

  const atendimentoHumano = modoAtendimento === "HUMANO";

  async function enviarMensagem(e) {
    e?.preventDefault();

    const conteudo = texto.trim();

    if (
      !conteudo ||
      !conversaId ||
      enviando ||
      !atendimentoHumano
    ) return;

    try {
      setEnviando(true);
      setError("");

      const response = await api(
        `/mensagens/conversa/${conversaId}/enviar`,
        {
          method: "POST",
          body: JSON.stringify({ conteudo }),
        }
      );

      if (!response.ok) {
        const mensagemErro = await response.text();
        throw new Error(
          mensagemErro || "Não foi possível enviar a mensagem."
        );
      }

      setTexto("");

      window.dispatchEvent(
        new CustomEvent("mensagens-atualizadas")
      );

    } catch (err) {
      console.error("Erro ao enviar mensagem:", err);
      setError(
        err.message || "Não foi possível enviar a mensagem."
      );
    } finally {
      setEnviando(false);
      inputRef.current?.focus();
    }
  }

  function handleKeyDown(e) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      enviarMensagem();
    }
  }

  const campoDesabilitado =
    !conversaId || enviando || !atendimentoHumano;

  return (
    <div className="shrink-0 border-t border-[#e9edef] bg-[#f0f2f5] px-3 py-3 sm:px-5">

      <form onSubmit={enviarMensagem}>
        <div className="mx-auto flex max-w-5xl items-end gap-2">

          <button
            type="button"
            title="Anexar arquivo"
            disabled={campoDesabilitado}
            className="mb-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-[#54656f] transition hover:bg-[#e4e6e8] disabled:opacity-40"
          >
            <Paperclip size={22} />
          </button>

          <button
            type="button"
            title="Emojis"
            disabled={campoDesabilitado}
            className="mb-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-[#54656f] transition hover:bg-[#e4e6e8] disabled:opacity-40"
          >
            <Smile size={23} />
          </button>

          <div className="flex min-h-[46px] min-w-0 flex-1 items-center rounded-xl bg-white px-4 py-2 shadow-sm">

            <textarea
              ref={inputRef}
              rows={1}
              placeholder={
                !conversaId
                  ? "Selecione uma conversa..."
                  : !atendimentoHumano
                    ? "Assuma o atendimento para enviar mensagens..."
                    : "Digite uma mensagem"
              }
              value={texto}
              onChange={(e) => {
                setTexto(e.target.value);
                setError("");
              }}
              onKeyDown={handleKeyDown}
              disabled={campoDesabilitado}
              className="
                max-h-32 min-h-[26px] w-full resize-none
                bg-transparent py-1
                text-[14px] leading-5 text-[#111b21]
                outline-none
                placeholder:text-[#8696a0]
                disabled:opacity-50
              "
              onInput={(e) => {
                e.currentTarget.style.height = "auto";
                e.currentTarget.style.height =
                  `${Math.min(e.currentTarget.scrollHeight, 128)}px`;
              }}
            />
          </div>

          {texto.trim() ? (
            <button
              type="submit"
              disabled={campoDesabilitado}
              title="Enviar mensagem"
              className="
                mb-1 flex h-11 w-11 shrink-0 items-center
                justify-center rounded-full
                bg-[#E8301F] text-white
                transition hover:bg-[#c92719]
                disabled:cursor-not-allowed disabled:opacity-50
              "
            >
              {enviando ? (
                <span className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent" />
              ) : (
                <Send size={19} className="ml-0.5" />
              )}
            </button>
          ) : (
            <button
              type="button"
              title="Mensagem de voz"
              disabled={campoDesabilitado}
              className="
                mb-1 flex h-11 w-11 shrink-0 items-center
                justify-center rounded-full
                bg-[#E8301F] text-white
                transition hover:bg-[#c92719]
                disabled:opacity-40
              "
            >
              <Mic size={21} />
            </button>
          )}

        </div>

        {error && (
          <div className="mx-auto mt-2 flex max-w-5xl items-center gap-2 rounded-lg bg-red-50 px-3 py-2 text-xs text-red-600">
            <X size={14} />
            {error}
          </div>
        )}

        <div className="mt-1 flex items-center justify-center gap-1 text-[10px] text-[#8696a0]">
          {atendimentoHumano ? (
            <>
              <Headset size={11} />
              Atendimento humano ativo · Enter para enviar
            </>
          ) : (
            <>
              <span>IA está atendendo · Assuma a conversa para enviar mensagens</span>
            </>
          )}
        </div>

      </form>
    </div>
  );
}

export default MessageInput;