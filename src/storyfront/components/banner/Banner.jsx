
import { ArrowRight } from "lucide-react";

const API_URL = "http://localhost:8080";

function Banner({ personalizacao = {} }) {

    const imagem = personalizacao.bannerUrl
        ? personalizacao.bannerUrl.startsWith("http")
            ? personalizacao.bannerUrl
            : `${API_URL}${personalizacao.bannerUrl}`
        : "";

    const corPrimaria = personalizacao.corPrimaria || "#873713";
    const corSecundaria = personalizacao.corSecundaria || "#F5EDE7";

    const irParaProdutos = () => {
        document
            .getElementById("produtos")
            ?.scrollIntoView({ behavior: "smooth" });
    };

    return (
        <section
            className="relative flex min-h-[380px] w-full items-center overflow-hidden bg-cover bg-center sm:min-h-[460px] lg:min-h-[520px]"
            style={{
                backgroundColor: corSecundaria,
                backgroundImage: imagem
                    ? `
                        linear-gradient(
                            90deg,
                            rgba(0, 0, 0, 0.68) 0%,
                            rgba(0, 0, 0, 0.38) 55%,
                            rgba(0, 0, 0, 0.08) 100%
                        ),
                        url("${imagem}")
                    `
                    : `linear-gradient(120deg, ${corSecundaria}, ${corPrimaria})`,
                backgroundPosition: "center",
                backgroundSize: "cover",
            }}
        >
            <div className="relative z-10 w-full px-6 py-12 sm:px-10 lg:px-14">
                <div className="max-w-2xl">

                    <span className="text-xs font-semibold uppercase tracking-[0.3em] text-white/80 sm:text-sm">
                        {personalizacao.bannerEtiqueta || "Nova coleção"}
                    </span>

                    <h1 className="mt-5 text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-7xl">
                        {personalizacao.bannerTitulo || "Vista seu estilo."}
                    </h1>

                    <p className="mt-5 max-w-lg text-base leading-relaxed text-white/90 sm:text-lg">
                        {personalizacao.bannerDescricao ||
                            "Descubra peças que combinam com você."}
                    </p>

                    <button
                        type="button"
                        onClick={irParaProdutos}
                        style={{
                            backgroundColor: corPrimaria,
                            color: "#FFFFFF",
                        }}
                        className="mt-8 inline-flex items-center gap-3 rounded-full px-7 py-3.5 text-sm font-semibold transition hover:brightness-90 hover:shadow-lg"
                    >
                        {personalizacao.bannerBotaoTexto || "Comprar"}
                        <ArrowRight size={18} />
                    </button>

                </div>
            </div>
        </section>
    );
}

export default Banner;
