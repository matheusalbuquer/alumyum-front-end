
import Header from "../components/header/Header";
import Hero from "../components/hero/Hero";
import Comunicacao from "../components/comunicacao/Comunicacao";
import Dashboard from "../components/dashboard/Dashboard";
import Vitrine from "../components/vitrine/Vitrine";
import Planos from "../components/planos/Planos";
import Footer from "../components/footer/Footer";

export default function LandingPage() {
    return (
        <main className="
            relative isolate
            min-h-screen
            overflow-x-hidden
            bg-[radial-gradient(120%_90%_at_50%_100%,#3b0a12_0%,#1a0508_70%)]
            font-poppins
            text-[#fff3ec]
        ">

            {/* FUNDO DECORATIVO */}
            <div className="
                pointer-events-none
                absolute inset-0
                z-0
                overflow-hidden
            ">

                {/* Luz superior direita */}
                <div className="
                    absolute
                    right-[6vw] top-[4vh]
                    h-[60vw] w-[60vw]
                    rounded-full
                    bg-[radial-gradient(circle,#ffb81f_0%,#ff7a1a_30%,#e8301f_55%,transparent_72%)]
                    opacity-90
                    blur-[70px]
                " />

                {/* Luz inferior direita */}
                <div className="
                    absolute
                    -bottom-[22vw] -right-[18vw]
                    h-[50vw] w-[50vw]
                    rounded-full
                    bg-[radial-gradient(circle,#ff3d7f_0%,#b3121f_50%,transparent_72%)]
                    opacity-85
                    blur-[70px]
                " />

                {/* Luz inferior esquerda */}
                <div className="
                    absolute
                    -bottom-[22vw] -left-[15vw]
                    h-[45vw] w-[45vw]
                    rounded-full
                    bg-[radial-gradient(circle,#ff6a4d_0%,#8e0d1b_55%,transparent_72%)]
                    opacity-70
                    blur-[70px]
                " />

            </div>

            {/* CONTEÚDO DA LANDING PAGE */}
            <div className="relative z-10">

                <Header />

                <Hero />

                <Comunicacao />

                <Dashboard />

                <Vitrine />

                <Planos />

                <Footer />

            </div>

        </main>
    );
}
