
import LoginForm from "../../components/login/LoginForm";
import Logo from "../../assets/images/logo.png";
import Lojista from "../../assets/images/lojista-cabide.png";


function Login() {
  return (
    <div className="min-h-screen bg-[#F8F7F4] lg:grid lg:grid-cols-2">

      {/* LADO ESQUERDO */}
      <section className="relative hidden min-h-screen flex-col justify-between overflow-hidden bg-[#F5EDEE] p-12 lg:flex xl:p-16">

        {/* Fotografia da lojista */}
        <img
          src={Lojista}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-40"
        />

        {/* Integração com o fundo */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#F5EDEE]/70 via-[#F5EDEE]/30 to-transparent" />

        {/* Vermelho subindo pela base */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#E30613]/35 via-[#B5121B]/10 to-transparent" />

        {/* Iluminação animada */}
        <div className="pointer-events-none absolute -right-32 top-20 h-96 w-96 rounded-full bg-[#E30613]/10 blur-3xl anim-pulse" />

        <div className="pointer-events-none absolute -bottom-32 -left-20 h-96 w-96 rounded-full bg-[#B5121B]/10 blur-3xl anim-pulse delay-500" />

        {/* Logo */}
        <div className="relative z-10 anim-fade-up">
          <img
            src={Logo}
            alt="Cabide"
            className="h-12 w-auto object-contain anim-float"
          />
        </div>

        {/* Conteúdo */}
       
      {/* Conteúdo */}
      <div className="relative z-10 max-w-xl">

        <h1 className="font-['Fraunces',serif] text-[46px] font-semibold leading-[1.12] tracking-[-1.5px] text-[#70151C] xl:text-[58px] anim-fade-left delay-200">
          Sua loja merece uma gestão
          <span className="text-[#E30613]"> mais simples.</span>
        </h1>

        <p className="mt-7 max-w-[430px] font-['Poppins',sans-serif] text-[15px] font-normal leading-[2] tracking-[0.1px] text-[#806D6D] anim-fade-up delay-400">
          Organize seus produtos, acompanhe suas vendas e
          tenha o controle do seu negócio em um só lugar.
        </p>

      </div>


        {/* Rodapé */}
        <div className="relative z-10 flex items-center justify-between text-xs text-[#70151C]/80 anim-fade-up delay-600">
          <span>© 2026 Cabide. Todos os direitos reservados.</span>
          <span>Feito para transformar sua gestão.</span>
        </div>

      </section>

      {/* LADO DIREITO */}
      <section className="flex min-h-screen items-center justify-center px-5 py-12 sm:px-10">

        <div className="w-full max-w-md">
          <LoginForm />
        </div>

      </section>

    </div>
  );
}

export default Login;
