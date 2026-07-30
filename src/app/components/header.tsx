import Image from "next/image";
import Logo from "../../assets/logo-plango-invert.png";
import Button from "./button";
import DropdownUser from "./dropdown";

export const Header = () => {
  return (
    <header className="w-full max-w-5xl mx-auto flex items-center justify-between py-4 px-8 lg:px-0 lg:py-2">
      <Image src={Logo} alt="logo" className="w-48" />
      <div className="flex items-center gap-x-4">
        <Button className={"bg-secondary text-nowrap"}>
          Fazer upgrade do plano
        </Button>
        <DropdownUser />
      </div>
    </header>
  );
};
