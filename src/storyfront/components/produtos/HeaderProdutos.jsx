
import { ShoppingCart } from "lucide-react";

export default function HeaderProdutos({ quantidadeCarrinho = 0 }) {

    return (
        <section className="mb-7">

            <div className="flex flex-wrap items-center justify-between gap-4">

                <div className="relative cursor-pointer bg-white p-1 text-[#A8320D] transition hover:opacity-70">

                    <ShoppingCart
                        size={26}
                        className="text-[#B51B00]"
                    />

                    {quantidadeCarrinho > 0 && (
                        <strong className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-red-600 px-1 text-xs text-white">
                            {quantidadeCarrinho}
                        </strong>
                    )}

                </div>

            </div>

        </section>
    );
}
