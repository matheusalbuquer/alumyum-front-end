
import {
    Banknote,
    CreditCard,
    Wallet,
    Truck,
    Store,
} from "lucide-react";

const metodos = [
    {
        campo: "dinheiroAtivo",
        titulo: "Dinheiro",
        descricao: "Receba pagamentos em dinheiro.",
        icon: Banknote,
    },
    {
        campo: "cartaoCreditoAtivo",
        titulo: "Cartão de crédito",
        descricao: "Pagamento com cartão de crédito.",
        icon: CreditCard,
    },
    {
        campo: "cartaoDebitoAtivo",
        titulo: "Cartão de débito",
        descricao: "Pagamento com cartão de débito.",
        icon: Wallet,
    },
];

function Toggle({ ativo, onChange }) {
    return (
        <button
            type="button"
            role="switch"
            aria-checked={ativo}
            onClick={() => onChange(!ativo)}
            className={`relative h-6 w-11 shrink-0 rounded-full transition ${
                ativo ? "bg-[#A83216]" : "bg-[#DED5CF]"
            }`}
        >
            <span
                className={`absolute top-1 h-4 w-4 rounded-full bg-white transition-all ${
                    ativo ? "left-6" : "left-1"
                }`}
            />
        </button>
    );
}

function MetodoItem({ icon: Icon, titulo, descricao, ativo, onChange }) {
    return (
        <div className="flex items-center justify-between gap-4 rounded-xl border border-[#F0E8E3] p-4 transition hover:border-[#E5D3C9]">
            <div className="flex min-w-0 items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F8EEE8] text-[#A83216]">
                    <Icon size={19} />
                </div>

                <div>
                    <h3 className="text-sm font-semibold text-[#49362D]">
                        {titulo}
                    </h3>
                    <p className="mt-1 text-xs text-[#96877F]">
                        {descricao}
                    </p>
                </div>
            </div>

            <Toggle ativo={ativo} onChange={onChange} />
        </div>
    );
}

export default function PaymentMethodCard({ config, onChange }) {
    const atualizar = (campo, valor) => {
        onChange({ ...config, [campo]: valor });
    };

    return (
        <div className="space-y-5">
            <section className="rounded-2xl border border-[#EFE6E0] bg-white p-5 shadow-sm sm:p-6">
                <div className="mb-5">
                    <div className="flex items-center gap-3">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F8EEE8] text-[#A83216]">
                            <Wallet size={22} />
                        </div>

                        <div>
                            <h2 className="text-base font-semibold text-[#321D15]">
                                Formas de pagamento
                            </h2>
                            <p className="mt-1 text-xs text-[#96877F]">
                                Escolha como seus clientes poderão pagar.
                            </p>
                        </div>
                    </div>
                </div>

                <div className="space-y-3">
                    {metodos.map((metodo) => (
                        <MetodoItem
                            key={metodo.campo}
                            {...metodo}
                            ativo={!!config[metodo.campo]}
                            onChange={(valor) => atualizar(metodo.campo, valor)}
                        />
                    ))}
                </div>
            </section>

            <section className="rounded-2xl border border-[#EFE6E0] bg-white p-5 shadow-sm sm:p-6">
                <div className="mb-5">
                    <h2 className="text-base font-semibold text-[#321D15]">
                        Modalidades de recebimento
                    </h2>
                    <p className="mt-1 text-xs text-[#96877F]">
                        Defina em quais modalidades sua loja aceita pagamento.
                    </p>
                </div>

                <div className="space-y-3">
                    <MetodoItem
                        icon={Truck}
                        titulo="Pagamento na entrega"
                        descricao="O cliente paga quando receber o pedido."
                        ativo={!!config.pagamentoNaEntregaAtivo}
                        onChange={(valor) =>
                            atualizar("pagamentoNaEntregaAtivo", valor)
                        }
                    />

                    <MetodoItem
                        icon={Store}
                        titulo="Pagamento na retirada"
                        descricao="O cliente paga ao retirar na loja."
                        ativo={!!config.pagamentoNaRetiradaAtivo}
                        onChange={(valor) =>
                            atualizar("pagamentoNaRetiradaAtivo", valor)
                        }
                    />
                </div>
            </section>
        </div>
    );
}
