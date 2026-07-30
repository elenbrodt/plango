"use client";
import { useSession } from "@/hooks/useSession";
import { Menu, MenuButton, MenuItem, MenuItems } from "@headlessui/react";
import Link from "next/link";
import { BiLoaderAlt, BiLogOut, BiUser, BiUserCircle } from "react-icons/bi";
import { useState } from "react";
import { toast } from "react-toastify";
import { supabase } from "@/integrations/supabase/client";
import { useRouter } from "next/navigation";

export default function DropdownUser() {
  const { user } = useSession();
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  const nome =
    user?.user_metadata?.full_name || user?.user_metadata?.name || "Usuário";

  const handleLogout = async () => {
    setIsLoading(true);

    try {
      const { error } = await supabase.auth.signOut();

      if (error) {
        toast.error("Erro ao sair: " + error.message);
        return;
      }

      toast.success("Logout realizado!");
      router.push("/login");
      router.refresh();
    } catch (error) {
      console.error(error);
      toast.error("Erro inesperado ao sair.");
    } finally {
      setIsLoading(false);
    }
  };

  const firstName = nome.split(" ")[0];
  const lastName = nome.split(" ").at(-1);

  return (
    <>
      <Menu>
        <MenuButton
          className={
            "cursor-pointer w-full px-3 py-1 2xl:py-2 focus:outline-none text-text flex items-center justify-center rounded-lg gap-x-4 bg-secondary transition-colors duration-200 data-open:bg-secondary"
          }
        >
          <div className="rounded-full text-gray-500 lg:text-white font-bold bg-foreground lg:bg-primary w-7 h-7 2xl:w-9 2xl:h-9 flex items-center justify-center">
            {user && user.email ? (
              <p className="text-xs md:text-sm 2xl:text-lg uppercase leading-none">
                {nome[0]}
              </p>
            ) : (
              <BiUserCircle size={20} className="text-primary" />
            )}
          </div>
          <p className="text-sm  2xl:text-base hidden lg:block">
            {firstName} {lastName == firstName ? "" : lastName}
          </p>
        </MenuButton>

        <MenuItems
          transition
          anchor="bottom end"
          className="origin-top-right z-40 rounded-md min-w-32 bg-white border border-gray-200 shadow-lg text-sm xl:text-base text-black transition duration-100 ease-out [--anchor-gap:--spacing(1)] focus:outline-none data-closed:scale-95 data-closed:opacity-0"
        >
          <div className="flex flex-col px-4 py-1 2xl:py-2">
            <p className="font-semibold text-sm 2xl:text-base ">{nome}</p>
            <p className="text-xs 2xl:text-sm">
              {user && user.email ? user.email : "Usuário não autenticado"}
            </p>
          </div>
          <div className="my-1 h-px bg-black/10 w-full" />
          <div className="px-1">
            <MenuItem>
              <Link
                href="/perfil"
                className="group flex w-full items-center gap-2 text-xs lg:text-sm 2xl:text-base rounded-lg px-1 2xl:px-3 py-1 2xl:py-1.5 data-focus:bg-primary/10 cursor-pointer"
              >
                <BiUser className="w-6" />
                Perfil
              </Link>
            </MenuItem>
            <MenuItem>
              <button
                onClick={handleLogout}
                aria-label="logout"
                className="group flex w-full items-center gap-2 rounded-lg text-xs lg:text-sm 2xl:text-basepx-1 2xl:px-3 py-1 2xl:py-1.5 data-focus:bg-primary/10 cursor-pointer mb-1"
              >
                {isLoading ? (
                  <BiLoaderAlt className="animate-spin mr-1" />
                ) : (
                  <BiLogOut className="w-6" />
                )}
                Logout
              </button>
            </MenuItem>
          </div>
        </MenuItems>
      </Menu>
    </>
  );
}
