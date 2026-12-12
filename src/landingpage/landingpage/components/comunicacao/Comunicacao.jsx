
import whatsappTeaser from "../../assets/videos/whatsap-teaser.mp4";

function WhatsAppBackground({ className = "" }) {
    return (
        <svg
            viewBox="0 0 100 100"
            fill="none"
            className={className}
            aria-hidden="true"
        >
            <circle cx="48" cy="45" r="38" fill="#25D366" />
            <path d="M18 76 L13 91 L32 84" fill="#25D366" />
            <path
                d="M30 26 C26 30 27 39 34 49 C42 61 55 68 67 67 C74 66 79 60 77 55 C76 52 67 48 63 47 C60 46 57 52 55 53 C50 51 43 44 42 40 C44 38 48 35 46 32 C44 27 38 22 35 23 C33 23 31 24 30 26Z"
                fill="white"
            />
        </svg>
    );
}

export default function Comunicacao() {
    return (
        <section
            id="servicos"
            className="
                relative isolate overflow-hidden
                grid min-h-screen
                scroll-mt-[110px]
                grid-cols-1 items-center
                gap-12 bg-bege
                px-6 py-20
                text-[#1a0508]
                md:grid-cols-2 md:gap-16
                lg:px-[7vw] lg:py-24
            "
        >
            {/* FUNDO DECORATIVO */}

            <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">

                {/* Luz verde principal */}
                <div className="
                    absolute -top-48 right-[5%]
                    h-[650px] w-[650px]
                    rounded-full
                    bg-[#25D366]/[0.10]
                    blur-[120px]
                " />

                {/* WhatsApp principal */}
                <WhatsAppBackground
                    className="
                        absolute
                        -top-36 right-[7%]
                        w-[clamp(280px,34vw,540px)]
                        rotate-[-12deg]
                        opacity-[0.13]
                        blur-[1px]
                    "
                />

                {/* WhatsApp superior esquerdo */}
                <WhatsAppBackground
                    className="
                        absolute -top-10 left-[3%]
                        w-32
                        rotate-[18deg]
                        opacity-[0.06]
                        blur-[4px]
                    "
                />

                {/* WhatsApp inferior */}
                <WhatsAppBackground
                    className="
                        absolute -bottom-28 left-[30%]
                        w-56
                        rotate-[15deg]
                        opacity-[0.07]
                        blur-[5px]
                    "
                />

                {/* Ondas decorativas */}
                <svg
                    className="absolute inset-0 h-full w-full opacity-40"
                    viewBox="0 0 1440 900"
                    preserveAspectRatio="none"
                    fill="none"
                >
                    <path
                        d="M-100 300 C300 250 450 330 750 120 C1000 -50 1200 100 1550 -80"
                        stroke="white"
                        strokeWidth="2"
                    />
                    <path
                        d="M-100 430 C300 380 500 450 800 240 C1100 50 1250 220 1550 30"
                        stroke="white"
                        strokeWidth="1.5"
                    />
                    <path
                        d="M-100 850 C300 650 600 900 900 680 C1200 470 1350 600 1550 450"
                        stroke="white"
                        strokeWidth="1.5"
                    />
                </svg>

            </div>

            {/* TEXTO */}

            <div className="
                relative z-10
                flex max-w-[35rem]
                flex-col justify-center
            ">
                <h2 className="
                    mb-8
                    font-['Fraunces',serif]
                    text-[clamp(2.5rem,5vw,4.5rem)]
                    font-extrabold
                    leading-[1.05]
                    tracking-[-0.04em]
                    text-temp-1
                ">
                    Comunicação inteligente com seus clientes.
                </h2>

                <div className="flex items-stretch gap-5">
                    <div className="
                        w-1.5 shrink-0
                        rounded-full
                        bg-gradient-to-b
                        from-[#ffb81f]
                        to-[#e8301f]
                        shadow-[0_5px_20px_rgba(232,48,31,0.18)]
                    " />

                    <p className="
                        max-w-[45ch]
                        font-['Poppins']
                        text-base sm:text-lg
                        font-semibold
                        leading-[1.7]
                        text-temp
                    ">
                        Automatize conversas, aproxime-se dos clientes e tenha
                        mais tempo para cuidar do crescimento do seu negócio
                        com o seu próprio bot.
                    </p>
                </div>
            </div>

            {/* DASHBOARD / VÍDEO */}

            <div className="
                relative z-10
                flex w-full
                items-center justify-center
            ">
                <div className="
                    relative w-full
                    overflow-hidden
                    rounded-3xl
                    border border-white/70
                    bg-white/50
                    p-1.5
                    shadow-[0_25px_70px_rgba(26,5,8,0.16)]
                    backdrop-blur-sm
                ">
                    <video
                        className="
                            aspect-[16/10]
                            h-full w-full
                            rounded-[20px]
                            object-cover
                        "
                        autoPlay
                        loop
                        muted
                        playsInline
                    >
                        <source
                            src={whatsappTeaser}
                            type="video/mp4"
                        />
                    </video>
                </div>
            </div>

        </section>
    );
}
