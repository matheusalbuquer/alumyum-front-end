
import ChatDemo from "../ChatDemo/ChatDemo";

export default function Comunicacao() {
    return (
        <section
            id="sobre"
            className="relative z-10 grid min-h-screen grid-cols-1 items-center gap-12 bg-white px-6 py-20 text-[#1a0508] md:grid-cols-2 md:gap-16 lg:px-[7vw] lg:py-24"
        >

            <div className="flex max-w-[35rem] flex-col justify-center">

                <h2 className="mb-8 font-['Fraunces',serif] text-[clamp(2.5rem,5vw,4.5rem)] font-extrabold leading-tight tracking-[-0.04em] text-[#e8301f]">
                    Comunicação inteligente para sua empresa.
                </h2>

                <p className="max-w-[45ch] text-lg leading-[1.7] text-[#e8301f]/75">
                    Automatize conversas, aproxime clientes e tenha
                    mais tempo para cuidar do crescimento do seu negócio.
                </p>

            </div>

            <div className="flex w-full items-center justify-center">

                <div className="animacao-placeholder aspect-[4/3] w-full overflow-hidden rounded-3xl border border-[#e8301f]/10 bg-white shadow-[0_20px_60px_rgba(26,5,8,0.08)]">

                    <ChatDemo />

                </div>

            </div>

        </section>
    );
}
