
import { useEffect, useState } from "react";
import {
    X,
    Wallet,
    QrCode,
    Banknote,
    CreditCard,
    UserRound,
    CheckCircle2,
} from "lucide-react";

const formasPagamento = [
    { valor: "PIX", label: "PIX", icon: QrCode },
    { valor: "DINHEIRO", label: "Dinheiro", icon: Banknote },
    { valor: "CARTAO_CREDITO", label: "Crédito", icon: CreditCard },
    { valor: "CARTAO_DEBITO", label: "Débito", icon: Wallet },
];

function formatarMoeda(valor) {
    return Number(valor || 0).toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL",
    });
}

function ModalPagamento({
    aberto,
    total,
    salvando,
    onFechar,
    onConfirmar,
}) {
    const [nomeCliente, setNomeCliente] = useState("");
    const [telefoneCliente, setTelefoneCliente] = useState("");
    const [formaPagamento, setFormaPagamento] = useState("PIX");

    useEffect(() => {
        if (aberto) {
            setNomeCliente("");
            setTelefoneCliente("");
            setFormaPagamento("PIX");
        }
    }, [aberto]);

    if (!aberto) return null;

    function handleSubmit(event) {
        event.preventDefault();

        onConfirmar({
            nomeCliente: nomeCliente.trim(),
            telefoneCliente: telefoneCliente.trim(),
            formaPagamento,
        });
    }

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-[#27130F]/60 p-4 backdrop-blur-sm"
            onMouseDown={(event) => {
                if (event.target === event.currentTarget && !salvando) {
                    onFechar();
                }
            }}
        >
            <div
                role="dialog"
                aria-modal="true"
                aria-labelledby="titulo-pagamento"
                className="my-auto w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-2xl"
            >
                <header className="flex items-center justify-between border-b border-[#F0E7E2] p-5">
                    <div>
                        <div className="flex items-center gap-2">
                            <Wallet size={20} className="text-[#A83212]" />

                            <h2
                                id="titulo-pagamento"
                                className="font-['Poppins'] text-lg font-bold text-[#542719]"
                            >
                                Finalizar venda
                            </h2>
                        </div>

                        <p className="mt-1 text-xs text-[#9A8981]">
                            Informe o pagamento para registrar a venda.
                        </p>
                    </div>

                    <button
                        type="button"
                        disabled={salvando}
                        onClick={onFechar}
                        aria-label="Fechar pagamento"
                        className="rounded-lg p-2 text-[#9A8981] transition hover:bg-[#F8EEE9] hover:text-[#A83212] disabled:opacity-40"
                    >
                        <X size={20} />
                    </button>
                </header>

                <form onSubmit={handleSubmit} className="space-y-5 p-5">
                    <div className="rounded-xl bg-[#FBF3EE] p-4">
                        <p className="text-xs font-medium text-[#806B61]">
                            Total a receber
                        </p>

                        <p className="mt-1 text-3xl font-bold text-[#A83212]">
                            {formatarMoeda(total)}
                        </p>
                    </div>

                    <div className="space-y-3">
                        <div className="flex items-center gap-2">
                            <UserRound
                                size={17}
                                className="text-[#A83212]"
                            />

                            <h3 className="text-sm font-semibold text-[#542719]">
                                Dados do cliente
                            </h3>

                            <span className="text-xs text-[#A89890]">
                                (opcional)
                            </span>
                        </div>

                        <input
                            type="text"
                            placeholder="Nome do cliente"
                            value={nomeCliente}
                            onChange={(event) =>
                                setNomeCliente(event.target.value)
                            }
                            disabled={salvando}
                            className="w-full rounded-xl border border-[#EEE5E1] bg-[#FFFCFA] px-4 py-3 text-sm text-[#542719] outline-none transition placeholder:text-[#B5A49C] focus:border-[#A83212] disabled:opacity-50"
                        />

                        <input
                            type="tel"
                            placeholder="Telefone do cliente"
                            value={telefoneCliente}
                            onChange={(event) =>
                                setTelefoneCliente(event.target.value)
                            }
                            disabled={salvando}
                            className="w-full rounded-xl border border-[#EEE5E1] bg-[#FFFCFA] px-4 py-3 text-sm text-[#542719] outline-none transition placeholder:text-[#B5A49C] focus:border-[#A83212] disabled:opacity-50"
                        />
                    </div>

                    <div className="space-y-3">
                        <h3 className="text-sm font-semibold text-[#542719]">
                            Forma de pagamento
                        </h3>

                        <div className="grid grid-cols-2 gap-3">
                            {formasPagamento.map((forma) => {
                                const Icon = forma.icon;
                                const selecionada =
                                    formaPagamento === forma.valor;

                                return (
                                    <button
                                        key={forma.valor}
                                        type="button"
                                        disabled={salvando}
                                        onClick={() =>
                                            setFormaPagamento(forma.valor)
                                        }
                                        className={`relative flex items-center gap-3 rounded-xl border p-3 text-left transition ${
                                            selecionada
                                                ? "border-[#A83212] bg-[#FBF0EB] text-[#A83212]"
                                                : "border-[#EEE5E1] bg-white text-[#806B61] hover:border-[#D9B8AA]"
                                        }`}
                                    >
                                        <Icon size={19} />

                                        <span className="text-sm font-semibold">
                                            {forma.label}
                                        </span>

                                        {selecionada && (
                                            <CheckCircle2
                                                size={16}
                                                className="absolute right-2 top-2 text-[#A83212]"
                                            />
                                        )}
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    <div className="flex flex-col-reverse gap-3 border-t border-[#F0E7E2] pt-4 sm:flex-row sm:justify-end">
                        <button
                            type="button"
                            disabled={salvando}
                            onClick={onFechar}
                            className="rounded-xl border border-[#EEE5E1] px-5 py-3 text-sm font-semibold text-[#806B61] transition hover:bg-[#FFFCFA] disabled:opacity-50"
                        >
                            Voltar
                        </button>

                        <button
                            type="submit"
                            disabled={salvando || total <= 0}
                            className="flex items-center justify-center gap-2 rounded-xl bg-[#A83212] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#86270F] disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            {salvando ? (
                                "Registrando venda..."
                            ) : (
                                <>
                                    <CheckCircle2 size={17} />
                                    Confirmar pagamento
                                </>
                            )}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default ModalPagamento;
