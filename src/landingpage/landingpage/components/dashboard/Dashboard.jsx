import React from 'react'
import vitrineTeaser from "../../assets/videos/vitrine-teaser.mp4"
import pattern from "../../assets/pattern-3.svg"
const Dashboard = () => {
    return (
        <section id="dashboard" className="relative z-10 grid min-h-screen grid-cols-1 items-center gap-12 bg-cover bg-no-repeat px-6 py-20 md:grid-cols-2 md:gap-16 lg:px-[7vw] lg:py-24"
            style={{ backgroundImage: `url(${pattern})` }}>

            <div className="flex w-full items-center justify-center">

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
            <div className="flex max-w-[35rem] flex-col justify-center">

                <h2 className="mb-8 font-['Fraunces',serif] text-[clamp(2.5rem,5vw,4.5rem)] font-extrabold leading-tight tracking-[-0.04em] text-bege">
                    Ambiente organizado para a administação da sua empresa.
                </h2>

                <p className="max-w-[45ch] text-lg font-semibold font-['Poppins'] leading-[1.7] text-bege">
                    Avalie seus produtos, faturamento, assiste virtual, e muito mais! tudo isso em um só lugar.
                </p>

            </div>

        </section>
    )
}

export default Dashboard
