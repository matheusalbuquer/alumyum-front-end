
import { CreditCard, Receipt, Tag } from "lucide-react";

function formatarMoeda(valor) {
    return Number(valor || 0).toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL",
    });
}

function ResumoVenda({
    subtotal,
    desconto,
    onDescontoChange,
    total,
    quantidadeItens,
    onFinalizar,
}) {
    const descontoInvalido =
        Number(desconto) < 0 || Number(desconto) > subtotal;

    return (
        <section className=" font-['Poppins']  space-y-4 rounded-2xl border border-[#EEE5E1] bg-white p-4">
            <div className="flex items-center gap-2">
                <Receipt size={19} className="text-[#A83212]" />

                <h2 className="font-semibold text-[#542719]">
                    Resumo da venda
                </h2>
            </div>

            <div className="space-y-3 text-sm">
                <div className="flex items-center justify-between">
                    <span className="text-[#9A8981]">
                        Itens ({quantidadeItens})
                    </span>

                    <span className="font-medium text-[#542719]">
                        {formatarMoeda(subtotal)}
                    </span>
                </div>

                <div>
                    <label
                        htmlFor="desconto-pdv"
                        className="mb-2 flex items-center gap-2 text-sm text-[#806B61]"
                    >
                        <Tag size={15} />
                        Desconto em reais
                    </label>

                    <div className="relative">
                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-[#9A8981]">
                            R$
                        </span>

                        <input
                            id="desconto-pdv"
                            type="number"
                            min="0"
                            max={subtotal}
                            step="0.01"
                            value={desconto}
                            onChange={(event) =>
                                onDescontoChange(event.target.value)
                            }
                            className="w-full rounded-xl border border-[#EEE5E1] bg-[#FFFCFA] py-2.5 pl-10 pr-3 text-sm text-[#542719] outline-none transition focus:border-[#A83212]"
                        />
                    </div>

                    {descontoInvalido && (
                        <p className="mt-1 text-xs text-red-500">
                            O desconto deve estar entre zero e o subtotal.
                        </p>
                    )}
                </div>
            </div>

            <div className="border-t border-dashed border-[#E8DAD3] pt-4">
                <div className="flex items-center justify-between">
                    <span className="font-semibold text-[#542719]">
                        Total da venda
                    </span>

                    <span className="text-2xl font-bold text-[#A83212]">
                        {formatarMoeda(total)}
                    </span>
                </div>

                <button
                    type="button"
                    disabled={
                        quantidadeItens === 0 ||
                        descontoInvalido
                    }
                    onClick={onFinalizar}
                    className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-[#A83212] px-4 py-3.5 text-sm font-semibold text-white transition hover:bg-[#86270F] disabled:cursor-not-allowed disabled:bg-[#D8C7BF]"
                >
                    <CreditCard size={18} />
                    Finalizar venda
                </button>

                <p className="mt-3 text-center text-xs text-[#A89890]">
                    O estoque será atualizado após a confirmação.
                </p>
            </div>
        </section>
    );
}

export default ResumoVenda;
