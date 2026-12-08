
import cabideImage from "../../assets/ImpastoRedHangerIcon.png";

export default function Hero() {
    return (
        <section
            id="inicio"
            className="mt-20 relative z-10 grid min-h-[90vh] grid-cols-1 items-center gap-8 px-5 py-8 pb-16 text-center md:grid-cols-2 md:gap-10 md:px-10 md:text-left lg:gap-[5vw] lg:px-[5vw]"
        >

            <div className="mx-auto max-w-[35rem] md:mx-0">

                <h1 className="mb-6 font-['Fraunces',serif] text-[clamp(4rem,15vw,7rem)] font-extrabold leading-[0.9] tracking-[-0.04em] md:text-[clamp(4.5rem,12vw,9.5rem)]">
                    O seu assistente virtual.
                </h1>

                <p className="mx-auto mb-9 max-w-[30ch] text-base leading-relaxed md:mx-0 md:text-lg">
                    A comunicação deixa que a gente cuida,
                    você cuida do que realmente importa.
                </p>

            </div>

            <div className="flex items-center justify-center">

                <img
                    src={cabideImage}
                    alt="Cabide artístico"
                    className="w-[70%] max-w-[27rem] -rotate-3 drop-shadow-[0_14px_30px_rgba(26,5,8,0.55)] md:w-[34vw]"
                />

            </div>

            <h2 className="col-span-1 -mt-2 text-center font-['DM_Sans',sans-serif] text-base font-medium tracking-wide text-[#fff3ec]/55 md:col-span-2 md:text-xl">
                A comunicação da sua empresa, em boas mãos.
            </h2>

        </section>
    );
}
