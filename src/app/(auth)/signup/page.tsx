"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Bounce, toast, ToastContainer } from "react-toastify";
import { FiEye, FiEyeOff } from "react-icons/fi";
import logo from "../../../assets/logo.png";
import { supabase } from "@/integrations/supabase/client";
import { BiLoaderAlt } from "react-icons/bi";
import { Input } from "@/app/components/input";
import Button from "@/app/components/button";

export default function Cadastro() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const searchParams = useSearchParams();
  const search = searchParams.get("wp");

  const [form, setForm] = useState({
    nome: "",
    email: "",
    empresa: "",
    parceiro: "",
    cnpj: "",
    password: "",
  });

  const update = (field: string) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((prev) => ({ ...prev, [field]: e.target.value }));

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validação básica de senha
    if (form.password.length < 6) {
      toast.error("A senha deve ter pelo menos 6 caracteres.");
      return;
    }

    setLoading(true);

    try {
      const { data, error } = await supabase.auth.signUp({
        email: form.email,
        password: form.password,
        options: {
          // O origin garante que o link de confirmação funcione em localhost ou produção
          emailRedirectTo: `${window.location.origin}/auth/callback`,
          data: {
            full_name: form.nome, // Padrão recomendado pelo Supabase é full_name
          },
        },
      });

      if (error?.code === "user_already_exists") {
        toast.error("E-mail já cadastrado.");
        setLoading(false);
        return;
      }

      if (data.user && data.session === null) {
        toast.info("Verifique seu e-mail para confirmar o cadastro!");
        router.push("/login");
      } else {
        toast.success("Cadastro realizado com sucesso!");
        router.push("/");
        router.refresh();
      }
    } catch (err) {
      console.error(err);
      toast.error("Ocorreu um erro inesperado.");
    } finally {
      setLoading(false);
    }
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
      <div className="relative flex min-h-screen items-center justify-center px-4">
        {/* Radial glow behind card */}
        <div className="fixed inset-0 flex items-center justify-center">
          <div
            className="h-screen w-screen rounded-full"
            style={{
              background:
                "radial-gradient(circle, rgba(237, 197, 138, 0.45) 0%, transparent 70%)",
            }}
          />
        </div>

        <div className="z-10 flex flex-col w-full items-center py-4 2xl:py-10 gap-y-0 lg:gap-y-4">
          <div
            className={`w-full max-w-md md:max-w-lg animate-fade-in border-0 shadow-2xl bg-white rounded-2xl ${search ? "py-3" : "py-10"}`}
          >
            <div className="w-full mx-auto flex justify-center pb-4 2xl:pb-8 gap-x-4">
              <Image src={logo} alt="Plango-logo" className="w-80" />
            </div>

            {search && (
              <div className="flex flex-col gap-y-1 px-3 md:px-10 pb-4 2xl:px-14 2xl:pb-6">
                <p className="text-lg 2xl:text-xl text-stone-800 text-center font-semibold ">
                  Descubra se vale optar pelo Simples Híbrido em setembro
                </p>
                <p className="text-sm 2xl:text-base text-stone-500 text-center md:px-8">
                  Crie seu acesso gratuito e faça sua 1ª simulação em menos de 3
                  minutos.
                </p>
              </div>
            )}

            <form onSubmit={handleSignUp}>
              <div className="space-y-4 px-5 sm:px-14 lg:px-18 2xl:px-14 pb-5">
                <Input
                  label="Nome Completo"
                  id="nome"
                  type="text"
                  placeholder="Seu nome"
                  value={form.nome}
                  onChange={update("nome")}
                  required
                />

                <Input
                  label="E-mail"
                  id="email"
                  type="email"
                  placeholder="email@exemplo.com"
                  value={form.email}
                  onChange={update("email")}
                  required
                />

                <div className="relative">
                  <Input
                    label="Nova Senha"
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••••"
                    value={form.password}
                    onChange={update("password")}
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 bottom-3.5 translate-y-1/2 text-stone-500 cursor-pointer"
                    aria-label="senha-signup"
                  >
                    {showPassword ? (
                      <FiEyeOff className="h-4 w-4" />
                    ) : (
                      <FiEye className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </div>

              <div className="flex flex-col gap-3 px-1 md:px-8 2xl:px-8 items-center">
                <Button
                  type="submit"
                  disabled={loading}
                  className="w-full text-sm md:text-base md:px-10 text-white"
                  aria-label="submit-signup"
                >
                  {loading && <BiLoaderAlt className="animate-spin mr-1" />}
                  {loading ? "Processando..." : "Criar Conta"}
                </Button>

                <p className="text-sm text-stone-500">
                  Já tem uma conta?{" "}
                  <Link
                    href="/login"
                    className="font-semibold text-primary hover:underline"
                  >
                    Faça login
                  </Link>
                </p>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}
