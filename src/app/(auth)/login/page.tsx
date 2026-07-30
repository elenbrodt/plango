"use client";
import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import logo from "../../../assets/logo.png";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { FiEye, FiEyeOff } from "react-icons/fi";
import Link from "next/link";
import { Bounce, toast, ToastContainer } from "react-toastify";
import { BiCheckCircle, BiMailSend } from "react-icons/bi";
import { Input } from "@/app/components/input";
import Button from "@/app/components/button";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [forgotPassword, setFogotPassword] = useState(false);
  const [resetPasswordMessage, setResetPasswordMessage] = useState(false);
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      if (error.code === "invalid_credentials") {
        toast.error("Credenciais inválidas.");
      } else {
        toast.error("Erro ao fazer login. Tente novamente.");
      }
      setLoading(false);
      return;
    }
    // resetZoom();
    router.push("/");
    router.refresh();
  };

  const handleResetRequest = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: "https://calculadora.zoomtributario.com/reset-password",
    });

    if (error) {
      toast.error("Erro ao solicitar redefinição.");
      setResetPasswordMessage(false);
      return;
    }
    setLoading(false);
    setResetPasswordMessage(true);
  };

  return (
    <>
      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
        transition={Bounce}
      />
      <div className="relative flex min-h-screen items-center justify-center overflow-hidden px-4">
        {/* Radial glow behind card */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div
            className="h-screen w-screen rounded-full"
            style={{
              background:
                "radial-gradient(circle, rgba(237, 197, 138, 0.45) 0%, transparent 70%)",
            }}
          />
        </div>

        {/* Login card */}
        <div className="relative z-10 w-full max-w-sm lg:max-w-sm xl:max-w-md animate-fade-in border-0 shadow-2xl bg-white rounded-2xl py-8 2xl:py-10">
          <div className="w-full mx-auto flex justify-center pb-4 2xl:pb-8 gap-x-4">
            <Image src={logo} alt="Plango-logo" className="w-80" />
          </div>
          {resetPasswordMessage ? (
            <div className="w-full max-w-md mx-auto px-8 text-center flex flex-col items-center">
              {/* Container do Ícone Animado */}
              <div className="relative mb-6 flex items-center justify-center">
                <div className="absolute inset-0 bg-emerald-100 rounded-full scale-125 opacity-50 animate-ping duration-1000" />
                <div className="relative bg-emerald-50 text-emerald-600 p-4 rounded-full border border-emerald-100">
                  <BiMailSend className="h-8 w-8" />
                </div>
                <div className="absolute -bottom-1 -right-1 bg-white rounded-full p-0.5">
                  <BiCheckCircle className="h-5 w-5 fill-emerald-600 " />
                </div>
              </div>

              {/* Textos Principais */}
              <h2 className="text-2xl font-bold text-slate-800 tracking-tight mb-2">
                Verifique seu e-mail
              </h2>

              <p className="text-slate-600 text-sm leading-relaxed px-2 mb-6">
                Você recebeu um e-mail para configurar sua nova senha. Enviamos
                as instruções passo a passo para: <br />
                <strong className="text-slate-900 font-medium break-all">
                  {email}
                </strong>
              </p>

              {/* Caixa de Aviso Discreta */}
              <div className="w-full bg-slate-50 border border-slate-100 rounded-xl p-4 text-xs text-slate-500 text-left">
                <p className="font-medium text-slate-700 mb-1">
                  Não encontrou o e-mail?
                </p>
                <p>
                  Verifique a sua pasta de spam ou lixo eletrônico. O link
                  expira em alguns minutos por motivos de segurança.
                </p>
                <p className="font-medium text-slate-700 mt-2 mb-1">Dúvidas?</p>
                <p>
                  Entre em contato com o nosso suporte
                  suporte@zoomtributario.com
                </p>
              </div>
            </div>
          ) : (
            <form onSubmit={forgotPassword ? handleResetRequest : handleLogin}>
              <div className="space-y-5 px-8 pb-5">
                {forgotPassword && (
                  <div className="space-y-1.5">
                    <p>Informe seu e-mail cadastrado:</p>
                  </div>
                )}
                <div className="space-y-1.5">
                  <Input
                    label="E-mail"
                    id="email"
                    type="email"
                    placeholder="email@google.com"
                    value={email}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                      setEmail(e.target.value)
                    }
                    required
                  />
                </div>
                {!forgotPassword && (
                  <div className="space-y-1.5">
                    <div className="relative">
                      <Input
                        label="Senha"
                        id="password"
                        type={showPassword ? "text" : "password"}
                        placeholder="••••••••••"
                        value={password}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                          setPassword(e.target.value)
                        }
                        required
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 bottom-3.5 translate-y-1/2 text-stone-500 cursor-pointer"
                        aria-label="senha-login"
                      >
                        {showPassword ? (
                          <FiEyeOff className="h-4 w-4" />
                        ) : (
                          <FiEye className="h-4 w-4" />
                        )}
                      </button>
                    </div>
                  </div>
                )}
              </div>
              {!forgotPassword ? (
                <div className="flex flex-col gap-4 px-8 items-center text-sm lg:text-base pt-4">
                  <Button
                    type="submit"
                    disabled={loading}
                    className="px-10 text-white"
                    aria-label="submit-login"
                  >
                    {loading ? "Entrando..." : "Entrar"}
                  </Button>

                  <div className="flex flex-col gap-1 items-center">
                    <button
                      type="button"
                      onClick={() => setFogotPassword(true)}
                      className="font-medium text-primary hover:underline text-xs lg:text-sm cursor-pointer"
                      aria-label="Esqueci a senha"
                    >
                      Esqueci minha senha
                    </button>
                    <p className="text-xs text-stone-400 lg:text-sm">
                      Não tem conta?{" "}
                      <Link
                        href="/signup"
                        className="font-medium text-primary hover:underline"
                      >
                        Cadastre-se
                      </Link>
                    </p>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col gap-4 px-8 items-center text-sm lg:text-base">
                  <Button
                    type="submit"
                    disabled={loading}
                    className="px-10 text-white"
                    aria-label="submit-reset-password"
                  >
                    {loading ? "Enviando..." : "Redefinir senha"}
                  </Button>
                </div>
              )}
            </form>
          )}
        </div>
      </div>
    </>
  );
}
