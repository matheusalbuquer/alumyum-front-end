
import { useState, useEffect, useCallback } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

import cabideLogo from "../../assets/ImpastoRedHangerIcon.png";
import cabideBot from "../../assets/Ícones em Impasto_Robô.png";
import cabideShirt from "../../assets/Ícones em Impasto_Camisa.png";
import cabideDados from "../../assets/Ícones em Impasto_Dados.png";
import cabidePdv from "../../assets/pdv.png";

const slides = [
    {
        id: "sobre",
        titulo: "Muito mais que uma plataforma!",
        descricao:
            "Atendimento inteligente, vitrine digital, PDV e gestão em uma única plataforma. Mais praticidade para sua rotina e mais oportunidades para o seu negócio",
        destaque: "Conectando pessoas e simplificando processos.",
        imagem: cabideLogo,
    },
    {
        id: "inicio",
        titulo: "Um bot mega inteligente!",
        descricao:
            "A comunicação deixa que a gente cuida, você cuida do que realmente importa.",
        destaque: "A comunicação da sua empresa, em boas mãos.",
        imagem: cabideBot,
    },
    {
        id: "meio",
        titulo: "Sua Loja do seu jeito!",
        descricao:
            "Personalize seu catálogo virtual e realize suas vendas online.",
        destaque: "A sua marca mais perto dos clientes.",
        imagem: cabideShirt,
    },
    {
        id: "pdv",
        titulo: "Seu PDV, suas vendas!",
        descricao:
            "Simplifique suas vendas presenciais, registre pedidos e organize os produtos da sua loja.",
        destaque: "Mais agilidade no atendimento, mais controle para sua loja.",
        imagem: cabidePdv,
    },
    {
        id: "solucao",
        titulo: "Tudo em um só lugar!",
        descricao:
            "Organize suas atividades, centralize informações e tenha mais praticidade no seu dia a dia.",
        destaque: "Mais organização, menos complicação.",
        imagem: cabideDados,
    },
];

export default function Hero() {
    const [currentSlide, setCurrentSlide] = useState(0);

    const nextSlide = useCallback(() => {
        setCurrentSlide((current) =>
            (current + 1) % slides.length
        );
    }, []);

    const prevSlide = useCallback(() => {
        setCurrentSlide((current) =>
            (current - 1 + slides.length) % slides.length
        );
    }, []);

    // Navegação pelo teclado
    useEffect(() => {
        const handleKeyDown = (event) => {
            if (event.key === "ArrowRight") nextSlide();
            if (event.key === "ArrowLeft") prevSlide();
        };

        window.addEventListener("keydown", handleKeyDown);

        return () => {
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, [nextSlide, prevSlide]);

    const slide = slides[currentSlide];

    return (
        <section
            id="inicio"
            className="
                relative isolate
                min-h-screen
                overflow-hidden
                scroll-mt-[120px]
                pt-20
            "
        >
            {/* CONTEÚDO DO SLIDE */}

            <div
                key={slide.id}
                className="
                    relative z-10
                    grid min-h-[90vh]
                    grid-cols-1
                    items-center
                    gap-8
                    px-8 py-20
                    text-center
                    md:grid-cols-2
                    md:gap-8
                    md:px-16
                    md:text-left
                    lg:gap-[5vw]
                    lg:px-[7vw]
                    animate-[fadeIn_0.6s_ease]
                "
            >
                {/* TEXTO PRINCIPAL */}

                <div className="
                    mx-auto flex w-full
                    max-w-[30rem]
                    flex-col items-center
                    md:mx-0 md:items-start
                ">
                    <h1 className="
                        mb-9
                        font-['Fraunces',serif]
                        text-[clamp(2.8rem,12vw,7rem)]
                        font-extrabold
                        leading-[0.9]
                        tracking-[-0.04em]
                        text-bege
                        text-center
                        md:text-left
                        md:text-[clamp(4rem,7vw,9rem)]
                    ">
                        {slide.titulo}
                    </h1>

                    <p className="
                        mx-auto mt-4
                        max-w-[50ch]
                        font-['Poppins']
                        text-base
                        font-semibold
                        leading-relaxed
                        text-bege
                        md:mx-0
                        md:text-lg
                        text-center
                        md:text-left
                    ">
                        {slide.descricao}
                    </p>
                </div>

                {/* IMAGEM DA FUNCIONALIDADE */}

                <div className="
                    flex w-full
                    items-center
                    justify-center
                ">
                    <img
                        src={slide.imagem}
                        alt={slide.titulo}
                        draggable="false"
                        className={`
                            h-auto
                            w-[75%]
                            max-w-[27rem]
                            object-contain
                            drop-shadow-[0_20px_35px_rgba(26,5,8,0.40)]
                            transition-all
                            duration-500
                            md:w-[34vw]

                            ${slide.id === "pdv"
                                ? "w-[90%] max-w-[34rem] scale-110 md:w-[40vw]"
                                : "-rotate-3"
                            }
                        `}
                    />
                </div>

                {/* TEXTO DE DESTAQUE */}

                <h2 className="
                    col-span-1
                    mt-4
                    text-center
                    font-['DM_Sans',sans-serif]
                    text-base
                    font-medium
                    tracking-wide
                    text-bege
                    md:col-span-2
                    md:text-xl
                ">
                    {slide.destaque}
                </h2>
            </div>

            {/* BOTÃO ANTERIOR */}

            <button
                type="button"
                onClick={prevSlide}
                className="
                    absolute left-2 top-1/2 z-20
                    flex -translate-y-1/2
                    cursor-pointer
                    items-center justify-center
                    rounded-full
                    border border-white/20
                    bg-black/5
                    p-2
                    transition-all duration-300
                    hover:bg-white/15
                    md:left-6 md:p-3
                "
                aria-label="Slide anterior"
            >
                <ChevronLeft size={28} />
            </button>

            {/* BOTÃO PRÓXIMO */}

            <button
                type="button"
                onClick={nextSlide}
                className="
                    absolute right-2 top-1/2 z-20
                    flex -translate-y-1/2
                    cursor-pointer
                    items-center justify-center
                    rounded-full
                    border border-white/20
                    bg-black/5
                    p-2
                    transition-all duration-300
                    hover:bg-white/15
                    md:right-6 md:p-3
                "
                aria-label="Próximo slide"
            >
                <ChevronRight size={28} />
            </button>

            {/* INDICADORES */}

            <div className="
                absolute bottom-8 left-0 z-20
                flex w-full
                items-center justify-center
                gap-2
            ">
                {slides.map((item, index) => (
                    <button
                        key={item.id}
                        type="button"
                        onClick={() => setCurrentSlide(index)}
                        aria-label={`Ir para o slide ${index + 1}`}
                        aria-current={
                            currentSlide === index ? "true" : undefined
                        }
                        className={`
                            h-2 rounded-full
                            transition-all duration-300
                            ${currentSlide === index
                                ? "w-8 bg-temp-1"
                                : "w-2 bg-temp-1/40 hover:bg-temp-1/70"
                            }
                        `}
                    />
                ))}
            </div>
        </section>
    );
}
