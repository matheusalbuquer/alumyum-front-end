
import VitrineDemo from "../VitrineDemo/VitrineDemo";

export default function Vitrine() {
    return (
        <section
            id="servicos"
            className="relative z-10 grid min-h-screen grid-cols-1 items-center gap-12 bg-[#fff8f5] px-6 py-20 text-[#1a0508] md:grid-cols-2 md:gap-16 lg:px-[7vw]"
        >

            <div className="flex w-full min-w-0 items-center justify-center">

                <VitrineDemo />

            </div>

            <div className="flex max-w-[35rem] flex-col justify-center">

                <h2 className="mb-8 font-['Fraunces',serif] text-[clamp(2.2rem,4.2vw,3.8rem)] font-extrabold leading-tight tracking-[-0.04em] text-[#e8301f]">
                    Sua loja aberta o dia todo, na palma do cliente.
                </h2>

                <p className="max-w-[45ch] text-lg leading-[1.7] text-[#e8301f]/75">
                    Uma vitrine virtual com seus produtos, categorias e
                    carrinho, pronta para vender 24 horas por dia, e o
                    cliente ainda fala com você por um clique.
                </p>

            </div>

        </section>
    );
}
