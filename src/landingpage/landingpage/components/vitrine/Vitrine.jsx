
import VitrineDemo from "../VitrineDemo/VitrineDemo";
import vitrineTeaser from "../../assets/videos/vitrine-teaser.mp4"

export default function Vitrine() {
    return (
        <section
            id="vitrine"
            className="relative z-10 grid min-h-screen scroll-mt-[110px] grid-cols-1 items-center gap-12 bg-bege px-6 py-20 text-[#1a0508] md:grid-cols-2 md:gap-16 lg:px-[7vw]"
        >

            <div className="flex max-w-[35rem] flex-col justify-center">

                <h2 className="mb-8 font-['Fraunces',serif] text-[clamp(2.2rem,4.2vw,3.8rem)] font-extrabold leading-tight tracking-[-0.04em] text-temp-1">
                    Sua loja aberta o dia todo, na palma da mão.
                </h2>

                <p className="font-['Poppins'] max-w-[45ch] text-lg leading-[1.7] font-semibold text-temp">
                    Uma vitrine virtual com seus produtos, categorias e
                    carrinho, pronta para vender 24 horas por dia, e o
                    cliente ainda fala com você por um clique.
                </p>

            </div>
            <div className="flex w-full min-w-0 items-center justify-center">



                <video className=" w-full h-full object-cover rounded-2xl"
                    autoPlay
                    loop
                    muted
                    playsInline
                >
                    <source src={vitrineTeaser}
                        type="video/mp4" />
                </video>



            </div>


        </section>
    );
}
