import React from "react";
import LoginForm from "../../components/login/LoginForm";

function Login() {
  return (
    <div className=" relative min-h-screen overflow-hidden bg-[radial-gradient(120%_90%_at_50%_100%,#3b0a12_0%,#1a0508_70%)]">
      {/* ONDAS DO FUNDO */}
      <div className="pointer-events-none absolute right-[6vw] top-[4vh] z-0 h-[60vw] w-[60vw] rounded-full bg-[radial-gradient(circle,#ffb81f_0%,#ff7a1a_30%,#e8301f_55%,transparent_72%)] opacity-90 blur-[70px]" />

      <div className="pointer-events-none absolute -bottom-[22vw] -right-[18vw] z-0 h-[50vw] w-[50vw] rounded-full bg-[radial-gradient(circle,#ff3d7f_0%,#b3121f_50%,transparent_72%)] opacity-85 blur-[70px]" />

      <div className="pointer-events-none absolute -bottom-[22vw] -left-[15vw] z-0 h-[45vw] w-[45vw] rounded-full bg-[radial-gradient(circle,#ff6a4d_0%,#8e0d1b_55%,transparent_72%)] opacity-70 blur-[70px]" />
      <LoginForm />
    </div>
  );
}

export default Login;
