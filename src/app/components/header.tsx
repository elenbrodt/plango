import Image from "next/image";
import Logo from "../../assets/logo-plango-invert.png";
import Button from "./button";
import DropdownUser from "./dropdown";
import Link from "next/link";

export const Header = () => {
  return (
    <header className="w-full max-w-5xl mx-auto flex items-center justify-between py-4 px-2 md:px-8 lg:px-0 lg:py-2">
      <Link href={"/"}>
        <Image src={Logo} alt="logo" className="w-36 lg:w-48" />
      </Link>
      <div className="flex items-center gap-x-2 lg:gap-x-4">
        <Button
          className={
            "bg-secondary md:text-nowrap py-1 hidden md:flex text-xs lg:text-sm font-semibold text-gray-800 hover:bg-secondary/90"
          }
        >
          Fazer upgrade do plano
        </Button>
        <Button
          className={
            "bg-secondary lg:text-nowrap flex md:hidden px-2 py-1 text-xs lg:text-sm font-semibold text-gray-800 hover:bg-secondary/90"
          }
        >
          Upgrade
        </Button>
        <DropdownUser />
      </div>
    </header>
  );
};
