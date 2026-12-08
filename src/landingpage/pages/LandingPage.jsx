import Header from "../components/Header/Header";
import Hero from "../components/Hero/Hero";
import Comunicacao from "../components/Comunicacao/Comunicacao";
import Vitrine from "../components/Vitrine/Vitrine";

export default function LandingPage() {
    return (
        <main className="relative min-h-screen overflow-hidden bg-[radial-gradient(120%_90%_at_50%_100%,#3b0a12_0%,#1a0508_70%)] font-poppins text-[#fff3ec]">

            {/* ONDAS DO FUNDO */}
            <div className="pointer-events-none absolute right-[6vw] top-[4vh] z-0 h-[60vw] w-[60vw] rounded-full bg-[radial-gradient(circle,#ffb81f_0%,#ff7a1a_30%,#e8301f_55%,transparent_72%)] opacity-90 blur-[70px]" />

            <div className="pointer-events-none absolute -bottom-[22vw] -right-[18vw] z-0 h-[50vw] w-[50vw] rounded-full bg-[radial-gradient(circle,#ff3d7f_0%,#b3121f_50%,transparent_72%)] opacity-85 blur-[70px]" />

            <div className="pointer-events-none absolute -bottom-[22vw] -left-[15vw] z-0 h-[45vw] w-[45vw] rounded-full bg-[radial-gradient(circle,#ff6a4d_0%,#8e0d1b_55%,transparent_72%)] opacity-70 blur-[70px]" />

            <Header />

            <Hero />

            <Comunicacao />

            <Vitrine />

        </main>
    )
}


