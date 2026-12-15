
import { useState } from "react";
import { api } from "../../services/api";
import { Link, useNavigate } from "react-router-dom";
import { ChevronLeft, ArrowRight } from "lucide-react";

function LoginForm() {
    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    async function handleSubmit(e) {
        e.preventDefault();

        setError("");
        setLoading(true);

        try {
            const response = await api("/auth/login", {
                method: "POST",
                body: JSON.stringify({
                    email,
                    senha: password,
                }),
            });

            if (!response.ok) {
                throw new Error("E-mail ou senha inválidos.");
            }

            const data = await response.json();

            if (!data.token || !data.role) {
                throw new Error("Resposta de autenticação inválida.");
            }

            // Salva o token JWT
            localStorage.setItem("token", data.token);

            // Redireciona conforme o perfil
            switch (data.role) {
                case "SUPER_ADMIN":
                    navigate("/superadmin", { replace: true });
                    break;

                case "ADMIN":
                    navigate("/dashboard", { replace: true });
                    break;

                default:
                    localStorage.removeItem("token");
                    throw new Error("Perfil de usuário não reconhecido.");
            }

        } catch (error) {
            console.error("Erro no login:", error);
            setError(error.message || "Erro ao realizar login.");
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="w-full">

            <Link
                to="/"
                className="mb-10 inline-flex items-center gap-2 text-sm text-[#A78D8D] transition-all duration-300 hover:gap-3 hover:text-[#E30613] anim-fade-up"
            >
                <ChevronLeft size={18} />
                Voltar ao início
            </Link>

            <div className="mb-9 anim-fade-up delay-200">
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E30613]">
                    Bem-vindo de volta
                </span>

                <h1 className="mt-3 font-['Fraunces',serif] text-4xl font-semibold text-[#70151C]">
                    Entre na sua conta.
                </h1>

                <p className="mt-3 text-sm leading-6 text-[#A78D8D]">
                    Acesse sua loja e continue de onde parou.
                </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">

                <div className="anim-fade-up delay-300">
                    <label
                        htmlFor="email"
                        className="mb-2 block text-sm font-medium text-[#70151C]"
                    >
                        E-mail
                    </label>

                    <input
                        id="email"
                        type="email"
                        autoComplete="email"
                        placeholder="seu@email.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        className="w-full rounded-xl border border-[#EADCDD] bg-white px-4 py-3.5 text-sm text-[#70151C] outline-none transition-all duration-300 placeholder:text-[#BCA6A6] hover:border-[#D7B8B9] focus:border-[#E30613] focus:ring-4 focus:ring-[#E30613]/10"
                    />
                </div>

                <div className="anim-fade-up delay-400">
                    <label
                        htmlFor="password"
                        className="mb-2 block text-sm font-medium text-[#70151C]"
                    >
                        Senha
                    </label>

                    <input
                        id="password"
                        type="password"
                        autoComplete="current-password"
                        placeholder="Digite sua senha"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        className="w-full rounded-xl border border-[#EADCDD] bg-white px-4 py-3.5 text-sm text-[#70151C] outline-none transition-all duration-300 placeholder:text-[#BCA6A6] hover:border-[#D7B8B9] focus:border-[#E30613] focus:ring-4 focus:ring-[#E30613]/10"
                    />
                </div>

                <div className="flex justify-end anim-fade-up delay-500">
                    <button
                        type="button"
                        className="text-sm font-medium text-[#B5121B] transition-all duration-300 hover:text-[#E30613]"
                    >
                        Esqueceu a senha?
                    </button>
                </div>

                {error && (
                    <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
                        {error}
                    </div>
                )}

                <div className="anim-fade-up delay-600">
                    <button
                        type="submit"
                        disabled={loading}
                        className="group relative flex w-full items-center justify-center gap-2 overflow-hidden rounded-xl bg-[#E30613] px-6 py-4 text-sm font-semibold text-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#B5121B] disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        <span className="relative z-10">
                            {loading ? "Entrando..." : "Entrar na minha conta"}
                        </span>

                        {!loading && (
                            <ArrowRight
                                size={17}
                                className="relative z-10 transition-transform duration-300 group-hover:translate-x-1"
                            />
                        )}
                    </button>
                </div>

            </form>

            <p className="mt-8 text-center text-sm text-[#A78D8D] anim-fade-up delay-700">
                Não tem uma conta?{" "}
                <Link
                    to="/cadastro"
                    className="font-semibold text-[#E30613] transition-colors duration-300 hover:text-[#B5121B]"
                >
                    Criar conta
                </Link>
            </p>

            <p className="mt-12 text-center text-xs text-[#BCA6A6] lg:hidden">
                © 2026 Cabide. Todos os direitos reservados.
            </p>

        </div>
    );
}

export default LoginForm;
